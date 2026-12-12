BEGIN;
CREATE TABLE inamelo.audio_recordings (
  clip_id text PRIMARY KEY CHECK (clip_id ~ '^[a-f0-9]{20}$'),
  audio bytea NOT NULL CHECK (octet_length(audio) BETWEEN 64 AND 3000000),
  digest text NOT NULL CHECK (digest ~ '^[a-f0-9]{64}$'),
  provenance text NOT NULL CHECK (char_length(provenance) BETWEEN 5 AND 500),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved')),
  review_note text CHECK (char_length(review_note) BETWEEN 8 AND 500),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (status <> 'approved' OR review_note IS NOT NULL)
);
REVOKE ALL ON inamelo.audio_recordings FROM PUBLIC;
COMMIT;
