import { supabase } from './client'
import type { Profile } from '../types/database'

export async function getProfile(id: string): Promise<Profile> {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single()
  if (error) throw error
  return data as Profile
}

export function signIn(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email: email.trim(), password })
}

export function signUp(email: string, password: string, fullName: string, role: string) {
  return supabase.auth.signUp({ email: email.trim(), password,
    options: { data: { full_name: fullName.trim(), role }, emailRedirectTo: window.location.origin + '/login' } })
}

export async function signOut() {
  const { error } = await supabase.auth.signOut({ scope: 'local' })
  if (error) throw error
}

export async function getLessons(userId: string) {
  const [lessons, progress] = await Promise.all([
    supabase.from('learning_path').select('*')
      .order('course_order').order('course_title').order('unit_order').order('unit_id').order('lesson_order').order('title_en'),
    supabase.from('lesson_progress').select('lesson_id,status').eq('student_id',userId).in('status',['completed','mastered']),
  ])
  if (lessons.error) throw lessons.error
  if (progress.error) throw progress.error
  const completed = new Set(progress.data.map(row => row.lesson_id))
  return lessons.data.map(row => ({ ...row, completed: completed.has(row.id) }))
}

export async function finishLesson(id: string) {
  const { error } = await supabase.rpc('complete_lesson', { p_lesson_id: id })
  if (error) throw error
}

export async function getLearnerStats(id: string) {
  const { data, error } = await supabase.from('student_profiles')
    .select('total_xp,current_streak').eq('user_id',id).single()
  if (error) throw error
  return data
}

export async function getBadges(id: string) {
  const { data, error } = await supabase.from('student_badges').select('badge:badges!inner(name_en,name_ne,description)').eq('student_id',id)
  if (error) throw error
  return data.map(row => row.badge).flat()
}

export async function getRooms(id: string) {
  const { data, error } = await supabase.from('classrooms').select('id,name,invite_code').eq('teacher_id',id).order('created_at')
  if (error) throw error
  return data
}

export async function createRoom(teacherId: string, name: string) {
  const { error } = await supabase.from('classrooms').insert({ teacher_id: teacherId, name: name.trim() })
  if (error) throw error
}

export async function getFamily(parentId: string) {
  const { data, error } = await supabase.from('family_links')
    .select('student_id,learner:profiles!family_links_student_id_fkey(full_name,student_profiles(total_xp,current_streak))')
    .eq('parent_id',parentId)
  if (error) throw error
  return data as unknown as { student_id: string; learner: { full_name: string; student_profiles: { total_xp: number; current_streak: number } | null } }[]
}

export async function getPlatformCounts() {
  const { data, error } = await supabase.rpc('platform_counts')
  if (error) throw error
  return data as { accounts: number; learners: number; classrooms: number }
}
