# DESIGN.md — Criterion Holistic Wellness Home (criterionwellnesshome.com)

This file is the single source of truth for how the website looks, moves and reads.
Read it fully before changing any page. Where this file disagrees with older prompts,
existing code or your own taste, **this file wins**. If something is not covered here,
choose the simplest option that fits these rules, and list it in your report.

---

## 0. Where the design comes from (in this order)

1. **This file.**
2. **`design/reference/*.html`**: approved page mockups. Open them in a browser and match their
   layout, spacing, type sizes, colours and copy. They are references, not production code:
   rebuild them with the site's own components. Do not copy them in as pages.
   - `home-mobile.html` and `home-desktop.html`: homepage
   - `resources-mobile.html`: Resources page
   - `blog-mobile.html`: blog listing
   - `article-mobile.html`: blog article template
   - `consultation-mobile.html`, `condition-mobile.html` (template for all four condition pages, shown with
     Male fertility), `tests-mobile.html`, `products-mobile.html`, `product-detail-mobile.html`,
     `about-mobile.html`, `contact-mobile.html`: the inner pages
   - `division-mobile.html`: department landing page template (Criterion Herbaceuticals shown; Processing & Supply uses the same template)
3. **`design/assets/`**: the official logo files and the brand pattern tile. Use only these.
4. **The Criterion brand identity guide (PDF)**: colours, fonts, logo rules, core values.

Pages without a reference mockup (condition pages, Tests, Products, Product detail,
Consultation, About, Contact, Herbaceuticals, Processing & Supply) are built from the
**components and rules in this file**, so they look like the same family as the references.

---

## 1. Non-negotiables

- **No AI-generated images, illustrations or icons that were not supplied.** Do not generate,
  download or invent pictures of any kind: no stock photos, no AI renders, no anatomy
  illustrations, no decorative blobs. Where a real photo is needed, use the **image slot**
  component (section 7) and list it in `docs/ASSETS-NEEDED.md`.
- **No human images anywhere.** No faces, bodies, hands, couples or babies, in photos,
  illustrations or icons.
- **Do not use the brand guide's mockup renders** (building, reception, signage, merchandise) as
  photos of the real clinic. They are design visualisations, not real photographs.
- **No invented content.** No made-up statistics, testimonials, prices, dates, names,
  qualifications or reviews. Unknown values stay as visible `[PLACEHOLDER]` text (section 7).
- **No health claims.** Never "cure", "treat", "prevent", "guarantee", "proven", "clinically",
  "detox", "miracle", "100%". Products are "designed to support…".
- **Mobile-first.** Write CSS for 360px first, then enhance at 768px and 1200px.
- **Keep every existing URL working.**
- **Two calls to action, always worded exactly:** `Book a free consultation` (primary) and
  `Chat on WhatsApp` (secondary). Show them as a pair wherever a CTA appears.

---

## 2. Brand tokens

### Colours (official palette: replace the old #1F4D3A / #4F8A5B / #7A5A42 everywhere)

