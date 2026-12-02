# THE VOID: how to run your publication

## 1. Technology (all free)
- **Eleventy (11ty)**: turns your Markdown articles into plain web pages. Needs Node.js (free).
- **Markdown files** in `src/articles/`: one file per article. This is your content.
- **Pages CMS** (pagescms.org, free, open source): a writing dashboard that edits those files in your GitHub repository. Configured by `.pages.yml`.
- **GitHub**: stores the code and content (free). **GitHub Pages**: hosts the site (free). Every save triggers an automatic rebuild.

## 2. Where things live
- Articles: `src/articles/`  (each `.md` file = one article)
- Article images: `src/assets/uploads/`
- Site name, URL, contact email, social links: `src/_data/site.json`
- Categories list: `src/_data/disciplines.json` (also update the category list in `.pages.yml`)
- Look and feel: `src/assets/css/style.css`; page layouts: `src/*.njk` and `src/_includes/`

## 3. First-time setup (about 30 minutes)
1. Create a free account at github.com.
2. Create a new repository named `the-void` (public). Upload every file from this folder (GitHub: Add file > Upload files, drag the contents in). Make sure the `.github` and `.pages.yml` files are included.
3. In the repository: Settings > Pages > Source: **GitHub Actions**.
4. Because the site lives at `username.github.io/the-void/`, go to Settings > Secrets and variables > Actions > Variables > New variable: name `PATH_PREFIX`, value `/the-void/`. (Skip this if you use a custom domain or a repository called `username.github.io`.)
5. Edit `src/_data/site.json`: set `url` to your live address (for example `https://username.github.io/the-void`).
6. The Actions tab will show the build running. When it turns green, the site is live at your Pages address.

## 4. Connect the dashboard
1. Go to **app.pagescms.org** and sign in with GitHub.
2. Allow it to access your `the-void` repository when asked.
3. Open the repository. You will see **Articles**.

## 5. Add an article
1. Dashboard > Articles > Add new.
2. Fill in title, subtitle, author, date, category, reading time. Add tags and references (citation, link, DOI).
3. Upload a cover image in the Cover image field and describe it in the alt text field.
4. Write in the editor. Subheadings = headings; pull quote = quote block; image caption = an italic line under an image.
5. Tick **Feature on homepage** to feature it (the newest featured article is shown).
6. Leave **Draft** ticked while writing; untick it to publish. Save. The site rebuilds in 1 to 3 minutes.

## 6. Edit or delete
Edit: open the article in the dashboard, change it, save. Delete: use the delete action in the dashboard (or delete the file on GitHub). To hide without deleting, tick Draft.

## 7. Images
Upload through the dashboard; files go to `src/assets/uploads/`. To replace one, upload a new file and select it. Images are **not** auto-resized. Before uploading, shrink to about 1600 px wide and under 300 KB (free tool: squoosh.app), 16:9 works best.

## 8. Update the live site
Any change saved in the dashboard or committed to GitHub rebuilds the site automatically. To change code, edit the file on GitHub (pencil icon) and commit.

## 9. Run it on your own computer (optional)
Install Node.js 20+, open a terminal in this folder, then `npm install` and `npm start`. Open http://localhost:8080.

## 10. Backups and costs
- Backup: GitHub keeps full history. For an extra copy, use Code > Download ZIP now and then.
- Free: Eleventy, GitHub, GitHub Pages, Pages CMS, Google Fonts.
- May cost later: a custom domain (about 10 to 15 USD a year), a newsletter service beyond its free tier, and Pages CMS or GitHub only if you outgrow free limits (private repositories, heavy traffic).
- The newsletter form is a **demo**. To make it real, create a free Buttondown or Formspree account and point the form's `action` at its endpoint.

## Known limitations
Not yet built: automatic image resizing, discipline collection pages, more Lab simulations, a Studio section.

## Cosmic Calendar (page: /cosmic-calendar/)
- Events live in `src/_data/cosmic.json`. To add one, copy an existing entry and set: `n` (title), a time (`t` = years before present, `y` = calendar year, or `e` = years after the Big Bang), optional `u` (± uncertainty in years), `c` (E established, S well supported, D debated, H hypothesis, O open question), `g` (space-separated topic tags: universe galaxies stars blackholes solar earth geology evolution life dinosaurs human civ physics astronomy space), `x` (explanation), `w` (why it matters), `r` (source keys from `refs`). Dates and positions are computed automatically; the order does not matter.
- Reference age (13.8 billion years) and reference year (2026) are at the top of the same file. Change `refYear`/`refDate` when you want the calendar to end on a different date.
- The source links are institutional home pages. Before publishing any claim, add the specific paper or page as a reference.
- Not yet built: event images, a month-by-month written introduction, and hundreds of events (57 are included).
