# MMM Pharma Health Care Pvt. Ltd. — Website

Production static website (HTML5 / CSS3 / vanilla JavaScript).
No database, PHP, Node.js, Composer, Docker or build step is required.

## Deploy (DirectAdmin or any standard hosting)
1. Open DirectAdmin → File Manager → `domains/mmmpharmahealthcare.in/public_html/`.
2. Upload the **contents** of this folder (not the folder itself), including the hidden `.htaccess` file.
3. Visit https://www.mmmpharmahealthcare.in — `index.html` loads automatically.
4. After SSL is active, uncomment the HTTPS redirect block in `.htaccess`.
5. Submit `https://www.mmmpharmahealthcare.in/sitemap.xml` in Google Search Console.

The site also opens locally by double-clicking `index.html` (the 404 page uses root paths and only works on a server).

## Enquiry & quotation forms
There is no backend, so nothing is stored on the server.
- Default: on submit, the visitor's email app opens with the enquiry pre-filled and addressed to
  **mmmpharmahealthcare@gmail.com**. The page tells the visitor to press Send.
- To connect a backend later, set `FORM_ENDPOINT` in `assets/js/forms.js` (e.g. `'/send-enquiry.php'`).
  The form is then POSTed as FormData with fields:
  `name, organization|company, designation, email, phone, city|location, item, service, quantity, message, intent`.
- Never put SMTP passwords or API keys in JavaScript.

## Items to confirm with the client before launch
- **Mission / vision** text on `about.html` was drafted for the site — confirm or replace.
- **Logo**: `assets/logo/mmm-logo.svg` is a vector redraw of the brochure logo. If the original high-resolution
  logo is available, replace the SVG (keep the same filename) and the favicons in `/favicon/`.
  `assets/logo/mmm-logo-from-brochure.png` is the crop from the supplied brochure, kept for reference.
- **Equipment photos** were extracted from the supplied brochure. Replace any file in
  `assets/images/equipment/` with a better photo using the same filename (WebP, transparent or white background, ~560 px).
- Business hours were not supplied, so none are shown.

## Editing content
All pages are plain HTML and can be edited directly. Shared parts (header, footer, quote dialog)
are repeated in every page — when changing the menu, phone numbers or address, use your editor's
"find and replace in files" across the whole folder.

## Structure
See `documentation/website-structure.md`.

## Credits
Icons: Lucide (ISC licence), inlined as SVG. Fonts: Archivo and IBM Plex Sans via Google Fonts, with system fallbacks.
