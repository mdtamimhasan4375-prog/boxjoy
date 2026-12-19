# BoxJoy — Subscription Box Service

BoxJoy is a complete, original subscription box storefront: 24 curated boxes across
snacks, beauty, coffee & tea, books, fitness, pet, kids and home & self-care.

## Pages
- `index.html` — hero, how it works, featured boxes, category tiles, past-box showcase, plan pricing, reviews
- `boxes.html` — full catalogue with search, category/frequency/price filters, sorting, wishlist and compare (up to 3)
- `box.html?id=…` — box detail with contents, past boxes, monthly/3/6/12-month plan selector with per-box price math, add-ons, reviews and FAQ
- `quiz.html` — 5-question Box Finder with scored recommendations
- `build.html` — build-your-own box: 18 items, 10-slot capacity meter, running total, 10% bundle saving on 8+ items, save designs
- `gift.html` — gift subscription flow with recipient, duration, reveal date and live message-card preview
- `checkout.html` — plan summary, promo codes (JOY20, FIRSTBOX, GIFT15), JoyPoints redemption, shipping speeds, tax and order placement
- `login.html` / `signup.html` / `forgot.html` — local accounts; passwords stored only as a salted SHA-256 hash in the browser
- `dashboard.html` — subscriptions with skip/pause/cancel/resume, delivery timeline, orders, wishlist, saved custom boxes, JoyPoints, settings
- `about.html`, `contact.html`, `faq.html` — company story, validated contact form, searchable FAQ

## Tech
Static HTML/CSS/JS, no build step, GitHub Pages compatible. All state (accounts,
wishlist, compare, subscriptions, orders, custom boxes, JoyPoints, theme) persists
in `localStorage`. Dark/light theme toggle and phone-responsive layout throughout.

## Images
Real photography from Pexels under the Pexels License, downloaded into `images/`
(no hotlinks). See `images/SOURCES.md` for every file, source URL and license.
