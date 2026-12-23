# SEO implementation report: upcharplus.com

Upchar PLUS Polyclinic & Diagnostic Centre, Mhasrul, Nashik. 23 December 2026.

**Status:** the changes are complete in the code and tested on a local copy. They are **not deployed**, so the live site is unchanged. No Google account was accessed. Search rankings cannot be promised.

**Fix first:** the booking form on the live site does not reach the clinic. See item 1 in section 2.

Related files: [keyword mapping](SEO_KEYWORD_MAPPING.md), [page metadata](SEO_PAGE_METADATA.md), [deployment checklist](SEO_DEPLOYMENT_CHECKLIST.md).

## 1. Existing SEO audit

The live site was checked with direct requests in December 2026.

| Check | Live site before | New build |
|---|---|---|
| Content in the page source | Empty page, filled in by JavaScript | Full content on all 46 pages |
| Title and description | Every URL sent the home page title | Unique for every indexed page |
| Unknown address | Status 200 (soft 404) | Status 404 |
| `/robots.txt`, `/sitemap.xml` | Returned the web page | Valid files |
| http and www addresses | No redirect | One 301 to `https://upcharplus.com` |
| Service pages | Old links showed a general page | 11 separate pages |
| Structured data | Clinic only, wrong PIN code (422004) | Clinic, pages, breadcrumbs, services, doctors (422003) |
| JavaScript | One 1.95 MB file | Split per page |

## 2. Issues discovered

1. **Critical: booking requests are lost.** `/api/health` on the live site returns a web page, which means the form service is not running. The booking form shows an error to visitors. The contact form uses the same missing service. The SEO work does not fix this, because it needs a hosting decision.
2. **Critical:** pages had no content or own title until JavaScript ran.
3. **High:** unknown addresses returned 200, there was no sitemap or robots file, and http, www and trailing-slash versions were duplicates.
4. **High:** no page existed for searches such as "sonography centre in Nashik" or "ECG test in Nashik".
5. **High:** no phone number was published (added on 24 December), and opening hours are still missing. Both matter for patients and for local search.
6. **Medium:** wrong PIN code in structured data, and "Center" and "Centre" were mixed.
7. **Medium:** phones downloaded full-size photos, and the home page loaded nine photos before they were needed.
8. **Medium:** the project data disagrees about whether some services are running (section 17).
9. **Privacy risk:** `data/*.json`, where bookings are stored, is tracked by git. The files are empty now. Untrack them before real patient data is stored.

## 3. Changes completed

- Every page is built as a complete HTML file, then becomes interactive in the browser. Design and animations are kept. On the first page load, content appears at once instead of fading in.
- Unique title, description, canonical address, Open Graph and Twitter tags per page.
- Real 404 page with links to main services.
- `sitemap.xml`, `robots.txt` and `.htaccess` are generated on every build, so they follow the pages automatically.
- Reusable parts for metadata, structured data, breadcrumbs and service links in `src/seo/` and `src/components/seo/`.
- Old diagnostic links, menus and cards now point to the matching service page, using real links.
- Optional analytics that stays off until an ID is set. It sends event names and page paths only, never form values or health information.
- The page behind an open window no longer scrolls on phones.
- WhatsApp chat on every page, with a message prefilled for each service. Until the forms are fixed, this is the working way to reach the clinic from the site.
- No package was added.

## 4. New pages created

`/locations/clinic-in-mhasrul-nashik` and, under `/services/`: `general-medicine`, `diabetes-care`, `hypertension`, `ultrasonography`, `x-ray`, `pathology-lab`, `ecg`, `2d-echocardiography`, `pulmonary-function-test`, `pharmacy`, `daycare`.

Each service page has its own explanation, reasons for the test or visit, preparation, questions, related services, doctor, address and booking button. The text uses the existing project data plus general medical explanations. **A doctor must review it before launch.** Pages for planned services say so.

## 5. Existing pages improved

- **Home:** the main heading now names the clinic type and place. The "Your Health. Our Priority" line looks the same.
- **Services, diagnostics, facilities:** cards link to the service pages.
- **Doctor profiles:** own metadata and structured data.
- **Health articles:** related service links. All 12 articles are marked as unreviewed drafts in the project, so they are kept out of search. No new articles were written.
- **All pages:** breadcrumb data, one main heading, corrected heading order and spacing.

## 6. Keyword mapping

See [SEO_KEYWORD_MAPPING.md](SEO_KEYWORD_MAPPING.md). Each search intent has one page.

## 7. Metadata implementation

See [SEO_PAGE_METADATA.md](SEO_PAGE_METADATA.md). 27 pages are indexed. 19 are not: 12 draft articles and 7 placeholder staff profiles. Tests fail if a title or description is repeated or has an unsuitable length.

