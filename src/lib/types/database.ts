// ============================================================
// Database Types — auto-generated from schema
// ============================================================

export type UserRole = 'student' | 'parent' | 'teacher' | 'admin'
export type ProficiencyLevel = 'beginner' | 'elementary' | 'intermediate' | 'advanced'
export type LessonType = 'alphabet' | 'vocabulary' | 'phrases' | 'grammar' | 'story' | 'culture' | 'writing' | 'listening'
export type ContentStatus = 'draft' | 'review' | 'published' | 'archived'
export type QuizType = 'multiple_choice' | 'fill_blank' | 'matching' | 'listening' | 'writing' | 'speaking'
export type BadgeCategory = 'streak' | 'completion' | 'mastery' | 'social' | 'special'
export type AssignmentStatus = 'assigned' | 'in_progress' | 'submitted' | 'graded'
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed' | 'mastered'

export interface Profile {
  id: string
  role: UserRole
  full_name: string
  display_name: string | null
  avatar_url: string | null
  date_of_birth: string | null
  country: string
  timezone: string
  language_pref: string
  created_at: string
  updated_at: string
}

export interface StudentProfile {
  id: string
  user_id: string
  level: ProficiencyLevel
  total_xp: number
  current_streak: number
  longest_streak: number
  last_activity: string | null
  weekly_goal_min: number
  avatar_seed: string
  created_at: string
  updated_at: string
}

export interface TeacherProfile {
  id: string
  user_id: string
  bio: string | null
  certifications: string[]
  specialties: string[]
  is_verified: boolean
  rating: number
  total_students: number
  created_at: string
}

export interface Course {
  id: string
  slug: string
  title_en: string
  title_ne: string
  description: string | null
  level: ProficiencyLevel
  cover_image: string | null
  order_index: number
  is_published: boolean
  created_by: string | null
  created_at: string
  updated_at: string
  // joins
  units?: Unit[]
  progress?: { completed: number; total: number }
}

export interface Unit {
  id: string
  course_id: string
  slug: string
  title_en: string
  title_ne: string
  description: string | null
  order_index: number
  color: string
  icon: string
  is_published: boolean
  created_at: string
  // joins
  lessons?: Lesson[]
}

export interface Lesson {
  id: string
  unit_id: string
  slug: string
  title_en: string
  title_ne: string
  type: LessonType
  level: ProficiencyLevel
  status: ContentStatus
  order_index: number
  xp_reward: number
  duration_min: number
  thumbnail: string | null
  description: string | null
  learning_goals: string[]
  prerequisites: string[]
  created_by: string | null
  created_at: string
  updated_at: string
  // joins
  progress?: LessonProgress
  blocks?: LessonBlock[]
}

export interface LessonBlock {
  id: string
  lesson_id: string
  block_type: 'intro' | 'explanation' | 'example' | 'practice' | 'tip' | 'media' | 'alphabet_grid' | 'vocabulary_card'
  order_index: number
  content: Record<string, unknown>
  created_at: string
}

export interface Vocabulary {
  id: string
  nepali: string
  romanized: string
  english: string
  part_of_speech: string | null
  gender: string | null
  level: ProficiencyLevel
  category: string | null
  image_url: string | null
  audio_url: string | null
  example_ne: string | null
  example_en: string | null
  cultural_note: string | null
  tags: string[]
  created_at: string
  // joins
  progress?: VocabularyProgress
}

export interface AlphabetCharacter {
  id: string
  character: string
  romanized: string
  type: 'vowel' | 'consonant' | 'matra' | 'number' | 'conjunct'
  order_index: number
  audio_url: string | null
  stroke_data: Record<string, unknown> | null
  mnemonic_en: string | null
  example_word: string | null
  example_meaning: string | null
  group_name: string | null
  created_at: string
}

export interface Quiz {
  id: string
  lesson_id: string | null
  title: string
  quiz_type: QuizType
  instructions: string | null
  time_limit_s: number | null
  pass_threshold: number
  max_attempts: number
  xp_reward: number
  created_at: string
  // joins
  questions?: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  quiz_id: string
  question_text: string
  question_ne: string | null
  media_url: string | null
  question_type: QuizType
  options: QuizOption[] | null
  correct_answer: string | null
  explanation: string | null
  order_index: number
  points: number
  created_at: string
}

export interface QuizOption {
  id: string
  text: string
  text_ne?: string
  is_correct: boolean
}

export interface LessonProgress {
  id: string
  student_id: string
  lesson_id: string
  status: ProgressStatus
  progress_pct: number
  xp_earned: number
  completed_at: string | null
  time_spent_s: number
  attempts: number
  created_at: string
  updated_at: string
}

export interface VocabularyProgress {
  id: string
  student_id: string
  vocabulary_id: string
  familiarity: number // 0-5
  next_review: string | null
  correct_count: number
  incorrect_count: number
  last_reviewed: string | null
  created_at: string
  updated_at: string
}

export interface Badge {
  id: string
  slug: string
  name_en: string
  name_ne: string | null
  description: string | null
  icon: string
  image_url: string | null
  category: BadgeCategory
  requirement: { type: string; value: unknown }
  xp_reward: number
  is_secret: boolean
  created_at: string
}

export interface StudentBadge {
  id: string
  student_id: string
  badge_id: string
  earned_at: string
  badge?: Badge
}

export interface Classroom {
  id: string
  teacher_id: string
  name: string
  description: string | null
  level: ProficiencyLevel
  invite_code: string
  is_active: boolean
  max_students: number
  schedule: ClassroomSchedule | null
  created_at: string
  updated_at: string
  // joins
  teacher?: Profile
  member_count?: number
}

export interface ClassroomSchedule {
  day: string
  time: string
  timezone: string
  duration_min: number
}

export interface Assignment {
  id: string
  classroom_id: string
  teacher_id: string
  lesson_id: string | null
  quiz_id: string | null
  title: string
  instructions: string | null
  due_date: string | null
  status: ContentStatus
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: string
  title: string
  message: string | null
  data: Record<string, unknown> | null
  is_read: boolean
  created_at: string
}

// ============================================================
// API Response Types
// ============================================================

export interface StudentDashboardData {
  profile: Profile
  studentProfile: StudentProfile
  recentLessons: (Lesson & { progress: LessonProgress })[]
  badges: StudentBadge[]
  weeklyActivity: { date: string; minutes: number; xp: number }[]
  currentCourse: Course | null
  vocabDueForReview: number
  classrooms: Classroom[]
}

export interface TeacherDashboardData {
  profile: Profile
  teacherProfile: TeacherProfile
  classrooms: Classroom[]
  recentActivity: ActivityItem[]
  studentCount: number
  assignmentsDue: Assignment[]
}

export interface ParentDashboardData {
  profile: Profile
  children: (Profile & { studentProfile: StudentProfile; recentProgress: LessonProgress[] })[]
}

export interface ActivityItem {
  student_id: string
  student_name: string
  activity_type: string
  reference_id: string | null
  xp_earned: number
  created_at: string
}
