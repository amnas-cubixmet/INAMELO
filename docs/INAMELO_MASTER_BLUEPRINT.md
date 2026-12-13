<!-- PDF page 1 -->
## Junior Foundation — 10-Day Learning Programme
*MASTER BLUEPRINT*

Curriculum specification • tutor delivery manual • content production brief • website implementation contract

### INAMELO Learning & Development

Learning at your own rhythm.

| Programme | Delivery |
| --- | --- |
| Age group | 6–9 years; placement by demonstrated skill, not school class |
| Format | 10 individual appointments × 60 minutes; vacation only |
| Core focus | Phonics, vowels and consonants, A–Z vocabulary, greetings, this/that, these/those |
| Audience | Academic team, tutors, content producers and Codex / engineering team |

Version 1.0 • 13 December 2026 • Internal working specification

Draft for academic review and technical implementation. Not a completed or validated curriculum; not a guarantee of mastery in ten hours.

---

<!-- PDF page 2 -->
## How to use this document
*PART A / PROGRAMME DESIGN*

One shared specification: the programme must be teachable from Day 1, and the learning library must remain complete and reusable.

| Pages | Section / output |
| --- | --- |
| 3–6 | Repository audit, curriculum boundaries, intake and 10-day overview |
| 7–26 | Ten daily teaching plans; one delivery page and one ready-to-author activity bank per day |
| 27–42 | All 16 existing learning categories: content depth, interaction, media and acceptance criteria |
| 43–49 | Complete A–Z example bank with case/sound cautions and picture briefs |
| 50–56 | Phonics, word reading, greetings, demonstratives, listening, sentences and original stories |
| 57–62 | Programme UI, tutor workflow, data model, audio, media and quality gates |
| 63–64 | Codex implementation contract and references / release decisions |

### Reading order

Academic lead: review pages 4–26 and 50–56 first. Content producer: use pages 27–56 to populate stable content IDs and media requirements. Developer: read the audit, then pages 57–64 and implement one end-to-end day before expanding.

### Status convention

“Existing” means a repository file or documentation was inspected. “Target” means proposed deliverable, not a verified completion count. Every new item begins as draft. Technical success, academic approval and learner readiness are three different release states.

### What not to do

Do not paste this PDF into the interface as a textbook. Convert its examples to structured records with interactions. Do not assume every child must cover all 260 words or all phonics patterns in ten days.

---

<!-- PDF page 3 -->
## Repository audit and correction
*PART A / PROGRAMME DESIGN*

Observed in the GitHub main tree at inspection; deployment and actual audio playback were not tested in this review.

| Observed in source | Required correction |
| --- | --- |
| lib/curriculum/programme.mjs: Days 1–5 divided into A–F, G–L, M–R, S–X, Y–Z. | Replace alphabetical batches with mixed skill sessions. A–Z remains accessible every day. |
| components/VacationProgramme.tsx: three steps, letter lists, area links, browser-only plan. | Build a session player with inline lesson blocks, resource IDs, practice, cues, assessment and day navigation. |
| Existing programme route /learn/programmes/junior-foundation-10-day (source only). | Keep route; make it discoverable and test on production. Add deep links to each day; do not claim the live page exists without testing. |
| docs/VACATION_CURRICULUM.md reports 608 vocabulary words but 261 mapped images; 4 illustrated stories; 9 illustrated conversation situations. | Audit actual media files and item-level gaps. Expand complete records instead of counting bare words. |
| Documentation reports 1,955 bundled audio clips of 1,977 targets; no academically approved phoneme recordings. | Prioritize core sound review and missing audio. Verify real playback and never mark drafts as approved. |

### Protect existing work

Reuse current curriculum, audio packs, content editor, Story Studio and tutor preview. Do not overwrite existing IDs, stored approvals or unrelated routes. Migration from the old browser plan must be explicit and reversible.

Source paths and repository tree SHA: 69b57b30547c0a825b082120f024836e614cde12. Counts above are claims in the repository documentation, not an independently executed test.

---

<!-- PDF page 4 -->
## Academic boundaries and core outcomes
*PART A / PROGRAMME DESIGN*

Ten appointments provide a focused introduction or skill intervention. They are not a complete English course for every learner.

| Core domain | Observable target examples (choose by baseline) |
| --- | --- |
| Listening | Follow a familiar one-step direction, then a new equivalent instruction without text or gesture. |
| Alphabet | Recognize selected unfamiliar uppercase/lowercase pairs from a shuffled set; know the distinction between letter name and sound. |
| Phonics | Hear and identify target sounds; blend and segment short words using taught correspondences. |
| Vocabulary | Identify familiar objects, name them, and use selected words in a phrase or sentence. |
| Communication | Greet and respond appropriately; use this/that/these/those with a clear speaker reference. |
| Reading / writing | Read new decodable words or form selected letters/words where relevant; record assistance. |

### Teaching approach

Use explicit model → guided response → independent check. Teach oral English from Day 1 even when print knowledge is minimal. Introduce a small set of sound correspondences selected by readiness, then mix them in real words; no requirement to finish A–Z before blending.

### Safeguarding and evidence

Do not infer disability from English exposure, accent or one test. Use home-language support where useful. Persistent difficulties across languages, hearing/vision concerns or significant distress require qualified review. The principles draw on literacy guidance; this exact Kerala holiday programme is an unvalidated design.

---

<!-- PDF page 5 -->
## Placement and three adaptive routes
*PART A / PROGRAMME DESIGN*

Use the first session to observe actual abilities. The routes below are internal teaching choices, not three new public courses.

| Domain | Baseline probe / materials |
| --- | --- |
| Listening | Say “Show me the cup” with cup/book/ball; repeat only after recording the first response. |
| Vocabulary | Show four familiar objects; ask the child to name or point. Accept Malayalam explanation separately. |
| Print | Shuffle A, m, S, t, P, a and ask name or match; do not infer sound from name. |
| Sound | Say sun and soap; ask whether the beginning sounds match. Ask child to blend orally after a model. |
| Reading / writing | Ask for a familiar short word, then a new word using known sounds; copy or form a selected letter. |
| Interaction | Role-play meeting a friend, then ask what a nearby object is. Observe response and comfort. |

### Route A — Emerging oral / print

Prioritize listening, meaning, supported greetings and a few sound–letter links; use objects, not text-heavy tasks. No forced reading aloud.

### Route B — Letter-aware, decoding gap

Keep oral communication; select known graphemes, blend and segment short words, introduce a new sound only if ready. Do not re-teach the entire alphabet.

### Route C — Functional reader, weak use

Review relevant sound gaps briefly; spend more time on new sentences, instructions, demonstratives and independent speaking. Offer writing or reading only at appropriate level.

Record each item: independent / with prompt / not yet demonstrated / not assessed. Route assignment is revisable, not a diagnosis.

---

<!-- PDF page 6 -->
## Ten days at a glance
*PART A / PROGRAMME DESIGN*

Every appointment includes oral English and a targeted print/sound task; the daily focus changes, not the alphabet range.

| Day | Focus | Core experience |
| --- | --- | --- |
| 1 | Meet, listen, explore | Intake; familiar objects; hello/name; selected letters and sounds |
| 2 | Sounds and objects | Vowel/consonant recognition; first sounds; classroom objects |
| 3 | Build and blend | Short words from known sounds; actions; this is a… |
| 4 | Vowel patterns in words | Contrast selected short vowels; listen, sort, spell; polite requests |
| 5 | Near and far | This/that with real objects; sound review; simple reading |
| 6 | One and many | These/those; plurals; is/are; word building |
| 7 | Talk in situations | Greetings, polite phrases, everyday dialogue; targeted reading |
| 8 | Read, listen and write | Short connected text; instruction game; meaningful writing |
| 9 | Use English in a story | Integrated story, role-play, creative object scene, transfer |
| 10 | Show what I can do | Parallel assessment, new examples, parent feedback and next goal |

### Session rhythm

5 min welcome • 8 min retrieval • 12 min targeted sound/print • 3 min movement • 12 min oral/visual application • 3 min break • 12 min guided creative practice • 5 min independent check = 60 minutes.

Day 1 and Day 10 use modified assessment timings. Breaks are off-screen. The 60-minute booking is not 60 minutes of continuous screen instruction.

---

<!-- PDF page 7 -->
## Day 01 | Meet, listen and explore
*PART B / DAILY DELIVERY*

Establish a useful baseline and help the child use a few familiar English words and greetings immediately.

### Prepare before class

Cup, book, ball, pencil, fruit; five matching photos; movable A–Z cards; tutor observation panel.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Welcome | Hello! My name is Anu. Invite a response, wave or point; do not force speech. |
| 05–15 | Listen / name baseline | Use cup, book, ball and pencil. Record independent pointing and naming separately. |
| 15–25 | Print / sound sample | Shuffle selected uppercase/lowercase cards. Sample first sounds orally; model only after first attempt. |
| 25–28 | Movement | Find a real object in the room. Keep screen off. |
| 28–40 | Teach | Model “This is a cup” with a nearby cup. Compare two familiar word beginnings; show one or two matching graphemes. |
| 40–43 | Break | Rest eyes and drink water. |
| 43–55 | Create | Choose three objects; child makes a mini “My things” collection and practises hello/name/one sentence. |
| 55–60 | Check | Use a different object and shuffled letter pair; record prompt level and one next goal. |

### If the learner is not ready

Route A: Use two picture choices and model after a first attempt. Route B: Select a few sound–letter links; try oral blending if ready. Route C: Ask for a short introduction and a new object sentence.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 8 -->
## Day 01 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Point | Show me the cup. | Cup; distractors ball/book |
| Name | What is this? [pencil] | Pencil or a pencil |
| Greeting | A friend arrives. What can you say? | Hello / Hi |
| Case | Match A with its small letter. | a; distractors o/e |
| Sound | Do sun and soap begin alike? | Yes; say words without showing print |
| Transfer | Show a bag and ask What is this? | Bag or This is a bag. |

### Creative production activity

My things board: choose or draw three familiar objects, arrange them, say their names. Tutor can add a title and export a simple worksheet.

### Independent check and feedback

Compare pointing vs naming; record the actual examples and response status. No total-score pass/fail.

### Website implementation for this day

Create day-01 with the eight timed block IDs D01-B01…B08. Link the six items as D01-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 9 -->
## Day 02 | Sounds and familiar objects
*PART B / DAILY DELIVERY*

Identify selected vowel and consonant letters and hear the first sound in familiar words while practising functional listening.

### Prepare before class

