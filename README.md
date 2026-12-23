# SR GROUPS4U Frontend

A responsive HTML5, CSS3 and vanilla JavaScript implementation of the approved SR GROUPS4U website. The navy-and-gold homepage composition is preserved, with fourteen connected pages, twelve original property photographs, category filtering, accessible lightboxes and backend-ready enquiry forms.

## Run locally

Serve this directory with any static web server:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/index.html`. No package installation, framework or build step is required.

## Pages

- `index.html` — approved homepage composition plus About, Facilities, Tariff Preview and Why Choose Us sections
- `about.html` — company introduction, verified business overview, values and commitment
- `business.html` — SR Guest House as the only displayed verified business
- `guest-house.html` — property introduction, original-photo gallery, facilities, amenities, location and contacts
- `rooms.html` — actual Queen and Twin arrangements, room amenities and bathroom facilities
- `tariff.html` — approved Queen/Twin rates, additional charges, timings and terms
- `gallery.html` — all twelve original photographs with category filters and keyboard-operable lightbox
- `booking.html` — room selection, validated booking enquiry, process, terms and contact support
- `contact.html` — separate Ramesh/Office contacts, email, WhatsApp, location and validated contact form
- `login.html`, `register.html` — explicitly labelled authentication integration shells
- `dashboard.html`, `admin-dashboard.html` — integration shells without fabricated account or operational data
- `404.html` — branded error explanation, navigation and contact support

Every page has at least four meaningful content sections; the shared header and footer are not counted.

## Organisation

- `css/style.css` — brand tokens and primary desktop components
- `css/components.css` — expanded content, gallery, contact and integration-state components
- `css/responsive.css` — desktop, tablet and mobile adaptations
- `css/animations.css` — motion and reduced-motion treatment
- `js/config.js` — contact details and configurable backend endpoints
- `js/navigation.js` — sticky header and accessible mobile navigation
- `js/validation.js` — shared booking/contact validation
- `js/whatsapp.js` — reusable two-recipient WhatsApp selector, contextual messages, floating contact and separate email-submit event
- `js/booking.js` — validated WhatsApp handoff plus booking email JSON submission, timeout and honest acknowledgements
- `js/enquiry.js` — validated contact WhatsApp handoff plus general/business/customer email JSON submission
- `js/main.js` — gallery filters, homepage gallery, dialogs, lightbox, room preselection and auth-shell notices
- `js/animations.js` — homepage GSAP motion, AOS and Lenis; homepage-only animation is guarded on inner pages
- `assets/` — local logo, original-photo derivatives, fonts and locally hosted libraries

## Contact configuration

`js/config.js` is the central editable source for:

- Ramesh: `+91 98401 08472`, `tel:+919840108472`, `https://wa.me/919840108472`
- Office: `+91 93846 76700`, `tel:+919384676700`, `https://wa.me/919384676700`
- Email: `ramesh_royal79@yahoo.com`

The header, footer, mobile menu, Guest House page, Booking page and Contact page display the two telephone contacts separately. Direct Email Us buttons retain their normal email action. Every WhatsApp and enquiry CTA opens the shared two-recipient selector instead of assuming a recipient. A direct `mailto:` link is not used as a substitute for backend form notifications.

## Two-option WhatsApp enquiry flow

`js/whatsapp.js` exposes the reusable `window.SRWhatsApp.open(...)` function and supplies the same premium selection modal and floating contact button on every page.

- **Contact Ramesh:** `https://wa.me/919840108472`
- **Office WhatsApp:** `https://wa.me/919384676700`

Each recipient link contains an encoded message appropriate to the current page or CTA. Booking/contact forms include all supplied customer fields. Queen/Twin CTAs include the selected room. Messages identify the enquiry type and source page. WhatsApp opens in a new tab with the message ready for customer review; the website never sends a WhatsApp message automatically.

The floating button hides while mobile navigation is open and temporarily yields if it would overlap a visible form control, button or link. The modal is responsive and uses the existing native dialog/accessibility behaviour.

For a validated booking or contact form, the modal also contains **Submit by Email Instead**. That distinct action dispatches `sr:email-submit` to the originating form. Choosing WhatsApp does not call the email API, and choosing email does not open WhatsApp.

## Booking enquiry backend contract

After validation, **Check Availability** opens the two-recipient WhatsApp selector. Only a separate **Submit by Email Instead** selection sends booking JSON to:

```text
POST /api/guest-house/enquiry
```

Payload fields:

```text
fullName, mobile, email, checkIn, checkOut, guests,
roomType, rooms, requirements, enquiryType, submittedAt
```

`enquiryType` is `guest-house-availability`. Room links may preselect `AC Deluxe Queen Room` or `AC Deluxe Twin Room`. No backend request is sent when the visitor opens the selector or chooses a WhatsApp recipient; the email request occurs only after the separate email action is selected.

A successful JSON response may include `reference` or `enquiryId`. The acknowledgement appears only after a successful HTTP response. It explicitly states that no reservation was made automatically. Network errors, non-2xx responses and timeouts produce a failure notice and do not reset the form into a false success.

## Contact and business enquiry backend contract

After validation, **Continue Enquiry** opens the same two-recipient selector. Only **Submit by Email Instead** sends contact JSON to:

```text
POST /api/contact/enquiry
```

Payload fields:

```text
fullName, mobile, email, enquiryType, message, sourcePage, submittedAt
```

Supported enquiry types:

```text
general-contact, guest-house-enquiry, room-availability,
business-enquiry, customer-contact-request
```

