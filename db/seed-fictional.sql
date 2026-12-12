BEGIN;
SET LOCAL search_path = inamelo, pg_catalog;

INSERT INTO age_categories (id, name, age_min, age_max) VALUES
 ('junior-foundation', 'Junior Foundation', 6, 9),
 ('junior-communication', 'Junior Communication', 6, 9),
 ('middle-foundation', 'Middle Foundation', 10, 13),
 ('middle-communication', 'Middle Communication', 10, 13),
 ('teen-foundation', 'Teen Foundation', 14, 17),
 ('teen-communication', 'Teen Communication', 14, 17)
ON CONFLICT DO NOTHING;

INSERT INTO skill_domains (id, name) VALUES
 ('listening', 'Listening'), ('oral-vocabulary', 'Oral vocabulary'),
 ('phonological-awareness', 'Phonological awareness'), ('letter-recognition', 'Letter recognition'),
 ('letter-sounds', 'Letter-sound knowledge'), ('decoding', 'Decoding'),
 ('word-reading', 'Word reading'), ('comprehension', 'Reading comprehension'),
 ('sentence-formation', 'Sentence formation'), ('writing', 'Writing'),
 ('speaking', 'Speaking and interaction'), ('speaking-reluctance', 'Speaking reluctance')
ON CONFLICT DO NOTHING;

INSERT INTO accounts (id, identity_subject, role) VALUES
 ('c371d0a6-ba45-466c-982d-d0ec3283484e', 'fixture:tutor', 'tutor'),
 ('70f1392a-15b6-4a9c-931e-3dd84f6fc3d1', 'fixture:guardian', 'guardian')
ON CONFLICT DO NOTHING;
INSERT INTO students (id, category_id, display_name) VALUES
 ('88d9036d-45dc-4ba2-a8ca-e6717a081857', 'junior-foundation', 'Fictional learner Anu')
ON CONFLICT DO NOTHING;
INSERT INTO guardian_students (guardian_id, student_id) VALUES
 ('70f1392a-15b6-4a9c-931e-3dd84f6fc3d1', '88d9036d-45dc-4ba2-a8ca-e6717a081857')
ON CONFLICT DO NOTHING;
INSERT INTO tutors_students (tutor_id, student_id) VALUES
 ('c371d0a6-ba45-466c-982d-d0ec3283484e', '88d9036d-45dc-4ba2-a8ca-e6717a081857')
ON CONFLICT DO NOTHING;
COMMIT;
