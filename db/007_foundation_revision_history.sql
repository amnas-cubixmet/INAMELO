BEGIN;

CREATE TABLE inamelo.foundation_module_history (
  module_id text REFERENCES inamelo.foundation_module_drafts ON DELETE CASCADE,
  revision integer CHECK (revision > 0),
  content jsonb NOT NULL CHECK (jsonb_typeof(content) = 'object'),
  stored_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (module_id, revision)
);

INSERT INTO inamelo.foundation_module_history (module_id, revision, content, stored_at)
SELECT module_id, revision, draft, updated_at FROM inamelo.foundation_module_drafts;

INSERT INTO inamelo.foundation_module_history (module_id, revision, content, stored_at)
SELECT module_id, published_revision, published, updated_at
FROM inamelo.foundation_module_drafts WHERE published_revision IS NOT NULL
ON CONFLICT DO NOTHING;

CREATE FUNCTION inamelo.snapshot_foundation_revision()
RETURNS trigger LANGUAGE plpgsql SET search_path = pg_catalog, inamelo AS $$
BEGIN
  INSERT INTO foundation_module_history (module_id, revision, content)
  VALUES (NEW.module_id, NEW.revision, NEW.draft) ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER snapshot_foundation_revision
  AFTER INSERT OR UPDATE OF revision ON inamelo.foundation_module_drafts
  FOR EACH ROW EXECUTE FUNCTION inamelo.snapshot_foundation_revision();

REVOKE ALL ON inamelo.foundation_module_history FROM PUBLIC;
COMMIT;
