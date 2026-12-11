// Let next/image optimize photos uploaded through the CMS API.
const api = new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000')

/** @type {import('next').NextConfig} */
const nextConfig = {
    // The portal moved from /admin to /login; keep old links and bookmarks working.
    async redirects() {
        return [{ source: '/admin', destination: '/login', permanent: true }]
    },
    images: {
        remotePatterns: [
            {
                protocol: api.protocol.replace(':', ''),
                hostname: api.hostname,
                port: api.port,
                pathname: '/media/**',
            },
        ],
    },
}

module.exports = nextConfig
