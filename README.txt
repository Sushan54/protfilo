SUSHAN GHIMIRE — FOUNDER PORTFOLIO
=================================

FILES
-----
index.html             Homepage
tradeos.html           TradeOS case study
boli-ai.html           BOLI AI case study
assets/site.css        Complete responsive design system
assets/site.js         Navigation and reading-progress interactions
assets/favicon.svg     Site icon
CNAME                  GitHub Pages custom domain
robots.txt             Search crawler rules
sitemap.xml            Sitemap

IMPORTANT: PERSONAL PORTRAIT
----------------------------
The website expects your real portrait at:
assets/sushan-portrait.webp

Your existing repository already had this file. When installing this fresh
source, preserve/copy your real portrait into the new assets folder. If the
portrait is absent, the design gracefully displays an SG monogram instead.

INSTALL ON WINDOWS (CMD)
------------------------
1. Extract the ZIP.
2. Open CMD and run:

   cd /d "%USERPROFILE%\Desktop\protfilo"

3. Copy the extracted source folder into your repository. Replace
   SOURCE_FOLDER below with the exact extracted folder path:

   robocopy "SOURCE_FOLDER" "." /E /XD .git

   IMPORTANT: If you have a portrait backup, copy it to:
   assets\sushan-portrait.webp

4. Verify the files:

   dir
   dir assets

5. Commit and push:

   git add -A
   git commit -m "Launch redesigned founder portfolio"
   git push origin main

6. Wait for GitHub Pages deployment, then open:
   https://sushanghimire.com.np/

CONTENT ACCURACY
----------------
TradeOS and BOLI AI are described as early-stage initiatives. The website
intentionally avoids invented user counts, revenue, launch claims, accuracy
metrics, or unshipped features. Update the case studies only when you have
verifiable progress to publish.

DESIGN
------
Midnight navy, warm ivory and cobalt blue. Responsive layouts, semantic HTML,
keyboard-accessible navigation, reduced-motion support, SEO metadata and
project-specific case studies.
