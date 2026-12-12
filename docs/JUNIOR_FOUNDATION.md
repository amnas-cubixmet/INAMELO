# Junior Foundation modules

| Module | Route | Activities |
| --- | --- | --- |
| Phonics | /learn/phonics | Beginning, ending and middle sounds, rhyming, syllables, blending, segmentation and independent reading. Eleven CVC words and tutor-unlockable long-vowel, blend, digraph and vowel-team practice. |
| Consonants and Vowels | /learn/vowels-consonants | Five vowel-letter cards, consonant explorer, sorting, letter listening and missing-vowel questions. |
| A–Z Vocabulary | /learn/alphabet | 131 illustrated entries with word audio, Malayalam definitions, example sentences with audio, spelling notes and capital–small matching. Apple opens the existing 3D view. |
| Greetings | /learn/greetings | 18 expressions, six situations, two selectable speaking roles, listen and repeat, and a contextual challenge. |
| This and That | /learn/this-that | Move one object, hear the resulting sentence, identify near/far and arrange the sentence. |
| These and Those | /learn/these-those | Change the distance or number, hear the sentence and practise all four demonstratives. |
| Anu’s Morning | /learn/stories/anu-morning | Five original illustrated scenes, English narration, Malayalam assistance, module links and comprehension. |

Guides in the tutor workspace provide an objective, sequence, common correction and independent check per module. Tutors can assign any module in the existing fictional profile. Progress is kept in the same browser.

## Media and review

The A–Z grid reuses the existing illustration sets and includes original new art in `public/foundation`. Phonics includes a real CC0 cat photo by Asabae2752 and an optional short muted MP4 adapted from Shannon McGee’s CC BY-SA 2.0 video. Attribution and modifications are recorded in [the asset register](asset-manifest.json). The optional Apple GLB and captioned Anu and the Apple slideshow are existing assets. Anu’s Morning is illustrated with separately playable speech. No full-animation video is included for that story.

The [audio inventory](AUDIO.md) records 927 targets, 917 bundled drafts and 10 missing sound targets. Of the bundled drafts, 23 isolated sounds are staff-only. No checked-in recording is academically approved.

## Staff workflow

Apply `db/004_foundation_modules.sql` after the base migration. With `DATABASE_URL` and the existing `AUDIO_ADMIN_TOKEN` configured, `/admin/foundation` lets staff edit, preview, save and publish revisioned tutor guidance and a supplemental assessment question. The current public lesson stays on its checked-in default or previously reviewed revision while staff edit a draft. The existing audio and story editors remain separate. The protected audio inventory identifies missing, invalid and unreviewed sound files.

General media uploads, adding arbitrary lesson/game types, per-staff accounts, real learner records, and appointment booking are outside this implementation. The module content and assets are adult-review drafts.

## References

Original practice content uses ordered exposure from phonological awareness through decoding. [UFLI Foundations](https://ufli.education.ufl.edu/foundations/)

Media source candidates and redistribution guidance were checked individually. [Wikimedia Commons reuse](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) · [Pexels](https://www.pexels.com/license/) · [Pixabay](https://pixabay.com/service/license-summary/) · [Poly Pizza](https://poly.pizza/) · [Poly Haven](https://polyhaven.com/license) · [Kenney](https://kenney.nl/assets) · [LottieFiles](https://lottiefiles.com/page/license) · [Model Viewer](https://modelviewer.dev/)
