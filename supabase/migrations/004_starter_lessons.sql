begin;
insert into public.lessons(unit_id,slug,title_en,title_ne,type,level,description,learning_goals)
select u.id,v.slug,v.title_en,v.title_ne,v.kind::public.lesson_type,'beginner',v.body,array[v.practice]
from public.units u join public.courses c on c.id=u.course_id
join (values
 ('devanagari-vowels','first-vowels','Your first vowels','स्वर','alphabet','अ (a) is the first vowel in अनार (pomegranate). आ (ā) is the longer opening sound in आमा (mother).','Say अ and आ aloud. Which one begins आमा?'),
 ('devanagari-consonants','first-consonants','Meet क and ख','व्यञ्जन','alphabet','क (ka) begins कलम (pen). ख (kha) begins खरायो (rabbit). A puff of air follows the ख sound.','Hold a hand near your mouth and say क, then ख. Which sound releases more air?'),
 ('greetings-basics','say-hello','Greet your family','नमस्ते','phrases','Say नमस्ते (namaste) when greeting someone. Say धन्यवाद (dhanyabād) to thank them.','Greet a family member in Nepali, then thank them.'),
 ('numbers-counting','count-to-three','Count to three','एक दुई तीन','vocabulary','Count aloud: १ एक (ek), २ दुई (dui), ३ तीन (tīn).','Find three objects. Touch each one as you count in Nepali.')
) v(unit_slug,slug,title_en,title_ne,kind,body,practice) on u.slug=v.unit_slug
where c.slug='nepali-foundations' on conflict(unit_id,slug) do nothing;

create function public.complete_lesson(p_lesson_id uuid) returns void
language plpgsql security definer set search_path='' as $$
declare
  learner uuid := auth.uid();
  reward integer;
begin
  perform 1 from public.student_profiles where user_id=learner for update;
  if not found or not exists(select 1 from public.profiles where id=learner and role='student') then
    raise exception 'Student account required' using errcode='42501';
  end if;
  select l.xp_reward into strict reward from public.lessons l
    join public.units u on u.id=l.unit_id join public.courses c on c.id=u.course_id
    where l.id=p_lesson_id and l.status='published' and u.is_published and c.is_published;
  insert into public.lesson_progress(student_id,lesson_id,status,progress_pct,xp_earned,completed_at)
    values(learner,p_lesson_id,'completed',100,reward,now())
    on conflict(student_id,lesson_id) do update set status='completed',progress_pct=100,
      xp_earned=excluded.xp_earned, completed_at=now(),updated_at=now()
      where lesson_progress.status not in ('completed','mastered');
  if found then
    update public.student_profiles set total_xp=total_xp+reward where user_id=learner;
    perform public.update_streak(learner);
    update public.student_profiles set longest_streak=greatest(longest_streak,current_streak) where user_id=learner;
    insert into public.student_badges(student_id,badge_id)
      select learner,id from public.badges where slug='first-lesson' on conflict do nothing;
  end if;
end $$;
revoke all on function public.complete_lesson(uuid) from public, anon;
grant execute on function public.complete_lesson(uuid) to authenticated;
commit;
