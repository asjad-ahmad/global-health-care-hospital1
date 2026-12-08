# Global Health Care Hospital — Official Website

Emergency-first, responsive, static multi-page website for **Global Health Care Hospital**, located at Dharmkata, Near Mewat Sohna–Bhiwadi Bypass Chowk, Nuh Road, Tauru, District Nuh, Haryana – 122105, India.

## Technical Stack

- **Semantic HTML5** (7 dedicated pages for native multi-page SEO and zero-JS resilience)
- **Modern CSS3** (`assets/css/styles.css` with design tokens, responsive grids, accessible contrast, and mobile sticky emergency bar)
- **Vanilla JavaScript** (`assets/js/hospital-data.js`, `assets/js/icons.js`, `assets/js/main.js`)
- **Zero build step required** — works locally in any browser and deploys directly to Netlify.

## Project Structure

```text
global-health-care-hospital/
├── index.html          # Homepage (Emergency-first hero, quick access, overview, services, founder tribute, gallery, contact)
├── about.html          # About Us, registration info, and tribute to Late Dr. Mohd Ashfaque
├── emergency.html      # Dedicated 24/7 Emergency numbers, WhatsApp, and directions
├── departments.html    # Confirmed departments and medical services
├── facilities.html     # Confirmed facilities + clearly marked editable placeholders
├── gallery.html        # Responsive photo gallery placeholders + interactive lightbox
├── contact.html        # Contact details, copy-address button, and embedded Google Map
├── 404.html            # Custom fallback page with emergency links
├── netlify.toml        # Netlify publish config, redirects, and security/cache headers
├── robots.txt          # Search engine crawl directives
├── sitemap.xml         # XML sitemap for all 7 pages
├── site.webmanifest    # Web app manifest
└── assets/
    ├── css/styles.css
    ├── images/favicon.svg
    └── js/
        ├── hospital-data.js
        ├── icons.js
        └── main.js
```

## How to Update Content Later (Photos, Logo, Doctors, Facilities)

1. **Centralized Hospital Data**: Update `assets/js/hospital-data.js` to keep structured records up to date.
2. **Hospital Logo**: Replace the placeholder `<div class="brand-logo-box">` SVG in the HTML pages (or save your logo to `assets/images/logo.png` and reference it in the header/footer).
3. **Founder Photograph (`Late Dr. Mohd Ashfaque`)**: Replace `.founder-photo-frame` placeholder markup in `index.html` and `about.html` with an `<img>` tag once an authentic portrait is provided.
4. **Gallery Photos**: Add authentic photos into `assets/images/gallery/` and set `data-src="assets/images/gallery/your-photo.jpg"` on the corresponding `[data-gallery-trigger]` buttons in `index.html` and `gallery.html` (and add `<img>` inside `.gallery-thumb`). The lightbox will automatically display the full photo.
5. **Canonical Domain**: Update `https://globalhealthcarehospital.netlify.app` in `<link rel="canonical">`, Open Graph `og:url`, `sitemap.xml`, and `robots.txt` once your final Netlify subdomain or custom domain is set.

## Free Deployment (GitHub + Netlify)

### Option A: GitHub Repository + Netlify Continuous Deployment (Recommended)
1. Initialize Git and push this folder to a free GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial Global Health Care Hospital website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/global-health-care-hospital.git
   git push -u origin main
   ```
2. Log in to **Netlify** (free Starter plan) → **Add new site** → **Import an existing project** → choose **GitHub**.
3. Select your repository. Because `netlify.toml` sets `publish = "."` with no build command, click **Deploy site**.
4. Netlify publishes the site on a free `*.netlify.app` subdomain (you can customize the subdomain name under **Site configuration → Domain management**).

### Option B: Instant Netlify Drag-and-Drop
1. Open **Netlify Drop** (`https://app.netlify.com/drop`).
2. Drag the entire `global-health-care-hospital` folder into the browser window to publish immediately.

## Google Search Console Verification & Indexing

1. Open [Google Search Console](https://search.google.com/search-console) and add your live Netlify URL (e.g., `https://globalhealthcarehospital.netlify.app`).
2. Verify ownership using the **HTML meta tag** method (paste the `<meta name="google-site-verification" ... />` tag into `index.html` `<head>` and redeploy) or DNS verification if using a custom domain.
3. Submit your sitemap URL: `https://<your-domain>/sitemap.xml`.
4. Note: Search indexing and ranking depend on Google's crawl schedule and cannot be guaranteed immediately.
