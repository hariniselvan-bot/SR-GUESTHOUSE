# SR GUEST HOUSE Frontend

The existing SR GUEST HOUSE website, preserved as a responsive HTML5, CSS3 and vanilla JavaScript project with its navy-and-gold identity, original branding and static-site architecture. This source is exclusive to the Guest House and does not contain the separate SR GENTS PG website.

## Run locally

Serve this directory with any static web server:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/index.html`. No package installation, framework or build step is required.

## Pages and navigation

The primary navigation contains exactly six direct links: **Home, About Us, Rooms, Room Tariff, Gallery and Contact**. Rooms and Room Tariff are independent pages, and there are no navigation dropdowns.

- `index.html` — existing homepage composition, assigned building photograph and four-image room carousel
- `about.html` — retained company content with the assigned Our Commitment building visual
- `rooms.html` — retained Queen/Twin categories, descriptions, capacities, facilities and prices
- `room-tariff.html` — the supplied official tariff image, larger original view and byte-identical download
- `gallery.html` — fifteen natural-ratio photographs in five categories with responsive masonry, filters and original-file lightboxes
- `contact.html` — four-field enquiry validation followed by manual WhatsApp or telephone actions
- `booking.html` — existing validated availability-enquiry shell and room preselection
- `login.html`, `register.html` — authentication integration shells that do not send or store credentials
- `dashboard.html`, `admin-dashboard.html` — integration shells without fabricated account or operational data
- `404.html` — branded error page, navigation and contact support

The obsolete `business.html`, `guest-house.html` and `tariff.html` pages are not part of this version.

## Organisation

- `css/style.css` — existing brand tokens and primary desktop components
- `css/components.css` — existing content, gallery, contact and integration-state components
- `css/responsive.css` — existing responsive adaptations
- `css/animations.css` — existing motion and reduced-motion treatment
- `css/guest-house-updates.css` — targeted building, gallery, lightbox, tariff and Contact refinements
- `js/config.js` — verified telephone contacts, official Guest House email and configurable backend endpoints
- `js/navigation.js` — sticky header and accessible mobile navigation
- `js/validation.js` — shared booking/contact validation
- `js/whatsapp.js` — two-recipient WhatsApp review dialog and contextual messages
- `js/booking.js` — booking enquiry validation and optional backend email handoff
- `js/enquiry.js` — minimal Contact preparation flow and configurable enquiry submission for other forms
- `js/main.js` — homepage carousel, gallery orientation detection and filtering, original-file lightboxes, dialogs and authentication-shell notices
- `js/animations.js` — GSAP/ScrollTrigger entrances, one AOS initialisation and one Lenis instance
- `assets/image-manifest.json` — source dimensions, original/viewing paths, SHA-256 hashes and exact-original status

GSAP, ScrollTrigger, AOS, Lenis, Lucide and the existing fonts are hosted locally. The rendered website does not require a third-party CDN.

## Assigned image mapping

| Supplied file | Native dimensions | Assigned use |
| --- | ---: | --- |
| `image(33).png` | 3087×3804 | Homepage SR GROUPS4U visual, About Our Commitment, first Exterior Gallery item |
| `image(34).png` | 853×1280 | Homepage third room photograph |
| `image(35).png` | 1280×853 | Homepage fourth room photograph |
| `image(36).png` | 1106×1422 | Official Room Tariff document only |
| `image(37).png` | 853×1280 | Double Bedroom 1 |
| `image(38).png` | 1280×853 | Double Bedroom 2 |
| `image(39).png` | 5760×3840 | Double Bedroom 3 |
| `image(40).png` | 1280×853 | Single Bedroom 1 |
| `image(41).png` | 5760×3840 | Single Bedroom 2 |
| `image(42).png` | 5760×3840 | Single Bedroom 3 |
| `image(43).png` | 853×1280 | Additional Bathroom photograph |

The first two homepage room photographs remain the existing Queen and Twin images. The Exterior Gallery retains its three earlier photographs after the new full-building image. Bathrooms retain the earlier photograph and add Image 11. Facilities remain unchanged. Other Property Images and the reception-office asset were removed.

### Image quality and originals

- New photographic PNG originals and the official tariff PNG are retained byte-for-byte.
- Responsive WebP display derivatives are generated once from the supplied sources, with a maximum full-display side of 2,400 pixels and a thumbnail maximum side of 900 pixels.
- No derivative is upscaled beyond its source. Native dimensions, `srcset`, `sizes`, aspect-ratio preservation and below-the-fold lazy loading are used.
- Gallery lightboxes request the original PNG for new uploads or an original-resolution JPEG viewing copy for earlier supplied photographs.
- Only new bedroom Images 7, 9 and 10 are 5760×3840. The 3087×3804 building and the other smaller uploads are not represented as genuine 4K and are never artificially enlarged.
- Portrait images are contained rather than stretched; important building and interior details are preserved.
- Browser decoding may downsample a large displayed image for memory reasons; the delivered original files are verified separately by URL and SHA-256.

### Natural-ratio gallery presentation

- Every gallery card follows its photograph's intrinsic aspect ratio: portrait photographs use portrait cards, landscape photographs use landscape cards and square photographs would use square cards. No photograph is cropped, zoomed, stretched or forced into a fixed-height landscape container.
- Desktop masonry uses three columns for the four-item Exterior category, two columns for Bathrooms and mixed portrait/landscape sets, and a balanced three-column adaptive grid for all-landscape three-item sets. Tablet uses two columns and mobile uses one.
- Images render at `width: 100%`, `height: auto` and `object-fit: contain`; their cards end at the actual image plus caption height, without beige side panels or oversized empty image boxes.
- Navy captions remain in normal document flow beneath the photographs. Borders, 12-pixel corners, spacing and the subtle non-zooming hover treatment are consistent across all five categories.
- The full-building photograph remains complete from rooftop to surroundings. Lightboxes continue to open the unchanged original files.

## Official Room Tariff

`room-tariff.html` displays only `assets/tariff/SR-Guest-House-Official-Room-Tariff.png`, exactly as supplied. It does not recreate or alter the document's wording, prices, charges, timings or terms. The lightbox has disabled previous/next controls because there is only one document. **Open Original Image** and **Download Room Tariff** use the same byte-identical source.

## Contact configuration and behaviour

`js/config.js` retains the existing verified contacts:

- Ramesh: `+91 98401 08472`, `tel:+919840108472`, `https://wa.me/919840108472`
- Office: `+91 93846 76700`, `tel:+919384676700`, `https://wa.me/919384676700`
- Official email and Guest House enquiry recipient: `srguesthouse2025@gmail.com`
- Direct footer and booking email actions: `mailto:srguesthouse2025@gmail.com`

