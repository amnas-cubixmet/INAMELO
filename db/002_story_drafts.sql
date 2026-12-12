BEGIN;

CREATE TABLE inamelo.story_drafts (
  story_id text PRIMARY KEY CHECK (story_id ~ '^[a-z][a-z0-9-]{0,39}$'),
  revision integer NOT NULL CHECK (revision > 0),
  document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object'),
  updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON inamelo.story_drafts FROM PUBLIC;

COMMIT;
