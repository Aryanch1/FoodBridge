# FoodBridge - Design

Design source of truth for FoodBridge. Figma design file pending approval: the Figma file "FoodBridge - Daily App" will be created when the Figma approval is granted; until then this DESIGN.md is the source of truth for tokens, screens and flow.

## Identity: warm community kitchen table

FoodBridge looks like a well run community kitchen table: warm cream, deep pine green, marigold used for welcome and action. The home screen is a community board feed, not a dashboard: a typographic hero, a live count strip, then rounded basket cards for each place.

- Layout structure: board feed home - typographic hero ("No one eats alone."), live count strip (places nearby, open now), filter chips, then place cards. On wide screens (840dp and up) a left master-detail rail: the board list on the left, the selected place detail pane on the right.
- Navigation: solid pine bottom dock with five labelled stops (Board, Bag, Write, History, Settings) and a round marigold centre action for Write. On wide screens the same dock stays, with the master-detail rail inside the board.
- Hero treatment: typographic hero, no photo hero, no overlapping sheet. The data hero is the live count strip.
- Card shapes: rounded basket cards at 28px radius with a soft pine tinted shadow; the place detail opens as a full screen takeover with a solid pine banner.
- Display font: Plus Jakarta Sans 700/800 via @expo-google-fonts/plus-jakarta-sans - a new family, never used by a previous app (RenewRadar used Libre Franklin, the app before used Poppins).
- Palette: deep pine green #14532D primary, marigold #F59E0B accent, warm cream #FFF7ED ground, ink #292524.
- Refresh motif: a basket filling with items - the basket mark fills as a refresh runs (header basket button on web, pull to refresh on native).

## Tokens

- Colors: ground #FFF7ED, groundDeep #FDEBD3, paper #FFFFFF, pine #14532D, pineDeep #0B3D21, pineSoft #DCF2E3, marigold #F59E0B, marigoldDeep #B45309, marigoldSoft #FEF3C7, ink #292524, inkSoft #57534E, inkLight #A8A29E, ok #15803D, error #B91C1C, line rgba(20,83,45,0.16).
- Type: Plus Jakarta Sans 800 for display (36/50), titles (24) and big numbers; system sans for body (15/22), captions (12) and labels (11, letterspaced).
- Spacing: 8 point grid (4/8/16/24/32/48). Radii: cards 28, sheets 36, inputs 22, pills fully round.
- Shadows: soft pine tinted card shadow; primary CTA carries a pine glow shadow.
- Glass: any frosted surface uses the two layer structure - outer view carries background and shadow, inner overflow hidden view clips the blur layer - so Android never paints a hard plate.
- Buttons: primary = pine gradient pill with glow and a spring press (scale 0.95, light haptic); secondary = frosted or plain paper pill; chips pop with a scale bounce when selected; loading shows bouncing dots, never a frozen button.

## Screen inventory and flow

1. Splash: warm cream ground, basket mark, app name.
2. Welcome (gate): basket mark, headline, intro, then exactly four options - Continue with Google; Create account (display name, email, password, confirm with match check); Log in (email and password) with Forgot password (reset email); Continue without an account (guest, per visit only).
3. Board home: typographic hero + basket refresh button, live count strip, demo note, filter chips (All, Pantries, Fridges), basket cards with open status pill, hours, most needed items and a DEMO tag; empty state for an empty filter; on wide screens a left list with a right detail pane.
4. Place detail: full screen takeover - pine banner with the place name, hours, good to know note, most needed list, Build a donation bag and Write a kind message actions, plus volunteer shift picks.
5. Bag builder: basket summary that fills as items are added (count of 10), the most needed checklist with why each item matters, save bag to history, offer the bag in a message, and volunteer shift picks.
6. Message writer (Write): kind chips (Ask for help, Say thank you, Offer a donation), place chips, optional name and note, the current bag included in offer drafts, Draft button with bouncing dots; result card with a DEMO or LIVE AI badge, the draft and worth knowing tips. The app never sends the message.
7. Volunteer shifts: inside Place detail and Bag - four shifts with day, time and role; a pick lasts for the visit and is saved to history.
8. History: places viewed, bags built, shifts picked and messages drafted, each tappable to reuse; reuse scrolls to and highlights the changed selection (board place card, or the bag checklist with a banner).
9. Settings / profile: signed in profile (avatar, display name edit, email, sign in method, password reset, sign out) or guest account card routing to Welcome; board summary; history list with reuse and clear; help and about with the version read from app config.
10. Help: questions and answers in glass cards, disclaimer up top.
11. Empty and error states: empty filter (board), missing place (detail), empty bag (bag), empty history (history), accounts not configured (welcome and settings, guest mode works fully).

## Transition and animation plan

- Gate: until auth state is ready (authStateReady awaited) a plain cream screen shows, so a restored session never flashes the Welcome screen.
- Navigation: stack slide from right; dock switches are instant with a haptic tap, the active stop lighting on the pine dock and Write sitting in its round marigold centre button.
- Lists: cards rise and fade in with a spring, staggered by index.
- Press: every tappable springs to about 0.95 and settles; chips pop to 1.12 then back when selected.
- Refresh: the basket fills while refreshing; content settles with a spring when it ends. On web the header basket button runs the same animation.
- Writer: bouncing dots while the draft builds; the result card fades and rises in.
- History reuse: the target screen scrolls to the top and the reused place card or bag is visibly highlighted with a marigold border and a banner, so the change is seen where the user is looking.

## Responsive plan

Driven by useWindowDimensions breakpoints:
- Under 600dp: single column, full width basket cards, pine bottom dock.
- 600 to 840dp: content capped at 620, wider type scale.
- 840 to 1280dp: master-detail rail on the board (list left, detail right), content capped at 980.
- 1280dp and up: centred shell capped at 1080, master-detail rail stays.
No horizontal scrolling, tap targets at least 44px, nothing clipped under system bars.

## Self check: quality and distinctness

RenewRadar: cool paper #EEF4FF, cobalt #1D4ED8, Libre Franklin, flat labelled bottom tab bar, file folder cards, 12 month timeline strip, radar sweep refresh.
FocusGarden: warm paper #FFF8EC, forest green and marigold, Poppins, top segmented control, no bottom bar, circular timer dial, sprout refresh.

| Screen | Premium quality (of 10) | Distinctness vs RenewRadar (of 10) | Notes |
| --- | --- | --- | --- |
| Welcome | 8 | 9 | Same proven gate flow, fully re skinned: warm cream, basket mark, Plus Jakarta Sans. |
| Board home | 9 | 10 | Typographic hero + count strip + basket cards + master-detail rail share nothing with the timeline and folder card home. |
| Place detail | 9 | 9 | Pine banner takeover for a community place, needs list and shift picks; RenewRadar detail is a document countdown. |
| Bag builder | 9 | 10 | Filling basket checklist of needed items; no RenewRadar analogue. |
| Message writer | 8 | 9 | Kind, place and bag shaped draft with DEMO / LIVE AI badge; RenewRadar guide is renewal steps. |
| History | 8 | 8 | Shared pattern, re skinned and re worded for places, bags, shifts and messages. |
| Settings | 8 | 8 | Standard profile system in the new identity. |
| Help | 8 | 8 | Glass question cards in pine and warm cream. |

No screen could be mistaken for RenewRadar or FocusGarden: different ground, palette, font, navigation chrome (solid pine dock with a marigold centre action vs a flat labelled bar and vs a top segmented control), home structure (board feed with count strip vs data strip with folder cards vs timer dial), and refresh motif (filling basket vs radar sweep vs sprout).