Letter cards, real book/pen/bag, picture choices, sound tiles, approved recordings or live tutor model.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Greeting | Hello! How are you? Accept a short natural answer. |
| 05–13 | Retrieve | Review yesterday’s two target words and letter pairs in a new order. |
| 13–25 | Sound / print | Sort a small mixed letter set; contrast selected beginning sounds. Use sound and letter-name buttons separately. |
| 25–28 | Movement | Point to an object starting with a selected sound if available. |
| 28–40 | Oral application | Show me the book. Give me the pen. This is my bag. Model, switch roles, then reduce gestures. |
| 40–43 | Break | Off-screen movement. |
| 43–55 | Creative sorting | Build a picture collection for two target sounds; choose captions; add an unrelated image as a contrast. |
| 55–60 | Check | Choose first sound for an untaught picture and sort two new letter cards. |

### If the learner is not ready

Route A: Stay with oral listening and two or three letters. Route B: Map chosen sounds to graphemes and read a known word if ready. Route C: Use two-step directions and explain a sorting choice.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 10 -->
## Day 02 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Sort | Which is a vowel letter? A, M, T | A |
| Sort | Which is a consonant letter? E, B, O | B |
| Hear | Do ball and book begin alike? | Yes |
| Hear | Which starts like sun: soap or dog? | Soap |
| Listen | Give me the pen. | Pen |
| Transfer | Which starts like mango: moon or cup? | Moon |

### Creative production activity

Sound detective: collect three pictures with a shared initial sound; tutor reviews the actual sound mapping, not spelling alone.

### Independent check and feedback

Use equivalent new pictures rather than the teaching set; record whether audio replay or gesture was used.

### Website implementation for this day

Create day-02 with the eight timed block IDs D02-B01…B08. Link the six items as D02-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 11 -->
## Day 03 | Build words and use them
*PART B / DAILY DELIVERY*

Combine known sounds to read or orally blend short words; connect the word to meaning and a spoken sentence.

### Prepare before class

Sound boxes, movable letter tiles, cat/mat/sat/at images as appropriate, real objects, actions video or illustration.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Welcome | Hi! What is your name? |
| 05–13 | Retrieve | Review two known sounds and two object words. |
| 13–25 | Explicit blending | Tutor models selected known sounds, blends left to right, then child blends. Use word chains only when mappings are known. |
| 25–28 | Movement | Act out sit or tap. |
| 28–40 | Meaning | Connect cat, mat, sit, tap to pictures or actions. Say “This is a mat” and ask the child to point. |
| 40–43 | Break | Rest away from screen. |
| 43–55 | Creative tiles | Change one tile at a time: mat → sat → sit (only if sounds are known). Make a mini word strip; read aloud or listen. |
| 55–60 | Check | Offer a new word using known mappings; ask for a picture match and a short spoken phrase. |

### If the learner is not ready

Route A: Oral blending with objects; do not demand print reading. Route B: Choose 3–5 words from known mappings; record unfamiliar transfer. Route C: Build a word chain and use each word in a phrase.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 12 -->
## Day 03 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Blend | Tutor says sounds for mat. What word? | mat |
| Build | Place m, a, t in order. | mat |
| Segment | Move one counter per sound in sit. | 3 counters |
| Change | Change first letter in mat to s. | sat |
| Meaning | Which picture shows a cat? | Cat |
| Transfer | Read tap if t, a, p are known. | tap; no picture until after attempt |

### Creative production activity

Make a three-panel word strip: picture, tiles, sentence. Child chooses a word and gives the tutor a clue.

### Independent check and feedback

Score oral blending, print decoding and meaning separately; never count picture guessing as decoding.

### Website implementation for this day

Create day-03 with the eight timed block IDs D03-B01…B08. Link the six items as D03-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 13 -->
## Day 04 | Vowels in words and polite requests
*PART B / DAILY DELIVERY*

Notice a selected short-vowel contrast in familiar words and use a polite request with a real object.

### Prepare before class

A/E/I/O/U reference cards; pen, pin, cup, cap (safe pictures for sharp objects); tiles; request dialogue cards.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Greetings | Good morning! / Hello! based on context. |
| 05–13 | Retrieve | Revisit two known words and the previous greeting. |
| 13–25 | Vowel focus | Choose one or two vowel contrasts suited to the child. Model pen/pin or cap/cup only after checking accent and familiarity. |
| 25–28 | Movement | Find a book or cup and return. |
| 28–40 | Communication | Model “Can I have the book, please?” and “Thank you.” Switch giver/requester. |
| 40–43 | Break | Off-screen rest. |
| 43–55 | Creative sorting | Create two sound baskets; choose pictures, place tiles, then use one item in a request. |
| 55–60 | Check | New word or picture for the selected pattern; independent request without copying the model. |

### If the learner is not ready

Route A: Use meaningful words and requests; one vowel only if needed. Route B: Contrast two familiar short vowels; do not introduce all five at once. Route C: Practise more contrasts and spontaneous requests.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 14 -->
## Day 04 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Letter | Find the vowel letter in pen. | e |
| Letter | Find the vowel letter in cup. | u |
| Listen | Tutor says pen; choose pen or pin picture. | Pen |
| Build | Complete p _ n for pen. | e; taught mapping only |
| Role-play | Ask for a book politely. | Can I have the book, please? / Book, please. |
| Transfer | Tutor hands over a different object. | Thank you. |

### Creative production activity

Design a tiny request shop with four picture products; tutor plays shopkeeper; learner chooses and asks.

### Independent check and feedback

Check the vowel task with an unpractised item and role-play a new request. Record model dependence.

### Website implementation for this day

Create day-04 with the eight timed block IDs D04-B01…B08. Link the six items as D04-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 15 -->
## Day 05 | This and that: one object
*PART B / DAILY DELIVERY*

Use this and that relative to the speaker; connect accurate article choice with a familiar noun and sound review.

### Prepare before class

Apple, cup, book, bag, ball; near/far scene with stable speaker anchor; sound cards for current target.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Greeting | Say hello and ask about a favourite fruit. |
| 05–13 | Retrieve | Review one polite request and two known words. |
| 13–25 | Phonics | Read or orally blend two to four target words; match one new example to meaning. |
| 25–28 | Movement | Put a real book beside yourself, then farther away. |
| 28–40 | Model distance | This is a book. That is a book. Move the same object; point from the same speaker. Model apple with an. |
| 40–43 | Break | Off-screen. |
| 43–55 | Creative scene | Learner places different objects near or far, predicts sentence, then hears matching audio. Switch speaker and reconsider. |
| 55–60 | Check | Use an unpractised object at both distances without displaying the answer. |

### If the learner is not ready

Route A: Point and repeat this/that; accept one-word response initially. Route B: Build the full sentence with tiles and read a known noun. Route C: Create two new sentences and switch speaker viewpoint.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 16 -->
## Day 05 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Near | One apple next to speaker. | This is an apple. |
| Far | One apple across the room. | That is an apple. |
| Near | One book next to speaker. | This is a book. |
| Article | This is ___ umbrella. | an |
| Move | Move one cup far; say sentence. | That is a cup. |
| Transfer | One bag near the child, who is now speaker. | This is a bag. |

### Creative production activity

My room: drag three objects to near or far spots; child describes two scenes; provide tap controls instead of requiring drag.

### Independent check and feedback

Score meaning of demonstrative separately from article and full sentence; use physical transfer.

### Website implementation for this day

Create day-05 with the eight timed block IDs D05-B01…B08. Link the six items as D05-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 17 -->
## Day 06 | These and those: one and many
*PART B / DAILY DELIVERY*

Use all four demonstratives based on count and distance; pair is/are with singular/plural nouns.

### Prepare before class

Two to four apples, pencils or blocks; speaker marker; adjustable count; singular/plural sound examples.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Welcome | Hello! What do you have today? |
| 05–13 | Retrieve | Use this and that with a new object. |
| 13–25 | Sound / word | Revisit known short words, then listen to singular/plural forms as whole words. Do not imply every -s sounds the same. |
| 25–28 | Movement | Collect two safe objects. |
| 28–40 | Model count/distance | Show one near, one far, two near, two far. Say complete sentences. Model is/are and common plurals. |
| 40–43 | Break | Rest. |
| 43–55 | Creative scene | Learner sets object, count and distance. Ask sentence before playing audio. Swap near/far and one/many. |
| 55–60 | Check | Four mixed new scenes; child chooses demonstrative and optionally says a sentence. |

### If the learner is not ready

Route A: Use one/two contrast with real objects before all four words. Route B: Add sentence tiles and familiar written nouns. Route C: Ask child to invent a scene and explain their choice.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 18 -->
## Day 06 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| One near | 1 pencil near speaker. | This is a pencil. |
| One far | 1 pencil far. | That is a pencil. |
| Many near | 3 books near. | These are books. |
| Many far | 2 boxes far. | Those are boxes. |
| Verb | These ___ mangoes. | are |
| Transfer | 4 cups far; then 1 cup near. | Those are cups. / This is a cup. |

### Creative production activity

Four-corner object studio: child chooses a fruit, changes number and distance, narrates a tiny scene.

### Independent check and feedback

Four mixed scenes; record count, distance, verb and noun separately; do not punish accent.

### Website implementation for this day

Create day-06 with the eight timed block IDs D06-B01…B08. Link the six items as D06-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 19 -->
## Day 07 | Talk in real situations
*PART B / DAILY DELIVERY*

Choose an appropriate greeting, farewell or polite phrase and respond in a short turn-taking dialogue.

### Prepare before class

Scene images for arrival, classroom, shop, bedtime; dialogue audio; role cards; selected sound and word cards.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Welcome | Tutor greets; child chooses response. |
| 05–13 | Retrieve | Two demonstrative scenes and a short word. |
| 13–25 | Target sound / reading | Practise a small sound gap or read familiar dialogue words after model; avoid overloading unfamiliar spellings. |
| 25–28 | Movement | Wave hello and goodbye. |
| 28–40 | Situations | Model morning greeting, request, thanks, farewell; explain good night as parting/bedtime. |
| 40–43 | Break | Rest. |
| 43–55 | Role-play | Learner chooses character and scene; repeat then change object or time. Use an original response, not just multiple choice. |
| 55–60 | Check | New situation with no displayed script; record response and support. |

### If the learner is not ready

Route A: Choose picture and speak one phrase with model if comfortable. Route B: Read selected phrase after hearing it; use role switch. Route C: Improvise two turns and ask a follow-up question.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 20 -->
## Day 07 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Arrival | Meet a friend in the morning. | Good morning / Hello |
| Request | Need water. | Water, please / Can I have some water, please? |
| Thanks | Someone gives you a book. | Thank you |
| Response | Someone says Thank you. | You’re welcome / No problem |
| Farewell | Leaving for home. | Goodbye / See you later |
| Transfer | Going to bed. | Good night |

