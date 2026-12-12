# Junior Foundation development preview

## Implemented

| Phase | This branch |
| --- | --- |
| 1. Architecture | Existing App Router project and lockfile retained. Responsive layouts, local typefaces, and a PostgreSQL migration with fictional seed data. |
| 2. Alphabet, phonics and vocabulary | 26 letters, 130 spelling examples, separate draft sound mappings, six CVC examples, and 351 unique draft vocabulary entries across 29 categories. Nine vocabulary entries have illustrations, Malayalam meanings and original example sentences. |
| 3. Learning activities | Twelve individually linkable areas. Choice and ordering practice, memory cards, picture matching, SVG tracing for both letter cases and CVC words, sentence building, story sequencing, reading checks and guided oral practice. Lazy Apple GLB viewer and WebP fallback. |
| 4. Tutor workspace | Fictional learner Anu, 12 skill observations, suggestions from gaps, direct assignments, and a configurable 60-minute plan. Assignments and practice markers persist on the same browser. |
| 5. Parent, admin and finance | Database foundations for account roles, content review, consent, scheduling, bundles, payments and compensation. Application workflows and portals remain to be built. |
| 6. Quality | TypeScript, production build, regression tests and a separate academic review checklist. Production security and physical-device testing remain. |
| 7. Other age groups | Six draft age categories in the database seed. Junior Foundation is the sole category exposed in the interface. |

Browser preview completion means an activity has been practised. Tutor observations remain independent of that indicator. Use the tutor preview's **Clear fictional preview data** action on a shared device.

## Audio integration

- The approved-recording manifest in `lib/audio.ts` accepts a content key such as `phoneme:k`, a locale, local source under `public/audio/`, and an approval state. Register a clip after review and redistribution clearance, then commit the media and manifest change. Draft recordings remain gated.
- Whole words, letters, sentences and narration prefer an on-device voice matching the activity locale, then another local voice of the same language. The preview prefers en-GB. Voice loading waits briefly for voiceschanged. If local speech fails, the prepared lesson text can be sent to browser speech by explicitly choosing Try browser voice; the browser may use an online service. Never use that fallback for private learner or tutor-entered text. Slow playback and volume apply to the next start or replay.
- The phoneme path requires an approved local recording. This branch ships with zero approved clips. CVC blending animates letters and plays the whole word separately.
- Azure Speech integration, staff audio uploads, and child microphone access remain pending. There are no application-managed remote speech API calls; the explicit browser retry may use the browser's online speech provider.

## Database and authorization

The PostgreSQL migration and seed are ready for isolated development:

```sh
psql "${DATABASE_URL}" -v ON_ERROR_STOP=1 -f db/001_foundation.sql
psql "${DATABASE_URL}" -v ON_ERROR_STOP=1 -f db/seed-fictional.sql
```

Apply migrations once using the schema owner. The fictional seed can be rerun. The existing learning and tutor pages work without a database connection. The opt-in Story Studio uses PostgreSQL for private drafts. See [Story Studio](docs/STORY_STUDIO.md). The migration denies default public access and includes relationships, review fields, publication constraints and audit record structure. A future server integration must enforce role ownership and per-record access, reviewer permissions, publication transitions, consent and retention. The schema owner is for migrations. Use a least-privileged runtime role after implementing access control.

## Protected preview deployment

Import the repository into Vercel with the Next.js preset and Node.js 22 or newer. Use the development branch as a Preview deployment and verify that Deployment Protection covers every accessible preview URL before sharing it with adult testers. Build command is `npm run build`. The preview needs no environment variables. Real learner onboarding requires authenticated guardian, learner, tutor and staff flows, consent and deletion workflows, upload validation, rate limiting, academic approvals, and an India-specific privacy review.

Read the [Vercel Deployment Protection documentation](https://vercel.com/docs/deployment-protection) and the [Digital Personal Data Protection Rules, 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf).

## Pending production work

Complete the phonics sequence and prerequisite progression, pronunciation packs, pictures and example sentences across the full vocabulary catalogue, verified stroke-order guides, the remaining 3D objects, additional stories and role-plays, optional consent-aware local voice practice, and per-game tutor override. Connect role-protected assignments and progress, a versioned admin review and publication workflow, parent reports, live classroom synchronization, scheduling, course bundles and finance. PWA, physical iOS and Android, Safari, assistive technology and complete accessibility testing are pending.

## Technical validation

`npm test` checks content integrity, the apple GLB container, database migration and seed execution, publication constraints, and absence of default read access for a new database role. Playwright checks selected representative activities and layout at 320, 360, 390, 430, 768 and 1280 CSS pixels. It runs against the production build. Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to point to an alternate Chromium binary when needed. Browser viewport emulation is distinct from physical-device testing. Academic approval, audio accent accuracy and educational outcomes require separate review.
