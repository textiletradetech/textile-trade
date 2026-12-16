// The only z-index layers on the site. Everything else stacks by document order.
export const Z = {
  content: 1,
  nav: 40,
  overlay: 50,
  grain: 60,
} as const
