-- Restrict Data API access to the operations used by this release.
begin;

do $$
declare
  relation text;
begin
  foreach relation in array array[
    'profiles','student_profiles','teacher_profiles','family_links','classrooms','classroom_members',
    'courses','units','lessons','lesson_blocks','vocabulary','lesson_vocabulary','alphabet_characters',
    'quizzes','quiz_questions','lesson_progress','quiz_attempts','vocabulary_progress','activity_log',
    'badges','student_badges','assignments','assignment_submissions','cultural_content','notifications'
  ] loop
    execute format('alter table public.%I enable row level security', relation);
    execute format('revoke all on public.%I from public, anon, authenticated', relation);
  end loop;
end $$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  selected_role public.user_role := case new.raw_user_meta_data->>'role'
    when 'parent' then 'parent' when 'teacher' then 'teacher' else 'student' end;
begin
  insert into public.profiles(id,full_name,role)
  values(new.id, coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''),'New learner'), selected_role);
  if selected_role = 'student' then
    insert into public.student_profiles(user_id) values(new.id);
  elsif selected_role = 'teacher' then
    insert into public.teacher_profiles(user_id) values(new.id);
  end if;
  return new;
end $$;

insert into public.student_profiles(user_id)
select id from public.profiles where role='student' on conflict(user_id) do nothing;
insert into public.teacher_profiles(user_id)
select id from public.profiles where role='teacher' on conflict(user_id) do nothing;

revoke all on function public.handle_new_user(), public.add_xp(uuid,integer), public.update_streak(uuid)
from public, anon, authenticated;
alter function public.update_streak(uuid) set search_path = public, pg_temp;

grant select on public.profiles, public.student_profiles, public.family_links, public.classrooms,
  public.student_badges, public.badges, public.lesson_progress, public.courses, public.units, public.lessons
  to authenticated;
grant select on public.alphabet_characters to anon, authenticated;
grant insert (name,teacher_id) on public.classrooms to authenticated;

create policy alphabet_read on public.alphabet_characters for select using(true);
create policy badge_catalog on public.badges for select to authenticated using(true);
create policy earned_badges on public.student_badges for select using(student_id=auth.uid());
create policy linked_family on public.family_links for select using(parent_id=auth.uid() or student_id=auth.uid());
create policy family_names on public.profiles for select using(exists
  (select 1 from public.family_links f where f.parent_id=auth.uid() and f.student_id=profiles.id));
create policy learner_stats on public.student_profiles for select using(user_id=auth.uid() or exists
  (select 1 from public.family_links f where f.parent_id=auth.uid() and f.student_id=user_id));
create policy teaching_rooms on public.classrooms for select using(teacher_id=auth.uid());
create policy create_room on public.classrooms for insert with check(teacher_id=auth.uid() and exists
  (select 1 from public.profiles where id=auth.uid() and role='teacher'));
create policy published_courses on public.courses for select using(is_published);
create policy published_units on public.units for select using(is_published and exists
  (select 1 from public.courses where id=course_id));
create policy published_lessons on public.lessons for select using(status='published' and exists
  (select 1 from public.units where id=unit_id));

create function public.platform_counts() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  if not exists(select 1 from public.profiles where id=auth.uid() and role='admin') then
    raise exception 'Administrator required' using errcode='42501';
  end if;
  return jsonb_build_object('accounts',(select count(*) from public.profiles),
    'classrooms',(select count(*) from public.classrooms),'learners',(select count(*) from public.student_profiles));
end $$;
revoke all on function public.platform_counts() from public, anon;
grant execute on function public.platform_counts() to authenticated;
commit;
