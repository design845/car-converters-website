# Car Converters website

A one-page, mobile-friendly landing page for Car Converters (South Melbourne).
This guide takes you from these files to a live website, step by step. No coding is needed.

**Time needed:** about 30 minutes. **Cost:** free (a custom domain such as `carconverters.com.au` is optional and paid separately).

---

## What's in this folder

| File / folder | What it is |
|---|---|
| `index.html` | The page itself (all the words and layout) |
| `css/styles.css` | The look: colours, fonts, spacing, mobile layout |
| `js/main.js` | The interactive parts: quote forms, before/after slider, WhatsApp chat, animations. **Your settings are at the top of this file.** |
| `images/` | All photos, the logo and the link-preview image |
| `fonts/` | The Lufga font |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | The little icon in the browser tab and on phone home screens |
| `.nojekyll`, `robots.txt` | Small housekeeping files for GitHub and Google. Leave them in. |

---

## Part 1: Get the files ready

1. Download the `car-converters-website.zip` file.
2. Double-click it to unzip. You'll get a folder called **car-converters-website**.
3. Open that folder. You should see `index.html`, `README.md`, and the folders `css`, `js`, `images` and `fonts`.

> **Tip (Mac):** files that start with a dot (`.nojekyll`) are hidden. To show them in Finder, press **Cmd + Shift + .** (full stop). On Windows, turn on **View → Show → Hidden items** in File Explorer.

---

## Part 2: Create a free GitHub account (skip if you have one)

1. Go to **https://github.com/signup**.
2. Enter your email, a password and a username.
   - Your username becomes part of the free web address, e.g. username `carconverters` → `carconverters.github.io`. Choose something professional.
3. Verify your email when GitHub emails you a code.
4. If it asks about plans, pick **Free**.

---

## Part 3: Create a repository (a project folder on GitHub)

1. Once you're logged in, click the **+** in the top-right corner, then **New repository**.
2. Fill in:
   - **Repository name:** `car-converters-website`
   - **Public** (must be Public for free website hosting)
   - Leave "Add a README file" **unticked**
3. Click the green **Create repository** button.

---

## Part 4: Upload the website files

