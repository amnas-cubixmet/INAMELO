# Junior Foundation 10-day implementation

The 10-day programme is available at `/learn/programmes/junior-foundation-10-day` from the Learning Lab and tutor dashboard. Tutors can change the activities for each day, mark days for repetition or skip them, adapt the 60-minute schedule and print a report comparing the baseline and final observations. The plan and progress use the fictional browser profile.

## Audit and delivery

| Library | Audited baseline or issue | Available in this branch |
| --- | --- | --- |
| Alphabet Island | 131 detailed A–Z spelling examples | All 26 letters in both cases, 260 contextual examples, 260 illustrations, 260 word recordings and 132 Malayalam meanings. X is labelled by position, with separate name and sound controls. Guided tracing and case matching are available. |
| Sound Safari | 11 short-vowel practice words and four supplementary patterns | 112 short words, 40 reference sound cards, 30 awareness questions, blending and segmentation. Supplemental categories cover final-e spellings, blends, digraphs and vowel teams. Sound cards await academic review. |
| Consonants and Vowels | Five vowel cards and four recognition questions | A–E–I–O–U and all 21 conventional consonant letters, 40 short-vowel word examples, 65 recognition items and the existing sorting game. |
| Word Workshop | Small starter word set | 112 words across 21 families with a family selector, sound tiles, blending and independent spelling. |
| Greetings | 18 expressions and six scenes | 30 expressions, 15 illustrated situations, selectable roles and line-by-line dialogue. |
| This and That | Eight object types shared with the plural module | 22 object types. 44 scenes with both distance and sentence-choice practice for 88 variations, plus sentence building. |
| These and Those | Fixed plural display and six mixed scenes | Move objects near or far, change the count between one and four, practise 88 scene combinations and arrange sentences. |
| Listening Garden | Small text-assisted quiz | 60 picture-based instructions, including 40 two-step tasks. The activity records text assistance separately. |
| Vocabulary Village | 351 checked-in records | 608 unique words with word recordings, 261 mapped images, 171 example sentences and 73 Malayalam meanings in this library. Search works across categories. |
| Reading Forest | One short shared passage | 112 short words, 60 phrases and 20 passages. The passage library separates supported pattern reading from tutor-read passages. Sentence practice is linked through Sentence City in the programme. |
| Writing Studio | All case forms with basic word tracing | 52 letterforms, 112 writing words and 12 sentence choices. Guided and blank writing, touch/stylus/mouse input, eraser, undo and printing. |
| Sentence City | One sentence ordering activity | 105 audio-supported examples with an ordering mode. |
| Story Theatre | Two illustrated stories and a short text story | Four illustrated stories. The two new stories each have three scenes, independent English and Malayalam audio, sequence tiles, questions and retelling. |
| Speaking Studio | One model activity | 60 picture prompts with optional model responses and no microphone requirement. |
| Conversation World | One shop activity | 25 turn-by-turn situations, 9 with contextual illustrations. |
| Understanding Lab | Small single-story question set | 100 passage-linked questions across 20 passages, with separate supported-reading and tutor-read contexts. |
| Tutor and staff | Fictional preview assignments, editor for six tutor guides, separate story/audio admin | Ten adaptable programme days, editable 60-minute blocks, a printable report, 16 editable tutor guides, 10 editable day templates and a staff-only curriculum coverage view. |

## Bundled recordings and media

The manifest has 1,977 distinct audio targets and 1,955 bundled clips. The library includes 26 letter names, 720 words, 542 sentences and phrases, 38 story clips, 293 instructions, 102 dialogue clips and 208 Malayalam clips. Of 48 isolated-sound or sound-sequence targets, 26 have staff-preview assets and 22 lack a bundled asset. The 40-card sound reference includes 21 bundled drafts. Every isolated sound stays gated by staff approval. The bundled English narration uses the existing offline Flite SLT voice. Malayalam assistance uses offline eSpeak. The bundle includes no academically approved phoneme files.

Missing isolated-sound and sound-sequence assets are `b d ɡ dʒ əʊ ʃ tʃ θ iː juː ɹ ŋ ð ʒ i u ʊ aʊ ɔɪ ɔ ə ɝ`.

New illustrations are original WebP assets, recorded in the asset register. The included real cat clip, the existing Apple read-along video and Apple GLB remain available. [Asset register](asset-manifest.json)

## Staff configuration

Apply `db/005_curriculum_templates.sql` after migrations 001–004 on environments with a configured database. The existing staff token and database settings power the revisioned editor and coverage API. Programme template publication updates the default objective, teaching instructions, correction, independent check and activities for the corresponding day. Tutors can still tailor activities locally. Audio upload, replacement, preview and approval are handled through the existing studio.

Content counts represent implemented draft resources. Outstanding work includes approved human or professionally reviewed sound clips, native review of English and Malayalam audio, additional Vocabulary Village media and translations, animated stroke order, 16 additional illustrated stories, illustrations for 16 conversation situations, expanded video and 3D resources, a full library authoring workflow and durable multi-learner records and appointment booking. Test desktop and mobile-sized Chromium results separately from academic and physical-device review.

## Curriculum references

The sequence moves from sound awareness to word reading and reserves advanced spelling patterns as optional tutor resources. [UFLI Foundations](https://ufli.education.ufl.edu/foundations/) · [Cambridge pronunciation](https://dictionary.cambridge.org/pronunciation/)

Existing photo and video licences remain documented alongside project-generated assets. [Wikimedia Commons reuse](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) · [Pexels licence](https://www.pexels.com/license/) · [Poly Haven licence](https://polyhaven.com/license)
