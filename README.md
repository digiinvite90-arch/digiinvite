# DigiInvite

Website for the DigiInvite wedding invitation website business. Plain HTML, CSS and JavaScript, with nothing to install or build.

## 1. Open it in VS Code
1. Unzip `digiinvite.zip`.
2. In VS Code choose **File > Open Folder** and select the `digiinvite` folder (the one containing `index.html`).
3. Open the Extensions panel (Ctrl+Shift+X), search **Live Server** (by Ritwick Dey) and install it.
4. Right-click `index.html` and choose **Open with Live Server**.

Without the extension, you can double-click `index.html`.

To check the phone layout: press F12 in the browser, then Ctrl+Shift+M.

## 2. Files
| File | What it holds |
|---|---|
| index.html | Home: styles, popular designs, features, pricing, steps, questions |
| templates.html | All 20 live demos with style filters and search |
| demo.html | The invitation website demo (`demo.html?d=web`) |
| features.html, pricing.html, how-it-works.html, faq.html | Detail pages |
| order.html | Order form that opens WhatsApp or email with the details |
| about.html, contact.html | About and contact pages |
| js/data.js | Contacts, prices, comparison table, styles and all 20 demos |
| js/main.js | Header, footer, demo list, search, pricing, forms |
| js/demo.js | Opening screen, countdown, events, falling flowers and sparks |
| css/style.css, css/covers.css, css/pages.css | Business website design |
| css/themes.css | Colours, patterns and lettering of the 20 invitation designs |
| css/demo.css | Layout of the invitation demos |

Demo ids: rose, marigold, kasavu, banarasi, nikah, moonlit, henna, blossom, olive, midnight, boho, minimal, web, armor, thunder, jade, night, cosmic, comic, neon.

## 3. Common changes
- **Prices and package features:** edit `PLANS` and `COMPARE` in `js/data.js`. The "3 months online" line is in `index.html`, `pricing.html`, `how-it-works.html` and `faq.html`.
- **Demo names, dates, events, families:** edit `RAW` in `js/data.js`. Keep demo dates in the future so the countdown runs.
- **Contacts:** edit `BUSINESS` in `js/data.js`, and also the links written in `contact.html` and `about.html`.
- **Extras list:** edit the "Extras on request" section of `features.html`. Remove any extra you cannot deliver.
- **A new design:** add an entry to `RAW` in `js/data.js` (copy one and change the `id`), add a `.theme-yourid` block in `css/themes.css`, and add its category to `CATS` if it is new. Update the "20" wording on the pages.

Superhero and pop designs are original comic-style artwork. Do not add the names, logos or characters of real film or comic brands to a design or to the site: they are trademarks.

## Making a customer's invitation
The demos show all sections and animation. They do not automatically limit features by package, and `demo.html` carries a DigiInvite order bar. For each customer, make a separate copy containing `demo.html`, `js/data.js`, `js/demo.js`, `css/demo.css` and `css/themes.css`. Then:
1. In `js/data.js`, set the customer's names, date, events and families, and keep only their entry in `RAW`.
2. Set `BUSINESS.whatsapp` to the family's number, so RSVPs reach them (not you).
3. In `js/demo.js`, remove "(Demo RSVP)", delete the line that fills `.demobar`, and change the "View map" link to the exact venue's Google Maps link.
4. Remove the `<nav class="demobar">` line in `demo.html`, change its title and description, and rename it `index.html`.
5. For Classic, keep one event and remove the families section and falling flowers.

Publish only with the family's permission: anyone with the link can see it.

## 4. Upload to GitHub
First, create a free account at github.com and install Git from git-scm.com. Restart VS Code afterwards.

1. On github.com click **+ > New repository**. Name it `digiinvite`, choose **Public**, and do not add a README. Click **Create repository**.
2. In VS Code open **Terminal > New Terminal**.
3. Set your name once (use your own details; the email becomes visible in public commits):

        git config --global user.name "Your Name"
        git config --global user.email "your-email@example.com"

4. Run these one by one, replacing YOUR-USERNAME:

        git init
        git add .
        git commit -m "DigiInvite website"
        git branch -M main
        git remote add origin https://github.com/YOUR-USERNAME/digiinvite.git
        git push -u origin main

5. Sign in to GitHub when asked.

No terminal? On the new repository page, click **uploading an existing file** and drag in everything *inside* the folder (keep the `css` and `js` folders), then click **Commit changes**.

## 5. Put it online free (GitHub Pages)
1. In the repository open **Settings > Pages**.
2. Source: **Deploy from a branch**. Branch: **main**, folder: **/ (root)**. Click **Save**.
3. After a few minutes the site is at `https://YOUR-USERNAME.github.io/digiinvite/`.

GitHub Pages has usage limits and is not meant to run as an online shop or payment system. Read GitHub's current Pages terms for business use; if needed, hosts such as Netlify or Cloudflare Pages can serve the same files.

## 6. Updating later
        git add .
        git commit -m "Describe your change"
        git push

## Before you launch
- Agree on the prices and the 3-month period. They are suggestions.
- Test every phone, WhatsApp, email and Instagram link on a real phone.
- Check that the About text and ordering steps match how you work.
- Your phone numbers will be visible to everyone.
- The site takes no payments and has no RSVP dashboard. RSVPs are WhatsApp messages.
- Check the fonts on a real phone. They load from Google Fonts, so they need an internet connection.
- The Features page lists extras (photos, music, another language, QR code, guest names) as available on request. They are not in the demos.
- Demo map buttons open the city only, because the venues are made up.
