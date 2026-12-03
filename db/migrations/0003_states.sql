-- 0003_states.sql — All-states jurisdiction seed (owner instruction 2026-12-03:
-- all 36 states + FCT in scope; Lagos first in depth, no state out of scope).
-- Idempotent: safe to re-run (ON CONFLICT DO NOTHING on jurisdictions.code).
-- Mirrors STATE_REGISTRY in src/lib/data.ts (ADR-002 data-layer parity).
-- Seeding a jurisdiction row creates NO content and implies NO verification:
-- per-state facts are added only after that state's own primary sources are
-- retrieved (Efe), genuineness-verified (Sule) and reviewed (Yewande).
-- Codes follow ISO 3166-2:NG subdivisions, prefixed NG-FED for federal.

INSERT INTO jurisdictions (code, name, level, parent_id) VALUES
  ('NG-FED', 'Nigeria — federal', 'federal', NULL)
ON CONFLICT (code) DO NOTHING;

INSERT INTO jurisdictions (code, name, level, parent_id)
SELECT v.code, v.name, 'state', f.id
FROM (VALUES
  ('NG-AB','Abia'), ('NG-AD','Adamawa'), ('NG-AK','Akwa Ibom'), ('NG-AN','Anambra'),
  ('NG-BA','Bauchi'), ('NG-BY','Bayelsa'), ('NG-BE','Benue'), ('NG-BO','Borno'),
  ('NG-CR','Cross River'), ('NG-DE','Delta'), ('NG-EB','Ebonyi'), ('NG-ED','Edo'),
  ('NG-EK','Ekiti'), ('NG-EN','Enugu'), ('NG-FC','FCT — Abuja'), ('NG-GO','Gombe'),
  ('NG-IM','Imo'), ('NG-JI','Jigawa'), ('NG-KD','Kaduna'), ('NG-KN','Kano'),
  ('NG-KT','Katsina'), ('NG-KE','Kebbi'), ('NG-KO','Kogi'), ('NG-KW','Kwara'),
  ('NG-LA','Lagos'), ('NG-NA','Nasarawa'), ('NG-NI','Niger'), ('NG-OG','Ogun'),
  ('NG-ON','Ondo'), ('NG-OS','Osun'), ('NG-OY','Oyo'), ('NG-PL','Plateau'),
  ('NG-RI','Rivers'), ('NG-SO','Sokoto'), ('NG-TA','Taraba'), ('NG-YO','Yobe'),
  ('NG-ZA','Zamfara')
) AS v(code, name)
JOIN jurisdictions f ON f.code = 'NG-FED'
ON CONFLICT (code) DO NOTHING;
