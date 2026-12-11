/**
 * EXPLODLE — Launch & Monetization Configuration
 * ============================================================================
 * Edit ONLY this file (plus ads.txt & CNAME) when you plug in your live IDs!
 * Once you save and push to GitHub, GitHub Pages updates your live site.
 */

window.EXPLODLE_LAUNCH = {
  // 1. YOUR LIVE SITE URL (used in Share cards & links)
  // Update to "https://explodle.com" once your custom domain is connected.
  SITE_URL: "https://explodle.com",

  // 2. GOOGLE ANALYTICS 4 (GA4)
  // Paste your Measurement ID from https://analytics.google.com (looks like "G-XXXXXXXXXX").
  // Leave blank "" until you create your GA4 property.
  GA4_MEASUREMENT_ID: "",

  // 3. GOOGLE ADSENSE
  // Paste your Publisher ID ("ca-pub-XXXXXXXXXXXXXXXX") and Ad Slot IDs once approved.
  // While blank "", placeholder ad boxes stay neatly hidden from players.
  ADSENSE_CLIENT: "",
  ADSENSE_SLOT_GAME_BOTTOM: "",
  ADSENSE_SLOT_RESULTS: "",

  // 4. EXPLODLE PRO ($3.99 ONE-TIME PAYMENT)
  // Paste your Lemon Squeezy Checkout URL or Stripe Payment Link here.
  PRO_CHECKOUT_URL: "",

  // Post-purchase redirect unlock token:
  // In Lemon Squeezy or Stripe, set your "Confirmation / Redirect URL" to:
  //   https://explodle.com/?pro_unlock=REPLACE_WITH_YOUR_SECRET_CODE
  // and put that exact same secret code here so paying players unlock automatically.
  PRO_UNLOCK_PARAM_VALUE: "",

  // Optional: Set to true if you turn on License Keys in Lemon Squeezy.
  // Players can then restore Explodle Pro on any device by entering their emailed license key!
  ENABLE_LEMON_SQUEEZY_LICENSE_RESTORE: true,
  // Paste your Lemon Squeezy Product ID (numeric string) so only Explodle Pro keys validate:
  LEMON_SQUEEZY_PRODUCT_ID: ""
};
