# Dream Doors Constructions — Static Website Draft

A zero-build-step **HTML, CSS, and Vanilla JS** website built for **Dream Doors Constructions (Bengaluru)** featuring the interactive **Scroll-Driven Package Home Tour**, side-by-side package comparison, Bengaluru construction cost calculator, and brochure-matched branding.

## 1. Preview Locally
No Node.js, npm, or build tools required:
1. Unzip `dream-doors-constructions-website.zip`.
2. Double-click `index.html` to open it directly in Chrome, Edge, Safari, or Firefox.

## 2. Host on GitHub Pages (2 Minutes)
1. Create a new public GitHub repository (e.g., `dream-doors-draft`).
2. Upload all files from this folder (`index.html`, `styles.css`, `app.js`, `data.js`, and the `assets/` folder) to the repository root.
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Your shareable draft link will be live in ~1 minute at `https://<your-username>.github.io/<repo-name>/`.

## 3. Placeholder Checklist (Ask Your Friend For These)
All editable content lives in **`data.js`**. Search for `[PLACEHOLDER]` in `data.js` to swap these in one place:

- **Trust Stats Bar (`TRUST_STATS`)**: Homes delivered, total sq.ft built, years of experience, and structural warranty duration.
- **Bengaluru Office Details (`SITE_CONFIG`)**: Office street address, working hours, and Instagram/Facebook/YouTube URLs.
- **Completed Projects (`PORTFOLIO_PROJECTS`)**: Real project titles, Bengaluru neighbourhoods, plot sizes, built-up areas, and real site photos (drop images into `assets/`).
- **Client Testimonials (`TESTIMONIALS`)**: 3 real homeowner quotes with names and neighbourhoods.
- **Policy FAQs (`FAQS`)**: Typical construction timeline (months), warranty terms, and whether GST / BBMP plan sanction / compound wall / borewell are included or billed separately.
- **Hiding Draft Badges**: Once you're ready to show a clean preview without yellow `Placeholder` tags, set `showPlaceholderBadges: false` at the top of `data.js`.
