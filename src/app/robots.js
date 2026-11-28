export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: "https://ayberktigli.com/sitemap.xml",
    host: "https://ayberktigli.com",
  };
}
