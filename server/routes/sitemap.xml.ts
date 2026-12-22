import { posts } from "../../data/posts";
import { siteUrl } from "../../store/static";

export default defineEventHandler((event) => {
  setHeader(event, "content-type", "application/xml");
  const urls = [
    ...["/", "/blog"].map((path) => `<url><loc>${siteUrl}${path}</loc></url>`),
    ...posts.map(
      ({ slug, date }) =>
        `<url><loc>${siteUrl}/blog/${slug}</loc><lastmod>${date}</lastmod></url>`,
    ),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
});
