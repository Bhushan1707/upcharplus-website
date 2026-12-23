# SEO deployment checklist

Nothing has been deployed. Work through the parts in order.

## 1. Before deployment

- [ ] **Fix the booking and contact forms.** On the live host `/api/health` returns a web page instead of the form service, so requests from visitors do not reach the clinic. The host serves static files only. Choose one:
  - run `server.ts` on a host that supports Node.js 24 and send `/api/` to it, or
  - connect both forms to a form or booking service. This needs a code change.
- [ ] The clinic owner confirms the items in section 17 of `SEO_IMPLEMENTATION_REPORT.md`.
- [ ] A doctor reviews the new text in `src/seo/serviceLandingContent.ts`.
- [ ] Set the known values in `.env` (see `.env.example`): working hours and map link. The phone and WhatsApp number is already set in `src/config/contactConfig.ts`. The values are built into the pages, so rebuild after any change.
- [ ] Make sure patient records in `data/*.json` are never committed to git or uploaded to the public folder.

## 2. Build

Use Node.js 24.

```bash
npm install
npm run lint
npm test
npm run build
```

The last line should read `Prerendered 46 pages, 27 in the sitemap, 55 redirects.`

## 3. Upload to the current LiteSpeed host

- [ ] Back up the current site, **including its `.htaccess`**. If that file holds rules added by the host (PHP version, cache, SSL), copy them into `scripts/htaccess.template` and rebuild.
- [ ] Upload everything inside `dist/` to the web root. Include the hidden `.htaccess` file and the `_pages` folder.
- [ ] Upload the new `assets` before the HTML files. Keep the old `assets` for a few days for visitors with an open page.
- [ ] Clear the LiteSpeed and CDN caches.
- [ ] In the hosting panel, check that the SSL certificate covers both `upcharplus.com` and `www.upcharplus.com`.

On a Node.js host, run `NODE_ENV=production npm start` instead. The server uses the same redirects and 404 rules. The proxy in front of it must handle HTTPS and the www redirect.

## 4. Check the live site

```bash
curl -sI http://www.upcharplus.com/about        # 301, Location: https://upcharplus.com/about-us
curl -sI https://www.upcharplus.com/services    # 301, Location: https://upcharplus.com/services
curl -sI https://upcharplus.com/services/ecg    # 200
curl -sI https://upcharplus.com/services/ecg/   # 301 to the address without the slash
curl -sI https://upcharplus.com/no-such-page    # 404
curl -s  https://upcharplus.com/robots.txt      # plain text with a Sitemap line
curl -s  https://upcharplus.com/sitemap.xml     # XML with 27 addresses
curl -s  https://upcharplus.com/services/ecg | grep -o '<title>.*</title>'
```

- [ ] If a redirect loops, the host is not telling Apache rules that the request is HTTPS. Remove the `HTTPS` block in part 3 of the template and use the host's "Force HTTPS" switch.
- [ ] Send a test booking and a test enquiry, and confirm that the clinic receives both.
- [ ] Tap the WhatsApp button on a phone with WhatsApp installed and check the number, the message and that it can be edited.
- [ ] Open the site on a real iPhone and a real Android phone. Open and scroll the booking window.
- [ ] Test `/`, one service page and one doctor page in Google's [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema validator](https://validator.schema.org/).
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) for `/` and `/services/general-medicine`.
- [ ] Share the home page link in WhatsApp and check the preview.

## 5. Search Console and analytics

Follow sections 14 and 15 of `SEO_IMPLEMENTATION_REPORT.md`.

## 6. After launch

| When | What to do |
|---|---|
| Day 1 | Submit the sitemap and request indexing for the home page, location page and top service pages |
| Week 1 | Search Console: check Pages, "Not found (404)" and redirect errors |
| Week 4 | Check which searches show the site. Adjust titles with many views and few clicks |
| Monthly | Update opening hours, services and doctors on the site and in Google Business Profile together |

## Rollback

Restore the backup from part 3, including its `.htaccess`, and clear the cache.
