begin;

insert into public.units(course_id, slug, title_en, title_ne, description, order_index)
values ((select id from public.courses where slug = 'nepali-culture-language'),
  'family-story-studio', 'Tell a family story', 'परिवारको कथा सुनाऔँ',
  'Compare two accounts, ask follow-up questions, and write a short account for a new reader.', 1)
on conflict (course_id, slug) do nothing;

insert into public.lessons(unit_id, order_index, slug, title_en, title_ne, type, level, description, learning_goals)
select u.id, s.position, s.slug, s.title, s.nepali, s.kind::public.lesson_type, 'intermediate', s.body,
       array[s.task, s.check_answer]
from public.units u join public.courses c on c.id = u.course_id
cross join (values
 (1, 'same-game-two-places', 'Compare two ways to play', 'खेल एउटै, ठाउँ फरक', 'story',
 'हजुरआमाले भन्नुभयो, “सानो छँदा म आँगनमा डोरी खेल्थेँ।” रिमाले भनी, “म पनि डोरी खेल्छु, तर विद्यालयको खेलमैदानमा।” डोरी खेल्नु (dori khelnu) means to skip rope. खेल्थेँ means “I used to play.”',
 'Say one thing the speakers have in common and one thing that differs. Try दुवै (both) and तर (but).',
 'Check: Did you name the game as well as both places? Try the same comparison with a game your family plays.'),
 (2, 'two-clocks-one-call', 'Read a message from another home', 'कहिले फोन गर्ने?', 'story',
 'कुशलले लेख्यो, “अहिले यहाँ बिहान छ। म विद्यालय जाँदै छु।” मामाले जवाफ दिनुभयो, “यहाँ त दिउँसो छ। तिमी घर फर्केपछि फोन गर है।” फर्केपछि (pharkepachhi) means “after returning.”',
 'Who is going to school? Whose afternoon is it? As Kushal, write one reply that makes clear when you will call.',
 'A possible reply is म घर फर्केपछि तपाईंलाई फोन गर्छु। Read it aloud and change the plan to “after eating” using खाना खाएपछि.'),
 (3, 'ask-beyond-what', 'Ask a question that opens a story', 'अनि के भयो?', 'phrases',
 '“स्कुल कसरी जानुहुन्थ्यो?” (How did you use to get to school?) “म साथीसँग हिँडेर जान्थेँ।” (I used to walk with a friend.) A useful next question follows something the speaker actually said: “बाटोमा साथीसँग के कुरा गर्नुहुन्थ्यो?”',
 'Interview a relative or pretend to interview a character. Ask one question about a routine and a second about a detail in the answer.',
 'Read the two questions aloud. Could someone hear which detail from the first answer led you to the second question? When speaking to an elder, practise the respectful form जानुहुन्थ्यो.'),
 (4, 'change-of-plan', 'Explain a decision with evidence', 'योजना किन फेरियो?', 'story',
 'आज आँगनमा बसेर कथा सुन्ने योजना थियो। बाहिर घाम लागेको थियो, तर हावाले कापीका पाना पल्टाइरहेको थियो। त्यसैले सबै जना भित्र पसे। झ्यालबाट आँगन देखिन्थ्यो। त्यसैले (tyasaile) means “so” or “for that reason.”',
 'Was sunshine the reason everyone went indoors? Choose the detail that best explains their decision. Link that detail to its result using त्यसैले.',
 'Cover the passage. Give a different ending in which the family stays outside. Explain what would have to change.'),
 (5, 'report-someone-elses-words', 'Tell someone what you heard', 'सुनेको कुरा सुनाऔँ', 'writing',
 'दिदीले भन्नुभयो, “मैले हिजो एउटा पुरानो फोटो भेटेँ।” You tell a friend: दिदीले हिजो एउटा पुरानो फोटो भेट्नुभएछ। The first speaker uses मैले (I). The second tells what they learned about दिदी.',
 'Now report this line to someone else: भाइले भन्यो, “मैले फोटोमा बिरालो देखेँ।” Who saw the cat? Keep that person clear when you retell it.',
 'One possible retelling is भाइले फोटोमा बिरालो देखेछ। Compare it with मैले फोटोमा बिरालो देखेँ। Explain who saw the cat in each version.'),
 (6, 'photo-two-memories', 'Keep two memories separate', 'एउटा फोटो, दुई सम्झना', 'story',
 'फोटोमा रातो झोला र एउटा बस देखिन्छ। आमाले भन्नुभयो, “त्यो झोला मेरो थियो जस्तो लाग्छ।” मामाले भन्नुभयो, “मलाई त त्यो झोला दिदीले बोकेको मात्र याद छ।” जस्तो लाग्छ (jasto laagchha) expresses uncertainty.',
 'Tell a listener one thing visible in the photo and one thing someone remembers. Can you tell for sure who owned the bag? Explain your answer.',
 'Start the first sentence with फोटोमा and the second with आमालाई. Carrying a bag and owning it are different clues. Keep the uncertainty in your account.'),
 (7, 'invite-and-revise', 'Write an invitation someone can use', 'निम्तो लेखौँ', 'writing',
 'शनिबार हाम्रो घरमा कथा सुन्न आउनुहोस्। This polite invitation gives a day, place, and activity. The reader replies, “कति बजे आउँ?” (What time should I come?) Add दिउँसो दुई बजे for two in the afternoon.',
 'Write a two-sentence invitation to a real or imagined family story afternoon. Ask a reader to tell you when to arrive, where to go, and what will happen.',
 'Revise the part your reader had to guess. Read your invitation again. Use आउनुहोस् when inviting an elder.'),
 (8, 'family-story-postcard', 'Write a family story postcard', 'कथासहितको सन्देश', 'writing',
 'प्रिय दिदी, हिजो हामीले पुराना फोटो हेर्‍यौँ। एउटा फोटोमा हजुरआमा डोरी खेल्दै हुनुहुन्थ्यो। मलाई पनि खेल्न मन लाग्यो, त्यसैले मैले डोरी खोजेँ। तिमी सानो छँदा कुन खेल खेल्थ्यौ? This writer gives a scene, a detail, a response, and a question.',
 'Write four to six Nepali sentences for someone who was absent. Use a real memory or invent one. Set the scene, include something someone said or did, explain a choice, and end with a question.',
 'Read it to a listener without showing the model. Ask them to tell you who was there and why something happened. Revise one unclear sentence and read the finished postcard aloud.')
) as s(position, slug, title, nepali, kind, body, task, check_answer)
where c.slug = 'nepali-culture-language' and u.slug = 'family-story-studio'
on conflict (unit_id, slug) do nothing;

create or replace view public.learning_path with (security_invoker = true) as
select l.id, l.title_en, l.title_ne, l.description, l.learning_goals, l.xp_reward,
       l.order_index as lesson_order, u.id as unit_id, u.title_en as unit_title,
       u.order_index as unit_order, c.title_en as course_title, c.order_index as course_order,
       l.level
from public.lessons l join public.units u on u.id = l.unit_id
join public.courses c on c.id = u.course_id
where l.status = 'published' and u.is_published and c.is_published;
commit;
