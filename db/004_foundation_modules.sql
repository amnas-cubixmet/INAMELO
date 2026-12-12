BEGIN;

CREATE TABLE inamelo.foundation_module_drafts (
  module_id text PRIMARY KEY CHECK (module_id IN ('phonics', 'vowels-consonants', 'alphabet', 'greetings', 'this-that', 'these-those')),
  revision integer NOT NULL CHECK (revision > 0),
  draft jsonb NOT NULL CHECK (jsonb_typeof(draft) = 'object'),
  published jsonb CHECK (jsonb_typeof(published) = 'object'),
  published_revision integer CHECK (published_revision BETWEEN 1 AND revision),
  review_note text CHECK (char_length(review_note) BETWEEN 8 AND 500),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((published IS NULL AND published_revision IS NULL AND review_note IS NULL) OR
    (published IS NOT NULL AND published_revision IS NOT NULL AND review_note IS NOT NULL))
);
REVOKE ALL ON inamelo.foundation_module_drafts FROM PUBLIC;

COMMIT;