### Creative production activity

Build a conversation card: choose characters, place, one greeting and a request; tutor plays the other role.

### Independent check and feedback

Use context rather than a single exact answer; accept natural alternatives and record independent turns.

### Website implementation for this day

Create day-07 with the eight timed block IDs D07-B01…B08. Link the six items as D07-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 21 -->
## Day 08 | Read, listen and create writing
*PART B / DAILY DELIVERY*

Apply known sound patterns to a short word/phrase, follow an instruction and write or assemble a meaningful response.

### Prepare before class

Known sound tiles, short controlled text, pencil/paper or tracing pad, picture instructions.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Welcome | Ask how the child is feeling. |
| 05–13 | Retrieve | Read or listen to two known words; one greeting. |
| 13–25 | Target reading | Use words built only from known mappings. Pre-teach any irregular words separately. Read before audio reveal. |
| 25–28 | Movement | Stretch fingers and look away. |
| 28–40 | Listening | Follow one-step directions, then two steps if ready; use replay before optional text support. |
| 40–43 | Break | Off-screen. |
| 43–55 | Creative writing | Draw an object, label it or assemble a sentence. Use actual handwriting when possible, with optional digital tracing. |
| 55–60 | Check | New decodable word or oral alternative; one new direction; record writing assistance. |

### If the learner is not ready

Route A: Listen and draw; form one selected letter; no independent reading claim. Route B: Use a short decodable phrase; segment then spell. Route C: Read a short controlled sentence and write a new object sentence.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 22 -->
## Day 08 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Read | Read mat if mappings are known. | mat |
| Read | Read sat; then sit if vowel is known. | sat / sit |
| Listen | Touch the book. | Book |
| Two steps | Choose the cup, then the ball. | Cup then ball |
| Write | Form selected lowercase letter from memory. | Tutor observes formation |
| Transfer | Label a new picture with known letters. | Correct label or supported approximation recorded |

### Creative production activity

Create a mini picture-label booklet (two pages) with learner-selected object, drawing and word; export only fictional samples in preview.

### Independent check and feedback

Separate decoding, listening, writing and meaning; do not reveal audio before independent reading.

### Website implementation for this day

Create day-08 with the eight timed block IDs D08-B01…B08. Link the six items as D08-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 23 -->
## Day 09 | Use English in a story
*PART B / DAILY DELIVERY*

Apply core vocabulary, greetings and demonstratives to a short illustrated or real-object story; retell independently at the learner’s level.

### Prepare before class

Four original story scenes, sentence audio, familiar objects, sequence tiles, optional captioned video.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Welcome | Ask learner to choose a favourite story object. |
| 05–13 | Retrieve | Two target sounds and two demonstrative scenes. |
| 13–25 | Phonics / print | Select words from today’s story that match known patterns; practise those separately. |
| 25–28 | Movement | Act out pick, give or walk safely. |
| 28–40 | Story | Listen scene by scene; pause for meaning; point to objects and count. Read only suitable words independently. |
| 40–43 | Break | Rest. |
| 43–55 | Create / retell | Reorder four scenes; change one object or greeting; learner tells a new version with tutor support as needed. |
| 55–60 | Check | New picture and one literal question; use a demonstrative or greeting without copying. |

### If the learner is not ready

Route A: Point to pictures and repeat one phrase; retell in Malayalam if needed to check meaning. Route B: Read only decodable words; use simple English retell. Route C: Create an alternate ending or describe a scene without text.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 24 -->
## Day 09 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Who | Who says Good morning? | Anu (Anu’s morning) |
| What | What is near Anu? | A book |
| Count | How many pencils are far? | Two |
| Say | Point to the far pencils. | Those are pencils. |
| Order | Arrange wake up, greet, point to book, put pencils far. | Correct chronological order |
| Transfer | New scene with near cups. | These are cups. |

### Creative production activity

Story maker: choose two characters, two objects, a greeting and one action; produce a four-scene illustrated storyboard with original narration script.

### Independent check and feedback

Differentiate story listening from independent reading. New scene transfer is more informative than memorized dialogue.

### Website implementation for this day

Create day-09 with the eight timed block IDs D09-B01…B08. Link the six items as D09-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 25 -->
## Day 10 | Show what I can do
*PART B / DAILY DELIVERY*

Compare equivalent baseline and final tasks; celebrate genuine progress and identify a next goal without claiming mastery.

### Prepare before class

Parallel assessment set, familiar and new images, letter cards, short word list, report screen; no leaderboard.

| Time | Block | Tutor action / learner experience |
| --- | --- | --- |
| 00–05 | Welcome | Explain that today is a chance to show learning, not an exam. |
| 05–15 | Oral review | Sample new equivalent listening, object naming and greeting tasks. Record first response. |
| 15–25 | Print / sound review | Shuffle letter forms and sample taught sounds; use new decodable words where eligible. |
| 25–28 | Movement | Off-screen break. |
| 28–40 | Communication review | Four mixed demonstrative scenes; one new polite request or role-play. Record assistance. |
| 40–43 | Break | Rest. |
| 43–55 | Creative application | Learner chooses a short activity, draws or explains a picture, and applies selected goals in a new context. |
| 55–60 | Reflect | Record outcome, next step and child-friendly feedback; prepare parent report outside lesson if needed. |

### If the learner is not ready

Route A: Use oral/visual equivalent tasks; mark print skills not assessed when unsuitable. Route B: Use new decodable words with taught correspondences. Route C: Use a new context with open response and optional written sentence.

Time ranges are elapsed minutes, not mandatory clock times. Adapt without removing breaks. Finish with an independent observation; do not count attendance as mastery.

---

<!-- PDF page 26 -->
## Day 10 | Activity pack
*PART B / ACTIVITY AUTHORING*

Use these six original example tasks as the minimum initial day-specific seed. Add equivalent variants using the shared library, not copied questions.

| Activity | Prompt / scene | Expected response / scoring |
| --- | --- | --- |
| Listen | Show me the bag. | Bag (different image from Day 1) |
| Name | What is this? [new cup image] | Cup |
| Case | Match M to its small letter. | m; if taught |
| Decode | Read a new word from known patterns. | Record actual word and response |
| Communicate | Two objects far from speaker. | Those are … |
| Role-play | A friend gives a pencil. | Thank you / natural equivalent |

### Creative production activity

My English mini portfolio: choose three successful activities, one new goal, and a drawing or sentence. No public sharing.

### Independent check and feedback

Compare equivalent tasks, not raw percentages across different difficulty. No clinical labels; recommend qualified review when appropriate.

### Website implementation for this day

Create day-10 with the eight timed block IDs D10-B01…B08. Link the six items as D10-P01…P06. Show the prompt, matched picture/object, approved audio if required, teacher-only answer key, hint, independent attempt state and a route-specific alternative. Preserve session context when launching a shared activity; return to the same block.

Acceptance: all six seed activities must be reachable, and the day must be teachable without leaving the programme for unrelated pages. A picture label is not automatically a tested image or an approved audio file.

---

<!-- PDF page 27 -->
## 01 | Consonants and Vowels
*PART C / MODULE SPECIFICATION*

Five vowel letters and 21 conventional consonant letters, with case recognition and initial sound practice.

P0 / core  •  /learn/vowels-consonants

### Current source and target

Existing documentation: all letters, 40 short-vowel examples and 65 recognition items. Target: retain them, add structured levels and verify real media.

| Mode | Required learning experience |
| --- | --- |
| Learn | Show all 26 letters in both cases. Sort A E I O U from the remaining letters; teach letter classification before contextual sound exceptions. |
| Listen | Choose a short-vowel word pair matched to learner readiness: pen/pin, cap/cup, hat/hit. Use reviewed audio; show pictures after the first listening attempt. |
| Explore | Compare the vowel letters in cat, pen, sit, pot, sun; demonstrate additional patterns such as a_e, ee, oa only when ready. |
| Practice | Sort 10 mixed cards; identify middle letter; find missing vowel; select the picture after hearing a word; build and read a short word. |
| Creative | Make two sound baskets with learner-selected objects. The tutor can create a new sort using curated entries. |

### Acceptance criteria

• All 52 case forms visible; five primary vowel letters distinguishable from 21 consonant letters.

• At least 65 unique practice records; 40 short-vowel word examples; minimum eight per primary spelling vowel.

• Separate letter classification from vowel phonemes. Y as vowel and differing sound spellings are supplementary.

• Every enabled audio or image item resolves; assessment variants must not reveal answers.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 28 -->
## 02 | Greetings
*PART C / MODULE SPECIFICATION*

Natural interaction in familiar settings, not a phrase list alone.

P0 / core  •  /learn/greetings

### Current source and target

Existing documentation: 30 expressions and 15 illustrated situations. Target: confirm all 15 role-plays are complete and add open responses.

| Mode | Required learning experience |
| --- | --- |
| Learn | Group by meeting, time of day, introductions, requesting, thanking, apologizing, and leaving. Include context and Malayalam explanation. |
| Listen | Play each turn as one locally stored clip. Repeat a whole dialogue, then learner chooses a character. |
| Practice | Match phrase to situation; fill missing response; choose morning vs evening; ask for help; practise a farewell. |
| Role switch | Tutor as friend, teacher, shopkeeper or family member. Learner responds without a written prompt when comfortable. |
| Creative | Choose a location, character, greeting and request to build a four-turn dialogue. Tutor reviews before publishing. |

### Acceptance criteria

• 30 expressions; 15 distinct situations; at least 3 dialogue turns per situation where natural.

• All expressions and dialogue turns have same-origin audio and context; appropriate alternatives accepted.

• Good night as bedtime/parting, not a routine arrival greeting. No forced exact scripted response.

• One new role-play situation used for independent observation.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 29 -->
## 03 | This and That
*PART C / MODULE SPECIFICATION*

Teach relative distance for a single object and a complete singular sentence.

P0 / core  •  /learn/this-that

### Current source and target

Existing documentation: 22 object types, 44 near/far scenes, 88 practice variations. Target: verify every scene, include speaker-switch transfer.

| Mode | Required learning experience |
| --- | --- |
| Learn | Place one book beside a visible speaker: This is a book. Move the same book farther: That is a book. |
| Interact | Select a familiar object, drag or tap Near/Far, and show speaker reference. Audio updates only to the matching scene. |
| Practice | Choose this or that before hearing the answer; arrange sentence tiles; choose a/an according to the following sound. |
| Transfer | Switch speaker or use physical objects. Ask the learner to describe a new scene with no answer text. |
| Creative | Room builder: place two objects one at a time, choose speaker position, then narrate each singular scene. |