```css
:root {
  --green-deep: #1F5E3B;   /* Primary. Leads most compositions: buttons, headings, dark bands, footer */
  --green-soft: #3F7F5A;   /* Support. Icons, hover, secondary highlights, alternate covers */
  --brown:      #8B6A46;   /* Accent, SPARINGLY: small labels, hairline rules, placeholder outline */
  --white:      #FFFFFF;   /* Main background: breathing space */
  --black:      #000000;   /* Typography and contrast */
  --text:       rgba(0,0,0,.80);  /* body text */
  --text-muted: rgba(0,0,0,.62);
  --tint:       #EEF4F0;   /* alternate sections, panels, image slots */
  /* Green scale: ONLY for the five-greens bands and the stacking value cards (section 5) */
  --green-step-2: #2C6D48;   /* between deep and soft green */
  --green-step-4: #DCE9E1;   /* between soft green and tint */
  --line:       rgba(31,94,59,.16);
  --on-green:       #FFFFFF;
  --on-green-muted: rgba(255,255,255,.82);
}
```
No cream or beige, no gradients, no neon or bright colours, no greens beyond the five-step scale
(#1F5E3B → #2C6D48 → #3F7F5A → #DCE9E1 → #EEF4F0). White text on the three darker steps; deep green
text on the two light steps.

### Typography (Google Fonts)

- **Cinzel** (700, sometimes 600): headings, big numbers, cover titles. It is an all-capitals
  style, so keep headings short, never use it for paragraphs, buttons, labels or forms.
- **Montserrat** (500 is the brand default; 400 and 600 too): everything else.

| Role | Mobile | Desktop | Font |
|---|---|---|---|
| H1 | 34px / 1.15 | 60px / 1.15 | Cinzel 700, deep green |
| H2 | 28px / 1.2 | 42px / 1.2 | Cinzel 700 |
| Card & list titles (H3) | 17px / 1.35 | 19px / 1.35 | Montserrat 600, deep green |
| Body text | 17px / 1.6–1.65 | 18px / 1.6–1.65 | Montserrat 500 |
| Article body | 18px / 1.75 | 19px / 1.75, max 680px wide | Montserrat 500 |
| Secondary lines (descriptions, meta, captions) | 15px minimum | 15px minimum | Montserrat 500 |
| Small labels, tags & chips | 12–13px minimum (nothing below 12px) | 12–13px minimum | Montserrat 600, brown / green |
| Buttons | 16px (height unchanged) | 16px | Montserrat 600 |
| Numbers band figures | 42px | 60px | Cinzel 700, deep green |

Use `clamp()` for fluid sizes. `font-display: swap`. Preload Cinzel 700.

### Space, shape, depth
- 8px spacing scale. Section padding: 40–52px mobile, 88–96px desktop. Content max width 1120–1200px.
- Radius: 8px buttons and inputs, 10–12px cards and panels, 999px chips only.
  Arch image frame: `border-radius: 50% 50% 12px 12px / 35% 35% 12px 12px` (or equivalent).
- Borders over shadows. One soft shadow only for the floating WhatsApp button.

---

## 3. Logo

- Use `design/assets/logo.png` (colour) on white, and `logo-white.png` on deep green (footer, dark bands).
  Ask the team for vector (SVG) versions and swap them in when supplied.
- Never redraw, recolour, stretch, rotate, add shadows or rearrange it. Minimum 120px wide on screen.
- `logo-icon.png` (house, heartbeat, leaves) may be used alone as a faint watermark (6–12% opacity)
  on deep green covers and bands.
- **Header & Mobile Scroll Rule:** Show the full logo (`logo.png`) in the header on every page on both
  desktop and mobile (at ~150px wide on mobile, respecting the 120px minimum width). When scrolling down
  on mobile (> 24px), the header shrinks and swaps to the icon-only mark (`logo-icon.png`) to free up
  space. The footer always shows the full white logo (`logo-white.png`), and the hero never repeats the logo.
- `pattern-tile-soft.png` is the brand pattern (from the brand guide), already faded to 7%. Use it as a
  `background-image` (`background-size: 140px`) on the homepage hero only, plus at most one other deep green
  band per page. (`pattern-tile.png` is the full-strength original, for other uses.)

---

## 4. Section rhythm: stop every section looking the same

Each page is a sequence of sections. Vary **background** and **layout type**, so that no two
neighbouring sections share both.

**Backgrounds:** white · tint (#EEF4F0) · deep green (white text). Never two deep green sections in a
row, except the closing CTA band directly above the footer (separate them with a 1px white/15% line).

**Layout types (pick per section):**
- **A. Split:** text one side, image slot or video slot the other (stacked on mobile).
- **B. Numbers band:** 2x2 (mobile) / 4-across (desktop) stat cells inside a single rounded brown frame (`1px solid #8B6A46`, `border-radius: 16px`, white background, `8px` inner padding), with inset thin green hairlines (`--line`) between cells that do not touch the outer brown frame.
- **C. Line list:** rows divided by hairlines, whole row clickable, chevron at the end. No boxes.
- **D. Timeline:** numbered steps (vertical line on mobile; 4 columns with Roman numerals I–IV on desktop).
- **E. Values grid:** short items with a top hairline, on deep green.
- **F. Cards:** products, courses, articles only. Horizontal swipe row on mobile.
- **G. Accordion:** FAQ.
- **H. Centred band:** closing CTA.

- **I. Five greens:** five stacked colour bands (mobile) / five side-by-side panels (desktop), one open at a time.
- **J. Stacking cards:** cards that slide up over each other as you scroll.

**Homepage sequence (match the reference):**
Hero (**deep green with the brand pattern and a blended background photo**; the only full deep green hero on
the site, so the homepage opens differently from everything below it and from every inner page, whose heroes
are white. No small label above the H1. See "Homepage hero" in section 6) → Numbers (B, white) → How we can help (I, white)
→ Understand first. Then guide. (D, deep green with roofline top and filling timeline)
→ What makes our approach different (J, white) → Who is Criterion (A, tint) → Our products (F, white)
→ Common questions (G, tint) → Closing with heartbeat divider (H, deep green with roofline top) → Footer.

No numbered eyebrow labels ("01 —"), no taglines above every heading, no invented first-person quotes.

---

## 5. Motion: calm, purposeful, never flashy

Motion should feel like a well-made printed brochure turning its pages: quiet and confident.

### The four signature moments (the only "special" effects on the site)
These come from the brand itself (the logo's heartbeat line and roof, and the official greens). Use each
ONLY where listed. Everything else on the site uses the quiet basics further down.

1. **Heartbeat line.** The heartbeat path from the logo, drawn as a thin 1.6px line in brown
   (white at 70% on deep green). It draws itself once from left to right (1.8s, starting 0.3s after load)
   under the homepage H1, and as a short 200–240px divider above the closing CTA heading. Inner pages may
   use it once, as the divider above their closing CTA. SVG path (viewBox 0 0 320 40, `pathLength="400"`):
   `M0 22 H110 l8 0 l6 -14 l8 26 l8 -30 l7 18 h12 c6-10 18-10 18 0 c0-10 12-10 18 0 c0 8-18 16-18 16 c0 0-18-8-18-16 M172 22 H320`
   Animate with `stroke-dasharray: 400` and `stroke-dashoffset` 400 → 0.
2. **Five greens** ("How we can help", homepage only). Five items, five steps of the green scale, in order
   #1F5E3B, #2C6D48, #3F7F5A, #DCE9E1, #EEF4F0. Each band's header row (title + `+`/`−` icon) is a real
   `<button>` with `aria-expanded` and `aria-controls`; only "Learn more →" inside the open band links to its
   condition page. Tapping/clicking a closed band (`+`) opens it and closes any other open band; tapping/clicking
   the open band's header (`−`) closes it so all five bands can be closed at once. Enter and Space toggle the
   button, the `+`/`−` icon transitions in `200ms`, and height transitions in `450ms` (instant under
   `prefers-reduced-motion: reduce`). **Mobile:** stacked bands in one rounded block; closed bands are 56px tall;
   first is open by default. **Desktop:** five panels side by side, 360px tall; the open panel is `flex: 3`, the
   others `flex: 1`. Hover or focus widens a panel (`500ms`), and clicking an open panel's header collapses it
   back to equal widths.
3. **Roofline + filling timeline** ("Understand first. Then guide."). The deep green band has a shallow
   roof-peak top edge taken from the logo's house:
   `clip-path: polygon(0 28px, 50% 0, 100% 28px, 100% 100%, 0 100%)` (48px on desktop). Inside, a 1.5px white
   line runs along the four steps (vertical on mobile, horizontal on desktop) over a 22% white track. It
   fills in proportion to how far the section has scrolled through the viewport. Each step goes from
   60% to full opacity, and its number circle turns solid white, as the line reaches it. The same roofline
   (without the timeline) tops the closing CTA band, and may top one deep green band on inner pages.
4. **Stacking value cards** ("What makes our approach different"). Six cards in brand order: Sincerity
   #1F5E3B, Integrity #2C6D48, Honesty #3F7F5A, Clarity #DCE9E1, Patience #EEF4F0, Trust white with a 1px brown
   border. Each card is `position: sticky` with `top: calc(88px + index * 14px)`, so as you scroll each one
   slides up and settles over the previous one, leaving a 14px edge of every earlier card visible (a deck).
   No JavaScript is needed. On desktop the heading sits on the left (sticky) and the deck on the right.
   Under reduced motion, show them as a plain list.

### Everyday motion
**Do:**
- **Reveal on scroll:** sections and list items fade in and rise 12–16px, 500ms,
  `cubic-bezier(.2,.7,.2,1)`, once only. Stagger list items and cards by 60–80ms (max 6 items).
- **Numbers band:** count up from 0 once when it first enters view (900ms, ease-out). "Free" and
  placeholders do not animate.
- **Arch image slots:** a gentle reveal from the bottom (`clip-path` inset 100% → 0, 700ms) on first view.
- **Header:** shrinks from 72px to 60px and gains a 1px bottom line after 24px of scroll (200ms).
- **Buttons:** colour shift on hover/press (150ms) plus a 1px lift on desktop hover. Primary hover
  `#3F7F5A`; secondary hover fills `#EEF4F0`.
- **Line-list rows:** the chevron slides 4px right on hover.
- **Accordion:** smooth height transition (250ms); the + rotates to ×.
- **Page-to-page:** cross-document View Transitions, a 200ms fade (progressive enhancement:
  `@view-transition { navigation: auto; }`).
- **Mobile menu:** slides in from the right (250ms) over a 30% black scrim.

**Don't:** use any signature moment outside its listed place, parallax, auto-playing carousels, floating or bouncing shapes, typing effects,
gradient animations, cursor followers, spinning icons, scroll-jacking, anything that loops.

**Always:** honour `prefers-reduced-motion: reduce` (no movement, instant states). Content
must be fully visible with JavaScript off (add the reveal class only when JS runs).

```css
.reveal { opacity: 0; transform: translateY(14px); transition: opacity .5s cubic-bezier(.2,.7,.2,1), transform .5s cubic-bezier(.2,.7,.2,1); }
.reveal.is-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1 !important; transform: none !important; transition: none !important; } }
@view-transition { navigation: auto; }
```
```js
// add .reveal to targets only when JS runs, then observe once
const io = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (el.dataset.revealDelay || 0) + 'ms'; io.observe(el); });
```

---

## 6. Components

- **Homepage hero (background photo, not a standalone image).** A separate image block pushes the buttons and
  the rest of the page down on phones, so the photo sits *behind* the hero and blends into the green:
  - Section: `position: relative; overflow: hidden; background-color: #1F5E3B` + the brand pattern.
  - Photo: an absolutely positioned `<picture>` with art direction: a 4:5 crop on mobile, anchored to the
    bottom right and covering about the lower 55% of the hero; a 3:2 crop on desktop, covering the right half,
    full height. `object-fit: cover`.
  - Blend: `mix-blend-mode: luminosity; opacity: .35` (tune .3–.45), so the photo reads as a soft green
    duotone that belongs to the section. No gradients and no dark overlays.
  - Text sits on the solid green (top on mobile, left on desktop) and never over the busiest part of the photo.
    On mobile, leave about 200px of bottom padding below the buttons so the seedling shows. Contrast must stay
    AA for all text.
  - Content order: H1 → heartbeat line → paragraph → both CTAs. No label above the H1.
  - Until the photo arrives, show nothing behind the text (pattern only). Never a stock or AI image.

- **Header:** logo left. Desktop nav, exactly 5 items: `Fertility Care ▾` (Overview, Male fertility, Female
  reproductive health, Sexual health, Reproductive infections, Tests & investigations) · `Products` ·
  `Resources` · `About` · `Contact`, plus the `Book a free consultation` button and the cart. Mobile: logo,
  cart and menu button; the full-screen menu ends with both CTAs.
- **Buttons:** 52px tall on mobile (full width), 8px radius, Montserrat 600 16px. Primary: deep green fill,
  white text. Secondary: 1.5px deep green outline. On deep green: white fill / white outline.
- **Floating WhatsApp button:** 56px white circle with a 1.5px deep green ring and a deep green icon (so it shows on
  both white and deep green sections), bottom-right, on every page, opens
  `https://wa.me/2349169467789` with a prefilled message. It must never cover form buttons or the cart.
- **Numbers band, line list, timeline, values grid, accordion:** as in `home-*.html`.
- **Product card:** pack shot on white 1:1, category label (green-soft), name, price, purchase tag
  ("Order directly" green / "After consultation" brown). Product names always begin "Criterion Life".
- **Branded cover** (blog articles, courses, video title cards): deep green (or green-soft for
  alternates) panel, category pill top-left, short Cinzel `coverTitle` (at most 4 words) in white bottom-left,
  and a faint `logo-white.png` watermark (~10% opacity) positioned bottom-right fully inside the cover bounds
  (never cut off). Featured blog covers use a `16:9` ratio on mobile and `21:9` on desktop. Built in HTML/CSS
  from data, so no image file is needed and no design work per post.
- **Note panel:** tint background, deep green text (used on inner pages, e.g. "How testing works with us").
- **Callout (articles):** 3px brown left rule, small brown uppercase label.
- **Footer (deep green):** white logo and the line "Understanding your health before deciding the approach."
  Columns: **Quick links** (Home, About, Products, Consultation, Resources, Blogs, Contact) ·
  **Fertility care** (the 4 condition pages + Tests & investigations) · **Our brands** (Criterion
  Herbaceuticals, Criterion Herbal Processing & Supply, as their in-site pages) · **Visit us** (106 University
  Road, Tanke, Ilorin, Kwara State · Mon–Sat, 9am–5pm · WhatsApp 09169467789 · Hotline 07026233441 ·
  support@criterionwellnesshome.com). Then ©. **No disclaimer in the footer:** the supplement and educational
  notes appear only where they apply (Products, Product detail, the department pages and the end of blog articles).

---

## 7. Images: what's real, what's a slot, what's generated

**Image slot component:** a fixed aspect-ratio box, tint background, the small logo icon, and a label
such as `UPLOAD HERE · BOTANICAL STILL LIFE · 4:5`, plus a `data-src` pointing at the expected file path.
Dropping the real file at that path must be the only step needed; the layout must not shift.

**Placeholder text:** `[CEO name]`, `[X]+`, `[₦ PRICE]`, `[DATE]` etc. render with a 1.5px dashed brown
outline so they are impossible to miss. List every one in `docs/CONTENT-TODO.md`.

### Real photos the team must supply (no people in any of them)
Style for all: natural daylight, white or light linen surfaces, fresh green leaves, light warm wood,
calm and uncluttered.

| Page | Slot | Ratio | Expected path |
|---|---|---|---|
| Home hero (background, blended) | **A young seedling with two leaves** (echoes the two leaves in the logo: new life, growth, care), in soil or a small clay pot, soft daylight, plain light background, close-up, with the seedling on the right of the frame and empty space on the left. Shoot wide enough to crop both ways | 4:5 (mobile) + 3:2 (desktop) | `/assets/photos/home-hero-mobile.webp`, `/assets/photos/home-hero-desktop.webp` |
| Condition pages (×4) | Botanical detail, one per page | 4:5 | `/assets/photos/condition-<slug>.webp` |
| Products + detail | Pack shots on plain white, all lit and framed the same | 1:1 | `/assets/products/<id>-front.webp` (+ `-back`, `-texture`) |
| About | Clinic exterior, reception, consultation room (empty) | 3:2 | `/assets/photos/clinic-*.webp` |
| Contact | Clinic exterior or signage | 3:2 | `/assets/photos/clinic-exterior.webp` |
| Herbaceuticals page | The 5 Criterion Life teas together (hero), plus each pack | 4:5 / 1:1 | `/assets/herbaceuticals/*.webp` |
| Processing & Supply | Real processing room, raw herbs, packaging | 3:2 | `/assets/supply/*.webp` |
| Resources › Books | The real book cover | 2:3 | `/assets/books/<slug>.webp` |
| Resources › Videos | Video files (9:16); thumbnails = branded title cards, never faces | 9:16 | `/assets/videos/<slug>.mp4` |

### Generated in code (no photo needed)
Blog covers, course covers, video title cards (branded cover component), all icons (simple inline
stroke SVG, 1.5–1.6px, deep green or green-soft), the brand pattern.

### Existing images to retire
The AI hero (egg/sperm/capsules), AI anatomy blog covers, the AI processing-room image and any stock
lab imagery. Keep the files out of the pages. The real product pack shots stay.

---

## 8. Page specs

Copy comes from the content prompts. This section fixes structure and layout.

**Home:** see section 4 and `home-mobile.html` / `home-desktop.html` (exact copy is in the references).

**Fertility Care hub + condition pages** (male fertility, female reproductive health, sexual health,
reproductive infections): Hero (A) with arch image slot → "You might be here because…" (C) →
"Understanding it" sub-sections (H3s, tint) → "Tests that can help" (C, links to Tests anchors) →
"How we can help" (D, 4 steps) → Related Criterion Life formulas (F) → FAQ (G) → Closing (H).
A sticky "On this page" list on desktop; collapsible on mobile.

**Tests & investigations:** state clearly that CHWH does **not** run tests. "We tell you which tests are
worth doing, you do them at a laboratory near you, and we help you understand the results." One anchored
section per test (semen analysis, hormonal tests, scrotal ultrasound, pelvic ultrasound, infection
screening): what it is · who it's for · how to prepare · what results show. No prices, no labs.

**Products:** compact white hero → "How buying works" (Order directly / After consultation) → sticky
category chips → product grid (F) → "Not sure which is right for you?" panel with both CTAs → responsible-use note.

**Product detail:** image + summary (name, who it's for, price, pack, tag, ONE primary action) →
"Test first" note linking to the relevant test → About · Designed to support · How to use · Product
information · Quality & regulatory status (exact NAFDAC wording, never implying approval) · Safety → related products.

**Consultation:** the 5-step form (Concern → Details → Documents → Method → Summary) with a progress bar.
Above it, three short facts: **Free** · **We call or WhatsApp you within 24 hours** · **Clinic visits
Mon–Sat, 9am–5pm**. Submissions and files go to one email inbox.

**Resources** (`resources-mobile.html`): deep green hero with pattern → sticky jump chips (Guides ·
Videos & webinars · Courses · Books · Patient stories · Blog) →
- **Free guides** (C, white): links into condition pages, Tests and blog.
- **Videos & webinars** (tint): 9:16 explainer row (swipe) + upcoming webinar card ([DATE], "Register on WhatsApp").
- **Courses** (white): course cards (branded cover, modules/lessons, what you'll learn, `[₦ PRICE]`,
  format). Button "Enrol now" → `[ENROL URL]` when on sale, "Join the waitlist" (WhatsApp) when not.
  First course: *Foundations of Natural Fertility* (6 modules · 18 lessons).
- **Books** (tint): real cover slot (2:3), title, status ("In preparation"), "Notify me on WhatsApp".
- **Patient stories** (white): large Cinzel quote mark, quote, initials · city · area of care. Render
  only entries with written consent; hide the section if none. "Shared with permission. Individual experiences vary."
- **From the blog** (deep green): 3 latest articles + "All articles".
- Closing CTA with both buttons.
Items that are not ready show an honest status and a notify/waitlist action. They are never faked,
and never shown as "available". Gut/ulcer handbook and course stay off unless the team confirms them.

**Blog** (`blog-mobile.html`) and **Article** (`article-mobile.html`): as the references. Sticky topic bar under
the header has a solid white background and a `1px` bottom hairline; topic buttons show only sentence-case topic
names with no article counts, and empty topics are hidden. Featured article uses a `16:9` (mobile) / `21:9`
(desktop) branded cover with a short `coverTitle` (≤ 4 words), while the full title appears once below the
cover alongside a reader-facing `excerpt` (1–2 sentences, also used in meta descriptions). "More articles" shows
rows on mobile (small branded cover with `coverTitle` on the left, category · read time, full title, date) and
switches on tablet/desktop to a 2–3 column card grid once 3 or more articles exist (staying a list until then).
Search box, topic bar, featured card, list/grid, and the "Have a question about your own results?" panel all
align to the full content width (`max-width: 1120px`). On articles: Key points, a collapsible "In this article",
a callout style, an inline CTA box about 60% down, a disclaimer, share links, related articles, and the full
footer on both pages.

**About:** hero (white) → our story (text slot + clinic exterior slot) → "Led by Naturopath Oyekole Abdullah
Andrew", more than 8 years in practice (text only, no photo, no "Founder & CEO" label) → core values (deep
green, the brand's exact wording) → visit the clinic (image slots + map + hours) → the Criterion family → Closing.

**Homepage "Who is Criterion":** H2 "Who is Criterion" → 2–3 sentences about the practice (placeholder until
supplied) → a small brown "Led by" label and **Naturopath Oyekole Abdullah Andrew** in Cinzel → 9:16 video slot.
No "Founder & CEO" label.

**Contact:** contact options as large rows (WhatsApp first) + hours + map; enquiry form; urgent-care line.

**Department pages: Criterion Herbaceuticals (`/herbaceuticals`) and Criterion Herbal Processing & Supply
(`/herbal-processing-supply`):** one shared template (`division-mobile.html`), each with its own copy and
photos. They are separate departments: never merge them. Order: breadcrumb (Home › The Criterion family ›
Department) → hero (white): "Part of the Criterion family", H1, one-paragraph lead, primary button to the
department's own website (external-link icon, opens a new tab) + secondary WhatsApp button, real hero photo →
"what it is" paragraph (tint) → the offer as a line list (Herbaceuticals: the 5 teas with pack thumbnails,
each linking to its page on the store; Supply: the services) → a brown-ruled "use sensibly" (Herbaceuticals)
or "our standards" (Supply) note → one line linking back to CHWH's free consultation → closing band (deep
green, roofline) with the external button → full footer. **CTA exception:** on these two pages the button
pair is the department's own (store/website + WhatsApp), not the CHWH consultation pair. No disease claims.

---

## 9. Copy rules (summary)

Plain, warm, calm English for worried people on phones. Short paragraphs. Explain medical terms.
Use the brand's exact core-value wording: Sincerity, Integrity, Honesty, Clarity, Patience, Trust.
The consultation is **free**; replies come **within 24 hours** by call or WhatsApp; clinic hours are
**Mon–Sat, 9am–5pm**. CHWH recommends tests but does not run them.

---

## 10. Accessibility and performance

WCAG AA contrast (check green-soft and brown text on white and tint), visible focus rings (2px deep green
offset 2px), 44px minimum tap targets, real `<button>`/`<a>`/`<label>`, alt text from content (never
file names or IDs), semantic headings in order. Lighthouse mobile ≥ 90 on all four scores. WebP images
with width/height set, lazy-loaded below the fold, no layout shift.

---

## 11. Definition of done (check every page)

- [ ] Matches the reference (where one exists) at 360, 390, 768 and 1280px; no horizontal scroll
- [ ] Only official colours, Cinzel + Montserrat, official logo files
- [ ] No AI, stock or human imagery; every missing photo is a labelled image slot listed in ASSETS-NEEDED.md
- [ ] No two neighbouring sections share both background and layout type
- [ ] Motion as in section 5, off under reduced motion, content visible without JS
- [ ] The four signature moments appear only where section 5 lists them
- [ ] Both CTAs worded exactly; WhatsApp float on every page; full footer on every page
- [ ] No invented numbers, quotes, prices or claims; placeholders outlined and listed in CONTENT-TODO.md
- [ ] Old URLs still resolve; report lists what changed and anything not done

---

## 12. Admin / staff dashboard

This file mainly governs the public website. Any admin or staff screens on this site (or the team's
dashboard: sales and payments, patients and wellness guides, inventory, expenditure, staff access) use the
**same tokens** in a quieter, work-focused mode:

- **Type:** Montserrat only (400/500/600). Cinzel only for the logo and, at most, the page title.
  Body 15px, table text 14–15px, labels 12px (nothing below 12px).
- **Colour:** white and #F6F8F7 (or `--tint`) surfaces; deep green for the primary button, the active nav item and
  links; soft green for success; brown for "pending" or "needs attention"; one muted red, #A33A2E, for
  errors and destructive actions only. No green scale, pattern, roofline or heartbeat in admin.
- **Layout:** a left sidebar (deep green, white text and icons, white/10% for the active item) that collapses to a
  bottom bar or menu on mobile; a white top bar with the page title, search and user menu; content on a 12-column grid
  with 24px gutters.
- **Components:** data tables with sticky headers, zebra-free rows, 1px `--line` dividers, right-aligned
  numbers, status chips (tint background + darker text of the same colour); filter bar above tables;
  forms with labels above fields, 44px inputs, 8px radius; empty states with one sentence and one action.
- **Motion:** functional only (150–200ms hover, focus, open and close). No scroll reveals.
- **Data and privacy:** patient data is sensitive. Show the minimum needed, mask phone numbers in lists, and
  never place patient names or results in URLs.