## 8. Schema implementation

| Type | Where |
|---|---|
| `MedicalClinic` (`https://upcharplus.com/#clinic`), `WebSite`, `WebPage` | Every page |
| `BreadcrumbList` | Every page except home |
| `Service` | Services marked as available: general medicine, diabetes, hypertension, pathology, ECG, PFT |
| `Person` + `Physician` | Dr. Vinit Malgave, Dr. Sapana Malgave, Dr. Gayatri Mahale |
| `Person` | Other team members |

Left out because they are not confirmed: opening hours, coordinates, ratings, reviews, registration numbers, and the four hospital posts of Dr. Vinit Malgave that the project marks as unverified. The JSON was checked for valid syntax and content. Google's Rich Results Test needs the live site.

## 9. Sitemap status

Built and valid XML, with 27 addresses. Each returns 200, has a matching canonical and is indexable. Not submitted to Google.

## 10. Robots.txt status

Built. All pages may be crawled except `/api/`, and the file links to the sitemap. Pages kept out of search use `noindex`, which Google can only read if crawling is allowed.

## 11. Redirect status

55 old or alternative addresses redirect with 301. Tested in a local Apache server with every combination of http, https, www and trailing slash: each reaches its final address in **one** step, with the path and query kept. LiteSpeed reads the same rules, but the live host must be checked after deployment.

## 12. Performance results

Lighthouse, run on a local copy, 23 and 24 December 2026, before the WhatsApp button was added.

| Page | Device | Score | FCP | LCP | TBT | CLS | Page size |
|---|---|---|---|---|---|---|---|
| Home, old | Mobile | 45 | 4.3 s | 5.3 s | 1,380 ms | 0.022 | 725 KB |
| **Home, new** | Mobile | 55 | 1.9 s | 3.9 s | 6,360 ms* | 0 | 577 KB |
| Contact, old | Mobile | 46 | 4.3 s | 4.6 s | 1,760 ms | 0 | 699 KB |
| **Contact, new** | Mobile | 71 | 0.9 s | 2.8 s | 1,310 ms | 0 | 441 KB |
| **ECG page, new** | Mobile | 73 | 1.0 s | 3.2 s | 810 ms | 0 | 473 KB |
| **Location page, new** | Mobile | 74 | 1.0 s | 2.6 s | 1,080 ms | 0 | 410 KB |
| Home, old | Desktop | 64 | 1.1 s | 1.6 s | 610 ms | 0.001 | 725 KB |
| **Home, new** | Desktop | 70 | 0.5 s | 0.9 s | 850 ms* | 0.024 | 699 KB |
| **ECG page, new** | Desktop | 100 | 0.3 s | 0.7 s | 30 ms | 0.004 | 573 KB |

\* The test laptop was on battery and busy with other programs. During these runs it was 2 to 5 times slower than during others, which mainly affects TBT and the score. An earlier build of the new home page scored 67 on mobile with 560 ms TBT when the laptop was free. Treat TBT as unreliable and measure again with PageSpeed Insights after launch.

**Against the targets:**

- **CLS** (0.1 or less): met on every page tested.
- **LCP** (2.5 s or less): met on desktop. **Not yet met on mobile**, at 2.6 to 3.9 s on Lighthouse's simulated slow phone and network.
- **INP** (200 ms or less): not measured. It needs real visitors.

The remaining mobile cost is mostly the animation code on the home page. Reducing it further would mean removing some animations.

## 13. Accessibility improvements

- Larger touch areas for slider dots, clear text for "Read More" links, and corrected heading order.
- Every image has an `alt` attribute. Alt texts no longer present illustrative pictures as photos of the clinic.
- Lighthouse accessibility score: 100 on seven of the eight pages checked, and 96 on `/services`. SEO and best-practice scores: 100 on all eight.
- Not changed: the brand green (`#079B50`) on white has a contrast of 3.6 to 1, and small text needs 4.5 to 1. A darker green such as `#077E41` for small text would fix it. This is a brand decision.

## 14. Google Business Profile recommendations

Nothing was changed in the profile. Check that a profile exists before creating one, and never create a second.

| Item | Recommendation |
|---|---|
| Name | The real name on the signboard, without added keywords |
| Main category | "Medical clinic". Consider "Diagnostic center" if tests are the main business. |
| Additional categories | Only for running services: "Medical laboratory", "General practitioner", "Medical diagnostic imaging center", "Pharmacy" |
| Address | Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul-Peth Link Road, Mhasrul, Nashik 422003. Same as on the site. Check the map pin at the entrance. |
| Phone and hours | Phone: +91 93256 39461, as on the site. Add opening and holiday hours, and publish the same hours on the site. |
| Website link | `https://upcharplus.com/` |
| Appointment link | `https://upcharplus.com/contact-us`, only after the forms work |
| Services | Copy the names from the service pages. Leave out planned services. |
| Photos | Real photos of the entrance, signboard, reception, consultation room, equipment and doctors. No patients without written consent. No AI-made pictures. |
| Questions and updates | Answer common questions about timing, tests and preparation. Post holiday hours and new services. |