1. On the new, empty repository page, find the line *"…or upload an existing file"* and click **uploading an existing file**.
   (If you don't see it: click **Add file → Upload files**.)
2. Open your **car-converters-website** folder on your computer.
3. Select **everything inside it**: press **Ctrl + A** (Windows) or **Cmd + A** (Mac).
   - ✅ Drag the **contents** (the files and folders inside).
   - ❌ Don't drag the outer `car-converters-website` folder itself. If you do, the site won't load because `index.html` will be one level too deep.
4. Drag them all onto the GitHub upload box in your browser. Wait until every file has finished uploading. You'll see a list.
   - Use **Chrome, Edge or Firefox** for this step. They upload folders correctly.
5. Scroll down. In the **Commit changes** box, leave the message as it is and click the green **Commit changes** button.
6. Check: your repository's file list should now show `index.html` at the top level, alongside the `css`, `images`, `js` and `fonts` folders.

---

## Part 5: Turn the files into a live website (GitHub Pages)

1. In your repository, click **Settings** (top menu, far right, with the ⚙️ icon).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
5. Wait 1–3 minutes, then refresh the Pages settings page. A box appears at the top:
   **"Your site is live at https://YOUR-USERNAME.github.io/car-converters-website/"**
6. Click **Visit site**. 🎉 Your website is live.

> If you see a 404 page, wait two more minutes and refresh. First deploys can be slow. Still stuck? See **Troubleshooting** at the bottom.

---

## Part 6: Make the quote forms email you (important)

Right now the forms already work: when someone presses **Submit**, their own email app opens with their details filled in, addressed to `julian@carconvertersau.com`. But some visitors won't press send. Do this step so submissions land **straight in your inbox** instead. It uses a free service called Web3Forms (250 submissions a month free).

1. Go to **https://web3forms.com**.
2. Click **Create your Access Key**, enter the email address you want quote requests sent to, and submit.
3. Check that inbox. Web3Forms emails you an **Access Key**: a long code like `a1b2c3d4-e5f6-7890-abcd-ef1234567890`. Copy it.
4. Back on GitHub, in your repository, click the **js** folder, then **main.js**.
5. Click the **pencil icon ✏️** (top right of the file) to edit it.
6. Near the top, find this line:
   ```
   formAccessKey: "YOUR_ACCESS_KEY_HERE",
   ```
   Replace `YOUR_ACCESS_KEY_HERE` with your key. **Keep the quote marks**, e.g.
   ```
   formAccessKey: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
   ```
7. Click the green **Commit changes…** button, then **Commit changes** again.
8. Wait 1–2 minutes, open your website, and send a test quote request. It should arrive in your inbox within a minute. **Check your spam folder** the first time and mark it "Not spam".

> The Access Key is designed to be public in website code, so it's safe to put here. It can only *send* messages to your inbox.

---

## Part 7: Test everything (on your phone and computer)

Open the site and tick these off:

- [ ] Menu links (Coatings, Detailing, Packages, About) jump to the right sections (desktop only; on phones the menu is hidden and the **Get a quote** tab is shown instead)
- [ ] **Get a quote**, **Claim offer** and **Let's talk** buttons scroll to the form
- [ ] Both quote forms (top and bottom of the page) send a test email to you
- [ ] The before/after slider drags left and right
- [ ] FAQ questions open and close
- [ ] Phone number and email in "Ready to book?" open your phone dialler and email app
- [ ] Green WhatsApp button: quick-question buttons answer instantly. Typing a message opens WhatsApp with it ready to send to 0418 844 999
- [ ] **Read all reviews** opens Car Converters on Google Maps

---

## Part 8 (optional): Use your own domain, e.g. www.carconverters.com.au

You need to own the domain already, from a registrar such as VentraIP, Crazy Domains, GoDaddy or Namecheap.

**On GitHub:**
1. Repository → **Settings → Pages**.
2. Under **Custom domain**, type your domain with www, e.g. `www.carconverters.com.au`, and click **Save**.

**At your domain registrar** (log in and find **DNS settings** or **Manage DNS** for the domain):
1. Add a **CNAME** record:
   - Host / Name: `www`
   - Value / Points to: `YOUR-USERNAME.github.io` (your GitHub username, no `https://`, no repository name)
2. So the domain also works *without* www, add four **A** records:
   - Host / Name: `@` (some registrars leave it blank)
   - Values, one per record: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Delete any *old* A or CNAME records for `@` or `www` that point somewhere else (for example, a "parked" page).

**Then wait.** DNS changes take anywhere from 15 minutes to 24 hours. Back in **Settings → Pages**, once GitHub shows a green tick next to your domain, tick **Enforce HTTPS** so the site has the padlock 🔒.

> Not sure what to put where? Your registrar's support chat can do it if you send them the records above. It's a routine request.

---

## Part 9 (optional): Nice link previews when the site is shared

When someone shares your link in WhatsApp, Facebook, LinkedIn or iMessage, a preview card with your hero photo can appear. To turn it on:

1. On GitHub, open `index.html` and click the pencil ✏️.
2. Find `https://YOUR-SITE-ADDRESS/images/social-preview.jpg` (near the top).
3. Replace `YOUR-SITE-ADDRESS` with your real address, e.g.
   - `https://www.carconverters.com.au/images/social-preview.jpg`, or
   - `https://YOUR-USERNAME.github.io/car-converters-website/images/social-preview.jpg`
4. Commit changes.

---

## Making changes later

Every change follows the same pattern: **open the file on GitHub → pencil ✏️ → edit → Commit changes → live in 1–2 minutes.**

- **Change wording or prices:** edit `index.html`. Use **Ctrl + F** / **Cmd + F** in the browser to find the text you want to change (e.g. `$699`). Prices appear in several places: hero, coatings section, packages, and the WhatsApp quick answers in `js/main.js`.
- **Swap a photo:** go into the `images` folder → **Add file → Upload files** → upload a new photo **with exactly the same file name** (e.g. `hero-polishing.jpg`). It replaces the old one. Keep photos under about 300 KB so the site stays fast. https://squoosh.app is a free tool for shrinking them.
- **Change the phone, email or WhatsApp number:** phone and email are in `index.html` (search for `0418` and `julian@`). The WhatsApp number is in the settings at the top of `js/main.js`.
- **Better "Read all reviews" link:** on Google Maps, open your business, click **Share → Copy link**, then in `index.html` search for `Read all reviews` and replace the long `https://www.google.com/maps/search/...` address with the link you copied.
- **Undo a mistake:** every change is saved in history. Click the clock icon / **History** on any file to see and restore earlier versions.

---

## Good to know

- **Font licence:** Lufga is a paid font. The file's licence says it's "only available by purchase". Make sure the licence you bought covers **web use**, and note that a public GitHub repository lets anyone download the font file. If that's a problem, alternatives are a paid GitHub plan (allows private repositories with Pages) or a host like Netlify or Cloudflare Pages, both of which can publish from a private repository for free.
- **Bolder headings:** headings currently use a computer-generated bold of Lufga Regular. If you have **Lufga SemiBold**, convert it to `.woff2` (e.g. at https://cloudconvert.com/otf-to-woff2), upload it to `fonts/` as `Lufga-SemiBold.woff2`, and follow the note at the very top of `css/styles.css`.
- **The WhatsApp chat** shows instant answers for the three quick questions. Anything a visitor *types* opens real WhatsApp, pre-filled, so the message actually reaches you. Nothing is sent without the visitor pressing send.
- **Google:** to help Google find the site, add it to a free Google Business Profile (website field) and optionally to Google Search Console (https://search.google.com/search-console).

---

## Troubleshooting

| Problem | Fix |
|---|---|
| **404 "There isn't a GitHub Pages site here"** | Wait 3 minutes and refresh. Check `index.html` is at the top level of the repository, not inside another folder. Check Settings → Pages shows branch **main**, folder **/ (root)**. |
| **Page shows but has no styling or photos** | The `css`, `images`, `js` or `fonts` folders didn't upload. Use **Add file → Upload files** and drag the missing folders in again. |
| **Forms open an email app instead of sending** | The Access Key hasn't been added yet, or it was pasted without the quote marks. Redo Part 6. |
| **Form says "Sorry, that didn't send"** | Check the Access Key is correct. Web3Forms may also be briefly down. Visitors are shown your phone and email as a backup. |
| **Test emails don't arrive** | Check spam/junk. The first email from Web3Forms often lands there. |
| **I changed something but the site looks the same** | Wait 2 minutes, then hard-refresh: **Ctrl + Shift + R** (Windows) or **Cmd + Shift + R** (Mac). On a phone, close and reopen the tab. |
| **Custom domain not working** | DNS can take up to 24 hours. Check the records exactly match Part 8, with no `https://` in the CNAME value. |

---

### For developers

A plain static site: no build step and no dependencies. To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000. A web server is needed because the forms and fonts don't run from `file://`.