The minimal Contact form contains exactly:

1. Full Name
2. Mobile Number
3. Email Address
4. Reason for Calling / Your Enquiry

**Submit Enquiry** validates all four fields and reveals **Continue Enquiry on WhatsApp** and **Call Us Instead**. Editing the form hides stale prepared actions. WhatsApp includes the entered details and opens a recipient-selection dialog for customer review and manual sending. No message or backend notification is triggered by typing, validation or opening the WhatsApp dialog. The minimal Contact flow does not claim that an email or WhatsApp message has been delivered.

## Optional backend integration

Configurable endpoints remain in `js/config.js`:

```text
POST /api/contact/enquiry
POST /api/guest-house/enquiry
POST /api/booking/enquiry
```

Booking and other backend-enabled enquiry payloads include `recipientEmail: "srguesthouse2025@gmail.com"`. The backend must enforce that approved Guest House recipient on the server rather than accepting arbitrary recipient changes from a client. Direct `mailto:` links only open the visitor's email application; they do not confirm delivery and are not a substitute for backend enquiry notifications.

A backend developer must implement server-side validation, connect the real notification service and test it before backend email delivery is enabled or claimed. SMTP passwords, email API keys and other secrets belong only on the server, never in frontend JavaScript. Successful acknowledgements must depend on a successful server response; network failures and timeouts must remain explicit failures.

Booking enquiries never automatically confirm a reservation. Authentication and dashboard functions require secure server-side authentication, password handling, authorised data endpoints and account recovery before production use.

## Motion and accessibility

The site retains subtle GSAP/ScrollTrigger entrances, AOS reveals and Lenis smooth wheel scrolling without heavy animation loops or conflicting initialisation. Native mobile touch behaviour is preserved. Dialogs support close controls, backdrop dismissal and Escape; lightboxes support previous/next controls and arrow keys. Reduced-motion visitors bypass scripted GSAP, AOS and Lenis initialisation while retaining readable, usable content.

## Verification completed

- **2,529/2,529 static checks passed**, covering page structure, direct navigation, internal links and anchors, local assets, responsive-image metadata and dimensions, gallery order, original/viewing-file hashes, tariff integrity, Contact requirements, official email links, enquiry recipient configuration and JavaScript syntax.
- Twelve pages checked at **1,440, 1,280, 768, 390 and 360 pixels**: **60/60 rendered page/viewport checks passed** with no broken images, horizontal overflow, console errors or HTTP errors. Gallery assertions also confirmed the expected masonry/adaptive column counts, orientation detection, natural image ratios, `object-fit: contain`, exact image-plus-caption card heights, static non-overlapping captions and complete full-building presentation.
- **19/19 browser interaction suites passed**, covering desktop/mobile navigation, the four homepage carousel images, all gallery filters, all fifteen original-file lightboxes, keyboard controls, mobile originals, settled Bathroom/Facilities thumbnails, tariff actions, Contact validation, manual WhatsApp preparation, booking preselection, authentication-shell safety and official email behaviour.
- Every footer and booking email action resolves to `mailto:srguesthouse2025@gmail.com`; mocked backend tests confirmed `recipientEmail` in contact and booking payloads without claiming real delivery.
- Every gallery original and the tariff download were verified byte-for-byte against the delivered source files.
- Settled section captures for Exterior, Double Bedroom, Single Bedroom, Bathrooms and Facilities were reviewed at **1,440, 768 and 390 pixels** after scrolling to and decoding every photograph; all fifteen images loaded with no caption overlap or empty image-card space.
- Normal-motion scrolling was exercised on all twelve pages; reduced-motion behaviour was checked on the principal pages.
- No automatic enquiry, email, WhatsApp, authentication or booking request is sent by the tested minimal Contact flow.

The remaining production dependencies are connected and tested backend endpoints, server-side validation, notification delivery to `srguesthouse2025@gmail.com`, spam/duplicate protection, authentication and live dashboard data. Saving a website version provides a preview; it does not publish the site or activate those backend services.
