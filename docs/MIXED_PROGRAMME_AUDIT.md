# Junior Foundation mixed programme audit

This branch implements the mixed-skill sequence specified in [the master blueprint](INAMELO_MASTER_BLUEPRINT.md). The programme route contains ten days, 80 blocks and 60 daily practice seeds. A–Z is available throughout. The public programme remains a fictional browser preview. A separate protected workspace can load authorized records after the database is provisioned. The old browser plan can be imported selectively from **Adapt this day** without rewriting the original.

## Curriculum and coverage

The counts below describe draft inventory. Files and clip references are checked by tests. Academic correctness, accent and picture interpretation require review. Audio counts are distinct recording targets within the indicated module and are not additive across modules.

| Existing area | Actual coverage | Remaining blueprint work |
| --- | --- | --- |
| Alphabet Island | 26 letters, 52 forms, 260 pictured spelling examples with word audio, Malayalam meanings and sentence examples. Case matching and full A–Z navigation. | Confirm accent, labels, meanings and image matches. Author more independent phoneme checks. |
| Sound Safari | 40 foundational sound entries, 30 sound questions, blending and segmentation. 21 of 40 foundational entries have draft local clips. | Academic approval and clean reviewed sound recordings. 30 fresh word transfer records are available through Word Workshop. Academic review of the mappings and sound clips remains. |
| Consonants and Vowels | 65 practice items, 40 short-vowel examples and sorting. | Review pronunciation and difficulty. Add more picture variants. |
| Word Workshop | 121 draft CVC records with local word audio and 22 mapped images. Both the programme and shared Word Workshop filter by taught graphemes. There are 30 draft fresh-word checks with audio deferred until after the first attempt. | Review accent-dependent CVC eligibility and supply more images. |
| Greetings | 30 expressions and 15 illustrated situations. Local recordings support turn-by-turn role-play. | Validate each exchange against the blueprint's dialogue seeds and accepted oral equivalents. |
| This and That | 22 objects, 44 scenes, 88 choice variants. Programme room activity switches the speaker and moves objects by tap. | Independent review of images, prompts, article choice and transfer tasks. |
| These and Those | 88 mixed scene combinations with local sentence clips. Programme scene builder changes count, distance and speaker. | Review each variant and score all grammatical features individually. |
| Listening Garden | 60 illustrated picture-choice activities with local instruction clips. Programme also includes listening tasks and replay/text evidence. | 40 blueprint commands have local audio. Some still need distinct scenes or in-person fulfilment. |
| Vocabulary Village | 609 words with local word audio and 287 mapped images. 287 records have image, Malayalam meaning, part of speech, sentence and corresponding clips. This pass added 25 original pictures and corrected incomplete metadata on existing pictured entries. | Complete at least 213 more records to meet the 500-record requirement. |
| Reading Forest | 121 short words, 60 phrases, 145 sentences and 20 passages. Independent checks in the library require taught letter mappings and separately taught whole words. The passage model and quiz wait for the first reading attempt. Tutor-read texts remain listening activities. | Review prerequisite and vocabulary choices for accent, sequence and grade-appropriate usage. |
| Writing Studio | 52 letterforms, 121 word choices, and 145 selectable model sentences. 20 pictured prompts now support blank drawing, print and optional keyboard response. | Review stroke order and verify printable worksheets with tutors. |
| Sentence City | 145 examples with local audio and reusable ordering, 22 completion items and 22 free-response transfer scenes. | Academic review and more creative sentence variations. |
| Story Theatre | Four blueprint stories with 16 new illustrated scenes, local line narration, questions, sequencing and retell. Four earlier editions remain available. | Review the stories and expand towards 20. Add independent retell assessment variants and Malayalam support for the new stories. |
| Speaking Studio | 60 pictured prompts and 60 model responses with local clips. | Broaden and validate planned greetings, requests and retell variants. |
| Conversation World | 25 illustrated situations with 69 distinct dialogue clips. | Verify all illustrations and candidate responses with tutors. |
| Understanding Lab | 100 questions across 20 reading passages, plus questions on the new story pack. | Review receptive language, supported inference and transfer prompts. |

## Release status

- Bundled library contains 2,286 structurally valid MP3 clips for 2,308 keys. The 22 missing entries are isolated sound recordings for **b, d, ɡ, dʒ, əʊ, ʃ, tʃ, θ, iː, juː, ɹ, ŋ, ð, ʒ, i, u, ʊ, aʊ, ɔɪ, ɔ, ə, ɝ**. Draft phoneme recordings remain gated by staff approval. Sampled audio playback is verified in browser tests. Each generated recording's pronunciation requires academic review.
- PostgreSQL editors for existing Foundation content, story drafts and audio review remain available. This implementation adds a protected tutor and guardian workspace and revision snapshots for the existing module/day editor. The full blueprint still requires provisioned production accounts, a versioned editor for individual blocks and activities, and named academic review.
- New illustrations are recorded in [the asset manifest](asset-manifest.json). No clinical or educational efficacy claim is made by these technical checks. The project is at draft review stage.

## Protected workspace and deployment

1. Back up the PostgreSQL database and apply existing migrations through 005, then apply `db/006_programme_workspace.sql` and `db/007_foundation_revision_history.sql`. The new migrations add tables rather than rewriting learner data. Migration 007 backfills the current draft and last published revision.
2. Configure `DATABASE_URL` server-side. Provision individual tutor/guardian rows in `inamelo.accounts`, their learner assignments, and verified learning-data consent using the existing schema. Issue a short-lived code to each authorized account with `node scripts/issue-programme-code.mjs ACCOUNT_UUID 12`. Share it privately. Revoke it by setting `programme_credentials.revoked_at`, or disable the account to revoke all its codes.
3. Open `/tutor/programme`. Tutors can resume a day/block, save teaching goals and taught mappings, and add item-level evidence. Guardians receive date and observed status per item for their consenting linked learners. Tutor notes, responses, taught mappings and private plan goals stay out of family responses. No child audio or video is recorded.
4. To restore an earlier content revision, load it in the existing Foundation editor, save a new draft and review that draft before publishing. To roll back application code, revert the code commit and leave the additive tables in place until an authorized administrator reviews data retention. Removing migration 006 tables would discard records created in the workspace.

The local production HTTP smoke check used fictional accounts and an isolated PostgreSQL-compatible database. It checked cross-learner denial, guardian write denial, plan storage, idempotent attempt submission, guardian response redaction and immediate denial after consent revocation. Production credentials and learner enrollment are pending. Physical iOS and Android tests and authorized supervised pilot sign-off remain open.
