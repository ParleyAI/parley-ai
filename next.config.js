/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
    images: {
        dangerouslyAllowSVG: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'ik.imagekit.io',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com'
            },
            {
                protocol: 'https',
                hostname: 'html.tailus.io'
            },
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com'
            }
        ]
    },
    redirects: async () => [
        {
            source: '/:path*',
            has: [{ type: 'host', value: 'www.parleyai.net' }],
            destination: 'https://parleyai.net/:path*',
            permanent: true
        }
    ],
    reactStrictMode: true,
    output: "standalone",
    // env: {
    //     PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_live_Y2xlcmsucGFybGV5YWkubmV0JA",
    // }
};

export default config;