### Acceptance criteria

• 22 object types minimum; 44 distinct singular scene states; at least 60 unique prompt/scene combinations.

• Distance, speaker anchor, image, text and audio remain synchronized.

• Keyboard and tap alternatives to dragging; no reliance on size alone to indicate distance.

• Correct a/an, singular noun, is; accept natural responses in tutor-scored mode.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 30 -->
## 04 | These and Those
*PART C / MODULE SPECIFICATION*

Use all four demonstratives correctly by number and speaker-relative distance.

P0 / core  •  /learn/these-those

### Current source and target

Existing documentation: 88 mixed scene combinations, count 1–4. Target: ensure all scene/count/number forms and independent checks work.

| Mode | Required learning experience |
| --- | --- |
| Learn | Use one object near/far, then two objects near/far. Compare this is / that is with these are / those are. |
| Interact | Choose object, count (1–4) and near/far. Count shown objects, not duplicated decorative images. |
| Practice | Select demonstrative, verb, plural form, then build or speak the whole sentence. Use a new object for transfer. |
| Plural patterns | Books, cups, cats, dogs, boxes, buses, mangoes, butterflies. Keep irregular plurals optional. |
| Creative | Four-corner object maker: generate a scene, hide sentence, let learner describe it and then reveal model. |

### Acceptance criteria

• 22 object types × four near/far and one/many combinations = at least 88 distinct mixed states.

• All displayed nouns have reviewed singular/plural forms. Counts 2–4 map to plural.

• Every enabled sentence clip matches its canonical text. No stale audio after state changes.

• Check count, distance, demonstrative, verb and noun separately.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 31 -->
## 05 | Alphabet Island
*PART C / MODULE SPECIFICATION*

Complete alphabet reference from Day 1, without assigning alphabetical batches as a daily syllabus.

P0 / core  •  /learn/alphabet

### Current source and target

Existing documentation: 26 letters, 260 examples, 260 illustrations and word clips; 132 Malayalam meanings. Target: finish meanings, captions and sound labels.

| Mode | Required learning experience |
| --- | --- |
| Explore | A–Z navigation always available. Each letter displays uppercase, lowercase, name audio, selected sound mappings and spelling examples. |
| Word gallery | Ten meaningful examples per letter where appropriate; filter start/middle/end. Each card opens picture, spoken word, meaning and sentence. |
| Sound link | Display common sounds separately with distinct recordings. Label spelling-only examples; never infer phonemes from first letter. |
| Practice | Case match, identify a named letter, match first sound, letter tracing, pick the correct picture, independent recognition. |
| Creative | Build my letter collection: learner selects a letter and chooses pictures. Tutor reviews examples; no automatic unsupported word insertion. |

### Acceptance criteria

• 26 letters / 52 case forms; 260 alphabet-linked examples with real picture and word audio.

• All ten examples accessible for a letter; no hard-coded slice(0, 3) limiting browsing.

• X examples explicitly distinguish start and final/medial X; Q and U taught contextually.

• Independent matching and sound checks use unseen variants.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 32 -->
## 06 | Sound Safari
*PART C / MODULE SPECIFICATION*

A systematic sound-to-print resource, sequenced by readiness and integrated with oral language.

P0 / core  •  /learn/phonics

### Current source and target

Existing documentation: 40 sound reference cards, 112 short words, 30 awareness questions; no approved phoneme recordings. Target: repair review gap first.

| Mode | Required learning experience |
| --- | --- |
| Oral awareness | Recognize same/different sounds; clap syllables; identify beginning/end sounds; orally blend and segment. |
| Sound cards | Select a reviewed grapheme–phoneme mapping; play actual clean sound, then word examples. Separate names, sounds, whole words and sequences. |
| Blend | Use sound boxes and tiles. Tutor models continuous blending where appropriate; child reads a fresh word without picture cues. |
| Extend | Introduce digraphs, consonant blends, final-e, vowel teams and alternate spellings only after prerequisites. |
| Creative | Sound detective and word-chain maker: change one sound or grapheme, verify that resulting word is meaningful and eligible. |

### Acceptance criteria

• 40-card reference inventory audited for exact accent and mapping; core approved recordings required before launch.

• At least 30 awareness prompts, 100 eligible short words and 20 transfer items.

• No synthetic IPA readout, inserted schwa or unreviewed phoneme served as approved.

• Track mappings already taught; prevent inappropriate “independent” decoding tasks.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 33 -->
## 07 | Word Workshop
*PART C / MODULE SPECIFICATION*

Meaningful decoding and spelling with full word-family selection.

P0 / supporting phonics  •  /learn/words

### Current source and target

Existing documentation: 112 short words across 21 families. Target: keep families, map prerequisites and add independent variants.

| Mode | Required learning experience |
| --- | --- |
| Learn | Select known sound set or family; show sound boxes, letters and a picture after teaching. Do not enforce one fixed family order. |
| Blend | Tap each sound, combine left to right and play the whole word. Use tutor modelling when isolated approved audio is unavailable. |
| Segment | Hear word without spelling; move one token per sound, choose grapheme tiles, compare to model. |
| Practice | Change one tile, find missing letter, choose word after hearing, spell independently, read new word before reveal. |
| Creative | Build a three-word chain using taught mappings; choose a related picture or make a short phrase. |

### Acceptance criteria

• 112 existing records verified; minimum 100 suitable reviewed decodable words, not duplicate counts.

• Each entry has phoneme count, graphemes, word audio, accent, eligibility and picture status.

• No automatic display of answer text in assessment mode.

• Letter tiles accessible with touch/keyboard; meaningful hints and reset.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 34 -->
## 08 | Listening Garden
*PART C / MODULE SPECIFICATION*

Build understanding of spoken English through action and picture choices.

P1 / daily support  •  /learn/listening

### Current source and target

Existing documentation: 60 picture-based instructions, 40 two-step. Target: verify visuals and add differentiated listening variants.

| Mode | Required learning experience |
| --- | --- |
| Learn | Tutor demonstrates point, show, touch, open, close, give, move and choose with familiar objects. |
| Listen | Play one instruction and allow time to respond. Replay is allowed but recorded; text help optional, separately flagged. |
| Practice | Select object, move it near/far, sort colour or count, perform a safe action. Extend to ordered two-step directions. |
| Transfer | Use real room objects or new scene without printed text. Record which step was completed. |
| Creative | Tutor and child take turns inventing a safe instruction using known words; child directs tutor. |

### Acceptance criteria

• 60 distinct items with at least 20 one-step and 40 two-step, tagged for difficulty.

• All choices have valid visuals; all instructions have matching same-origin clips.

• Do not show text or model by default in independent listening.

• Record replay, visual cues, text support and first response.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 35 -->
## 09 | Vocabulary Village
*PART C / MODULE SPECIFICATION*

Complete word records, searchable by theme and linked into all other modules.

P1 / daily support  •  /learn/vocabulary

### Current source and target

Existing documentation: 608 unique words; 261 mapped images, 171 example sentences, 73 Malayalam meanings. Target: close completeness gaps rather than merely adding words.

| Mode | Required learning experience |
| --- | --- |
| Explore | Browse familiar themes: fruits, animals, school objects, actions, colours, family, home, transport and nature. |
| Word card | Display accurate photo/illustration, word audio, age-appropriate meaning, part of speech and contextual sentence. |
| Practice | Picture match, hear and select, meaning match, category sort, memory, sentence use. Choose distractors with a clear contrast. |
| Transfer | Use real object or a new picture; ask for name, action or phrase without showing model. |
| Creative | Personal picture collection with selected vocabulary; tutor adds original sentence or chooses approved variant. |

### Acceptance criteria

• At least 500 fully populated core records, while preserving the existing 608-word catalogue.

• No count credit for missing word audio, wrong image, incomplete required fields or duplicates.

• Media coverage reported per field and per record, not just word count.

• Search handles case and word variants without confusing separate meanings.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 36 -->
## 10 | Reading Forest
*PART C / MODULE SPECIFICATION*

Short decoding and comprehension practice matched to taught sound patterns.

P1 / daily support  •  /learn/reading

### Current source and target

Existing documentation: 112 short words, 60 phrases, 20 passages. Target: distinguish tutor-read and independently decodable texts accurately.

| Mode | Required learning experience |
| --- | --- |
| Learn | Choose a known sound set; practise isolated word before phrase and connected text. Explicitly teach any irregular word needed. |
| Read | Hide narration and pictures until the first independent attempt. Tutor can reveal and model afterward. |
| Practice | Read a new word, match meaning, reread phrase, identify a relevant word in sentence, answer a literal question. |
| Comprehend | Use separate tutor-read rich stories to develop oral comprehension even when decoding is limited. |
| Creative | Make a two-line label or mini book using words from the taught sound set, with adult help for unsupported words. |

### Acceptance criteria

• At least 100 eligible words, 60 phrases, 80 sentences and 20 passages; classify each by prerequisite.

• Separate oral listening texts, supported reading and independent decoding.

• Do not call a passage decodable if untaught or irregular spellings are unexplained.

• Record oral reading and comprehension as different observations.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 37 -->
## 11 | Writing Studio
*PART C / MODULE SPECIFICATION*

Writing as meaningful formation and expression, not tracing alone.

P1 / daily support  •  /learn/writing

### Current source and target

Existing documentation: 52 case forms, 112 words and 12 sentences; animated stroke-order remains pending. Target: review formation and add creative tasks.

| Mode | Required learning experience |
| --- | --- |
| Learn | Show a selected letter model and formation direction. Use readable, reviewed handwriting style; avoid decorative fonts. |
| Guide | Trace if useful, then copy from a model; let child write on paper or blank digital canvas. |
| Practice | Form known letter, spell by sound, label an image, write a short familiar phrase, assemble sentence before writing. |
| Transfer | Give a new prompt with no dotted model; tutor observes actual formation and support. |
| Creative | Draw and label a favourite object or create a small greeting card. Keep private and export only with permission. |

### Acceptance criteria

• 52 letterforms, 112 word choices and at least 20 short writing prompts; preserve existing choices.

• Reviewed stroke guides, undo, erase, reset, touch, keyboard alternative and printable worksheet.

• Tracing completion is not handwriting mastery. Tutor review rather than unsupported automated scoring.

• No mandatory personal drawing uploads or persistent child images.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 38 -->
## 12 | Sentence City
*PART C / MODULE SPECIFICATION*

