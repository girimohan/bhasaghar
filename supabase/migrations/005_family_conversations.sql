begin;

insert into public.units(course_id, slug, title_en, title_ne, description, order_index)
values ((select id from public.courses where slug = 'everyday-nepali'),
  'family-conversations', 'Nepali with my family', 'परिवारसँग नेपाली',
  'Practise short conversations at home, at school, and on family calls.', 1)
on conflict (course_id, slug) do nothing;

insert into public.lessons(unit_id, order_index, slug, title_en, title_ne, type, level, description, learning_goals)
select u.id, v.position, v.slug, v.title, v.nepali, 'phrases', 'beginner', v.body, array[v.practice]
from public.units u join public.courses c on c.id = u.course_id
cross join (values
  (1, 'my-name', 'Introduce yourself', 'मेरो नाम', 'मेरो नाम माया हो। (Mero naam Maya ho.) means “My name is Maya.” To ask an adult their name, say तपाईंको नाम के हो? (Tapaainko naam ke ho?).', 'Pretend two toys are meeting. Give each a name and introduce each one in Nepali.'),
  (2, 'family-photo', 'Open the family album', 'परिवारको फोटो', 'Point to a photo and say उहाँ मेरी हजुरआमा हुनुहुन्छ। (Uhaã meri hajuraamaa hunuhunchha.) “She is my grandmother.” For your grandfather, say उहाँ मेरो हजुरबुबा हुनुहुन्छ। (Uhaã mero hajurbubaa hunuhunchha.)', 'Find or draw a picture of a grandparent. Introduce them to someone using one of the sentences.'),
  (3, 'family-call', 'Start a call with a grandparent', 'हजुरआमासँग कुरा', 'नमस्ते हजुरआमा! तपाईंलाई कस्तो छ? (Namaste hajuraamaa! Tapaainlaai kasto chha?) means “Hello, Grandma! How are you?” She might answer मलाई सन्चै छ। (Malaai sanchai chha.) “I am well.”', 'Take turns being the caller and Grandma. Change हजुरआमा to हजुरबुबा to greet Grandpa.'),
  (4, 'ask-for-water', 'Ask for a drink', 'पानी मागौँ', 'मलाई पानी दिनुहोस्। (Malaai paani dinuhos.) “Please give me water.” To ask for milk, change पानी (paani, water) to दूध (dudh, milk).', 'Set out two pretend drinks. Ask for milk, then switch roles and listen for which drink to pass.'),
  (5, 'favourite-food', 'Talk about a favourite food', 'मन पर्ने खाना', 'मलाई दालभात मन पर्छ। (Malaai daalbhaat man parchha.) “I like rice and lentils.” Keep मलाई and मन पर्छ and change the food in between. स्याउ (syaau) means apple.', 'Say that you like apples. Then ask a partner to guess your favourite food from a drawing and tell them in Nepali.'),
  (6, 'set-the-table', 'Set the table for two', 'दुईवटा थाल', 'एउटा थाल (eutaa thaal) is one plate. दुईवटा चम्चा (duiwataa chamchaa) means two spoons. वटा (wataa) helps you count individual objects.', 'Set out two plates and two spoons. Say दुईवटा थाल as you place the plates. Now name and count the spoons.'),
  (7, 'school-bag', 'Pack your school bag', 'मेरो झोला', 'यो मेरो झोला हो। (Yo mero jholaa ho.) “This is my bag.” किताब (kitaab) means book and कलम (kalam) means pen. Hold up a book and say यो मेरो किताब हो।', 'Put a book and a pen into a bag. Pull one out with your eyes closed, open your eyes, and name it in a sentence.'),
  (8, 'find-my-book', 'Find a missing book', 'किताब कहाँ छ?', 'मेरो किताब कहाँ छ? (Mero kitaab kahaã chha?) “Where is my book?” किताब यहाँ छ। (Kitaab yahaã chha.) “The book is here.” त्यहाँ (tyahaã) means there.', 'Hide a book in the room. One person asks where it is. The other points and answers with यहाँ or त्यहाँ.'),
  (9, 'weather-window', 'Give a window weather report', 'आजको मौसम', 'आज घाम लागेको छ। (Aaja ghaam laageko chha.) “It is sunny today.” आज पानी परेको छ। (Aaja paani pareko chha.) “It has rained today.” हिउँ (hiũ) means snow. हिउँ परिरहेको छ। (Hiũ pariraheko chha.) “It is snowing.”', 'Draw sun, rain, and falling snow on three slips of paper. Pick one and give the matching weather report.'),
  (10, 'get-dressed', 'Get ready to go outside', 'बाहिर जाऔँ', 'म टोपी लगाउँछु। (Ma topi lagaauchhu.) “I put on a hat.” जुत्ता (juttaa) means shoes. म जुत्ता लगाउँछु। means “I put on my shoes.”', 'Mime putting on a hat or shoes. Ask a partner to say your sentence, then swap roles.'),
  (11, 'invite-to-play', 'Invite someone to play', 'सँगै खेलौँ', 'सँगै खेलौँ। (Sangai khelaũ.) “Let’s play together.” बल खेलौँ। (Bal khelaũ.) “Let’s play ball.” A friend can answer हुन्छ! (Hunchha!) “Okay!”', 'Invite someone to play ball. Wait for their reply before rolling a real or pretend ball to them.'),
  (12, 'bedtime-story', 'Ask for a bedtime story', 'एउटा कथा', 'एउटा कथा सुनाउनुहोस्। (Eutaa kathaa sunaaunuhos.) “Please tell me a story.” After the story say शुभ रात्रि। (Shubha raatri.) “Good night.”', 'Choose a toy to be the storyteller. Ask it for a story, let someone tell a one-sentence story, then say good night.')
) as v(position, slug, title, nepali, body, practice)
where c.slug = 'everyday-nepali' and u.slug = 'family-conversations'
on conflict (unit_id, slug) do nothing;

commit;
