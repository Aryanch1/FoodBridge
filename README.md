# FoodBridge

No one eats alone. FoodBridge is community food help in one calm app: find nearby food pantries and community fridges, see what each place needs most, build a donation bag, pick a volunteer shift, and draft a kind message when words are hard to find.

## Who it helps

Neighbours who need food and want to ask with dignity, donors who want their bag to match what a pantry actually needs, volunteers choosing a shift, and the pantries and fridges themselves, whose most needed lists and hours finally sit in one friendly place.

## Features

- Community board: demo listings for nearby pantries and community fridges, each labelled DEMO, with hours, open now status, area, distance and a most needed list. Filter by pantries or fridges; on wide screens the board becomes a master-detail rail.
- Place detail: hours, good to know notes, the most needed list, and one tap into the bag builder or the message writer, plus volunteer shift picks.
- Donation bag builder: a checklist of the 10 items pantries ask for most, each with why it matters, and a basket that fills as you add items.
- Volunteer shifts: four shifts with day, time and role, pickable from a place page or the bag screen.
- AI message writer: drafts a kind, dignified help request, thank you or donation offer message, shaped by the place, your bag and a short note. Output is labelled DEMO or LIVE AI honestly, and the app never sends anything for you.
- Accounts: the standard sign in system - Continue with Google, Create account, Log in with a forgot password flow, or Continue without an account as a per visit guest. Signed in users stay signed in, can edit their profile picture and display name, and keep their data under their own account only.
- History: places viewed, bags built, shifts picked and messages drafted are saved for one tap reuse, with a clear history control in Settings. Bag and shift selections start fresh every visit.

All board listings are demo data. Always check a real pantry or fridge directly for current hours, stock and rules before you travel or donate.

## Live web app

Live link: added by the publishing run when the deploy lands.

## Design

Design source of truth: DESIGN.md in this repo.

Figma design: design file pending approval - the Figma file "FoodBridge - Daily App" will be created when the Figma approval is granted, and DESIGN.md is the source of truth until then.

Warm community kitchen table identity: warm cream ground, deep pine green and marigold, Plus Jakarta Sans display type, a solid pine bottom dock with a round marigold centre action, rounded basket cards, a master-detail rail on wide screens and a basket filling refresh motif. Responsive from small phones through foldables and tablets to desktop widths.

## Run it

- Web: npm install, then npx expo start --web (or export with npx expo export --platform web).
- Android: Expo Go, or the preview APK build (eas.json, preview profile; GitHub Actions workflow in .github/workflows).
- iOS: Expo Go or the live web app from the same codebase.

## Tech stack

React Native, Expo, TypeScript, Expo Router, Reanimated, Firebase Authentication and Firestore (per user data under users/{uid} with owner only rules), Google Gemini (gemini-3.5-flash-lite) through the Python serverless function in api/ with the key held server side only. When no key or project is configured, the app runs fully in local and guest demo mode.

## Backend

Python (Vercel serverless function, api/message.py): POST /api/message validates its input (400 on a missing or unknown kind, 405 on GET), and answers with a live Gemini draft when GEMINI_API_KEY is set server side; without a key it answers 501 and the app uses its on-device demo writer, labelling that output DEMO.

## License

MIT License. Copyright (c) 2026 Aryanmouli Cherupalli. See LICENSE.