Build useful spoken and written sentences with meaningful context.

P1 / daily support  •  /learn/sentences

### Current source and target

Existing documentation: 105 audio-supported sentences. Target: ensure grammar, media and prerequisite tags; add variation and free response.

| Mode | Required learning experience |
| --- | --- |
| Learn | Model I am, I have, I like, I see, this is, those are, simple requests and short descriptions. |
| Build | Move/select word tiles; use fixed canonical sentence and meaningful alternative variants. Read or listen after building. |
| Practice | Choose a/an, is/are, complete a sentence, reorder, match to a picture, say sentence with no model. |
| Transfer | Change object, count or speaker and ask for a new sentence. Do not require one exact string in open speech. |
| Creative | Sentence maker: choose subject, action and object from curated combinations. Show tutor-reviewed grammar constraints. |

### Acceptance criteria

• 105 existing examples audited; minimum 100 distinct meaningful sentences with matching audio.

• At least 30 ordering tasks, 20 completion tasks and 20 transfer scenes.

• Correct agreement, article choice and plural forms; no malformed template output.

• Mark modelled, guided and independent outputs separately.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 39 -->
## 13 | Story Theatre
*PART C / MODULE SPECIFICATION*

Original short illustrated stories reinforcing core vocabulary and communication, not displacing phonics time.

P2 / supplementary  •  /learn/stories

### Current source and target

Existing documentation: four illustrated stories; original target 20. Target: deliver core story pack first, then expand.

| Mode | Required learning experience |
| --- | --- |
| Listen | Choose a short story with 3–6 consistent scenes; play line narration; tap important words for meanings. |
| Explore | Point to objects, count, identify action, compare near/far; pause narration for learner response. |
| Practice | Sequence pictures, answer literal and simple inference questions, retell at appropriate level. |
| Read | Only assign independent reading if eligible; otherwise present as listening or supported reading. |
| Creative | Storyboard maker with approved character/object assets; choose four scenes and dictate or write one line per scene. |

### Acceptance criteria

• Four core stories complete and linked to days before expansion; 20 story target remains supplementary.

• Each core story has 3–6 coherent scenes, matching narration, word links, 4 questions and retell prompt.

• No fake video label: illustrated story, animated scene and actual video identified separately.

• Story timing and vocabulary support align with the selected learning objective.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 40 -->
## 14 | Speaking Studio
*PART C / MODULE SPECIFICATION*

Build oral language and independent expression in a low-pressure environment.

P1 / daily support  •  /learn/speaking

### Current source and target

Existing documentation: 60 picture prompts. Target: validate prompts, images, models and open responses.

| Mode | Required learning experience |
| --- | --- |
| Listen | Hear a word or short model sentence; allow repeat and natural accent. No requirement to imitate an exact accent. |
| Describe | Use picture naming, colour/action description, near/far, count, introduction and short responses. |
| Practice | Tutor models, learner rehearses, then responds to a similar new picture without model. |
| Interact | Ask a question, wait for answer, follow up. Accept pointing or Malayalam bridge initially where appropriate. |
| Creative | Pick a picture and create a short oral caption or role-play. Optional local-only replay with appropriate consent; disabled by default. |

### Acceptance criteria

• 60 distinct prompts across naming, describing, greetings, requests, demonstratives and retell.

• Every prompt has scene, suggested model and alternate acceptable responses.

• No child recording or external voice recognition by default. No speech-score claim.

• Record independence, willingness and meaning separately from accent.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 41 -->
## 15 | Conversation World
*PART C / MODULE SPECIFICATION*

Functional turn-taking in everyday scenarios, with context rather than isolated phrase drills.

P1 / daily support  •  /learn/conversation

### Current source and target

Existing documentation: 25 scenarios, nine with contextual illustrations. Target: close remaining visual gaps and validate all dialogue audio.

| Mode | Required learning experience |
| --- | --- |
| Learn | Select context: home, meeting friend, classroom, fruit shop, travel, asking for help, visiting relatives. |
| Listen | Play individual turns and whole dialogue; show speaker names and scene. Explain polite alternatives. |
| Practice | Choose reply, switch roles, complete missing turn, answer a fresh question. Avoid requiring memorization. |
| Transfer | Change product, time or person; tutor plays the other role without script visible to learner. |
| Creative | Build a four-turn dialogue from curated expressions; allow tutor to type reviewed local content, not publish private learner data. |

### Acceptance criteria

• 25 distinct situations with appropriate visual scenes and 3–6 meaningful turns.

• All dialogue clips match speaker, text and scene; add missing 16 illustrations per current documentation.

• Role switch and replay work; multiple natural responses accepted in tutor mode.

• No external chat or unsupervised adult contact.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 42 -->
## 16 | Understanding Lab
*PART C / MODULE SPECIFICATION*

Understand what a picture, spoken passage or independently read text means.

P1 / daily support  •  /learn/understanding

### Current source and target

Existing documentation: 100 questions across 20 passages. Target: maintain item validity, distinguish task type and improve transfer.

| Mode | Required learning experience |
| --- | --- |
| Learn | Tutor models who/what/where/how many and sequence with a simple scene. Introduce reasons after literal understanding. |
| Listen | Play a short spoken story, then hide text; ask meaning questions. Record replay or prompts. |
| Read | Use eligible text for independent comprehension; do not count a tutor-read answer as reading comprehension. |
| Practice | Literal choice, ordering, identify referent, simple inference supported by evidence, open retell. |
| Creative | Child creates a picture or story ending; tutor asks one new question and records explanation. |

### Acceptance criteria

• 100 linked questions across at least 20 texts/scenes; each has correct answer and evidence.

• Questions distinguish literal, sequence, simple inference and open response.

• No questions whose answer cannot be inferred from displayed or narrated content.

• Mark listening, supported reading and independent reading separately.

All records require stable IDs, skill tags, difficulty, source/rights, media coverage and review status. Counts are targets or source-documented counts, not a new live audit.

---

<!-- PDF page 43 -->
## Alphabet bank | A–D
*PART D / READY-TO-AUTHOR CONTENT*

Ten spelling examples per letter, selected initial-sound practice and original sentence seeds. All are draft until reviewed.

### A a  /  10 examples

Apple, ant, aeroplane, ambulance, arrow, animal, astronaut, alligator, apricot, avocado.

Sound-linked starting set: apple / ant / animal. Aeroplane and apricot may differ by accent; initial A is not always the short vowel.

Sentence seeds: This is an apple. An ant is small. I see an aeroplane.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### B b  /  10 examples

Ball, banana, book, bus, butterfly, bird, bag, bat, bottle, bicycle.

Sound-linked starting set: ball / book / bus. Use initial B in familiar words; model sound without adding a vowel.

Sentence seeds: This is a book. The bus is yellow. I have a ball.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### C c  /  10 examples

Cat, car, cow, cup, coconut, cake, chair, candle, camera, carrot.

Sound-linked starting set: cat / cup / cow. Chair begins with CH, not the same initial sound as cat; teach C before E/I/Y later.

Sentence seeds: This is a cup. The cat sits. I see a coconut.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### D d  /  10 examples

Dog, duck, door, drum, dolphin, doll, deer, donkey, dragonfly, desk.

Sound-linked starting set: dog / duck / desk. Drum and dragonfly have a cluster; isolate D only using a reviewed mapping.

Sentence seeds: The dog runs. This is a doll. Open the door.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

---

<!-- PDF page 44 -->
## Alphabet bank | E–H
*PART D / READY-TO-AUTHOR CONTENT*

Ten spelling examples per letter, selected initial-sound practice and original sentence seeds. All are draft until reviewed.

### E e  /  10 examples

Egg, elephant, eagle, engine, envelope, eye, ear, earth, elbow, eraser.

Sound-linked starting set: egg / elephant / elbow. Eagle, eye, ear and earth begin with different vowel patterns; classify by accent.

Sentence seeds: This is an egg. The elephant is big. I have an eraser.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### F f  /  10 examples

Fish, fan, flower, frog, fork, fox, flag, feather, fire, fruit.

Sound-linked starting set: fish / fan / fox. Flower, frog, flag and fruit begin with clusters; use single consonant examples first.

Sentence seeds: The fish swims. This is a fan. I see a flower.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### G g  /  10 examples

Goat, grapes, garden, gate, gift, glass, grass, guitar, gorilla, giraffe.

Sound-linked starting set: goat / gate / gift. Giraffe has a different first sound; do not group it with goat in sound practice.

Sentence seeds: The goat eats. This is a glass. I see grapes.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### H h  /  10 examples

Hat, hen, horse, house, hand, heart, helicopter, honey, hammer, hippo.

Sound-linked starting set: hat / hen / hand. Use clear initial H examples; avoid implying all written H is pronounced.

Sentence seeds: I have a hat. This is my hand. The hen walks.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

---

<!-- PDF page 45 -->
## Alphabet bank | I–L
*PART D / READY-TO-AUTHOR CONTENT*

Ten spelling examples per letter, selected initial-sound practice and original sentence seeds. All are draft until reviewed.

### I i  /  10 examples

Ice, ink, insect, igloo, island, ice cream, iguana, iron, invitation, inlet.

Sound-linked starting set: ink / insect / igloo. Ice, island and iron use different initial patterns; iron varies by accent.

Sentence seeds: This is ink. I see an insect. I like ice cream.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### J j  /  10 examples

Jam, jar, jeep, juice, jacket, jelly, jackfruit, jug, jet, jigsaw.

Sound-linked starting set: jam / jar / juice. Check initial sound recording; do not teach a voiced affricate as two separate letter names.

Sentence seeds: This is a jar. I like juice. The jet flies.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### K k  /  10 examples

Kite, key, king, kitten, kettle, kiwi, kangaroo, kitchen, koala, keyboard.

Sound-linked starting set: kite / key / kitten. Same common initial sound as C in cat; later explain alternative spellings.

Sentence seeds: I see a kite. This is a key. The kitten sleeps.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### L l  /  10 examples

Lion, leaf, lamp, lemon, ladder, lunch, lock, lake, lizard, lotus.

Sound-linked starting set: leaf / lamp / lemon. Model clear initial L; avoid adding a vowel after consonant.

Sentence seeds: The leaf is green. This is a lamp. I see a lion.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

---

<!-- PDF page 46 -->
## Alphabet bank | M–P
*PART D / READY-TO-AUTHOR CONTENT*

Ten spelling examples per letter, selected initial-sound practice and original sentence seeds. All are draft until reviewed.

### M m  /  10 examples

