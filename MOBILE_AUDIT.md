# Mobile audit (before implementation)

Read App.tsx in chunks, the separate app and landing components, product/state data, and all source CSS. No screenshots or recordings were taken.

## Shared dashboard page headers — October 20, 2026

- Extracted `MobilePageHeader` at the bottom-tab breakpoint (`max-width: 1023px`). Reference measurements: Inter 30px / 700, 38px line height, −0.035em tracking, #1a1a1a; left aligned with 20px gutters, starting 24px plus the top safe area down. Title margins are zero. Search starts 18px below the title, with 46px controls, a 10px gap, 11px corners and #dededb borders. The full-width #ececea divider follows 20px below the search; first content starts 16px after it. Catalog keeps its original search artwork, ref, state, filter badge, sheet IDs and handlers. The title-only variant uses the same divider and content spacing. Back/actions have 44px targets; long titles clamp after two lines with shrinkable tracks.
- Applied to Catalog/503A/503B, Dashboard, Favorites, Pharmacies, Orders/history/detail, Pending Approvals/detail, Patients/detail, Settings and section metadata, Cart (including empty state), New Prescription Order, checkout reviews, all pharmacy identity/review/payment/success steps, Support Tickets/chat, sales catalog access, errors, and page loading states. Existing search/filter/action controls are represented in the shared header; desktop headings remain behind lg visibility rules.
- Also applied to full-screen patient creation/selection, ticket creation/product questions, approval/rejection, cancellation/payment-link, settings account/email/password/invitation/user/prescriber/card, SIG builder, licensing/compliance, enrollment, EPCS and license-upload sheets. Modal focus/label selection now follows the visible shared title at the breakpoint; native dialog title IDs/refs remain intact.
- Intentional exceptions: public landing/authentication/business-selection/onboarding/contact/demo headings; content/card/empty-state messages; compact More/pharmacy/filter navigation sheets; cart-switch confirmation; small status popovers and the floating assistant. These are not dashboard page or full-screen sheet titles. Source grep plus JSX ancestry inspection found no remaining ad-hoc mobile dashboard page title or full-screen sheet title.
- Files changed in this task: `src/app/MobilePageHeader.tsx` (new), `src/app/App.tsx`, `src/app/responsive-ui.tsx`, `src/styles/responsive.css`, `src/app/EnrollmentModal.tsx`, `src/app/EpcsSyncNotice.tsx`, `src/app/StateLicenseDocument.tsx`, `src/app/ErrorPage.tsx`, `src/app/SalesCatalogAccessPage.tsx`, and this audit.
- Verification: production build and all 32 existing tests passed; a temporary server-render harness checked all 20 page states at both navigation modes (one shared header on mobile, none on desktop). JSX source checks verified heading visibility and scope. SHA-256 comparisons confirmed all 24 protected shipping/output/asset files unchanged, with no starting file removed. No dependencies added, working-tree changes discarded, screenshots or videos taken. New CSS is below 1024px and existing desktop header markup is retained; server/source checks do not establish pixel-level visual correctness.

## Owner reference: mobile Catalog and tabs — October 20, 2026

