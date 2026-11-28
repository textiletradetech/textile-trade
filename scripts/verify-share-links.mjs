/**
 * Post-deploy check for share links and app-link association files.
 *
 * These four things fail silently in production: a missing rewrite looks like an ordinary 404,
 * and a wrong Content-Type on the association file just means links quietly open Safari instead
 * of the app. Nothing in the build catches either, so this runs against the deployed site.
 *
 *   node scripts/verify-share-links.mjs
 *   node scripts/verify-share-links.mjs https://textile-trade-git-my-branch.vercel.app
 *
 * A Vercel preview with Deployment Protection turned on answers every request with a 302 to
 * vercel.com/sso-api, so every check below fails for a reason that has nothing to do with the
 * code. Pass the project's bypass token to get through it:
 *
 *   VERCEL_BYPASS=<secret> node scripts/verify-share-links.mjs https://<preview-url>
 *
 * The token is in Vercel under Settings -> Deployment Protection -> Protection Bypass for
 * Automation. Note that the same wall blocks WhatsApp and Apple, so a protected preview can
 * never show a working link preview however correct the code is.
 */

const SITE = process.argv[2] || 'https://www.textiletrade.in'

const headers = process.env.VERCEL_BYPASS
	? { 'x-vercel-protection-bypass': process.env.VERCEL_BYPASS }
	: {}

// A real post that the API can render. If this one is ever deleted, swap in any live post url.
const SAMPLE_POST =
	'/p/6721173f-75d4-4b5b-a2fc-8c3ef3258714/1791345437040_upload_1791345435088_y2j2r4.jpg'

const results = []

function check(name, ok, detail) {
	results.push({ name, ok, detail })
	console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `\n      ${detail}` : ''}`)
}

async function main() {
	// 1. The post share page is served from our origin, not redirected away from it.
	try {
		const res = await fetch(SITE + SAMPLE_POST, { redirect: 'manual', headers })
		const body = res.ok ? await res.text() : ''
		check(
			'post share page returns 200',
			res.status === 200,
			`got ${res.status}${res.status === 404 ? ' - the rewrite is missing' : ''}`,
		)
		check(
			'served by the share handler',
			res.headers.get('x-textile-share') === '1',
			`X-Textile-Share: ${res.headers.get('x-textile-share') ?? '(absent)'}`,
		)
		// og:image is the whole point - without it WhatsApp shows a bare link.
		const image = body.match(/<meta property="og:image" content="([^"]+)"/)?.[1]
		check('og:image present', Boolean(image), image || 'no og:image tag in the response')
	} catch (err) {
		check('post share page reachable', false, String(err))
	}

	// 2. Apple association file: real team id, the paths we link to, and the right content type.
	try {
		const res = await fetch(`${SITE}/.well-known/apple-app-site-association`, { headers })
		const type = res.headers.get('content-type') || ''
		check(
			'apple-app-site-association is application/json',
			type.includes('application/json'),
			`Content-Type: ${type || '(absent)'} - Apple ignores anything else`,
		)

		const aasa = await res.json()
		const detail = aasa?.applinks?.details?.[0]
		const appID = detail?.appID ?? ''
		check(
			'appID has a real team id',
			/^[A-Z0-9]{10}\./.test(appID) && !appID.startsWith('YOUR_'),
			`appID: ${appID || '(absent)'}`,
		)

		const paths = detail?.paths ?? []
		for (const p of ['/group/*', '/business/*', '/p/*', '/r/*']) {
			check(`aasa covers ${p}`, paths.includes(p), paths.join(', ') || '(no paths)')
		}
	} catch (err) {
		check('apple-app-site-association parses', false, String(err))
	}

	// 3. Android association file. Its fingerprint must be Play's APP SIGNING key, not the
	//    upload key - this only checks the file is well formed, not which key it names.
	try {
		const res = await fetch(`${SITE}/.well-known/assetlinks.json`, { headers })
		const links = await res.json()
		const fp = links?.[0]?.target?.sha256_cert_fingerprints?.[0] ?? ''
		check(
			'assetlinks.json has a sha256 fingerprint',
			/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(fp),
			fp || '(absent)',
		)
	} catch (err) {
		check('assetlinks.json parses', false, String(err))
	}

	if (results.every((r) => !r.ok) && !process.env.VERCEL_BYPASS) {
		console.log(
			'\nEverything failed. If this is a Vercel preview, check for a 302 to ' +
			'vercel.com/sso-api - that is Deployment Protection, not your code. ' +
			'Rerun with VERCEL_BYPASS=<secret>.',
		)
	}

	const failed = results.filter((r) => !r.ok)
	console.log(`\n${results.length - failed.length}/${results.length} passed`)
	if (failed.length) process.exitCode = 1
}

main()