Mango, monkey, moon, milk, mountain, mat, mouse, mirror, motorbike, mushroom.

Sound-linked starting set: mango / moon / mat. M can be prolonged naturally for blending; avoid pronouncing letter name.

Sentence seeds: This is a mango. I drink milk. The moon is bright.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### N n  /  10 examples

Nest, net, nose, nut, nail, necklace, notebook, newspaper, napkin, needle.

Sound-linked starting set: nest / net / nose. Use clear initial N examples; distinguish N from NG in later patterns.

Sentence seeds: I see a nest. This is my nose. Open the notebook.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### O o  /  10 examples

Orange, owl, ox, onion, octopus, ocean, ostrich, olive, oven, orchid.

Sound-linked starting set: ox / octopus / ostrich. Owl, ocean, onion and oven do not share one initial vowel; review regional pronunciation.

Sentence seeds: This is an orange. The owl flies. I see an octopus.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### P p  /  10 examples

Pen, pencil, pig, pot, papaya, peacock, parrot, pineapple, plate, pumpkin.

Sound-linked starting set: pen / pig / pot. Plate has a cluster. Initial P recording should not include an added vowel.

Sentence seeds: This is a pen. I see a parrot. I like papaya.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

---

<!-- PDF page 47 -->
## Alphabet bank | Q–T
*PART D / READY-TO-AUTHOR CONTENT*

Ten spelling examples per letter, selected initial-sound practice and original sentence seeds. All are draft until reviewed.

### Q q  /  10 examples

Queen, quilt, quail, question, queue, quarter, quick, quiet, quack, quiz.

Sound-linked starting set: queen / quilt / quack. Most listed QU examples begin with a combined sound sequence; queue differs.

Sentence seeds: This is a quilt. The duck says quack. I have a question.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### R r  /  10 examples

Rabbit, rain, rose, ring, rope, rocket, rainbow, rice, road, robot.

Sound-linked starting set: rabbit / rain / ring. Choose intelligible reviewed R model; vowel and final R patterns vary by accent.

Sentence seeds: The rabbit runs. I see a rainbow. This is a rope.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### S s  /  10 examples

Sun, star, soap, ship, sock, spoon, snake, spider, school, shoes.

Sound-linked starting set: sun / soap / sock. Ship and shoes begin with SH. Star/spoon/snake/spider/school begin with clusters.

Sentence seeds: The sun is hot. This is soap. I see a ship.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### T t  /  10 examples

Tiger, tree, table, train, tomato, turtle, telephone, toothbrush, tap, towel.

Sound-linked starting set: tiger / table / tap. Tree and train can have accent-specific cluster realization; use tap first.

Sentence seeds: This is a table. The train moves. Turn off the tap.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

---

<!-- PDF page 48 -->
## Alphabet bank | U–X
*PART D / READY-TO-AUTHOR CONTENT*

Ten spelling examples per letter, selected initial-sound practice and original sentence seeds. All are draft until reviewed.

### U u  /  10 examples

Umbrella, uncle, up, under, uniform, unicorn, utensil, ukulele, upstairs, unzip.

Sound-linked starting set: umbrella / up / under. Uniform and unicorn start with a different sound; ukulele varies.

Sentence seeds: This is an umbrella. Stand up. The ball is under the chair.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### V v  /  10 examples

Van, vase, violin, vegetables, village, vest, volcano, vulture, vacuum, volleyball.

Sound-linked starting set: van / vest / vase. Select familiar words; pronunciation of vase varies by accent.

Sentence seeds: This is a van. I see a vase. The vest is blue.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### W w  /  10 examples

Water, window, whale, watch, wheel, watermelon, wolf, wood, worm, wall.

Sound-linked starting set: water / window / watch. WH realization and vowel patterns vary; avoid pretending all W spellings behave identically.

Sentence seeds: I drink water. Open the window. This is a watch.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### X x  /  10 examples

X-ray, xylophone, box, fox, six, mix, wax, ox, exit, taxi.

Sound-linked starting set: box / fox / six (final X). X-ray starts with the letter name; xylophone begins with a different sound. Exit may vary; taxi has medial X.

Sentence seeds: This is a box. I see a fox. I have six pencils.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

---

<!-- PDF page 49 -->
## Alphabet bank | Y–Z
*PART D / READY-TO-AUTHOR CONTENT*

Ten spelling examples per letter, selected initial-sound practice and original sentence seeds. All are draft until reviewed.

### Y y  /  10 examples

Yellow, yak, yarn, yo-yo, yolk, yogurt, yacht, yam, young, yard.

Sound-linked starting set: yellow / yak / yam. Yolk and yacht include other spelling complexities. Y can be a vowel in other words.

Sentence seeds: This is yellow. I have a yo-yo. The yak is big.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### Z z  /  10 examples

Zebra, zoo, zip, zero, zigzag, zipper, zoom, zucchini, zone, zookeeper.

Sound-linked starting set: zebra / zoo / zip. Z letter name varies (zed/zee); choose model accent consistently.

Sentence seeds: I see a zebra. Close the zip. We visit the zoo.

Activity: find matching case; name a picture; sort the sound-linked examples from other spellings. Create a distinct, recognizable asset per word; actions/positions require contextual illustrations.

### Whole-alphabet transfer pack

Provide a full shuffled 26-letter selector; match uppercase/lowercase; hear a letter name then choose it; show a picture and ask for first letter only if the spelling is appropriate. Sample six new items at a time. Keep sound identification distinct from spelling recognition.

### Content import acceptance

Generate 260 stable links to canonical vocabulary IDs. Check that every entry has position (initial, medial, final), image, pronunciation, meaning, example sentence, accent and review state. A word may link to more than one letter without creating duplicate vocabulary records.

---

<!-- PDF page 50 -->
## Phonics authoring map
*PART D / READY-TO-AUTHOR CONTENT*

Use reviewed sound recordings, not letter-name speech. This is a reference inventory; sequence and exact phonetic realization depend on selected accent and academic review.

| Family | Spelling / examples | Teaching boundary |
| --- | --- | --- |
| Short vowels | a: cat, mat; e: pen, hen; i: sit, pin; o: pot, dog; u: sun, cup | Choose accent-consistent short-vowel targets; do not use all at once. |
| Single consonants | m mat, s sun, t tap, p pen, n net, f fan, l leg, r rat, b bat, d dog, g goat, k kite, c cat | Teach a few known correspondences then blend. Clean stop sounds require review. |
| Other consonants | h hat, j jam, v van, w wet, y yes, z zip; x box; qu queen | X and QU commonly represent sequences; label actual position. |
| Digraphs | sh ship, ch chip, th thin/this, ng ring, ph phone, ck duck | TH has two common sounds; some graphemes share a sound. Optional after readiness. |
| Clusters | st stop, bl black, tr trip, gr grin, nd hand, mp lamp | Clusters contain separate sounds; not equivalent to digraphs. |
| Additional vowel spellings | a_e cake, i_e bike, o_e home, ee tree, oa boat, ai rain, ay day | Supplementary resource; do not add to initial core unless learner ready. |
| Later patterns | oo moon/book, ou cloud, oi coin, oy toy, ar car, or fork, er her | Accent matters; verify examples and prerequisites. |

### Sample practice

Same beginning: sun/soap vs dog. Segment mat into three sound boxes. Blend a new word from known sounds. Compare ship with sip after SH is taught. Ask learner to hear the difference, not guess by illustration.

Release gate: record mapping, exact reviewed audio, accent, reviewer and date. No fixed “44 sounds” claim; sound inventories vary by variety and analysis.

---

<!-- PDF page 51 -->
## Short-word and blending bank
*PART D / READY-TO-AUTHOR CONTENT*

A starter collection of word families for eligible learners. These spellings are not a fixed 10-day sequence and may not rhyme identically in all accents.

| Family | Words | Family | Words |
| --- | --- | --- | --- |
| AT | cat, bat, mat, hat, rat, sat, pat, fat | AN | can, fan, man, pan, van, tan |
| AP | cap, map, tap, nap, lap | AG | bag, rag, tag, wag |
| AM | jam, ham, ram | AD | bad, dad, mad, sad |
| EN | pen, hen, ten, men | ET | pet, net, wet, jet, set, let |
| ED | bed, red, led, fed | EG | leg, peg, beg |
| IN | pin, fin, win, tin, bin | IT | sit, hit, fit, bit, kit |
| IG | pig, big, dig, fig, wig | IP | lip, dip, sip, tip, rip, zip |
| OP | top, mop, hop, pop | OT | pot, hot, cot, dot, not |
| OG | dog, log, fog, bog | OB | job, rob, sob |
| UN | sun, run, fun, bun | UT | nut, hut, cut, but |
| UG | bug, mug, rug, hug, dug | UP | cup, pup |
| UM | gum, hum, sum | UD | mud, bud |

### Word chains

mat → sat → sit; pin → pan → pat; cap → cup → pup; pet → pen → pin. Only use a chain when every correspondence is taught. Change one sound at a time and ask what changed.

### Independent item

Select a previously untaught word from a known sound set; show print without picture or narration. Record decoding first, then reveal meaning and audio. Keep non-picturable verbs as action illustrations or context, not misleading objects.

The collection contains 104 candidate words. Verify accent, familiarity and sound count; some final spellings or words may require adaptation.

---

<!-- PDF page 52 -->
## Greetings and role-play bank
*PART D / READY-TO-AUTHOR CONTENT*

Teach meaning through context. These original mini-dialogues are seed scripts; acceptable natural responses are not limited to the models.

| Situation | Model exchange |
| --- | --- |
| Meeting a friend | A: Hello!  B: Hi!  A: How are you?  B: I’m good, thank you. |
| Morning arrival | A: Good morning!  B: Good morning!  A: Come in, please. |
| Afternoon arrival | A: Good afternoon!  B: Good afternoon!  A: Nice to see you. |
| Evening visit | A: Good evening!  B: Good evening!  A: Welcome! |
| Introduction | A: What is your name?  B: My name is Anu.  A: Nice to meet you. |
| Classroom | A: May I come in?  B: Yes, please.  A: Thank you. |
| Requesting water | A: Can I have some water, please?  B: Here you are.  A: Thank you. |
| Asking for help | A: Excuse me. Can you help me?  B: Yes, of course.  A: Thank you. |
| Receiving a gift | A: This is for you.  B: Thank you very much!  A: You’re welcome. |
| Apology | A: Sorry.  B: That’s okay.  A: Thank you. |
| Offering food | A: Would you like a banana?  B: No, thank you. / Yes, please. |
| Leaving a friend | A: Goodbye!  B: See you later.  A: Take care. |
| End of class | A: See you tomorrow!  B: Bye!  A: Have a nice day. |
| Bedtime | A: Good night!  B: Good night!  A: Sleep well. |
| At home | A: How are you?  B: I’m happy.  A: I’m glad to hear that. |

