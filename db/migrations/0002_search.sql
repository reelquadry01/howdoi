-- Search: weighted FTS + pg_trgm over PUBLISHED versions only (spec §7).
ALTER TABLE guide_versions ADD COLUMN IF NOT EXISTS search_vector tsvector;
ALTER TABLE guide_versions ADD COLUMN IF NOT EXISTS aliases text NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_gv_search_vector ON guide_versions USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_gv_title_trgm ON guide_versions USING gin(title gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_gv_aliases_trgm ON guide_versions USING gin(aliases gin_trgm_ops);
CREATE OR REPLACE VIEW published_guides AS
  SELECT g.id AS guide_id, g.slug, g.risk_tier, gv.* FROM guides g JOIN guide_versions gv ON gv.id = g.current_published_version_id WHERE gv.status='published';
-- Ranking contract: ts_rank_cd(search_vector) DESC, then jurisdiction match, then reviewed_at DESC. Sponsored content never affects ranking.
-- Local runtime (src/lib/search.ts) mirrors this with curated synonyms + trigram similarity until Postgres is provisioned (ADR-002).
