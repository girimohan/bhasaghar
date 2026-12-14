-- Run after all migrations in the disposable database.
begin;
insert into auth.users(id, raw_user_meta_data) values
  ('00000000-0000-4000-8000-000000000001','{"role":"student","full_name":"First learner"}'),
  ('00000000-0000-4000-8000-000000000002','{"role":"parent","full_name":"Parent"}'),
  ('00000000-0000-4000-8000-000000000003','{"role":"teacher","full_name":"Teacher"}'),
  ('00000000-0000-4000-8000-000000000004','{"role":"student","full_name":"Second learner"}');
insert into family_links(parent_id,student_id) values
  ('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$
declare starter public.lessons%rowtype;
begin
  assert (select count(*)=38 from public.lessons);
  assert (select count(*)=38 from public.learning_path);
  assert (select count(*)=6 from public.learning_path where unit_title='Keep a conversation going');
  assert (select title_en='Your first vowels' from public.learning_path order by course_order, unit_order, lesson_order limit 1);
  assert (select array_agg(lesson_order order by lesson_order)=array[1,2,3,4,5,6,7,8]
          from public.learning_path where unit_title='Read and retell');
  assert (select array_agg(lesson_order order by lesson_order)=array[1,2,3,4,5,6,7,8]
          from public.learning_path where level='intermediate' and unit_title='Tell a family story');
  assert (select title_en='Write a family story postcard' from public.learning_path
          order by course_order desc, unit_order desc, lesson_order desc limit 1);
  select * into strict starter from public.lessons where slug='family-story-postcard';
  perform public.complete_lesson(starter.id);
  perform public.complete_lesson(starter.id);
  assert (select count(*)=1 from public.lesson_progress);
  assert (select total_xp=starter.xp_reward and current_streak=1 from public.student_profiles);
  assert (select count(*)=1 from public.student_badges);
  assert not has_column_privilege('authenticated','public.profiles','role','update');
  assert not has_function_privilege('authenticated','public.add_xp(uuid,integer)','execute');
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
do $$ begin
  assert (select count(*)=1 from public.student_profiles);
  assert (select count(*)=1 from public.lesson_progress);
  assert (select count(*)=2 from public.profiles);
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',true);
insert into public.classrooms(name,teacher_id) values('Beginner Nepali',auth.uid());
do $$ begin
  assert (select count(*)=1 from public.classrooms);
  assert (select count(*)=0 from public.lesson_progress);
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000004',true);
do $$ begin
  assert (select count(*)=0 from public.classrooms);
  assert (select count(*)=0 from public.lesson_progress);
end $$;
set local role anon;
do $$ begin
  assert (select count(*)>0 from public.alphabet_characters);
  assert not has_table_privilege('anon','public.profiles','select');
  assert not has_table_privilege('anon','auth.password_resets','select');
  assert not has_table_privilege('authenticated','auth.password_resets','select');
  assert not has_table_privilege('authenticated','auth.rate_limits','insert');
  assert not has_table_privilege('anon','auth.google_oauth_requests','select');
  assert not has_table_privilege('authenticated','auth.google_oauth_requests','select');
  assert not has_column_privilege('authenticated','auth.users','google_sub','update');
end $$;
reset role;
do $$
declare
  new_user uuid;
  changed integer;
begin
  insert into auth.users(email, encrypted_password, google_sub, raw_user_meta_data, email_confirmed_at)
    values('google-pilot-test@example.invalid',null,'google-test-subject','{"role":"parent","full_name":"Test Parent"}',now())
    returning id into new_user;
  assert (select role='parent' from public.profiles where id=new_user);
  assert (select encrypted_password is null and google_sub='google-test-subject' from auth.users where id=new_user);

  insert into auth.users(email,google_sub,raw_user_meta_data)
    values('google-pilot-test@example.invalid','different-sub','{"role":"student"}') on conflict do nothing;
  get diagnostics changed = row_count;
  assert changed=0, 'Existing email must not create another account';

  insert into auth.users(email,google_sub,raw_user_meta_data)
    values('different-email@example.invalid','google-test-subject','{"role":"teacher"}') on conflict do nothing;
  get diagnostics changed = row_count;
  assert changed=0, 'Google subject must be unique';

  insert into auth.google_oauth_requests(state_hash,nonce,code_verifier,mode,role,expires_at)
    values('test-state','test-nonce','test-verifier','register','parent',now()+interval '10 minutes');
  delete from auth.google_oauth_requests where state_hash='test-state' and expires_at>now();
  assert found, 'OAuth request must be consumable once';
  delete from auth.google_oauth_requests where state_hash='test-state' and expires_at>now();
  assert not found, 'Consumed OAuth request cannot be replayed';
end $$;
rollback;
