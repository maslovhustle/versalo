# Versalo

A one-page site for a fictional Shopify translation product. The Starter plan offers 30 languages for $19/month.

[Live page](https://maslovhustle.github.io/versalo/) · [Mobile PageSpeed report](https://pagespeed.web.dev/analysis/https-maslovhustle-github-io-versalo/ozsgdy1j8ldahyxb8m6bue?form_factor=mobile)

## Run locally

From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/). The site uses plain HTML, CSS and JavaScript and has no build step. GitHub Pages serves the root of `main`.

## Make a change

- Edit `index.html` for the headline, benefits, pricing, form markup and search and sharing metadata.
- Edit `style.css` for layout, typography and mobile styles.
- Edit `signup.js` for validation, inline confirmation and the analytics event.
- Replace `social.png` to change the link preview. If the deployment URL changes, update the canonical and Open Graph image URLs in `index.html`.

## Check the signup flow

1. Submit an empty form. Both fields should display a message. Enter a name and a malformed email and submit again. Only the email error should remain.
2. Enter a valid email and submit. The page should show a confirmation in place. This demo handles signup in the browser and does not store or transmit contact details.
3. Inspect `window.dataLayer` in the browser console. An invalid attempt should add nothing. A successful signup should add exactly one `{"event":"generate_lead","plan":"starter"}` entry. The submit button should then be disabled.
4. At a 390 px viewport, try a 140-character name without spaces. The confirmation should wrap and the document width should stay at 390 px.

The linked mobile PageSpeed run scored 100/100. Performance scores can vary between runs.
