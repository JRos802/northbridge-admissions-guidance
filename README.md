# Northbridge Admissions Guidance

Static multi-page website for a university admissions consulting business focused on international families applying to U.S. undergraduate programs.

## File structure

```text
.
|-- about.html
|-- contact.html
|-- faq.html
|-- index.html
|-- privacy.html
|-- services.html
|-- terms.html
|-- css/
|   `-- styles.css
|-- js/
|   `-- site.js
`-- images/
    |-- northbridge-favicon.svg
    |-- northbridge-logo-full.svg
    |-- northbridge-logo-mark-refined.svg
    `-- og-image.svg
```

## How to view the site

1. Open `index.html` in any modern browser.
2. Navigate through the pages using the top-right expandable menu or the footer links.

No build tools, package installs, or server setup are required.

## What to edit before launch

### Business details

- Update the placeholder email address `hello@northbridgeguidance.com` if needed.
- Replace the background placeholder details on the home and about pages:
  - years of experience
  - past roles
  - universities worked with
  - nonprofit background
  - advising experience

### Metadata

- Replace the placeholder domain `https://www.northbridgeguidance.com/` in page metadata.
- If you use a different social preview image, update each page's `og:image`.
- The favicon reference on every page points to `images/northbridge-favicon.svg`.

### Branding assets

- Header branding uses `images/northbridge-logo-full.svg`.
- On very small screens, the header switches to `images/northbridge-logo-mark-refined.svg` to keep the sticky header balanced beside the menu toggle.
- Footer branding uses `images/northbridge-logo-full.svg` on a light panel so the logo remains readable against the dark footer.
- The social preview image remains `images/og-image.svg`.

If you want to swap the logo later:

1. Replace the file contents while keeping the same filenames, or update the filenames in each HTML page.
2. If the new logo has a different shape, adjust the brand sizing rules in `css/styles.css`.
3. If the footer version becomes hard to read on the dark background, update the `.footer-brand-link` styles in `css/styles.css`.

### Legal pages

- Review `privacy.html` and `terms.html` with a qualified legal advisor before publishing.
- These pages are starter content only.

## Contact form setup

The contact form is in [`contact.html`](./contact.html) and is styled/validated by [`js/site.js`](./js/site.js).

### Current setup

- The form uses a Formspree-style placeholder endpoint:

```html
action="https://formspree.io/f/your-form-id"
```

- While that placeholder remains in place, the form validates locally and shows a success message explaining that the endpoint still needs to be connected.

### Option 1: Formspree

1. Create a form in Formspree.
2. Copy your live endpoint.
3. Replace the placeholder `action` value in `contact.html`.
4. Test a submission in the browser.

### Option 2: Netlify Forms

If you deploy on Netlify, you can convert the form like this:

1. Change the opening form tag to include `name="contact"` and `netlify`.
2. Add a hidden input:

```html
<input type="hidden" name="form-name" value="contact">
```

3. Change the `action` to a thank-you page or keep it on the same page if preferred.
4. Keep the existing honeypot field and front-end validation.

## Editing guidance

- Shared styling lives in [`css/styles.css`](./css/styles.css).
- Shared JavaScript lives in [`js/site.js`](./js/site.js).
- The header and footer are duplicated in each HTML file so a non-developer can edit each page directly.
- Logo sizing and responsive brand behavior live in the branding section near the top of [`css/styles.css`](./css/styles.css).
- Comments are included where connection details or placeholders are most likely to be changed later.

## Deployment

This project can be deployed to any static host, including:

- Netlify
- GitHub Pages
- Cloudflare Pages
- Vercel static hosting
- Any standard cPanel or shared-hosting setup

Deploy the files as-is. No build step is required.
