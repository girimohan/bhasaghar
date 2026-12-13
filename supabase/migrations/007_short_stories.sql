begin;

insert into public.units(course_id, slug, title_en, title_ne, description, order_index)
values ((select id from public.courses where slug = 'everyday-nepali'),
  'short-stories', 'Read and retell', 'कथा पढौँ र सुनाऔँ',
  'Find a detail, follow events, explain a choice, and tell your own short story.', 3)
on conflict (course_id, slug) do nothing;

insert into public.lessons(unit_id, order_index, slug, title_en, title_ne, type, level, description, learning_goals)
select u.id, s.position, s.slug, s.title, s.nepali, 'story', 'elementary', s.story,
       array[s.word_help, s.question, s.activity]
from public.units u join public.courses c on c.id = u.course_id
cross join (values
 (1, 'story-two-cups', 'Which cup does Mira choose?', 'दुई कप',
  'टेबलमा दुई कप छन्। रातो कपमा दूध छ। निलो कपमा पानी छ। मीरालाई तिर्खा लागेको छ। उसले निलो कप लिन्छे।',
  'Word help · कप (kap) = cup. तिर्खा लागेको छ (tirkhaa laageko chha) = is thirsty.',
  'Which drink does Mira choose? Find the sentence that tells you what is in her cup.',
  'Draw both cups. Ask a partner पानी कुन कपमा छ? (Which cup has water?) Have them point before they answer.'),
 (2, 'story-hat', 'Follow the missing hat', 'टोपी कहाँ छ?',
  'बाहिर हिउँ परेको छ। रवि टोपी खोज्छ। झोलाभित्र किताब छ, तर टोपी छैन। ढोकाछेउमा जुत्ता छन्। एउटा जुत्ताभित्र टोपी छ!',
  'Word help · खोज्छ (khojchha) = looks for. ढोकाछेउमा (dhokaachheumaa) = beside the door.',
  'Where does Ravi look first? What does he find there instead of his hat?',
  'Hide a small object. Give two clues using the pattern झोलामा छैन। जुत्ताभित्र छ। Let someone follow your clues.'),
 (3, 'story-one-more-plate', 'Count the places', 'अर्को थाल',
  'म र दिदी खाना खान बस्छौँ। टेबलमा दुई थाल छन्। भाइ पनि आउँछ। दिदी अर्को थाल ल्याउनुहुन्छ। अब हामी सँगै खान्छौँ।',
  'Word help · अर्को (arko) = another. अब (aba) = now.',
  'How many plates are on the table at the end? Name the person who needs the extra plate.',
  'Use three objects as plates. Tell the story in two lines starting with पहिले (first) and त्यसपछि (then).'),
 (4, 'story-dry-page', 'Explain a change of plan', 'झ्यालछेउको किताब',
  'अनु झ्यालछेउमा किताब पढ्छे। पानी पर्न थाल्छ। खुला झ्यालबाट पानीका थोपा भित्र आउँछन्। अनु किताब उठाउँछे र सोफामा बस्छे। त्यहाँ बसेर ऊ बाँकी कथा पढ्छे।',
  'Word help · थोपा (thopaa) = drops. बाँकी (baanki) = remaining.',
  'Why does Anu move? Point to the clue about the window. Start your answer with किनभने (because).',
  'Draw the same book in two places. Tell someone where Anu reads first and where she finishes.'),
 (5, 'story-shop-list', 'Remember a shopping list', 'किनमेलको सूची',
  'आमाले भन्नुभयो, “दूध र दुईवटा स्याउ ल्याऊ है।” पसलमा सुमनले दूध लियो। उसले एउटा स्याउ झोलामा राख्यो। घर फर्कनुअघि उसले सूची फेरि हेर्‍यो र अर्को स्याउ पनि लियो।',
  'Word help · सूची (suchi) = list. फर्कनुअघि (pharkanuaghi) = before returning.',
  'Pause after Suman packs the first apple. What is missing? Read the last sentence to check.',
  'Make a new two-item list for a pretend shop. Your partner packs the bag. Check the quantities together in Nepali.'),
 (6, 'story-video-call', 'See the same day from two homes', 'दुई झ्याल',
  'मायाले हजुरआमालाई फोन गरी। “यहाँ हिउँ परिरहेको छ,” मायाले भनी। हजुरआमाले आफ्नो झ्याल देखाउनुभयो। “यहाँ त घाम लागेको छ!” मायाले हिउँ देखाई। माया हाँसी। हजुरआमा पनि हाँस्नुभयो।',
  'Word help · आफ्नो (aafno) = one’s own. देखाउनुभयो (dekhaaunubhayo) = showed, said respectfully about someone.',
  'When each speaker says यहाँ (here), which home do they mean? Describe the weather at each window.',
  'Sit on opposite sides of the room. Pretend your windows show different weather. Take turns reporting what you see.'),
 (7, 'story-last-banana', 'Work out what a character means', 'एउटा केरा',
  'खेल सकेपछि नील र रीता भान्सामा आए। टोकरीमा एउटा मात्र केरा थियो। नीलले भन्यो, “तिमी खाऊ।” रीताले केरा दुई भागमा बाँडी। उसले एउटा भाग नीललाई दिई। दुवैले खाए।',
  'Word help · मात्र (maatra) = only. भाग (bhaag) = part.',
  'Rita never says “let’s share.” Which action tells you that she wants both children to eat?',
  'Retell the scene from Rita’s point of view. Begin मैले केरा दुई भागमा बाँडेँ। (I divided the banana into two parts.)'),
 (8, 'story-paper-boat', 'Give a story your own ending', 'कागजको डुङ्गा',
  'पानी पर्न छोड्यो। आँगनमा पानीको सानो खाल्डो थियो। इशाले कागजको डुङ्गा बनाई। उसले डुङ्गा पानीमा राखी। हावा चल्यो। डुङ्गा बिस्तारै अगाडि बढ्यो। त्यसपछि के भयो होला?',
  'Word help · कागजको डुङ्गा (kaagajko dungaa) = paper boat. बिस्तारै (bistaarai) = slowly.',
  'Which happened first: the rain stopped or the boat moved? What made the boat move?',
  'Draw three pictures: the beginning, the boat moving, and an ending you invent. Cover the passage and tell your version using पहिले, त्यसपछि, and अन्त्यमा (finally).')
) as s(position, slug, title, nepali, story, word_help, question, activity)
where c.slug = 'everyday-nepali' and u.slug = 'short-stories'
on conflict (unit_id, slug) do nothing;

commit;
