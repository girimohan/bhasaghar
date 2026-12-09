begin;

insert into public.units(course_id, slug, title_en, title_ne, description, order_index)
values ((select id from public.courses where slug = 'everyday-nepali'),
  'longer-conversations', 'Keep a conversation going', 'कुराकानी अगाडि बढाऔँ',
  'Build on familiar questions by adding a reason, a detail, or a follow-up.', 2)
on conflict (course_id, slug) do nothing;

insert into public.lessons(unit_id, order_index, slug, title_en, title_ne, type, level, description, learning_goals)
select u.id, v.position, v.slug, v.title, v.nepali, 'phrases', 'elementary', v.body, array[v.practice]
from public.units u join public.courses c on c.id = u.course_id
cross join (values
 (1, 'offer-a-choice', 'Offer two drinks', 'पानी कि दूध?', 'You already know how to ask for water. Now be the host. पानी कि दूध? (Paani ki dudh?) means “Water or milk?” कि offers a choice. Answer मलाई दूध दिनुहोस्। (Malaai dudh dinuhos.) “Please give me milk.”', 'Offer two drinks to someone. Listen to the whole reply before passing the pretend drink. Swap roles and choose something different.'),
 (2, 'add-a-reason', 'Explain a favourite', 'किन मन पर्छ?', 'मलाई स्याउ मन पर्छ। (Malaai syaau man parchha.) “I like apples.” Your friend asks किन? (Kina?) “Why?” Add a reason: किनभने यो गुलियो छ। (Kinabhane yo guliyo chha.) “Because it is sweet.”', 'Let a partner ask why you like an apple. Give your reason, then link the two parts using किनभने.'),
 (3, 'give-a-location', 'Give a better clue', 'किताब कहाँ छ?', 'Someone asks मेरो किताब कहाँ छ? (Mero kitaab kahaã chha?) “Where is my book?” Give a precise clue: किताब झोलाभित्र छ। (Kitaab jholaabhitra chha.) “The book is inside the bag.” किताब टेबुलमाथि छ। (Kitaab tebulmaathi chha.) “The book is on the table.”', 'Hide the book in one of those places. Give a spoken clue without pointing. Does your partner look in the right place?'),
 (4, 'weather-and-plans', 'Make a rainy-day plan', 'आज के गरौँ?', 'आज पानी परिरहेको छ। (Aaja paani pariraheko chha.) “It is raining today.” Ask आज के गरौँ? (Aaja ke garaũ?) “What shall we do today?” Suggest घरभित्र खेलौँ। (Gharbhitra khelaũ.) “Let’s play indoors.”', 'Give the weather report, ask for a plan, and wait for an answer. Swap the indoor plan for कथा पढौँ। (Kathaa padhaũ.) “Let’s read a story.”'),
 (5, 'tell-events-in-order', 'Tell two things in order', 'पहिले र त्यसपछि', 'पहिले म झोला खोल्छु। (Pahile ma jholaa kholchhu.) “First I open my bag.” त्यसपछि म किताब निकाल्छु। (Tyaspachhi ma kitaab nikaalchhu.) “Then I take out my book.” पहिले and त्यसपछि help your listener follow the order.', 'Ask a partner to close their eyes. Describe the two actions while you do them. Can your partner repeat them in order?'),
 (6, 'longer-family-call', 'Keep a family call going', 'फोनमा कुराकानी', 'Grandpa asks आज के गर्‍यौ? (Aaja ke garyau?) “What did you do today?” Say आज मैले कथा पढेँ। (Aaja maile kathaa padhẽ.) “Today I read a story.” Ask अनि तपाईंले के गर्नुभयो? (Ani tapaainle ke garnubhayo?) “And what did you do?”', 'Role-play a call: greet Grandpa, answer his question, and ask him one back. Listen to his reply before saying goodbye. Try again with the text covered.')
) as v(position, slug, title, nepali, body, practice)
where c.slug = 'everyday-nepali' and u.slug = 'longer-conversations'
on conflict (unit_id, slug) do nothing;

create view public.learning_path with (security_invoker = true) as
select l.id, l.title_en, l.title_ne, l.description, l.learning_goals, l.xp_reward,
       l.order_index as lesson_order, u.id as unit_id, u.title_en as unit_title,
       u.order_index as unit_order, c.title_en as course_title, c.order_index as course_order
from public.lessons l join public.units u on u.id = l.unit_id
join public.courses c on c.id = u.course_id
where l.status = 'published' and u.is_published and c.is_published;
revoke all on public.learning_path from public, anon, authenticated;
grant select on public.learning_path to authenticated;
commit;
