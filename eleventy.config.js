// Build settings. You rarely need to touch this file.
export default function (c) {
  c.addPassthroughCopy({ "src/assets": "assets" });
  const pub = (api) => api.getFilteredByTag("articles").filter((a) => !a.data.draft).sort((a, b) => b.date - a.date);
  c.addCollection("published", pub);
  c.addCollection("featured", (api) => pub(api).filter((a) => a.data.featured));
  c.addFilter("head", (l, n) => l.slice(0, n));
  c.addFilter("dateFmt", (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  c.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  c.addFilter("readMins", (h) => Math.max(1, Math.round(String(h).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220)));
  c.addFilter("related", (list, page, cat) => list.filter((a) => a.url !== page.url).sort((a, b) => (b.data.category === cat) - (a.data.category === cat)).slice(0, 3));
  return { dir: { input: "src", output: "_site" }, pathPrefix: process.env.PATH_PREFIX || "/", markdownTemplateEngine: false };
}
