/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.NETCUP_EXPORT === '1'
    ? { output: 'export', trailingSlash: true }
    : {
        async redirects() {
          return [
            { source: '/admin', destination: '/admin/index.html', permanent: false },
            { source: '/leistungen', destination: '/#arztprofile', permanent: true },
            { source: '/vorsorgeuntersuchung', destination: '/sigrid-reiter#vorsorgeuntersuchungen', permanent: true },
            { source: '/gutachten', destination: '/lukas-reiter#gutachten', permanent: true }
          ];
        }
      })
};

module.exports = nextConfig;
