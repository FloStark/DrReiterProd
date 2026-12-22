/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.NETCUP_EXPORT === '1'
    ? { output: 'export', trailingSlash: true }
    : {
        async redirects() {
          return [{ source: '/admin', destination: '/admin/index.html', permanent: false }];
        }
      })
};

module.exports = nextConfig;
