# Explodle — Complete Launch, Domain, SEO & Monetization Playbook

Everything you need to run **Explodle** on your own `explodle.com` domain via **GitHub Pages**, edit & push straight from **VS Code**, show up in **Google Search**, track players with **GA4**, run **Google AdSense**, and collect **$3.99 Pro payments**.

---

## 1. Push to GitHub & Publish Live (Free Hosting)

1. Go to [github.com/new](https://github.com/new) and create a **Public** repository named `explodle` (leave README / .gitignore / license unchecked since this folder already has Git initialized).
2. Copy the repo URL (e.g., `https://github.com/YOUR-USERNAME/explodle.git`).
3. In the VS Code terminal (`Ctrl + `` `):
   ```powershell
   git remote add origin https://github.com/YOUR-USERNAME/explodle.git
   git push -u origin main
   ```
4. On GitHub, open **Settings -> Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` -> click **Save**.
5. In ~60 seconds, your game is live at `https://YOUR-USERNAME.github.io/explodle/`.
   - **VS Code workflow:** Every time you edit a file in VS Code, commit in the Source Control tab (`Ctrl + Shift + G`) and click **Sync / Push**—GitHub Pages automatically updates the live site in ~30–60 seconds!
   - **Tip:** Dev test buttons (`TEST UNTWIST (+1)` and `Creator Preview`) automatically appear when testing locally in VS Code, or on the live site if you add `?dev=1` to the URL. Regular players never see them.

---

## 2. Get the `explodle` Domain & Connect It to GitHub Pages

> **Why a custom domain matters:** It's memorable for word-of-mouth sharing, ranks better in Google Search, AND **Google AdSense requires a custom domain** (AdSense usually rejects `*.github.io` subdomains).

### Best registrars (no upsells, free privacy, lowest renewal prices)
- **Cloudflare Registrar** (`dash.cloudflare.com`) — wholesale at-cost pricing (~$10.44/yr for `.com`), free DNS & fast global routing.
- **Porkbun** (`porkbun.com`) — ~$11/yr, very beginner-friendly UI.
- *(Check if `explodle.com` is available; if taken, great alternatives are `playexplodle.com`, `explodlegame.com`, or `explodle.io`.)*

### Connect your domain to GitHub Pages
1. At your domain registrar's **DNS settings**, add these 5 records:
   - **4 `A` records** for `@` (root domain) pointing to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **1 `CNAME` record** for `www` pointing to `YOUR-USERNAME.github.io`
   *(If using Cloudflare DNS, set the proxy cloud to **DNS only / grey** initially until GitHub issues the HTTPS certificate.)*
2. On GitHub -> **Settings -> Pages -> Custom domain**, enter `explodle.com` and click **Save** (GitHub automatically creates the `CNAME` file in your repo).
3. Wait a few minutes, then check **Enforce HTTPS**.
4. *(If your domain isn't `explodle.com`, update `SITE_URL` in `js/launch-config.js`, plus the URLs in `index.html`, `robots.txt`, and `sitemap.xml`.)*

---

## 3. Make Explodle Easy to Find (Google Search Console + SEO)

We already added Open Graph tags, favicon, `robots.txt`, `sitemap.xml`, JSON-LD `VideoGame` schema, and the playable link inside every player's Share Card!

To get Google indexing you fast:
1. Go to [search.google.com/search-console](https://search.google.com/search-console) and add your domain (`explodle.com`).
2. Verify ownership (easiest via the DNS `TXT` record at Cloudflare/Porkbun).
3. In Search Console -> **Sitemaps**, submit `sitemap.xml`.
4. Under **URL Inspection**, paste `https://explodle.com/` and click **Request Indexing**.
5. **Growth tip:** Daily puzzle games grow fastest from share cards—post on `r/WebGames`, `r/dailygames`, TikTok/Shorts showing a tense 2-minute defusal, and encourage friends to text their result card!

---

## 4. Turn On Google Analytics (GA4)

1. Go to [analytics.google.com](https://analytics.google.com) -> **Create Account / Property** -> **Web Stream** for `https://explodle.com`.
2. Copy your **Measurement ID** (`G-XXXXXXXXXX`).
3. Open `js/launch-config.js` in VS Code and paste it into:
   ```js
   GA4_MEASUREMENT_ID: "G-XXXXXXXXXX",
   ```
4. Commit & push! Within minutes you'll see real-time visitors AND custom game events (`game_start`, `wire_snipped`, `bomb_defused`, `bomb_exploded`, `share_result`, `pro_modal_open`, `pro_unlocked`).

---

## 5. Set Up Explodle Pro ($3.99 One-Time Payment)

For a static site on GitHub Pages (no backend server needed), **Lemon Squeezy** is the easiest all-in-one choice because they act as **Merchant of Record** (they handle US sales tax & international VAT automatically!) AND include **License Keys** that Explodle already knows how to validate!

### Option A: Lemon Squeezy (Recommended)
1. Create a free store at [lemonsqueezy.com](https://www.lemonsqueezy.com) -> **Products -> New Product**:
   - Name: `Explodle Pro — Unlimited Random Bombs & Ad-Free`
   - Price: **$3.99** (One-time payment)
   - Toggle **ON** **"Generate license keys"** (this lets buyers restore Pro on a new phone or laptop!).
   - Under **Confirmation / Redirect URL**, set:
     `https://explodle.com/?pro_unlock=PICK-A-SECRET-CODE`
2. Copy the product's **Checkout Link** (Share -> Checkout Overlay / Direct URL).
3. Open `js/launch-config.js` in VS Code and fill in:
   ```js
   PRO_CHECKOUT_URL: "https://yourstore.lemonsqueezy.com/buy/...",
   PRO_UNLOCK_PARAM_VALUE: "PICK-A-SECRET-CODE",
   ENABLE_LEMON_SQUEEZY_LICENSE_RESTORE: true
   ```
4. Commit & push! Now:
   - Clicking **UNLOCK PRO ($3.99)** opens secure checkout.
   - Completing purchase redirects straight back to Explodle and unlocks Pro automatically (and hides the token from the address bar).
   - Buyers can also restore Pro on another device anytime using **"Already bought Pro? Restore with license key"**.

### Option B: Stripe Payment Link
1. At [dashboard.stripe.com](https://dashboard.stripe.com) -> **Payment Links -> + New**:
   - Product: `Explodle Pro`, Price: **$3.99 one-time**
   - **After payment -> Redirect customers to your website:** `https://explodle.com/?pro_unlock=PICK-A-SECRET-CODE`
2. Paste the Stripe Payment Link into `PRO_CHECKOUT_URL` and your code into `PRO_UNLOCK_PARAM_VALUE` in `js/launch-config.js`.

---

## 6. Add Google AdSense (Once Your Custom Domain Is Live)

1. Go to [adsense.google.com](https://adsense.google.com) and add your custom domain (`explodle.com`).
2. Copy your Publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`):
   - **Step A:** Uncomment the `<meta name="google-adsense-account">` and `<script ... adsbygoogle.js>` lines in `index.html` `<head>` and paste your `ca-pub-...` ID (Google's approval bot checks this static tag).
   - **Step B:** Open `ads.txt`, uncomment line 2, and replace `pub-0000000000000000` with your `pub-XXXXXXXXXXXXXXXX`.
   - Commit & push, then request review in AdSense.
3. Once approved, create two **Display Ad** units (Responsive) in AdSense ("Game Bottom Banner" and "Results Modal Banner") and paste your Publisher ID + both Slot IDs into `js/launch-config.js`:
   ```js
   ADSENSE_CLIENT: "ca-pub-XXXXXXXXXXXXXXXX",
   ADSENSE_SLOT_GAME_BOTTOM: "1234567890",
   ADSENSE_SLOT_RESULTS: "0987654321",
   ```
4. Commit & push! Ads appear cleanly for free players and stay **100% hidden for Explodle Pro players**.
