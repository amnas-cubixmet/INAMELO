# Illustrated story and review workflow

Open `/learn/stories/anu-and-the-apple` from Story Theatre or the tutor dashboard. The six-scene adult-review story includes English browser narration, Malayalam text, tap-to-explore words, comprehension, ordering and a tutor-led retell. Apple reuses the existing rotatable model. Read-without-images mode removes the image and video elements while preserving text and activities.

The 30-second read-along is a silent original motion slideshow with English captions and a transcript. Tap **Hear this scene** to play that scene’s bundled draft audio. Malayalam assistance also has a local generated clip. On-device speech remains an alternative for draft text. Timing between that independent narration and the video is deliberately unrelated. Verified phoneme playback remains gated on reviewed local recordings. The story includes no real-life stock footage and no external audio providers or voice capture. See [Academic review](ACADEMIC_REVIEW.md).

## Saving a private draft

1. Use a development PostgreSQL database. Apply `db/001_foundation.sql` if the base schema has not been migrated, then apply `db/002_story_drafts.sql`.
2. Configure the server's `DATABASE_URL` and generate a private `STORY_STUDIO_TOKEN` with at least 32 random characters. In production use HTTPS and keep the whole adult preview behind staff deployment access. Use a runtime database user with only schema usage and SELECT, INSERT, UPDATE rights on `inamelo.story_drafts`.
3. Open `/admin/stories` and load the draft with the token. Change narration, Malayalam text, scene order, target words or questions. Preview or save the draft. The token stays in page memory, and each API request checks it. Concurrent changes are rejected using the saved revision.
4. Request academic and rights review before publication. This slice keeps the public adult-review story on its checked-in version. Production publication, per-user authorization, managed upload, multi-story creation and real learner onboarding remain separate work.

## Media provenance

[The asset manifest](asset-manifest.json) lists original illustrations, the derived motion slideshow, and its captions. This slice embeds no third-party media links. For future candidates, review the terms and each asset record at [Pexels](https://www.pexels.com/license/), [Pixabay](https://pixabay.com/service/license-summary/), [Unsplash](https://unsplash.com/license), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia), [Poly Haven](https://polyhaven.com/license), [Poly Pizza](https://poly.pizza/), [Kenney](https://kenney.nl/), [LottieFiles](https://lottiefiles.com/page/license), [Rive](https://rive.app/), and [StoryWeaver](https://storyweaver.org.in/). Record asset-specific rights, credit and permission for public Git redistribution before committing a file.

## Verification

TypeScript, the production build, five Node tests and 26 Chromium Playwright tests passed. Browser tests covered video playback, captions, 320 px story layout, comprehension, Malayalam help, no-image mode, 3D and access denial. A separate isolated PostgreSQL-compatible PGlite socket test exercised the live Studio form, draft preview, storing and reloading a revision, unauthorized access, rejecting conflicting revisions and keeping changes out of the public story. On-device speech availability, physical iOS/Android testing and academic review remain pending.
