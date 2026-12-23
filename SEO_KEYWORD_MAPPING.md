# Keyword mapping

One search intent has one page. Before adding a page, check that its intent is not already in this table.

Search volumes are not included. They need Google Keyword Planner or Search Console data, and no account access was available. The priority column is a judgement based on the clinic's services.

## Service and local pages

| Page | Primary keyword | Supporting keywords | Intent | Priority |
|---|---|---|---|---|
| `/` | clinic in Nashik | polyclinic in Nashik, Upchar PLUS, multispeciality clinic Mhasrul | Find a clinic, brand | High |
| `/locations/clinic-in-mhasrul-nashik` | clinic in Mhasrul | clinic near Mhasrul-Peth Link Road, Upchar PLUS address, directions | Local, visit | High |
| `/services/general-medicine` | general physician in Nashik | MD medicine doctor in Nashik, physician in Mhasrul, fever doctor | Book a doctor | High |
| `/services/diabetes-care` | diabetes doctor in Nashik | diabetes specialist Nashik, sugar doctor, HbA1c review | Book a doctor | High |
| `/services/hypertension` | high blood pressure doctor in Nashik | hypertension treatment Nashik, BP check-up | Book a doctor | High |
| `/diagnostics` | diagnostic centre in Nashik | diagnostic centre in Mhasrul, medical tests Nashik | Compare tests | High |
| `/services/ultrasonography` | sonography centre in Nashik | USG in Mhasrul, abdominal sonography, ultrasound near me | Book a test | High* |
| `/services/pathology-lab` | pathology lab in Nashik | blood test in Mhasrul, CBC, thyroid test, HbA1c test | Book a test | High |
| `/services/x-ray` | X-ray centre in Nashik | chest X-ray Nashik, X-ray in Mhasrul | Book a test | Medium* |
| `/services/ecg` | ECG test in Nashik | ECG in Mhasrul, heart rhythm test | Book a test | Medium |
| `/services/2d-echocardiography` | 2D echo in Nashik | echocardiography Nashik, heart ultrasound | Book a test | Medium* |
| `/services/pulmonary-function-test` | PFT test in Nashik | spirometry Nashik, lung function test, asthma test | Book a test | Medium |
| `/health-checkup-packages` | health check-up packages in Nashik | full body check-up Nashik, senior citizen check-up | Compare packages | High |
| `/services/pharmacy` | pharmacy in Mhasrul | medical store in Mhasrul | Local | Low* |
| `/services/daycare` | medical day-care in Nashik | day-care observation clinic | Informational | Low* |

\* The project data marks this service as planned or awaiting approval. Do not promote the page until the clinic confirms the service is running.

## Other pages

| Page | Primary keyword | Intent |
|---|---|---|
| `/about-us` | about Upchar PLUS | Brand, trust |
| `/services` | medical services in Nashik | Overview that leads to the service pages |
| `/facilities` | clinic facilities in Mhasrul | Trust |
| `/our-team` | doctors at Upchar PLUS | Find a doctor |
| `/our-team/vinit-malgave` | Dr. Vinit Malgave | Doctor's name, "MD Medicine physician in Nashik" |
| `/our-team/sapana-malgave` | Dr. Sapana Malgave | Doctor's name |
| `/our-team/lalit-mahale` | Dr. Lalit Mahale | Doctor's name |
| `/our-team/gayatri` | Dr. Gayatri Mahale | Doctor's name |
| `/patient-information` | how to prepare for a clinic visit | Plan a visit |
| `/faqs` | Upchar PLUS appointment and test questions | Questions |
| `/contact-us` | Upchar PLUS contact, appointment | Contact |
| `/health-awareness` | health awareness articles | Informational |

## Pages that could compete with each other

| Pair | How they are separated |
|---|---|
| `/` and `/locations/clinic-in-mhasrul-nashik` | The home page targets Nashik and the brand. The location page targets Mhasrul, address and directions. |
| `/services` and `/diagnostics` | `/services` covers everything. `/diagnostics` targets "diagnostic centre" only. |
| `/services/general-medicine` and Dr. Vinit's profile | The service page targets the type of doctor. The profile targets the doctor's name. |
| `/services/diabetes-care` and the diabetes article | The article explains diabetes, is a draft and is not indexed. |

## Not created on purpose

- **Pages for other areas** (Panchavati, Nashik Road, Gangapur Road and so on). The clinic has one location. Near-identical area pages are doorway pages, which Google penalises.
- **"Best doctor" or "No. 1 clinic" pages.** These claims cannot be proven and conflict with medical advertising rules.
- **Pages for services not in the project data.**

## Marathi and Hindi searches

The site has Marathi and Hindi text, but all three languages share one URL, so Google indexes English only. Ranking for searches such as "नाशिक मधील सोनोग्राफी सेंटर" needs separate addresses (for example `/mr/services/ultrasonography`) with `hreflang` tags. This is a sensible next project once the clinic has checked the translations.
