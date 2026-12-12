# Junior Foundation audio

Standard lesson controls play same-origin MP3 first. All clips include play, pause and stop. Expanded controls include replay, playback speed, volume and a selection of British, Indian or American device speech when the operating system supplies those voices. Malayalam uses a Malayalam recording or device voice. Audio progresses from the actual media clock. Fallback voice errors show an explicit retry. The optional online browser voice sends only the prepared text after an explicit user choice. No learner recording is collected.

## Built-in inventory

| Category | Required | Generated draft MP3s | Missing |
| --- | ---: | ---: | ---: |
| Letter names | 26 | 26 | 0 |
| Sound targets, including existing sound clusters | 33 | 23 | 10 |
| Words | 431 | 431 | 0 |
| Sentences | 182 | 182 | 0 |
| Story narration | 12 | 12 | 0 |
| Instructions | 45 | 45 | 0 |
| Conversation lines | 32 | 32 | 0 |
| Malayalam meanings and explanations | 166 | 166 | 0 |
| **Total** | **927** | **917** | **10** |

The checked-in library contains zero academically approved clips. The 23 isolated draft sound experiments are restricted to staff. The ten sound targets without a file are /b/, /d/, /ɡ/, /dʒ/, /əʊ/, /ʃ/, /tʃ/, /θ/, /iː/ and the /j/ + /uː/ sequence in *unicorn*. Staff must upload and approve a suitable recording before any isolated sound becomes playable. Letter names, words and sentences are separately recorded.

New modules use a single bundled English voice and local Malayalam clips for help. The lessons retain the existing application-controlled playback engine and slow mode for expanded controls, and the alphabet grid retains its compact one-button controls. The English word voice uses American English. IPA examples can differ by accent and remain draft, particularly the short-o and long-o examples.


## Rights and reproduction

English assets are original output of CMU Flite with its SLT voice and use American English pronunciation. Malayalam and the private isolated phoneme tests are original formant synthesizer output from eSpeak NG. The code or voice distributions of these synthesizers are not bundled. See the [Flite copying terms](https://github.com/festvox/flite/blob/master/COPYING), [eSpeak NG project](https://github.com/espeak-ng/espeak-ng), [Cambridge pronunciation reference](https://dictionary.cambridge.org/pronunciation/), and [UFLI Foundations](https://ufli.education.ufl.edu/foundations/). Dictionary and course audio were not copied.

`scripts/generate-audio-packs.py` creates lesson MP3 segments from the source content using FFmpeg/Flite and an installed `espeakng-loader` library. Set `ESPEAKNG_LOADER_DIR` to its library and voice data directory. The server serves an individual MP3 at a time from compact files in `audio-packs`. Safari-style byte ranges are supported. The files are private to the server and Next output tracing includes them. Browser device voice choice does not change the accent of the local recording. Approved replacement recordings retain the source details recorded by staff.

Optional Azure and Google authoring is via `scripts/render-speech-provider.mjs` using the operator’s existing credentials and an explicit opt-in for metered requests. It works only with predefined non-phoneme lesson text, generates one draft file, and is disconnected from the browser and production request path. No cloud service was purchased, enabled or called for this work. Confirm the provider’s terms before redistributing generated output. [Azure REST reference](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/rest-text-to-speech) · [Google synthesis reference](https://docs.cloud.google.com/text-to-speech/docs/reference/rest/v1/text/synthesize)

## Staff workflow and deployment

1. For adult-review deployments, enable staff deployment protection and HTTPS. Set a private random `AUDIO_ADMIN_TOKEN` of at least 32 characters. Configure `DATABASE_URL` if recording changes should persist. Run the base migration and `db/003_audio_recordings.sql` with the migration owner.
2. In `/admin/audio`, load coverage, filter, select a row and load its preview. Compare the clip with the intended locale, word or sound. Upload or replace the MP3 with documented provenance and redistribution permission. The limit is 3 MB.
3. Preview the replacement. Enter the review note and approve the current recording. Replacing it automatically moves the replacement back to draft. At launch, child-facing isolated sounds require an approved file, enforced by the public audio endpoint.
4. The staff token is a private preview credential. Production accounts, per-reviewer identity and young learner access remain deployment prerequisites.

Bundled audio works without configuring either secret. In a database outage the base MP3s remain playable and previously approved sounds fail closed. Device voices and audio playback can differ by OS. Physical iOS/Safari and Android verification is still pending.

## Verification

TypeScript and the Next.js production build passed. Six Node tests passed, including a check of every generated MP3 and its inventory entry. Thirty-six Chromium tests passed in desktop and touch-emulated mobile projects. They verify real MP3 playback with browser speech disabled, elapsed playback progress, slow speed, separate story narration, byte-range responses, separate letter and phoneme controls, delayed local voices and protected phoneme downloads. An isolated PostgreSQL-compatible PGlite test exercised dashboard access, upload, approval and playback using fictional review data.