`contact.html?enquiry=business#enquiry-form` preselects the business enquiry type. `/api/booking/enquiry` is also available in the central endpoint configuration if the backend developer chooses to split booking and guest-house routes later.

## Backend responsibilities

The frontend integration is prepared, but the following services are not operational until the backend is connected and tested:

1. Validate all submitted fields again on the server.
2. Send the appropriate email automatically to `ramesh_royal79@yahoo.com` after a successful email-enquiry submission.
3. Include the customer details, enquiry type, applicable stay details, message and submission timestamp in the email notification.
4. Store enquiries if database integration is available.
5. Prevent duplicate submissions and spam, and apply appropriate rate limiting and CSRF/origin protections.
6. Return suitable HTTP status codes and an optional `reference` or `enquiryId` in successful JSON responses.
7. Keep SMTP passwords, email API keys and all other secrets on the server only.

No backend notification is triggered by opening a form, typing into it or opening the WhatsApp selector. The WhatsApp path prepares a message for customer review and requires the customer to send it in WhatsApp. Real backend email delivery was not claimed or tested in this static frontend; mocked API responses verified only the frontend acknowledgements and failure handling.

## Authentication and dashboards

Login, registration and dashboard pages are clearly labelled integration shells. They do not send or store credentials and do not display fabricated bookings, customers, revenue or administrative metrics. Connect secure authentication, server-side password handling, authenticated data endpoints and account recovery before enabling those functions in production.

## Original image manifest

All twelve newly supplied full-resolution photographs are included. Each has a descriptive full WebP derivative (maximum side 1,800 pixels) and a smaller display thumbnail (maximum side 900 pixels). Landscape images use professional `object-fit: cover` crops; portrait originals use `object-fit: contain` within consistent content boxes so they are not stretched or cut off. Split sections use content-driven 4:3 image containers rather than portrait-height empty columns. The lightbox opens the complete derivative.

| Supplied file | Descriptive WebP name | Gallery category |
| --- | --- | --- |
| `image(2).png` | `sr-guest-house-entrance.webp` | Exterior |
| `image(3).png` | `deluxe-queen-room.webp` | Bedrooms |
| `image(4).png` | `sr-guest-house-signage.webp` | Exterior |
| `image(5).png` | `reception-office.webp` | Other Property Images |
| `image(6).png` | `sr-guest-house-exterior.webp` | Exterior |
| `image(7).png` | `deluxe-twin-room.webp` | Bedrooms |
| `image(8).png` | `deluxe-queen-room-side-view.webp` | Bedrooms |
| `image(9).png` | `deluxe-twin-room-bedding.webp` | Bedrooms |
| `image(10).png` | `attached-bathroom.webp` | Bathrooms |
| `image(11).png` | `lift-and-corridor.webp` | Facilities |
| `image(12).png` | `interior-corridor.webp` | Facilities |
| `image(13).png` | `power-backup-generator.webp` | Facilities |

The original transparent SR GROUPS4U logo is preserved without recolouring or redraw. No stock photograph, AI-generated property image or temporary screenshot crop remains in the rendered website. GSAP, ScrollTrigger, AOS, Lenis, Lucide and the Manrope/Playfair Display fonts are hosted locally; no runtime third-party CDN request is required.

## Approved tariff retained

- AC Deluxe Queen Room, one queen bed, one guest: ₹1,600/day
- AC Deluxe Queen Room, one queen bed, two guests: ₹2,000/day
- AC Deluxe Twin Room, two single beds, two guests: ₹2,000/day
- Extra person: ₹400/day
- GST: 5% extra
- Check-in: 11 PM; check-out: 10 AM

## Verification completed

- Fourteen HTML pages checked at **1,440, 1,280, 768, 390 and 360 pixels**: seventy rendered page/viewport combinations
- Every page contains at least four content sections; no duplicate IDs or empty unlabelled buttons
- No missing local assets, broken images, placeholder links or page-level horizontal overflow
- Seventy full-page screenshots generated across the five required widths and visually reviewed in website-wide contact sheets
- Split-section portrait layouts corrected; reception, signage and bathroom photographs remain fully visible without oversized blank columns
- Gallery rows balanced: six Guest House photographs form two even rows, four bedroom photographs form a 2×2 grid on desktop, and single-image categories remain centered
- All twelve unique original photographs verified in the gallery across five categories
- Homepage gallery buttons and arrow-key navigation exercised
- Gallery filtering, all-image restoration, lightbox opening, next/keyboard navigation, Escape close and single-image disabled controls exercised
- Mobile menu open and Escape close exercised
- All fourteen pages verified to load the shared selector, floating contact and correct Ramesh/Office WhatsApp URLs
- Forty-four WhatsApp/email interaction checks passed, including complete booking/contact message details, page context, recipient separation and modal geometry at all five widths
- Choosing WhatsApp verified not to call the backend; separate mocked booking email success (`EMAIL-TEST-001`) and contact email success (`EMAIL-TEST-002`) verified
- Earlier booking failure handling, form validation, gallery and navigation checks retained
- Eighty-four floating-button samples at 390/360 pixels and multiple scroll positions produced zero overlaps with page controls
- Final rendered sweep: zero console errors, zero console warnings, zero HTTP errors and zero broken images

The remaining production dependencies are the real enquiry endpoints, server-side validation, backend email delivery, spam/duplicate protection, authentication and live dashboard data. WhatsApp messages open for customer review and are sent only through the customer’s own WhatsApp action.