### Authoring rules

Create scene image, speaker IDs, separate audio per line, context note, alternative responses, role swap and a new transfer scene. Do not present good night as a general greeting. Translate meaning naturally, not word-for-word.

---

<!-- PDF page 53 -->
## Demonstrative scene matrix
*PART D / READY-TO-AUTHOR CONTENT*

A single reusable scene engine can generate meaningful combinations, but every output must remain grammatically and visually correct.

| Singular | Plural | Singular | Plural |
| --- | --- | --- | --- |
| an apple | apples | a mango | mangoes |
| a banana | bananas | a book | books |
| a pencil | pencils | a pen | pens |
| a ball | balls | a bag | bags |
| a cup | cups | a chair | chairs |
| a table | tables | a bottle | bottles |
| a cat | cats | a dog | dogs |
| a bird | birds | a bus | buses |
| a car | cars | a bicycle | bicycles |
| an umbrella | umbrellas | a flower | flowers |
| a box | boxes | a butterfly | butterflies |

| Scene state | Canonical sentence |
| --- | --- |
| One near | This is an apple. |
| One far | That is an apple. |
| Two or more near | These are apples. |
| Two or more far | Those are apples. |

### Practice variants

Choose demonstrative only; choose is/are; choose noun form; assemble sentence; listen and move; describe a new physical scene; switch speaker. Create at least 88 mixed states (22 objects × 4 combinations). Counts 2, 3 and 4 may be extended states, not inflated unique lesson counts.

Implementation: derive canonical sentence from object record, count and relative distance. Use recorded sentence ID; stop previous clip on state change. Do not use depth/size alone as a distance cue.

---

<!-- PDF page 54 -->
## Listening instruction bank
*PART D / READY-TO-AUTHOR CONTENT*

Use spoken commands first; text is optional support. Model safe actions only, and make expected response unambiguous.

| One-step seeds (20) | Two-step seeds (20) |
| --- | --- |
| Point to the apple. | Pick the cup, then pick the ball. |
| Show me the book. | Point to the apple, then point to the book. |
| Touch the red ball. | Choose the red ball, then choose the blue bag. |
| Choose the cup. | Find A, then find a. |
| Find the letter A. | Touch the pencil, then touch the pen. |
| Find the small letter m. | Move the book near, then move it far. |
| Show me two pencils. | Choose one mango, then choose two mangoes. |
| Point to the cat. | Point to the cat, then point to the dog. |
| Move the book near the speaker. | Show me the cup, then give me the book. |
| Move the ball far from the speaker. | Stand up, then sit down. |
| Give me the pen. | Open the book, then close it. |
| Open the book. | Find the vowel A, then find the consonant B. |
| Close the book. | Choose the chair, then choose the table. |
| Stand up. | Point to the near apple, then point to the far apple. |
| Sit down. | Choose two cups, then choose one cup. |
| Wave hello. | Wave hello, then wave goodbye. |
| Point to the blue bag. | Find the ball, then put it near the bag. |
| Choose the bigger apple. | Point to the bird, then point to the flower. |
| Find the vowel letter. | Choose the umbrella, then choose the bottle. |
| Show me one umbrella. | Show me three pencils, then show me one pen. |

### Expansion to 60

Author 20 new two-step combinations with reviewed scene assets and different order/object choices. Each must have actual expected event sequence, accessible alternative and unique ID. Do not count a replay or hint as an additional item.

---

<!-- PDF page 55 -->
## Sentence and creative language bank
*PART D / READY-TO-AUTHOR CONTENT*

Choose sentences by oral-language level, not school class. These are seed patterns for a 100+ sentence library.

| Pattern | Four seed examples |
| --- | --- |
| I am / My name is | I am Anu. \| I am happy. \| My name is Ravi. \| I am ready. |
| I have | I have a book. \| I have a ball. \| I have two pens. \| I have an umbrella. |
| I like | I like mangoes. \| I like milk. \| I like cats. \| I like stories. |
| I can | I can jump. \| I can draw. \| I can read this word. \| I can help. |
| I see | I see a bird. \| I see a bus. \| I see two cups. \| I see a flower. |
| This / That | This is a book. \| That is a bus. \| This is an egg. \| That is a cat. |
| These / Those | These are apples. \| Those are boxes. \| These are pens. \| Those are dogs. |
| It is | It is red. \| It is small. \| It is a mango. \| It is near me. |
| He / She | He is happy. \| She is here. \| He has a bag. \| She has a pencil. |
| Action | The dog runs. \| The bird flies. \| Anu reads. \| Ravi draws. |
| Request | Water, please. \| Can I have a pen? \| Can you help me? \| Please open the book. |
| Place / position | The cup is on the table. \| The ball is under the chair. \| The bag is near me. \| The bus is far away. |

### Create-and-use activities

Build a greeting card, picture label, word chain, room scene, fruit-shop dialogue or four-scene storyboard. Let learners select known vocabulary and say a new sentence. Tutor reviews grammar and meaning; open tasks are not exact-string quizzes.

48 explicit sentence seeds above. Expand with curated object/verb sets, valid articles, number agreement and matching recordings. A sentence with an untaught spelling may be taught orally, not scored as independent decoding.

---

<!-- PDF page 56 -->
## Core story pack
*PART D / READY-TO-AUTHOR CONTENT*

Four original listening stories; the same scenes can support vocabulary, role-play and comprehension. They are not automatically decodable texts.

### Anu’s morning

Scenes: 1. Anu wakes up.  2. She says, “Good morning!”  3. She points to a nearby book. “This is a book.”  4. She puts two pencils far away. “Those are pencils.”

Questions: Who wakes up? — Anu.  What is near her? — A book.  How many pencils? — Two.  What does she say in the morning? — Good morning.

### Ravi at the fruit shop

Scenes: 1. Ravi says, “Hello!”  2. The shopkeeper shows a mango.  3. Ravi says, “A mango, please.”  4. He says, “Thank you!” and leaves.

Questions: Where is Ravi? — Fruit shop.  What does he ask for? — A mango.  What does he say after receiving it? — Thank you.  What happens last? — He leaves.

### The rainy afternoon

Scenes: 1. Diya sees rain.  2. She picks up an umbrella.  3. A friend says, “Can I come with you?”  4. They walk home together.

Questions: What is falling? — Rain.  What does Diya pick up? — Umbrella.  Who asks to join? — A friend.  Why take an umbrella? — To stay dry.

### The little puppy

Scenes: 1. A puppy sits on a mat.  2. Anu sees a ball near her.  3. She rolls the ball to the puppy.  4. The puppy runs to the ball.

Questions: Where does the puppy sit? — On a mat.  What is near Anu? — A ball.  What does she do? — Rolls it.  Where does the puppy run? — To the ball.

### Production instruction

Each story requires four coherent scenes, consistent characters, narrated line audio, word links, four answer-key items, sequence mode and independent retell. Story 1 must be available inside Day 9; use the others as optional resources.

Future supplementary concepts: yellow bus, lost pencil, family breakfast, mango tree, visit to grandma, little boat, pet cat, garden, butterfly, beach, toy shop, water bottle, classroom, bicycle, bird nest, evening walk. Do not delay core release for them.

---

<!-- PDF page 57 -->
## Programme experience and navigation
*PART E / PRODUCT IMPLEMENTATION*

The 10-day programme must be a teachable journey, not a collection of links or alphabetical batches.

| Screen / state | Required behaviour |
| --- | --- |
| Programme landing | Show Day 1–10 overview, duration, individual goals, readiness/continuation status, assigned tutor and next action. Keep A–Z and all 16 libraries accessible. |
| Day session player | Show day goal, eight time blocks, preparation, tutor-only guide, learner activity, previous/next block, optional timer, pause, break screen and resume. |
| Activity view | Present a focused question or interaction. Play relevant audio on explicit tap. Offer hint, replay, keyboard/touch support, retry and next. Hide teacher answer in learner mode. |
| Resource picker | Filter reviewed items by skill, readiness, theme, taught mapping and media status. Tutor can swap an item without resetting session. Preserve return-to-block context. |
| Progress / review | Record independent, prompted, not yet demonstrated and not assessed at item level. Resume from saved block. Completion is attendance / delivery, not mastery. |
| Parent-facing summary | Share concise skill observations and next goal, not public scores, rankings or private notes. Display only to authorized users. |

### Responsive design

Retain INAMELO visual language and existing route. Use a clear mobile-first day stepper, uncluttered large controls, one activity at a time, image alternatives, captions and no autoplay. On larger screens separate tutor guide and learner preview. Use quiet transitions, not distracting reward loops.

### Navigation acceptance

A learner can begin any assigned day, open all required blocks and items, return from shared resources, take breaks and resume. A–Z is fully available on every day; no forced five-day alphabet partition. Deep links preserve authorized day/block context. Test reload, back navigation and device widths.

---

<!-- PDF page 58 -->
## Tutor workspace and learning evidence
*PART E / PRODUCT IMPLEMENTATION*

Tutors need decision support, editable content and honest reporting, without requiring every learner to take the same path.

| Workflow | Fields and actions |
| --- | --- |
| Before session | Review intake observations, route A/B/C, selected targets, previous evidence, materials and approved media. Assign two or three measurable goals. |
| During session | Open teaching cue, model, learner practice, optional hint and independent variant. Mark response status and prompt type. Choose a replacement or stop a task if distress/fatigue. |
| After session | Record item ID, skill, actual response, attempt, assistance, audio/text reveal, tutor note and next step. Keep time spent and attendance separate. |
| Academic review | Review content, accent, mapping, language, visual meaning, answer key, eligibility and media. Approve version with named role, date and change note. |
| Parent report | Summarize baseline vs equivalent later evidence, observed progress, skills still needing support and recommended practice. Do not diagnose or promise fluency. |

### Illustrative evidence record

Day 5 / D05-P02: one far apple; learner says “That is apple” without hint. Demonstrative: independent; article: needs support. Tutor models “That is an apple” afterward. Next check: far umbrella with a new scene. A correct answer after model is not the same as an independent first attempt.

### Release and review

Use fictional learners in development. Tutor-only notes and records require role checks; parent access is scoped to the correct learner. Never record child audio/video by default. Browser-local preview is not a durable multi-learner data solution; label it honestly until protected persistence is implemented.

---

