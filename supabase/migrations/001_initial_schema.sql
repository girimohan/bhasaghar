-- ============================================================
-- NEPALI SIKSHA — COMPLETE DATABASE SCHEMA
-- Migration: 001_initial_schema.sql
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- ENUMS
-- ============================================================

CREATE TYPE user_role AS ENUM ('student', 'parent', 'teacher', 'admin');
CREATE TYPE proficiency_level AS ENUM ('beginner', 'elementary', 'intermediate', 'advanced');
CREATE TYPE lesson_type AS ENUM ('alphabet', 'vocabulary', 'phrases', 'grammar', 'story', 'culture', 'writing', 'listening');
CREATE TYPE content_status AS ENUM ('draft', 'review', 'published', 'archived');
CREATE TYPE quiz_type AS ENUM ('multiple_choice', 'fill_blank', 'matching', 'listening', 'writing', 'speaking');
CREATE TYPE badge_category AS ENUM ('streak', 'completion', 'mastery', 'social', 'special');
CREATE TYPE assignment_status AS ENUM ('assigned', 'in_progress', 'submitted', 'graded');
CREATE TYPE notification_type AS ENUM ('lesson_reminder', 'badge_earned', 'assignment_due', 'teacher_message', 'progress_milestone', 'parent_report');

-- ============================================================
-- PROFILES (extends Supabase auth.users)
-- ============================================================

CREATE TABLE profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role          user_role NOT NULL DEFAULT 'student',
  full_name     TEXT NOT NULL,
  display_name  TEXT,
  avatar_url    TEXT,
  date_of_birth DATE,
  country       TEXT DEFAULT 'FI',
  timezone      TEXT DEFAULT 'Europe/Helsinki',
  language_pref TEXT DEFAULT 'en',         -- UI language preference
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- STUDENT PROFILES
-- ============================================================

