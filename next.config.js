/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    // Eski (yazım hatalı) CV linkleri çalışmaya devam etsin
    return ["EN", "TR"].map((l) => ({
      source: `/Aybek-Tigli-${l}.pdf`,
      destination: `/Ayberk-Tigli-${l}.pdf`,
      permanent: true,
    }));
  },
  async rewrites() {
    return [
      {
        source: '/inspectlet.js',
        destination: '/api/inspectlet',
      },
    ];
  },
};

module.exports = nextConfig;
