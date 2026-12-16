"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion, type MotionValue } from "motion/react"
import { cn } from "@/lib/utils"

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

// Satin folds from domain-warped noise. As uWeave rises the cloth resolves into
// over-under warp and weft threads, business nodes at crossings, and light pulses
// travelling along individual threads (a direct connection between two parties).
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform float uWeave;
uniform float uIntro;
uniform float uCalm;
uniform vec2 uPointer;
uniform float uDpr;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
float trail(float d) { return d > 0.0 ? exp(-d * 0.22) : exp(d * 2.5); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  float t = uTime * 0.035;

  vec2 q = vec2(fbm(p * 0.9 + vec2(0.0, t)), fbm(p * 0.9 + vec2(5.2, -t)));
  float field = p.x * 0.55 + p.y * 1.1 + 1.25 * fbm(p * 0.7 + 1.6 * q + vec2(t * 0.6, -t * 0.4));

  vec2 pp = (uPointer - 0.5) * vec2(aspect, 1.0);
  float pd = length(p - pp);
  field += 0.08 * exp(-pd * pd * 6.0);

  float folds = sin(field * 8.5);
  float crease = 0.5 + 0.5 * sin(field * 23.0 + p.x * 1.7);
  float shade = (0.5 + 0.5 * folds) * mix(1.0, crease, 0.14);
  float spec = pow(max(folds, 0.0), 22.0);
  float sheen = pow(max(sin(field * 8.5 + 0.7), 0.0), 4.0);

  // Brand blues (the logo's #2CAAD9 family), kept deep enough for white type on top.
  vec3 deep = vec3(0.0, 0.255, 0.416);
  vec3 ink = vec3(0.0, 0.384, 0.584);
  vec3 sky = vec3(0.216, 0.671, 0.871);
  vec3 fog = vec3(0.953, 0.961, 0.973);
  float lift = 1.0 - uCalm * 0.55;

  vec3 col = mix(deep, ink * 1.3, shade);
  col += sky * sheen * 0.1 * lift;
  col += mix(sky, fog, 0.55) * spec * 0.34 * lift;
  col += sky * 0.1 * exp(-pd * pd * 3.0) * (1.0 - uCalm);

  // Weave, draped along the same folds so the threads follow the cloth.
  float cellPx = 13.0 * uDpr;
  vec2 g = gl_FragCoord.xy / cellPx + q * 3.0;
  vec2 cell = floor(g);
  vec2 f = fract(g) - 0.5;
  float warp = 1.0 - smoothstep(0.16, 0.3, abs(f.x));
  float weft = 1.0 - smoothstep(0.16, 0.3, abs(f.y));
  float over = mod(cell.x + cell.y, 2.0);
  float warpLit = warp * (0.55 + 0.45 * cos(f.y * 3.1416));
  float weftLit = weft * (0.55 + 0.45 * cos(f.x * 3.1416));
  float thread = over > 0.5 ? max(warpLit, weftLit * 0.45) : max(weftLit, warpLit * 0.45);

  vec2 coarse = floor(g / 6.0);
  vec2 cf = (fract(g / 6.0) - 0.5) * 6.0;
  float node = step(0.8, hash(coarse + 11.0)) * exp(-dot(cf, cf) * 1.4);
  float beat = 0.6 + 0.4 * sin(uTime * 1.3 + hash(coarse) * 6.28);

  float spanY = uRes.y / cellPx + 24.0;
  float spanX = uRes.x / cellPx + 24.0;
  float colPick = step(0.94, hash(vec2(cell.x, 3.0)));
  float rowPick = step(0.95, hash(vec2(7.0, cell.y)));
  float py = mod(uTime * 7.0 + hash(vec2(cell.x, 1.0)) * 400.0, spanY) - 12.0;
  float px = mod(uTime * 7.0 + hash(vec2(1.0, cell.y)) * 400.0, spanX) - 12.0;
  float pulse = colPick * warp * trail(py - g.y) + rowPick * weft * trail(px - g.x);

  float reveal = smoothstep(0.0, 0.35, uWeave * 1.5 - 0.25 - (fbm(p * 1.5 + 3.0) - 0.5) * 0.9 + p.y * 0.2);
  col += sky * thread * 0.022 * shade * (1.0 - reveal);
  col = mix(col, col * 0.62, reveal * 0.4);
  col += sky * thread * 0.15 * reveal;
  col += mix(sky, fog, 0.35) * node * beat * 0.9 * reveal;
  col += mix(sky, fog, 0.2) * pulse * 0.9 * reveal;

  col *= 1.0 - 0.38 * pow(length(uv - 0.5) * 1.25, 2.2);
  col = mix(deep, col, uIntro);
  gl_FragColor = vec4(col, 1.0);
}
`

type SilkWeaveProps = {
  className?: string
  weave?: MotionValue<number>
  // 0 = hero intensity, 1 = quiet backdrop behind content.
  calm?: number
}

export function SilkWeave({ className, weave, calm = 0 }: SilkWeaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s))
        return null
      }
      return s
    }
    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return
    const prog = gl.createProgram()!
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, "aPos")
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const u = (n: string) => gl.getUniformLocation(prog, n)
    const uRes = u("uRes"), uTime = u("uTime"), uWeave = u("uWeave"), uIntro = u("uIntro")
    const uCalm = u("uCalm"), uPointer = u("uPointer"), uDpr = u("uDpr")

    let dpr = 1
    const resize = () => {
      const small = window.innerWidth < 768
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5)
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(performance.now())
    })
    ro.observe(canvas)

    const pointer = { x: 0.5, y: 0.6, tx: 0.5, ty: 0.6 }
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const r = canvas.getBoundingClientRect()
      pointer.tx = (e.clientX - r.left) / r.width
      pointer.ty = 1 - (e.clientY - r.top) / r.height
    }
    window.addEventListener("pointermove", onPointer, { passive: true })

    const start = performance.now()
    let raf = 0
    let visible = true
    let first = true

    const draw = (now: number) => {
      const elapsed = reduce ? 18 : (now - start) / 1000
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      const intro = reduce ? 1 : Math.min(1, elapsed / 2.4)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, elapsed + 12)
      gl.uniform1f(uWeave, weave ? weave.get() : 0)
      gl.uniform1f(uIntro, 1 - Math.pow(1 - intro, 3))
      gl.uniform1f(uCalm, calm)
      gl.uniform2f(uPointer, pointer.x, pointer.y)
      gl.uniform1f(uDpr, dpr)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (first) {
        first = false
        setReady(true)
      }
    }

    const loop = (now: number) => {
      if (visible && !document.hidden) draw(now)
      raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(canvas)

    let unsub: (() => void) | undefined
    if (reduce) {
      draw(performance.now())
      unsub = weave?.on("change", () => draw(performance.now()))
    } else {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      unsub?.()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener("pointermove", onPointer)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }, [weave, calm, reduce])

  return (
    <div
      aria-hidden
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{
        background:
          "radial-gradient(120% 80% at 70% 20%, rgb(55 171 222 / 0.14), transparent 60%), radial-gradient(90% 70% at 10% 90%, rgb(55 171 222 / 0.06), transparent 60%), #00416a",
      }}
    >
      <canvas
        ref={canvasRef}
        className={cn("size-full transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}
      />
    </div>
  )
}
