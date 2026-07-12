# Phactory Beauty v1.0.0

**Compare. Learn. Shop.**

![Phactory Beauty preview](home-preview.png)

Phactory Beauty is a responsive, installable beauty and grooming product guide built by **Tech Phactory Solutions LLC**. This first release is a static, local-first Progressive Web App designed to work on GitHub Pages, iPhone, iPad, Android, and desktop browsers without exposing API keys.

## Included in this build

- Premium mobile-first interface with light and dark appearance modes
- Beauty, skincare, haircare, body care, fragrance, and men’s grooming categories
- Search, filters, sorting, quality rankings, and value rankings
- Side-by-side comparison for up to three products
- Product education with plain-language guides
- Favorites and shopping lists saved locally on the device
- Personalized recommendations based on shopping mode, budget, beginner preference, and fragrance sensitivity
- Product-detail pages with use instructions, cautions, sample scores, and retailer search links
- Camera-based barcode scanning where the browser supports `BarcodeDetector`
- Photo and manual-lookup fallbacks for unsupported devices
- Installable PWA manifest, offline app shell, app icons, and iPhone Home Screen support
- No API keys, passwords, analytics trackers, or private credentials

## Important MVP limitations

The included products, scores, ratings, and prices are clearly structured **sample catalog data**. Live retail prices, inventory, customer reviews, and universal UPC lookup require licensed retailer APIs, affiliate feeds, or a commercial product-data provider. The app does not diagnose skin or health conditions.

## Publish with GitHub Pages

1. Create a new public or private GitHub repository.
2. Upload **the contents of this folder**, not the ZIP itself.
3. Open the repository’s **Settings**.
4. Open **Pages** under Code and automation.
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)`, then save.
7. Wait for GitHub to provide the live Pages address.

All asset paths are relative, so the app works from a repository subdirectory such as `username.github.io/phactory-beauty/`.

## Install on iPhone or iPad

1. Open the live GitHub Pages site in Safari.
2. Tap the Share button.
3. Choose **Add to Home Screen**.
4. Confirm the name **Phactory Beauty**.

Camera access requires the secure HTTPS address provided by GitHub Pages. Camera permission must also be allowed in Safari settings.

## Local testing

Run:

```bash
npm test
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Project structure

- `index.html` — app shell and navigation
- `styles.css` — responsive premium interface
- `data.js` — sample product catalog and educational guides
- `app.js` — routing, comparison, lists, profile, search, scanner, and persistence
- `manifest.webmanifest` — installable PWA configuration
- `service-worker.js` — offline app-shell caching
- `icons/` — Home Screen and PWA icons
- `tests/validate.js` — structural validation and catalog integrity checks

## Suggested production upgrades

The next production phase should add a backend or approved data provider for real UPC lookup, live store prices, verified product ingredients, authenticated cloud sync, moderation-safe community reviews, price alerts, and an administration dashboard for maintaining rankings and educational content.

---

Designed by **Tech Phactory Solutions LLC**
