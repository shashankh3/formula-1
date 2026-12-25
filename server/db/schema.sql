CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sync_code TEXT NOT NULL UNIQUE,
  secret_hash TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Aspirant',
  daily_goal INT NOT NULL DEFAULT 10,
  current_streak INT NOT NULL DEFAULT 0,
  best_streak INT NOT NULL DEFAULT 0,
  last_completed_date DATE,
  total_xp INT NOT NULL DEFAULT 0,
  gems INT NOT NULL DEFAULT 0,
  pinned_card_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  level_bests JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE players
  ADD COLUMN IF NOT EXISTS exam_focus TEXT NOT NULL DEFAULT 'rbi-grade-a';

ALTER TABLE players
  ADD COLUMN IF NOT EXISTS elo_rating INT NOT NULL DEFAULT 1200;

ALTER TABLE players
  ADD COLUMN IF NOT EXISTS npa_recovered INT NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS player_devices (
  secret_hash TEXT PRIMARY KEY,
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS player_devices_player_idx
  ON player_devices (player_id);

CREATE TABLE IF NOT EXISTS daily_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  quest_date DATE NOT NULL,
  mode TEXT NOT NULL DEFAULT 'daily',
  target_topic_id TEXT,
  total_questions INT NOT NULL,
  answered_count INT NOT NULL DEFAULT 0,
  correct_count INT NOT NULL DEFAULT 0,
  best_combo INT NOT NULL DEFAULT 0,
  total_xp_earned INT NOT NULL DEFAULT 0,
  avg_response_ms INT,
  status TEXT NOT NULL DEFAULT 'in_progress',
  question_payload JSONB NOT NULL,
  weakness_summary JSONB,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX IF NOT EXISTS daily_sessions_one_daily_per_day_idx
  ON daily_sessions (player_id, quest_date)
  WHERE mode = 'daily';

CREATE INDEX IF NOT EXISTS daily_sessions_player_date_idx
  ON daily_sessions (player_id, quest_date DESC, started_at DESC);

CREATE TABLE IF NOT EXISTS question_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES daily_sessions(id) ON DELETE CASCADE,
  question_key TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  subtopic TEXT NOT NULL DEFAULT 'Core',
  card_id TEXT,
  skill_type TEXT NOT NULL,
  trap_tag TEXT,
  prompt TEXT NOT NULL,
  chosen_option TEXT NOT NULL,
  correct_option TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  response_time_ms INT NOT NULL,
  xp_awarded INT NOT NULL DEFAULT 0,
  client_attempt_id TEXT,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS question_attempts_idempotency_idx
  ON question_attempts (player_id, client_attempt_id)
  WHERE client_attempt_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS question_attempts_player_recent_idx
  ON question_attempts (player_id, attempted_at DESC);

CREATE INDEX IF NOT EXISTS question_attempts_session_idx
  ON question_attempts (session_id, attempted_at ASC);

CREATE TABLE IF NOT EXISTS topic_mastery (
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  subtopic TEXT NOT NULL DEFAULT 'Core',
  attempts INT NOT NULL DEFAULT 0,
  correct INT NOT NULL DEFAULT 0,
  wrong INT NOT NULL DEFAULT 0,
  trap_errors INT NOT NULL DEFAULT 0,
  slow_correct INT NOT NULL DEFAULT 0,
  total_response_ms BIGINT NOT NULL DEFAULT 0,
  recent_results JSONB NOT NULL DEFAULT '[]'::jsonb,
  mastery_score NUMERIC(5,2) NOT NULL DEFAULT 50.00,
  current_streak INT NOT NULL DEFAULT 0,
  last_practiced_at TIMESTAMPTZ,
  PRIMARY KEY (player_id, topic_id, subtopic)
);

CREATE TABLE IF NOT EXISTS card_mastery (
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  card_key TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  subtopic TEXT NOT NULL DEFAULT 'Core',
  label TEXT NOT NULL,
  attempts INT NOT NULL DEFAULT 0,
  correct INT NOT NULL DEFAULT 0,
  wrong INT NOT NULL DEFAULT 0,
  avg_response_ms INT NOT NULL DEFAULT 0,
  ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50,
  interval_days INT NOT NULL DEFAULT 0,
  consecutive_correct INT NOT NULL DEFAULT 0,
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  weakness_score NUMERIC(6,2) NOT NULL DEFAULT 0.00,
  last_trap_tag TEXT,
  next_review_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_attempted_at TIMESTAMPTZ,
  PRIMARY KEY (player_id, card_key)
);

CREATE INDEX IF NOT EXISTS card_mastery_weakness_idx
  ON card_mastery (player_id, weakness_score DESC, next_review_at ASC);

CREATE TABLE IF NOT EXISTS match_madness_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  pairs_matched INT NOT NULL,
  played_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS match_madness_runs_player_idx
  ON match_madness_runs (player_id, played_at DESC);

CREATE TABLE IF NOT EXISTS ai_explanation_cache (
  cache_key TEXT PRIMARY KEY,
  question_key TEXT NOT NULL,
  exam_focus TEXT NOT NULL DEFAULT 'rbi-grade-a',
  prompt_version TEXT NOT NULL DEFAULT 'v1.0',
  model TEXT NOT NULL,
  response_json JSONB NOT NULL,
  prompt_tokens INT NOT NULL DEFAULT 0,
  completion_tokens INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ai_explanation_cache_qkey_idx
  ON ai_explanation_cache (question_key, created_at DESC);

CREATE TABLE IF NOT EXISTS ai_chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  thread_id TEXT NOT NULL DEFAULT 'general',
  question_key TEXT,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  model TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS ai_chat_messages_player_thread_idx
  ON ai_chat_messages (player_id, thread_id, created_at ASC);

CREATE TABLE IF NOT EXISTS player_study_state (
  player_id UUID PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
  concept_state JSONB NOT NULL DEFAULT '{}'::jsonb,
  ga_state JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
