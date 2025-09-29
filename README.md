
# MABDA Finds — Dupes & Deals — Static Site

A free, fast static website for showcasing Amazon dupes & deals. No backend required.

## Quick Start

1. **Download** the ZIP from ChatGPT and unzip it.
2. Open `script.js` and replace:
   ```js
   const ASSOC_TAG = 'YOUR-AMAZON-TAG'; // e.g., yourtag-20
   ```
   with your real Amazon Associates tag (e.g., `michele-20`).
3. (Optional) Replace placeholder product ASINs in `index.html` and `deals.html`:
   - Edit the `data-asin="B0EXAMPLE..."` attributes with real ASINs.
   - The "Shop" buttons auto-build your Amazon URL with your tag.
4. (Optional) Connect forms:
   - Replace the two `https://formspree.io/f/your-form-id` URLs with your Formspree form ID (free tier available).
5. **Deploy free**:
   - **Netlify**: Drag the whole folder to https://app.netlify.com/drop
   - **GitHub Pages**: Create a repo, push files, then enable Pages in repo settings.
   - **Vercel**: Import the folder; accept defaults.
6. Update the Instagram link in `index.html` and `about.html` if your handle changes.

## Editing Content
- Swap images by changing `<img src="...">` URLs.
- Duplicate any `<article class="card">` to add more products.
- Global styles are in `styles.css`. Keep it simple and mobile-friendly.

## SEO & Social
- We include basic meta tags + Open Graph image at `assets/og-cover.png`.
- Update `<title>` and descriptions in each page head as needed.

## Legal
- Keep the **Affiliate Disclosure** on `privacy.html`.
- Make sure your content complies with Amazon Associates Program Policies.

Enjoy!
