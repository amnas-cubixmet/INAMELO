BEGIN;

CREATE SCHEMA inamelo;
REVOKE ALL ON SCHEMA inamelo FROM PUBLIC;
SET LOCAL search_path = inamelo, pg_catalog;

CREATE TYPE user_role AS ENUM ('guardian', 'student', 'tutor', 'academic-reviewer', 'admin');
CREATE TYPE review_status AS ENUM ('draft', 'review', 'approved', 'published', 'archived');
CREATE TYPE skill_status AS ENUM ('unassessed', 'independent', 'assisted', 'not-yet-demonstrated');
CREATE TYPE content_kind AS ENUM ('lesson', 'vocabulary', 'phonics', 'alphabet', 'game', 'story', 'assessment');
CREATE TYPE media_kind AS ENUM ('audio', 'image', 'model', 'animation');

CREATE TABLE accounts (
  id uuid PRIMARY KEY,
  identity_subject text UNIQUE NOT NULL,
  role user_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  disabled_at timestamptz
);
CREATE TABLE age_categories (
  id text PRIMARY KEY,
  name text NOT NULL UNIQUE,
  age_min smallint NOT NULL CHECK (age_min >= 6),
  age_max smallint NOT NULL CHECK (age_max <= 17 AND age_max >= age_min),
  status review_status NOT NULL DEFAULT 'draft'
);
CREATE TABLE students (
  id uuid PRIMARY KEY,
  account_id uuid UNIQUE REFERENCES accounts ON DELETE SET NULL,
  category_id text NOT NULL REFERENCES age_categories,
  display_name text NOT NULL CHECK (length(display_name) BETWEEN 1 AND 80)
);
CREATE TABLE guardian_students (
  guardian_id uuid REFERENCES accounts ON DELETE CASCADE,
  student_id uuid REFERENCES students ON DELETE CASCADE,
  PRIMARY KEY (guardian_id, student_id)
);
CREATE TABLE tutors_students (
  tutor_id uuid REFERENCES accounts ON DELETE CASCADE,
  student_id uuid REFERENCES students ON DELETE CASCADE,
  PRIMARY KEY (tutor_id, student_id)
);
CREATE TABLE guardian_consents (
  id uuid PRIMARY KEY,
  guardian_id uuid NOT NULL,
  student_id uuid NOT NULL,
  purpose text NOT NULL CHECK (purpose IN ('learning-data', 'external-voice-processing')),
  policy_version text NOT NULL,
  verification_reference text NOT NULL,
  granted_at timestamptz NOT NULL,
  revoked_at timestamptz CHECK (revoked_at >= granted_at),
  FOREIGN KEY (guardian_id, student_id) REFERENCES guardian_students ON DELETE CASCADE
);
CREATE TABLE skill_domains (
  id text PRIMARY KEY,
  name text NOT NULL UNIQUE
);
CREATE TABLE skill_observations (
  id uuid PRIMARY KEY,
  student_id uuid NOT NULL REFERENCES students ON DELETE CASCADE,
  skill_id text NOT NULL REFERENCES skill_domains,
  recorded_by uuid REFERENCES accounts ON DELETE SET NULL,
  status skill_status NOT NULL,
  recorded_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX skill_observations_history ON skill_observations (student_id, skill_id, recorded_at DESC);

CREATE TABLE content (
  id text PRIMARY KEY,
  kind content_kind NOT NULL,
  title text NOT NULL,
  category_id text REFERENCES age_categories
);
CREATE TABLE content_versions (
  content_id text REFERENCES content ON DELETE CASCADE,
  version integer CHECK (version >= 1),
  status review_status NOT NULL DEFAULT 'draft',
  payload jsonb NOT NULL CHECK (jsonb_typeof(payload) = 'object'),
  authored_by uuid REFERENCES accounts ON DELETE SET NULL,
  reviewed_by uuid REFERENCES accounts,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (content_id, version),
  CHECK (status NOT IN ('approved', 'published') OR (reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL))
);
CREATE UNIQUE INDEX one_live_content_version ON content_versions (content_id) WHERE status = 'published';
CREATE TABLE assets (
  id text PRIMARY KEY,
  kind media_kind NOT NULL,
  storage_key text NOT NULL UNIQUE,
  source_url text,
  creator text NOT NULL,
  license text NOT NULL,
  attribution text,
  media_format text NOT NULL,
  locale text,
  optimized boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  status review_status NOT NULL DEFAULT 'draft',
  reviewed_by uuid REFERENCES accounts,
  reviewed_at timestamptz,
  CHECK (status NOT IN ('approved', 'published') OR (reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL))
);
CREATE TABLE content_assets (
  content_id text,
  version integer,
  asset_id text REFERENCES assets,
  usage text NOT NULL,
  PRIMARY KEY (content_id, version, asset_id, usage),
  FOREIGN KEY (content_id, version) REFERENCES content_versions ON DELETE CASCADE
);

CREATE TABLE learning_paths (
  id uuid PRIMARY KEY,
  student_id uuid NOT NULL REFERENCES students ON DELETE CASCADE,
  approved_by uuid REFERENCES accounts ON DELETE SET NULL,
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE assignments (
  id uuid PRIMARY KEY,
  path_id uuid NOT NULL REFERENCES learning_paths ON DELETE CASCADE,
  assigned_by uuid REFERENCES accounts ON DELETE SET NULL,
  content_id text NOT NULL,
  content_version integer NOT NULL,
  goal text NOT NULL CHECK (length(goal) <= 300),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (path_id, content_id, content_version),
  FOREIGN KEY (content_id, content_version) REFERENCES content_versions
);
CREATE TABLE activity_attempts (
  id uuid PRIMARY KEY,
  assignment_id uuid NOT NULL REFERENCES assignments ON DELETE CASCADE,
  status skill_status NOT NULL,
  completed_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX activity_attempts_history ON activity_attempts (assignment_id, completed_at DESC);

CREATE TABLE course_bundles (
  id uuid PRIMARY KEY,
  name text NOT NULL,
  price_paise bigint NOT NULL CHECK (price_paise >= 0),
  core_minutes int NOT NULL CHECK (core_minutes > 0),
  included_support_minutes int NOT NULL DEFAULT 0 CHECK (included_support_minutes >= 0),
  tutor_hourly_paise int NOT NULL DEFAULT 10000 CHECK (tutor_hourly_paise >= 0)
);
CREATE TABLE enrolments (
  id uuid PRIMARY KEY,
  student_id uuid NOT NULL REFERENCES students ON DELETE CASCADE,
  bundle_id uuid NOT NULL REFERENCES course_bundles,
  vacation_start date NOT NULL,
  vacation_end date NOT NULL CHECK (vacation_end >= vacation_start),
  agreed_price_paise bigint NOT NULL CHECK (agreed_price_paise >= 0)
);
CREATE TABLE teaching_sessions (
  id uuid PRIMARY KEY,
  enrolment_id uuid NOT NULL REFERENCES enrolments ON DELETE CASCADE,
  tutor_id uuid NOT NULL REFERENCES accounts,
  start_at timestamptz NOT NULL,
  planned_minutes int NOT NULL DEFAULT 60 CHECK (planned_minutes > 0),
  completed_minutes int CHECK (completed_minutes >= 0 AND completed_minutes <= planned_minutes),
  status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  meeting_link text,
  UNIQUE (tutor_id, start_at),
  CHECK (status <> 'completed' OR completed_minutes IS NOT NULL)
);
CREATE INDEX teaching_sessions_enrolment ON teaching_sessions (enrolment_id, start_at);
CREATE TABLE payment_records (
  id uuid PRIMARY KEY,
  enrolment_id uuid NOT NULL REFERENCES enrolments,
  entry_type text NOT NULL CHECK (entry_type IN ('installment', 'refund')),
  amount_paise bigint NOT NULL CHECK (amount_paise > 0),
  external_reference text UNIQUE,
  recorded_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE tutor_compensation (
  id uuid PRIMARY KEY,
  session_id uuid NOT NULL REFERENCES teaching_sessions,
  entry_type text NOT NULL CHECK (entry_type IN ('teaching', 'preparation', 'administration')),
  amount_paise bigint NOT NULL CHECK (amount_paise >= 0),
  UNIQUE (session_id, entry_type)
);
CREATE TABLE operating_costs (
  id uuid PRIMARY KEY,
  entry_type text NOT NULL CHECK (entry_type IN ('marketing', 'academic-supervision', 'operations')),
  amount_paise bigint NOT NULL CHECK (amount_paise >= 0),
  incurred_on date NOT NULL
);
CREATE TABLE audit_events (
  id uuid PRIMARY KEY,
  actor_id uuid REFERENCES accounts ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now()
);

REVOKE ALL ON ALL TABLES IN SCHEMA inamelo FROM PUBLIC;
COMMIT;
