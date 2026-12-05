# Ananse Stories

A free, offline-friendly story app for children and families. Stories, favorites, text-to-speech, and video placeholders work without an account. A reader profile enables local reading-progress tracking.

## Web beta deployment

This repository is prepared for a **private or small-group web beta**, not yet a broad public launch. The beta identifies itself in the app, links to a privacy notice, requests a nickname instead of a real name, and keeps reading data in local browser/device storage.

1. Review the beta notice in the app and replace the temporary support contact before inviting testers. Do not collect children's identifying information.
2. Deploy to a static host such as Netlify. Set the build command to `npm run build` and the publish directory to `dist`. The `public/_redirects` file lets client-side routes (including story links) fall back to the app entry point.
3. Use the host's generated HTTPS preview URL for a small, supervised test. Keep it unlisted/private if the host supports access controls. Test a direct story URL, refresh, a clean browser session, mobile width, favorites, reading, audio fallback, and sign-out.
4. The donation URL remains a placeholder. Do not enable external payments until the provider page is configured and the link, privacy disclosures, parent gate, and local legal/store rules have been reviewed.

The web export is single-page output because this project's native-dependent routes currently fail Expo static prerendering. The host therefore needs the included SPA fallback rewrite. After deployment, send testers the hosted HTTPS URL, not a local `localhost` address.

## Content and video

The library currently includes 119 catalog entries: 16 existing books, 3 video stories, and 100 generated short-story variations. The short stories are starter content and should be culturally reviewed, edited, illustrated, and expanded before a public launch.

Video entries already use the YouTube embedded-player route. Replace each `YOUTUBE_ID_HERE` value in `src/data/stories.ts` with the 11-character ID from the selected YouTube video. The app deliberately keeps the coming-soon artwork until a valid ID is present.

## Accounts and progress

The current reader profile is a local, name-only prototype. Progress is saved on the same device only after a profile is created; signing out clears saved progress. It is not secure authentication and does not sync across devices. Before production, connect an authentication and data provider (for example, Supabase or Firebase), then scope progress records to the authenticated user ID. Reading all stories must remain available without signing in.

## Donations

Keep the app free and make donations optional. A hosted donation page (Ko-fi, Paystack, or another provider available to your audience) is the lowest-maintenance first step: the provider handles checkout, receipts, and payment security while the app only opens the donation page. Replace `https://ko-fi.com/yourhandle` in `src/config/monetization.ts` with the real HTTPS donation URL. Do not promise premium content or unlock features in return for a gift. Check the current Apple and Google store rules for external donation links before publishing.

For sustained funding, later invite libraries, schools, cultural organizations, and sponsors to fund free story translations, narration, or artwork without putting the stories behind a paywall.

## Development

```sh
npm run start
npm run lint
npm run typecheck
npm run build
```