- Restyled only below 1024px: Catalog title, 20px page gutters, 46px search with separate SlidersHorizontal button, full-width divider, one blue pharmacy pill, and See All Pharmacies. The Catalog starts with its page title instead of the compact brand header. Existing Popular Products / All Products grouping remains.
- Added pharmacy and filter bottom sheets using the More sheet styles and shared focus trap, scroll lock, Escape/backdrop close, focus restoration, swipe dismissal and safe-area padding. Pharmacy rows show existing logos/counts and the selected check; choosing a pharmacy applies it and closes the sheet. Filters retain the existing state, searchable options, counts, clear controls and legend.
- Added a shrinkable two-column grid, warm cream cards, 136px contained artwork, cold badges, 44px favorite toggles wired to shared favorites, overlapping pharmacy avatars, two-line names, existing prices, and strength · dosage metadata. Loading cards share the compact grid. Long pharmacy names truncate while retaining their counts.
- Tabs now have 22px/1.75-stroke icons, 11px labels, neutral active pills, dark inactive labels, black badges with white rings and a black More dot. Kept keyboard/modal hiding and safe-area/content offsets; updated the shared bar height to fit the reference treatment.
- Data differences: pharmacy counts/prices remain the catalog's existing values (All Pharmacies is 200, not the reference's illustrative 437). There is no dedicated product cold-chain flag; badges follow the existing desktop Injection/Lyophilized rule. Pharmacy avatar choices reuse the existing card logic.
- Files changed in this pass: `src/app/App.tsx`, `src/app/responsive-ui.tsx`, `src/styles/responsive.css`, and this audit. No dependencies added. All other starting tracked/untracked files, including `ShippingPaymentNotice.tsx`, `output/` and protected assets, were verified unchanged by SHA-256; none were removed.
- Verification: `pnpm build` passed with the existing Vite chunk-size warning; all 32 existing tests and `git diff --check` passed. Source review checked mobile grid sizing, overflow constraints and desktop scope. No screenshots/videos were taken; live browser/device visual and interaction verification was not performed. Desktop changes are limited to hidden mobile markup and neutral wrapper/classes; all new layout styling is below 1024px.

## Tab and filter row follow-up — October 20, 2026