<!-- PDF page 59 -->
## Content architecture and editor
*PART E / PRODUCT IMPLEMENTATION*

Preserve existing modules and IDs; introduce versioned structured records where needed instead of hard-coded duplicated UI copy.

| Entity | Minimum fields |
| --- | --- |
| programme / day / block | Stable ID, version, title, goal, elapsed time, tutor cue, learner view, activity IDs, fallback route, required review, order. |
| skill / mapping | Skill ID, prerequisite IDs, target spelling, phoneme or sequence, accent, example IDs, review status, eligibility rules. |
| vocabulary | Canonical ID, written word, sense, part of speech, meaning, Malayalam support, image, word audio, example sentence, letter-position links, mapping IDs. |
| activity / item | Type, prompt, choices, scene state, accepted response, teacher answer, hint, transfer item, skill tags, difficulty, media IDs, mode, review status. |
| story / dialogue | Scene sequence, character and speaker IDs, text, line audio, asset ID, vocabulary links, questions, alternate response, prerequisite tags. |
| asset / review | Asset ID, kind, storage key, MIME, byte length, source, rights/attribution, accent, checksum, reviewer, state, version. |
| attempt / plan | Learner ID, authorized tutor, day/block/item version, response and assistance, timestamp, observation, next goal; retention controls. |

### Admin implementation

Reuse existing foundation editor and story/audio admin routes. Provide create/edit, structured field validation, asset upload, preview, draft/review/approved/published transitions, revision history and rollback. Publishing must be permissioned; unapproved critical content cannot appear in learner mode. Avoid making database writes from public learner components.

Migration: inspect current schema and deployment settings; back up, add compatible migrations, seed only missing content, preserve approved records and document rollback. Never expose connection strings or staff tokens.

---

<!-- PDF page 60 -->
## Audio production and playback
*PART E / PRODUCT IMPLEMENTATION*

The pronunciation library is a core educational dependency. Generate or record once; store permitted files and serve from INAMELO-controlled infrastructure.

| Audio class | Production and gating |
| --- | --- |
| Letter names | 26 recordings; choose consistent zed/zee and model accent. Clearly label name versus sound. |
| Phonemes / sequences | Reviewed clean recordings per exact mapping and accent. No text-to-speech reading IPA. Stop consonants, clusters and alternate spellings require expert checking. |
| Words / sentences | One canonical clip per text/locale/voice version where practical; use correct sense and natural pronunciation. Pre-record demonstrative and greeting variants. |
| Instructions / stories | Clip per instruction, scene line and dialogue turn. Malayalam support is separate; confirm natural wording with reviewer. |
| Playback | Explicit play, pause/stop, replay, rate where appropriate, progress, errors and accessible labels. Stop stale/overlapping clips on navigation or scene change. |
| Storage / serving | Retain existing audio packs and manifest if compatible. Bundled files deploy with build; runtime uploads need persistent storage. Same-origin authenticated routes as needed; correct MIME and range handling. |

### Coverage and review

Generate required clip IDs from published content, check file existence, MIME, duration and matching text; report required, present, approved, missing, invalid and playback-verified counts separately. Do not label machine-generated clips approved. If reviewed isolated sounds are unavailable, disable learner playback and provide an explicit staff-only tutor-model alternative until approved.

No third-party speech endpoint on each click; no secret keys in the client. Physical iOS/Android testing remains necessary even after desktop tests.

---

<!-- PDF page 61 -->
## Visual assets and creative tools
*PART E / PRODUCT IMPLEMENTATION*

Use recognizable visual media that teaches meaning. Every required image must depict the actual word, object count or scene.

| Asset / tool | Implementation detail |
| --- | --- |
| Vocabulary pictures | Use owned or commercially permitted photographs / illustrations. Crop consistently, descriptive alt text, small mobile rendition, transparent backgrounds only where useful. |
| Phonics / letter art | Use readable upper/lowercase letterforms. Pair with reviewed sound examples; avoid decorative text that changes letter shape. |
| Near/far and one/many scenes | Use a speaker marker, ground plane and explicit near/far zones. Count actual objects; keep selected object clear. Motion optional and reduced-motion friendly. |
| Story scenes / video | Maintain character consistency, clear action and line narration. Prefer light illustrated sequence; video is optional with captions, controls and static fallback. |
| 3D / interactive objects | Only if needed for rotation or exploration. Lazy-load, provide still image fallback and test lower-powered phones. Do not block learning on model loading. |
| Creative tools | Word strip, sound basket, greeting card, room builder, scene maker, picture labels, story sequence and dialogue builder. Allow simple tap choices and tutor-guided free expression. |

### Asset workflow

Maintain source/creator/license/attribution/permission and original or derived status per asset; record stable storage key and checksum. Verify commercial use and redistribution terms before importing. Do not hotlink random images or copy copyrighted course media. Use alt text and meaningful fallbacks; no generic placeholder counted as complete.

Keep video and 3D resources supplementary. Core phonics, words, greetings and demonstrative activities must function on mobile and modest connectivity.

---

<!-- PDF page 62 -->
## QA, coverage and launch gates
*PART E / PRODUCT IMPLEMENTATION*

Release only after the core programme is both technically usable and academically reviewed. Expanded library targets remain staged.

| Gate | Evidence required |
| --- | --- |
| G1: Build / routes | Install with lockfile; resolve genuine missing dependencies; run typecheck, lint, unit/integration tests and production build. Confirm all 16 modules and 10 days render. |
| G2: Content integrity | No duplicate canonical IDs, broken references, empty lesson blocks or invalid answer keys. Audit 26 letters, 52 forms, 260 letter links, core sounds, word bank, greetings and all 88 mixed scenes. |
| G3: Media integrity | All required core images and clips resolve; playback is real and corresponds to the intended text/sound. Check storage, MIME, duration, stale audio, mobile interaction and access policy. |
| G4: Learning logic | Validate count/distance, a/an, plurals, eligibility, prompt/reveal states and alternate answers. Test route A/B/C with fictional learners; do not expose answers before independent attempts. |
| G5: Academic review | Named qualified reviewer checks mappings, pronunciation, sequence, instructions, grammar, Malayalam support and assessment suitability. Sign-off by version. |
| G6: Pilot readiness | Role access, guardian information, consent where applicable, protected learner records, staff supervision and escalation. Adult usability check before any authorized child pilot. |

### Reporting

For every category output target vs actual item count, required media vs present vs verified, academic approvals, blockers and test results. Include exact commands, commit/PR link and deployment status when actually performed. Never infer success from a generated file count.

Definition of done: all P0 core requirements pass the above gates, all 10 days are teachable, and supporting content needed by those days is complete. P2 breadth may remain a clearly labelled backlog.

---

<!-- PDF page 63 -->
## Master implementation contract
*PART F / CODEX HANDOFF*

Copy this instruction together with the full document (or the matching Markdown source) into the repository coding agent.

### Mission

Act as senior full-stack engineer, curriculum implementation specialist and QA lead for INAMELO. Read this entire blueprint, inspect the latest main branch at https://github.com/amnas-cubixmet/INAMELO.git and implement actual working changes, not mockups or new empty categories. Preserve existing functionality and data.

### Execution order

1. Audit current routes, content, audio packs, editor, data schema, dependency and deployment configuration. Produce an item-level gap list. 2. Replace letter-batch programme logic with the ten mixed-skill sessions and build the day player. 3. Implement Day 1 end-to-end, including tutor view, activity pack, creative task, assessment and resume. 4. Extend through Day 10. 5. Complete and verify P0 libraries; then daily support modules and supplementary breadth. 6. Implement permissioned content management and coverage reports.

### Non-negotiable content rules

All 26 letters and 52 forms are available from Day 1. Do not limit phonics to alphabetical teaching. Keep oral English, reading, writing and creative practice appropriately mixed. Separate spelling from sound and independent checks from modelled practice. Use actual own-hosted, permitted audio and images; no placeholders, fake playback or fabricated approval. The large library is for tutor selection, not a ten-day memorization quota.

### Technical deliverables

Use existing architecture and package manager; make compatible migrations and stable resource IDs. Implement accessible mobile controls, same-origin media, persistent storage where needed, secure role access and tests. Do not delete functions to hide dependency errors. Run the existing scripts, fix failures and document unresolved limitations. Create meaningful commits; merge/deploy only with authorization and after gates pass.

### Final report

Provide completed vs pending scope, exact counts, missing media, review state, test commands/results, changed files, commit or PR and verified deployment status. Stop and report a blocker if a credential, licensed asset or professional review is unavailable. Never claim incomplete features are complete.

---

<!-- PDF page 64 -->
## Reference notes and release decisions
*PART F / CODEX HANDOFF*

This document combines inspected repository evidence, established instructional principles and proposed product design. The specific programme is not independently validated.

### Repository sources (inspected)

https://github.com/amnas-cubixmet/INAMELO • main tree 69b57b30547c0a825b082120f024836e614cde12. Key files: lib/curriculum/programme.mjs; components/VacationProgramme.tsx; app/learn/programmes/junior-foundation-10-day/page.tsx; docs/VACATION_CURRICULUM.md; lib/curriculum/coverage.mjs. Repository claims about media and tests are not new verification of live production.

### Instructional reference points

Prior INAMELO Deep Research Report (12 December 2026) provides planning context. UFLI Foundations — https://ufli.education.ufl.edu/foundations/ — systematic foundational literacy instruction and scope/sequence principles. IES / What Works Clearinghouse, Foundational Skills to Support Reading for Understanding in Kindergarten Through 3rd Grade (2016) — https://ies.ed.gov/ncee/wwc/PracticeGuide/21 — sound–letter links, decoding and connected text. Cambridge Dictionary — https://dictionary.cambridge.org/pronunciation/ — word pronunciation reference; do not redistribute audio without permission.

### Media and technical reference points

Next.js public folder documentation — https://nextjs.org/docs/app/api-reference/file-conventions/public-folder — bundled static assets; use persistent storage for runtime uploads. Wikimedia Commons reuse guidance — https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia — check individual licenses. Pexels — https://www.pexels.com/license/; Poly Haven — https://polyhaven.com/license. These are reference sources, not pre-cleared assets.

### Decisions before child-facing release

Academic lead confirms accent, exact sound inventory, first target sets, tutor training and assessment criteria. Operations confirms vacation scheduling and protected records. Developer confirms actual deployment and storage configuration. The proposed content counts, 10-day session sequence and route design are draft specifications requiring review; no actual child outcomes, new media production or code deployment are claimed.

End of blueprint • INAMELO Learning & Development • v1.0

---
