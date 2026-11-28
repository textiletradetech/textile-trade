/** @type {import('next').NextConfig} */

// Share pages (post and requirement previews) are rendered by the API, not by this site.
// WhatsApp and Facebook read og: tags from whatever the shared URL returns, and they will not
// follow a redirect to another host, so these paths have to be *rewritten* - the address stays
// on www.textiletrade.in while the API serves the body.
const SHARE_ORIGIN =
  process.env.NEXT_PUBLIC_SHARE_ORIGIN ||
  'https://hkwhmirhp3.us-east-1.awsapprunner.com'

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },

  // beforeFiles so these win over the filesystem. There is no /p or /r page today; this keeps it
  // that way if one is ever added by mistake.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/p/:businessId/:postKey',
          destination: `${SHARE_ORIGIN}/p/:businessId/:postKey`,
        },
        {
          source: '/r/:requirementId',
          destination: `${SHARE_ORIGIN}/r/:requirementId`,
        },
      ],
    }
  },

  // Apple refuses an apple-app-site-association that is not served as application/json, and a
  // file with no extension in public/ goes out as application/octet-stream. Without this header
  // Universal Links fail silently - the link opens Safari instead of the app, with no error.
  async headers() {
    return [
      {
        source: '/.well-known/apple-app-site-association',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/json',
          },
        ],
      },
    ]
  },
}

export default nextConfig