CREATE TABLE student_profiles (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  level           proficiency_level DEFAULT 'beginner',
  total_xp        INTEGER DEFAULT 0,
  current_streak  INTEGER DEFAULT 0,
  longest_streak  INTEGER DEFAULT 0,
  last_activity   DATE,
  weekly_goal_min INTEGER DEFAULT 20,       -- minutes per week
  avatar_seed     TEXT DEFAULT 'default',   -- for generated avatars
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TEACHER PROFILES
-- ============================================================

CREATE TABLE teacher_profiles (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  bio           TEXT,
  certifications TEXT[],
  specialties   TEXT[],
  is_verified   BOOLEAN DEFAULT FALSE,
  rating        NUMERIC(3,2) DEFAULT 0,
  total_students INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- FAMILY LINKS (parent <-> student)
-- ============================================================

CREATE TABLE family_links (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parent_id   UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  student_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  relationship TEXT DEFAULT 'parent',       -- parent, guardian, sibling
  is_primary  BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(parent_id, student_id)
);

-- ============================================================
-- CLASSROOM / GROUPS
-- ============================================================

CREATE TABLE classrooms (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  teacher_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  description   TEXT,
  level         proficiency_level DEFAULT 'beginner',
  invite_code   TEXT UNIQUE DEFAULT substring(md5(random()::text), 1, 8),
  is_active     BOOLEAN DEFAULT TRUE,
  max_students  INTEGER DEFAULT 30,
  schedule      JSONB,                      -- {day, time, timezone, duration_min}
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE classroom_members (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  classroom_id  UUID NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
  student_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at     TIMESTAMPTZ DEFAULT NOW(),
  is_active     BOOLEAN DEFAULT TRUE,
  UNIQUE(classroom_id, student_id)
);

-- ============================================================
-- CURRICULUM STRUCTURE
-- ============================================================

CREATE TABLE courses (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug          TEXT UNIQUE NOT NULL,
  title_en      TEXT NOT NULL,
  title_ne      TEXT NOT NULL,
  description   TEXT,
  level         proficiency_level NOT NULL,
  cover_image   TEXT,
  order_index   INTEGER DEFAULT 0,
  is_published  BOOLEAN DEFAULT TRUE,
  created_by    UUID REFERENCES profiles(id),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE units (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id     UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  slug          TEXT NOT NULL,
  title_en      TEXT NOT NULL,
  title_ne      TEXT NOT NULL,
  description   TEXT,
  order_index   INTEGER DEFAULT 0,
  color         TEXT DEFAULT '#D4831A',
  icon          TEXT DEFAULT 'BookOpen',
  is_published  BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(course_id, slug)
);

CREATE TABLE lessons (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  unit_id         UUID NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  slug            TEXT NOT NULL,
  title_en        TEXT NOT NULL,
  title_ne        TEXT NOT NULL,
  type            lesson_type NOT NULL,
  level           proficiency_level NOT NULL,
  status          content_status DEFAULT 'published',
  order_index     INTEGER DEFAULT 0,
  xp_reward       INTEGER DEFAULT 10,
  duration_min    INTEGER DEFAULT 5,
  thumbnail       TEXT,
  description     TEXT,
  learning_goals  TEXT[],
  prerequisites   UUID[],                   -- lesson IDs that should be done first
  created_by      UUID REFERENCES profiles(id),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(unit_id, slug)
);

-- ============================================================
-- LESSON CONTENT BLOCKS
-- Flexible content system: each lesson has ordered blocks
-- ============================================================

CREATE TABLE lesson_blocks (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id     UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  block_type    TEXT NOT NULL,              -- 'intro', 'explanation', 'example', 'practice', 'tip', 'media'
  order_index   INTEGER DEFAULT 0,
  content       JSONB NOT NULL,             -- flexible JSON per block type
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- VOCABULARY / WORD BANK
-- ============================================================

CREATE TABLE vocabulary (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nepali          TEXT NOT NULL,            -- देवनागरी script
  romanized       TEXT NOT NULL,            -- IAST/simplified romanization
  english         TEXT NOT NULL,
  part_of_speech  TEXT,                     -- noun, verb, adjective, etc.
  gender          TEXT,                     -- masculine, feminine, neuter (for grammar)
  level           proficiency_level DEFAULT 'beginner',
  category        TEXT,                     -- family, food, colors, numbers, animals, etc.
  image_url       TEXT,
  audio_url       TEXT,
  example_ne      TEXT,                     -- example sentence in Nepali
  example_en      TEXT,                     -- translation
  cultural_note   TEXT,
  tags            TEXT[],
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE lesson_vocabulary (
  lesson_id     UUID REFERENCES lessons(id) ON DELETE CASCADE,
  vocabulary_id UUID REFERENCES vocabulary(id) ON DELETE CASCADE,
  is_key_word   BOOLEAN DEFAULT FALSE,
  PRIMARY KEY(lesson_id, vocabulary_id)
);

-- ============================================================
-- NEPALI ALPHABET (Devanagari)
-- ============================================================

CREATE TABLE alphabet_characters (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  character     TEXT NOT NULL UNIQUE,       -- the actual Devanagari character
  romanized     TEXT NOT NULL,              -- pronunciation guide
  type          TEXT NOT NULL,              -- 'vowel', 'consonant', 'matra', 'number', 'conjunct'
  order_index   INTEGER,
  audio_url     TEXT,
  stroke_data   JSONB,                      -- SVG stroke order animation data
  mnemonic_en   TEXT,                       -- memory aid in English
  example_word  TEXT,                       -- example Nepali word using this character
  example_meaning TEXT,
  group_name    TEXT,                       -- phonetic group (ka-varga, etc.)
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- QUIZZES & EXERCISES
-- ============================================================

CREATE TABLE quizzes (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id     UUID REFERENCES lessons(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  quiz_type     quiz_type NOT NULL,
  instructions  TEXT,
  time_limit_s  INTEGER,                    -- NULL = no time limit
  pass_threshold INTEGER DEFAULT 70,        -- percentage to pass
  max_attempts  INTEGER DEFAULT 3,
  xp_reward     INTEGER DEFAULT 5,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE quiz_questions (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id       UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_ne   TEXT,                       -- Nepali version if applicable
  media_url     TEXT,                       -- audio/image for the question
  question_type quiz_type NOT NULL,
  options       JSONB,                      -- [{id, text, text_ne, is_correct}]
  correct_answer TEXT,
  explanation   TEXT,                       -- shown after answer
  order_index   INTEGER DEFAULT 0,
  points        INTEGER DEFAULT 1,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PROGRESS TRACKING
-- ============================================================

CREATE TABLE lesson_progress (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  lesson_id       UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  status          TEXT DEFAULT 'not_started', -- not_started, in_progress, completed, mastered
  progress_pct    INTEGER DEFAULT 0,
  xp_earned       INTEGER DEFAULT 0,
  completed_at    TIMESTAMPTZ,
  time_spent_s    INTEGER DEFAULT 0,
  attempts        INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, lesson_id)
);

CREATE TABLE quiz_attempts (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  quiz_id         UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  score           INTEGER NOT NULL,
  max_score       INTEGER NOT NULL,
  percentage      NUMERIC(5,2),
  passed          BOOLEAN DEFAULT FALSE,
  answers         JSONB,                    -- [{question_id, selected, is_correct}]
  time_taken_s    INTEGER,
  xp_earned       INTEGER DEFAULT 0,
  completed_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE vocabulary_progress (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  vocabulary_id   UUID NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE,
  familiarity     INTEGER DEFAULT 0,        -- 0-5 SRS levels
  next_review     TIMESTAMPTZ,              -- spaced repetition next due
  correct_count   INTEGER DEFAULT 0,
  incorrect_count INTEGER DEFAULT 0,
  last_reviewed   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, vocabulary_id)
);

-- ============================================================
-- ACTIVITY LOG (for streaks and analytics)
-- ============================================================

CREATE TABLE activity_log (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  activity_date DATE NOT NULL DEFAULT CURRENT_DATE,
  activity_type TEXT NOT NULL,              -- lesson, quiz, vocabulary, reading
  reference_id  UUID,                       -- lesson_id, quiz_id, etc.
  xp_earned     INTEGER DEFAULT 0,
  duration_s    INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BADGES & ACHIEVEMENTS
-- ============================================================

CREATE TABLE badges (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug          TEXT UNIQUE NOT NULL,
  name_en       TEXT NOT NULL,
  name_ne       TEXT,
  description   TEXT,
  icon          TEXT NOT NULL,              -- emoji or icon name
  image_url     TEXT,
  category      badge_category NOT NULL,
  requirement   JSONB NOT NULL,             -- {type, value} — flexible criteria
  xp_reward     INTEGER DEFAULT 0,
  is_secret     BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE student_badges (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id      UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, badge_id)
);

-- ============================================================
-- ASSIGNMENTS (teacher-assigned work)
-- ============================================================

CREATE TABLE assignments (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  classroom_id    UUID NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
  teacher_id      UUID NOT NULL REFERENCES profiles(id),
  lesson_id       UUID REFERENCES lessons(id),
  quiz_id         UUID REFERENCES quizzes(id),
  title           TEXT NOT NULL,
  instructions    TEXT,
  due_date        TIMESTAMPTZ,
  status          content_status DEFAULT 'published',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE assignment_submissions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assignment_id   UUID NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  student_id      UUID NOT NULL REFERENCES profiles(id),
  status          assignment_status DEFAULT 'assigned',
  score           INTEGER,
  feedback        TEXT,
  submitted_at    TIMESTAMPTZ,
  graded_at       TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(assignment_id, student_id)
);

-- ============================================================
-- CULTURAL CONTENT
-- ============================================================

CREATE TABLE cultural_content (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type          TEXT NOT NULL,              -- 'festival', 'story', 'song', 'proverb', 'recipe', 'tradition'
  title_en      TEXT NOT NULL,
  title_ne      TEXT,
  content_en    TEXT,
  content_ne    TEXT,
  media_url     TEXT,
  tags          TEXT[],
  level         proficiency_level DEFAULT 'beginner',
  is_published  BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================

CREATE TABLE notifications (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type          notification_type NOT NULL,
  title         TEXT NOT NULL,
  message       TEXT,
  data          JSONB,
  is_read       BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_lesson_progress_student ON lesson_progress(student_id);
CREATE INDEX idx_lesson_progress_lesson  ON lesson_progress(lesson_id);
CREATE INDEX idx_activity_log_student    ON activity_log(student_id, activity_date DESC);
CREATE INDEX idx_vocab_progress_student  ON vocabulary_progress(student_id);
CREATE INDEX idx_notifications_user      ON notifications(user_id, is_read, created_at DESC);
CREATE INDEX idx_quiz_attempts_student   ON quiz_attempts(student_id, completed_at DESC);
CREATE INDEX idx_vocabulary_category     ON vocabulary(category, level);
CREATE INDEX idx_lessons_unit            ON lessons(unit_id, order_index);

-- ============================================================
-- ROW-LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE profiles               ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_profiles       ENABLE ROW LEVEL SECURITY;
ALTER TABLE teacher_profiles       ENABLE ROW LEVEL SECURITY;
ALTER TABLE family_links           ENABLE ROW LEVEL SECURITY;
ALTER TABLE classroom_members      ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress        ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts          ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocabulary_progress    ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log           ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications          ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_badges         ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read their own, teachers/admins can read more
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Lesson progress: students own their data, parents/teachers can read linked students
CREATE POLICY "Students own their progress"
  ON lesson_progress FOR ALL USING (auth.uid() = student_id);

CREATE POLICY "Parents can view linked student progress"
  ON lesson_progress FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM family_links
      WHERE parent_id = auth.uid() AND student_id = lesson_progress.student_id
    )
  );

-- Activity log
CREATE POLICY "Students own their activity"
  ON activity_log FOR ALL USING (auth.uid() = student_id);

-- Notifications
CREATE POLICY "Users see own notifications"
  ON notifications FOR ALL USING (auth.uid() = user_id);

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER student_profiles_updated_at
  BEFORE UPDATE ON student_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'New User'),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'student')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- XP update function
CREATE OR REPLACE FUNCTION add_xp(p_student_id UUID, p_amount INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE student_profiles
  SET total_xp = total_xp + p_amount
  WHERE user_id = p_student_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Streak update function
CREATE OR REPLACE FUNCTION update_streak(p_student_id UUID)
RETURNS VOID AS $$
DECLARE
  v_last_activity DATE;
  v_current_streak INTEGER;
BEGIN
  SELECT last_activity, current_streak
  INTO v_last_activity, v_current_streak
  FROM student_profiles WHERE user_id = p_student_id;

  IF v_last_activity = CURRENT_DATE THEN
    -- Already active today, no change
    RETURN;
  ELSIF v_last_activity = CURRENT_DATE - INTERVAL '1 day' THEN
    -- Continued streak
    UPDATE student_profiles
    SET current_streak = current_streak + 1,
        longest_streak = GREATEST(longest_streak, current_streak + 1),
        last_activity = CURRENT_DATE
    WHERE user_id = p_student_id;
  ELSE
    -- Streak broken, restart
    UPDATE student_profiles
    SET current_streak = 1,
        last_activity = CURRENT_DATE
    WHERE user_id = p_student_id;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
