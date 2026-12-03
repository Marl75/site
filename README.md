# Marlène Ménoire · personal site

**Live: [marlenemenoire.com](https://marlenemenoire.com/)** · French and English

A small personal site: who I am as a product leader (home page and `about.html`, “My path”), and the apps I build, in English (default, at the root) and French (under `/fr/`):

- **[My Collection](https://marl75.github.io/mes-livres/)**: books, films, shows and games in one place, with personalised recommendations by Claude
- **[Routine](https://marl75.github.io/fitness-coach/)**: log workouts in one tap and see whether you keep it up (page `routine.html`)
- **[Travel Book](https://marl75.github.io/trip-book/)**: plan a trip together, flights, hotels, transfers and places (page `trip-book.html`; its phone shows real screenshots, `img/tripbook-*`, to retake when the app's design changes)
- **[Tech Events SG](https://marl75.github.io/tech-events-SG/)**: tech and networking events in Singapore, updated weekly, no account (page `tech-events.html`; its phone shows real screenshots, `img/events-*`; clicks counted as `events-clic-ouvrir`)

## Stack

- Plain HTML, CSS and JavaScript, no build step
- Pages are written once, in French, in `src/`; `node tools/build.mjs` generates the English pages at the root and the French pages under `/fr/`, with their own titles, share previews, `hreflang` links and `sitemap.xml` (a GitHub Action checks they are up to date)
- Home page: when an app card is open, a small phone replays the app (`demos.js`, French and English texts inside, book covers from Open Library; My Collection uses the app's own colours, Fraunces font and journal layout, to update when the app's design changes); a still frame is shown to visitors who reduce motion. The My Collection and Routine pages use the same phones, larger, with three steps beside them that light up as the animation plays (`demo-step` events)
- Texts in `site.js` (French and English): edit them there, then rebuild. The FR · EN switch links to the same page in the other language and remembers the choice; old `?lang=fr` links still work
- Share images: `img/og-*.jpg`, made from `tools/og-card.html` with `sh tools/og.sh`
- Legal notice and privacy: `mentions.html`
- The LinkedIn link is set in `site.js` (`LINKEDIN_URL`); it stays hidden while empty
- Visitor stats: [GoatCounter](https://marlenemenoire.goatcounter.com), cookieless (`GOATCOUNTER_CODE` in `site.js`); clicks to My Collection are counted as events (`clic-demo` for “See the demo”, `clic-creer-compte`, `clic-connexion`), clicks to Routine as `routine-clic-demo`, `routine-clic-creer-compte`, `routine-clic-connexion` (links carry `data-app-id="routine"`), to Travel Book as `tripbook-clic-…`, as are clicks to LinkedIn (`clic-linkedin`). Open the site with `#toggle-goatcounter` to stop counting your own visits
