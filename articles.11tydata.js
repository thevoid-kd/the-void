// Applies to every article: layout, collection, and drafts are not published.
export default {
  layout: "article.njk",
  tags: ["articles"],
  eleventyComputed: {
    permalink: (d) => (d.draft ? false : `/journal/${d.page.fileSlug}/index.html`),
  },
};