**Suggested description (for the owner to approve):**

> Upchar PLUS is a polyclinic and diagnostic centre in Mhasrul, Nashik, on Mhasrul-Peth Link Road. We offer physician consultations, diabetes and blood pressure care, laboratory investigations, ECG and pulmonary function testing. Dr. Vinit Malgave, MD (Medicine), leads our medical team. Please contact us to confirm timings and test availability before you visit.

**Asking for reviews:**

1. After the visit, invite **every** patient in the same way, for example with a QR code at reception.
2. Use neutral words: "If you wish, you can share your experience on Google."
3. Do not offer rewards, ask only happy patients, write reviews for patients or use a shared clinic device.
4. Reply politely to all reviews. Never confirm that the person is a patient or mention health details.

## 15. Search Console setup

1. Open [Search Console](https://search.google.com/search-console) with the clinic's own Google account.
2. Add a **Domain** property for `upcharplus.com` and add the TXT record it gives you at the domain provider. This covers http, https and www.
3. After deployment, submit `https://upcharplus.com/sitemap.xml` under Sitemaps.
4. Use URL Inspection to request indexing for the home page, the location page and the main service pages.
5. Check Pages, Core Web Vitals and Performance every week at first.

**Bing:** sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters) and import the site from Search Console.

**Analytics:** create a GA4 property or a Tag Manager container. Set **one** of `VITE_GA_MEASUREMENT_ID` or `VITE_GTM_ID`, then rebuild. The events are `page_view`, `service_page_view`, `doctor_profile_view`, `appointment_form_start`, `appointment_submit`, `phone_click`, `whatsapp_click` and `directions_click`. With Tag Manager, add the GA4 tag inside the container, and do not add triggers that read form fields. Get advice on a consent notice under India's data protection law, because visits to health pages can be sensitive.

## 16. Remaining manual tasks

1. Get the booking and contact forms working, then deploy with the [checklist](SEO_DEPLOYMENT_CHECKLIST.md).
2. Have a doctor review the service pages, then the draft articles.
3. Set up Search Console, Bing and analytics.
4. Update the Google Business Profile.
5. Replace illustrative pictures with real clinic photos. The current pictures appear to be computer-made, so their files were not given clinic keywords.
6. Get listed with the same name, address and phone on Practo, Justdial and other real directories.
7. Test on real phones. Testing so far used Chrome only.
8. Later: separate addresses for Marathi and Hindi pages.

Possible clean-up, left alone: unused pictures in `public/assets/aistudio` (about 3.5 MB), and the packages `@google/genai` and `motion`, which appear unused.

## 17. Items that need confirmation from the clinic owner

| Item | Current state |
|---|---|
| Phone number | +91 93256 39461 was supplied as the WhatsApp number and is also shown for calls. Confirm that it takes calls. |
| Opening hours | "To be announced" |
| Sonography (USG) | Conflicting: "available" on the home page data, "pending approval" elsewhere. Also confirm PCPNDT registration. |
| X-ray, 2D echo, pharmacy, day-care | Marked planned or awaiting approval. Confirm whether each is running. |
| Dr. Vinit Malgave's four hospital posts | Shown on the public profile, but marked unverified |
| Profiles of Dr. Sapana Malgave, Dr. Lalit Mahale and Dr. Gayatri Mahale | Show a "pending" notice. Confirm qualifications and roles. |
| Doctors' registration numbers | Missing |
| Health package contents and prices | Confirm |
| Location page directions | Confirm the wording about north Nashik and the link road |
| Map position, parking, landmarks, payment methods, social media links | Missing |
| Copyright year in the footer | Shows 2025 |

## Test results

| Test | Result |
|---|---|
| Unit tests and type check | 105 of 105 passed, no type errors |
| Page status, canonical and `noindex` (46 pages) | All correct |
| Redirects (55, every http, https, www and slash combination) | All correct, one step |
| 404 for unknown addresses and missing files | Correct |
| Chrome on mobile and desktop size, 47 pages, 94 views | No script errors, broken images, missing alt texts, broken links or sideways scrolling |
| Menu navigation, Back, Forward, refresh, old links | Passed |
| Marathi: switching and staying after refresh | Passed |
| Booking window opens from a service page, locks the background and closes | Passed. A real submission was not sent. |
| Node.js production server (`npm start`) | Same pages, redirects and 404s |
| Social previews | Tags and picture checked. Test in WhatsApp and Facebook after launch. |
