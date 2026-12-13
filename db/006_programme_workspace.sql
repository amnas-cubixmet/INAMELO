BEGIN;

-- Store only the digest of each short-lived, individually issued credential.
CREATE TABLE inamelo.programme_credentials (
  digest text PRIMARY KEY CHECK (digest ~ '^[0-9a-f]{64}$'),
  account_id uuid NOT NULL REFERENCES inamelo.accounts ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz
);

CREATE TABLE inamelo.programme_attempts (
  id uuid PRIMARY KEY,
  student_id uuid NOT NULL REFERENCES inamelo.students ON DELETE CASCADE,
  tutor_id uuid NOT NULL REFERENCES inamelo.accounts,
  activity_id text NOT NULL CHECK (activity_id ~ '^D(0[1-9]|10)-P0[1-6]$'),
  activity_version integer NOT NULL CHECK (activity_version > 0),
  status inamelo.skill_status NOT NULL,
  detail jsonb NOT NULL CHECK (jsonb_typeof(detail) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX programme_attempts_student_time ON inamelo.programme_attempts (student_id, created_at DESC);

CREATE TABLE inamelo.programme_positions (
  student_id uuid PRIMARY KEY REFERENCES inamelo.students ON DELETE CASCADE,
  day smallint NOT NULL CHECK (day BETWEEN 1 AND 10),
  block smallint NOT NULL CHECK (block BETWEEN 0 AND 7),
  task smallint NOT NULL CHECK (task BETWEEN -1 AND 5),
  teaching_route smallint NOT NULL DEFAULT 1 CHECK (teaching_route BETWEEN 0 AND 2),
  taught text NOT NULL DEFAULT '' CHECK (taught ~ '^[a-z]{0,26}$'),
  goals text NOT NULL DEFAULT '' CHECK (length(goals) <= 250)
);

-- Actor, current assignment and current learning-data consent are checked in each query.
CREATE FUNCTION inamelo.programme_access(credential text)
RETURNS TABLE(actor_id uuid, actor_role inamelo.user_role, student_id uuid, name text)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = pg_catalog, inamelo AS $$
  SELECT a.id, a.role, s.id, s.display_name
  FROM programme_credentials c JOIN accounts a ON a.id = c.account_id
  JOIN students s ON
    (a.role = 'tutor' AND EXISTS (
      SELECT 1 FROM tutors_students t WHERE t.tutor_id = a.id AND t.student_id = s.id
    )) OR
    (a.role = 'guardian' AND EXISTS (
      SELECT 1 FROM guardian_students g WHERE g.guardian_id = a.id AND g.student_id = s.id
    ))
  WHERE c.digest = credential AND c.expires_at > now() AND c.revoked_at IS NULL AND a.disabled_at IS NULL
    AND EXISTS (
      SELECT 1 FROM guardian_consents gc JOIN accounts g ON g.id = gc.guardian_id
      WHERE gc.student_id = s.id AND gc.purpose = 'learning-data' AND gc.granted_at <= now() AND gc.revoked_at IS NULL
        AND g.role = 'guardian' AND g.disabled_at IS NULL AND (a.role = 'tutor' OR gc.guardian_id = a.id)
    );
$$;
REVOKE ALL ON FUNCTION inamelo.programme_access(text) FROM PUBLIC;
REVOKE ALL ON inamelo.programme_credentials, inamelo.programme_attempts, inamelo.programme_positions FROM PUBLIC;

COMMIT;
