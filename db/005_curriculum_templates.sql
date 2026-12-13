BEGIN;

ALTER TABLE inamelo.foundation_module_drafts
  DROP CONSTRAINT foundation_module_drafts_module_id_check;

ALTER TABLE inamelo.foundation_module_drafts
  ADD CONSTRAINT foundation_module_drafts_module_id_check CHECK (
    module_id IN (
      'phonics', 'vowels-consonants', 'alphabet', 'greetings', 'this-that', 'these-those',
      'words', 'listening', 'vocabulary', 'reading', 'writing', 'sentences', 'stories',
      'speaking', 'conversation', 'understanding'
    ) OR module_id ~ '^programme-day-([1-9]|10)$'
  );

COMMIT;