- Fixed the squashed Orders status tabs with shared `ScrollableTabs`: intrinsic-width, nonwrapping segments; horizontal overscroll containment and snap alignment; scroll padding; hidden Firefox/WebKit scrollbars; and left/right mask fades driven by scroll position, resize and content changes. Mobile targets are at least 44px, with inline count badges at least 20px wide and tabular numerals. Active segments scroll into view on mount/change; clicked segments also reveal themselves, including multiselect chips. Scrolling respects reduced motion.
- Applied the same pattern to both pharmacy filter implementations; selected state/treatment/dosage chips; product size, strength, form and shipping choices; order status/receipt tabs; settings sections/payment tabs; support status/type filters; patient cart mode; checkout payment/shipping choices and style variants; injection-site chips; voucher patient/applied-voucher chips; enrollment choices; and landing formulation/testimonial indicators. Pharmacy/filter chips retain wrapping at `lg+`; product option grids and the settings sidebar retain their desktop layouts.
- Audited the remaining approval/history and catalog dropdown filters, vertical pharmacy/payment cards, landing journey timeline, static product badges and quantity controls. These use bounded dropdowns, intentional vertical/card layouts or existing compact grids rather than competing horizontal text segments. Kept those layouts and the mobile bottom navigation.
- All search shortcut hints (including the catalog's SVG Command symbol) hide below `lg`, with `hover: none` and with `pointer: coarse`. Inline hints release their occupied width, and the shared rule removes any input right padding reserved for them.
- Files changed in this follow-up: `src/app/App.tsx`, `src/app/responsive-ui.tsx`, `src/styles/responsive.css`, `src/app/CartVoucherField.tsx`, `src/app/EnrollmentModal.tsx`, `src/app/landing/LandingPage.tsx`, and this audit. No dependencies added.
- Verification: `pnpm build` passed with the existing chunk-size warning; all 32 existing tests and `git diff --check` passed. SHA-256 comparisons confirmed all 24 protected shipping/output/asset files are unchanged. No working-tree changes were discarded and no screenshots/videos were taken. Live browser layout checks remain unavailable: Vite's local server was denied with sandbox `listen EPERM`. Source/build checks do not establish pixel-level layout correctness.

## Dashboard bottom tabs — October 20, 2026

- Replaced only the dashboard drawer below 1024px with frosted, safe-area-aware **Catalog, Orders, Cart, Patients, More** tabs. Removed dashboard hamburger/drawer paths; desktop sidebar and landing navigation are unchanged.
- More contains 503B Catalog, Order History, Pending Approvals, Support Tickets, Settings, New Order, support contacts, clinic switching, all account alert cards, user/verification information, DoseSpot status, account settings, refresh and logout. It uses a rounded bottom sheet with focus trapping/restoration, scroll locking, Escape/backdrop/close/navigation dismissal, and a downward swipe on its header.
- Cart and Orders use existing counts with red 18px badges capped at `99+`; More has a dot driven by the same alert conditions as the sidebar. The shared `--tabbar-h` reserves main-content space and offsets checkout, chat and toasts. Input focus/visual-viewport keyboard detection and the existing modal scroll-lock class hide the tabs and collapse the offset; checkout falls back to bottom safe-area padding. Reduced-motion rules cover transitions.
- Files changed in this pass: `src/app/App.tsx`, `src/app/responsive-ui.tsx`, `src/styles/responsive.css`, and this audit. `pnpm build` passed (existing chunk-size warning); all 32 existing tests and `git diff --check` passed. SHA-256 checks verified all 24 protected shipping/output/asset files are unchanged. No dependencies added or working-tree changes discarded.
- Browser interaction/layout verification remains pending: the local Vite server failed with sandbox `listen EPERM`. No screenshots/videos were taken. Real-device checks should include safe areas, keyboard focus/blur, nested EPCS/license dialogs, More focus return/swipe, badge updates, checkout/toast offsets, and the 1023/1024px boundary.

## Targeted second pass — October 20, 2026

Changed only `src/app/App.tsx`, `src/styles/responsive.css`, and this audit during this pass. The implementation and verification records further below describe the first pass.

### Desktop breakpoint corrections

Reviewed every `2xl` occurrence in `git diff -U0 src/app/App.tsx`, retaining the zero-minimum fractional tracks. Breakpoints account for the 248px sidebar, main padding, and nested card padding. A 1280px viewport has approximately 940px of usable main content; 768px tablets have approximately 700px with the sidebar closed.

| Layout | Breakpoint after this pass | Reason |
| --- | --- | --- |
| Dashboard recent orders / activity | `xl` | The 310px activity panel plus recent-order columns fit the laptop content area; they become cramped in the roughly 700px content area at `lg`. |
| Order headers and rows ending in a 70px price track | `md` | Three shrinkable content tracks fit the tablet width with the original padding and gaps; product text can truncate. Header and row breakpoints match. |
| Approval pharmacy reminder beside heading and total | `md` | The reminder wraps within its flexible track; it no longer waits until 1536px. |
| Approval list header and rows ending in a 150px total/actions track | `xl` | Patient/badge, submitter/date, payment, shipping, and review controls need the wider laptop content area. |
| Four settings payment/authorization/payout card pairs | `lg` | Restores the original two-card desktop layout. Narrow bank cards now have their own compact layout. |
| Settings users/prescribers data headers and rows (CSS) | 768px | Shrinkable text tracks and wrapping fit tablets and laptop settings panels; labeled cards remain below this width. |
| Single-patient cart six-column header and rows | `xl` | Fits when the summary is below. Added the same 16px gaps to the header and rows so columns align. |
| Multi-patient cart headers, both item-row variants, and completed prescription cards | `xl` | Fixed patient/quantity/price tracks leave room for product information when the summary is below. |
| Both compact prescription-form grids and all three associated full-width labels | `md` | Zero-minimum text tracks plus 90px/100px numeric tracks fit tablet content widths. Label spans change with their grids. |

The only remaining `2xl` layouts in App.tsx are the **outer cart summary columns**, plus their matching sticky positioning: the existing 360px single-patient summary and the 290px multi-patient summary. The latter now also starts at `2xl`. At the start of `xl` (1280px), placing these summaries beside the cart leaves roughly 560px/610px for the item area. The single-patient row already needs 544px of fixed tracks, 80px of gaps and 40px of padding before product content; the multi-patient row needs up to 452px of fixed tracks, 60px of gaps and card padding. These cannot fit beside their summaries at that breakpoint. Keeping summaries below until `2xl` restores the actual item tables at 1280–1440px. No inner item layout waits for `2xl`.

### Remaining mobile overflow and table affordances

- Replaced desktop-only page skeleton grids with explicit mobile stacks. Table skeleton headers appear with their `md` columns; cart skeleton columns start at `xl`; generic two-panel skeletons start at `xl`. Every fixed-width skeleton bar is bounded by its current track, and toolbars wrap. Removed the broad CSS overrides that previously forced skeleton grids to stack on all coarse-pointer devices.
- Replaced the support skeleton's fixed 650px minimum and 360px mobile column with the real support workspace's viewport-based height and list-only compact layout. The detail placeholder appears beside the list at `lg`; its list scrolls within the workspace. Reduced the generic mobile skeleton artwork height and restricted its large minimum height to desktop.
- Bank accounts use a 48px icon/name grid with status and update controls below. A container query restores the four-column header/row only when the bank card itself is at least 400px wide, including inside desktop two-card settings layouts. Removed the old grid-class substring override.
- Re-scanned all source TS/TSX/CSS for fixed widths of at least 360px, numeric inline widths, fixed pixel grid tracks, and large skeleton heights. Support's 360px width is now explicitly `lg`-only; chat uses a viewport-bounded base width with a bounded 385px width at `sm`. Remaining large dimensions are max-width caps, the contained tables, coverage cards already bounded by their parent, specialty cards in horizontal scroll rails, or clipped decorative injection artwork. The remaining unprefixed grids with more than 300px of fixed tracks are headers hidden below `xl`.
- Confirmed both `min-w-[700px]` product tables and the `min-w-[940px]` patient table are directly inside `.table-scroll.overflow-x-auto` regions. History and approval tables retain the same scroll regions. Swipe hints now hide at 1024px and above; the scroll containers remain available at every width.

### Second-pass verification

- `pnpm build`: **passed**, using the installed dependencies, with the existing Vite chunk-size warning (main JS approximately 1,461 kB before gzip). No dependencies or package files changed.
- `git diff --check`: **passed**. Source checks confirmed all three explicitly wide tables retain their scroll wrappers and no desktop-only skeleton track remains active at 360px.
- SHA-256 comparisons against pass-start snapshots confirmed `ShippingPaymentNotice.tsx` and all 23 protected output/asset files are unchanged by this pass. No protected assets were modified, moved or deleted. No git commit, push, stash, checkout, restore, reset or clean was run.
- No screenshots or videos were taken. This pass used source review and the production build; browser layout measurements and visual validation were not performed. The real-device checks listed below remain applicable, especially at 360px, 768px, 1024px, 1280px, 1440px and 1536px.

| Area | Problems found |
| --- | --- |
| Landing hero / navigation | Menu is an anchored dropdown without a backdrop, focus trap or scroll lock; 32–40px controls; header needs safe-area spacing. |
| Landing product sections / vials | Decorative artwork deliberately extends outside containers; fixed card heights and large headings need compact sizing and clipping. |
| Partners / certifications | Logo track is difficult to explore on touch; logo slots need stable dimensions; certification logos need consistent wrapping. |
| Quality / testimonials | Six tabs share a 72px control; cards can exceed their height limit; quality header has competing fixed-width content; swipe rails lack a hint. |
| Coverage | Landing map uses small SVG targets and an overlay that can cover the entire map. Compliance map scales, but has no equivalent state selector and its license card is positioned over tiny geography. |
| CTAs / footer / wordmark | No persistent mobile conversion action; footer links/social controls are small; scroll reveal can hide the wordmark on short phone viewports. |
| Dashboard shell / sidebar | Permanent 248px sidebar leaves almost no phone content width; nested viewport scrollers use h-screen; navigation rows are mouse-only divs. |
| Catalog / favorites / product details | Fixed 268px card tracks and focus-expanding search; filters cannot fit in a phone row; product artwork is 600px tall with 64px padding; multiple pill and logo controls are too small. |
| Dashboard / pharmacies | Pharmacy cards always use two columns; some summary grids have large minimum tracks; toolbars do not wrap. |
| Orders / approvals / history | Wide fixed column grids start at md; history and patient tables need scroll affordances; clinically relevant quantities are hidden on compact details. |
| Patients / settings | Patient actions appear only on hover; settings navigation always consumes 220px; settings data grids compress long emails and identifiers; ACH bank row has fixed columns. |
| Forms / login / registration / onboarding | Most inputs use 11–13px text, risking iOS zoom; incomplete keyboard/autofill metadata; some nested grids and large top margins waste phone space. |
| Cart / checkout / vouchers | Fixed patient/quantity/price tracks trigger too early; nested prescription cards consume too much horizontal padding; small steppers; order action is far below long content; voucher actions need larger targets. |
| ShippingPaymentNotice | Owner's gradient card, heading, revised copy and white CTA are uncommitted and must be preserved; CTA minimum is only 36px. |
| EPCS / DoseSpot / SidebarAlerts / toast | Small indicator targets and alert dots; native profile drawer lacks background scroll locking; toast needs safe-area positioning and less cramped actions. |
| Enrollment / state license / other dialogs | Native and custom dialogs have inconsistent focus, Escape, backdrop and scroll behavior; several custom panels can exceed viewport height; headers/actions need safe-area and sticky positioning. |
| BottleModel / injection-scene / motion | Scene already pauses offscreen and lazy-loads, but loads on small screens and uses DPR 2 / 96 segments; canvas label renderers request very high density; section/wordmark scroll effects still run on phones. |
| Loading / error / chat | Skeletons have fixed desktop grids; error content is scaled to 70%, shrinking targets; assistant popup is 385px wide; safe-area and keyboard-height handling are missing. |

## Implementation

- Added shared navigation/dialog focus trapping, Escape handling, focus restoration, reference-counted background scroll locking, and keyboard/visual viewport sizing. Both mobile navigation drawers close on navigation and breakpoint changes.
- Reworked compact catalog, detail, dashboard, orders, pharmacy, support, settings and cart layouts. Settings rows become labeled cards; remaining data tables have contained horizontal scrolling, edge shading and swipe hints.
- Added large touch targets, mobile input sizing, autofill/keyboard metadata, safe-area spacing, full-height mobile dialogs with sticky headings/actions, and mobile landing/checkout actions with reserved space.
- Added state selectors beside responsive maps, wrapped partner/certification layouts, touch-scrollable logo rails, fluid headings and bounded artwork. Small screens and reduced-motion users get the static vial scene; tablet scene density and phone canvas density are capped.
- Preserved the owner's ShippingPaymentNotice card and copy exactly. Its CTA minimum height is the only additional edit in that file (36px → 44px).

## Verification and limitations

- Production build: passed with `pnpm_config_verify_deps_before_run=false pnpm build` (using the installed dependencies). No dependencies were added. Vite base remains `/dashb/`.
- Existing tests: 32 passed using `node --experimental-strip-types --test tests/*.test.ts`.
- `git diff --check`: passed. Fixed-width/min-width and grid risks were re-grepped: remaining large dimensions are bounded containers, desktop breakpoint layouts, contained tables, or clipped decorative artwork.
- The existing Vite chunk-size warning remains: the original app's JavaScript chunk is approximately 1,442 kB, and the responsive app is approximately 1,461 kB before gzip. Bundle splitting is outside this responsive pass.
- Compared the saved original shipping notice diff after normalizing the single CTA height change; all owner edits are retained. The original untracked path list has no removals; only the five new source/audit files listed below were added. Protected assets and output/ were not edited, moved or deleted. All changes remain uncommitted.
- Runtime browser checks could not run in this sandbox (local listening was denied and Chrome aborted). No screenshots or videos were taken. Source/build checks do **not** establish pixel-level layout or interaction correctness.
- On real iOS Safari and Android Chrome, check widths **360, 375, 390, 414, 430, 768 and ≥1024px**, plus landscape: horizontal overflow, both drawers (Tab/Shift+Tab/Escape/backdrop/focus return), nested/native dialogs, keyboard and safe-area behavior, long patient/email/ID strings, map state selection, table scrolling, checkout bars, toast stacking, sticky dialog actions, and reduced-motion behavior. Confirm desktop compositions visually as well.

## Files changed

App / shared UI:

- `index.html`
- `src/main.tsx`
- `src/styles/index.css`
- `src/styles/responsive.css` (new)
- `src/app/App.tsx`
- `src/app/responsive-ui.tsx` (new)
- `src/app/form-input.ts` (new)
- `src/app/AppToast.tsx`
- `src/app/CartConflictModal.tsx`
- `src/app/CartVoucherField.tsx`
- `src/app/EnrollmentModal.tsx`
- `src/app/EpcsSyncNotice.tsx`
- `src/app/ErrorPage.tsx`
- `src/app/SalesCatalogAccessPage.tsx`
- `src/app/ShippingPaymentNotice.tsx` (owner edits retained)
- `src/app/SidebarAlerts.tsx`
- `src/app/StateLicenseDocument.tsx`

Landing / motion:

- `src/app/landing/BottleModel.tsx`
- `src/app/landing/FooterWordmark.tsx`
- `src/app/landing/LandingHero.tsx`
- `src/app/landing/LandingInteractions.tsx`
- `src/app/landing/LandingPage.tsx`
- `src/app/landing/LandingResponsive.css` (new)
- `src/app/landing/LandingSection.tsx`
- `src/app/landing/injection-scene.ts`

Audit / verification record:

- `MOBILE_AUDIT.md` (new)

## Landing hero redesign — October 21, 2026

- Replaced the hero vials, dotted arc and glow dots with a decorative HTML/CSS order workspace, browser frame, facts strip and overlapping pharmacy network card. Reused the dashboard's First Choice, Optimal Balance and Precision logo assets. Preserved PP Mori / Inter typography and the existing `--slrx-action-blue` (#0d1251).
- Desktop uses two columns; tablet stacks the content; below 768px the headline, copy, full-width 52px CTAs and trust line precede a bounded three-row preview. Shrinkable grid tracks and tucked card widths accommodate 360px. Retained the existing mobile drawer, focus/scroll behavior, navigation actions and sticky CTA observers. One h1, focus-visible CTA outlines, no focusable mock controls, and `aria-hidden` decoration. Reduced motion disables hero animations, transitions and perspective.
- Sources: `LandingInteractions.tsx` already defines 16 partner pharmacies, 503A patient prescriptions, 503B office-use supply and nationwide coverage copy. `journey.json` describes licensed partner pharmacies. Product/pharmacy/status names reuse `App.tsx`; no state-count or turnaround claims added.
- Changed in this pass: `LandingHero.tsx`, `LandingHero.css`, new `HeroWorkspace.tsx`, the hero navigation gutter in `LandingResponsive.css`, landing `README.md`, and this audit. Dashboard source, `ShippingPaymentNotice.tsx`, all 23 protected output/asset files and every other starting file remain unchanged. No dependencies, generated images, screenshots, videos, second dev server or prohibited git operations.
- Verification: `pnpm build` passed (existing chunk-size warning); all 32 existing tests and `git diff --check` passed. React server-render checks verified heading count, content order, decorative semantics, image alt attributes and absence of hero vials/canvas. Main JS: **1,495.75 → 1,500.40 kB**; Vite gzip: **488.83 → 488.30 kB**. Three.js was already disconnected and remains absent from the bundle; `BottleModel.tsx` / `injection-scene.ts` are preserved. SHA-256 comparisons confirmed all 24 protected files unchanged and no starting file removed. Live layout/interaction validation remains pending: the sandbox denies connections to the existing :5173 server and the browser connector reports no available browser. The 360px fit is source-reviewed, not browser-measured.
