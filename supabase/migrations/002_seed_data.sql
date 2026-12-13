-- ============================================================
-- SEED DATA: Nepali Alphabet (Devanagari)
-- ============================================================

-- VOWELS (स्वर - Swar)
INSERT INTO alphabet_characters (character, romanized, type, order_index, mnemonic_en, example_word, example_meaning, group_name) VALUES
('अ', 'a',  'vowel', 1,  'Like "a" in "about"',    'अनार',   'pomegranate', 'Swar'),
('आ', 'aa', 'vowel', 2,  'Like "a" in "father"',   'आमा',    'mother',      'Swar'),
('इ', 'i',  'vowel', 3,  'Like "i" in "bit"',      'इनार',   'well',        'Swar'),
('ई', 'ee', 'vowel', 4,  'Like "ee" in "feet"',    'ईश्वर',  'God',         'Swar'),
('उ', 'u',  'vowel', 5,  'Like "u" in "put"',      'उखु',    'sugarcane',   'Swar'),
('ऊ', 'oo', 'vowel', 6,  'Like "oo" in "food"',    'ऊन',     'wool',        'Swar'),
('ए', 'e',  'vowel', 7,  'Like "e" in "hey"',      'एक',     'one',         'Swar'),
('ऐ', 'ai', 'vowel', 8,  'Like "ai" in "aisle"',   'ऐना',    'mirror',      'Swar'),
('ओ', 'o',  'vowel', 9,  'Like "o" in "go"',       'ओठ',     'lip',         'Swar'),
('औ', 'au', 'vowel', 10, 'Like "ou" in "out"',     'औषधि',   'medicine',    'Swar');

-- CONSONANTS (व्यञ्जन - Vyanjan) - Ka varga
INSERT INTO alphabet_characters (character, romanized, type, order_index, mnemonic_en, example_word, example_meaning, group_name) VALUES
('क', 'ka',  'consonant', 11, 'Like "k" in "kite"',     'कलम',   'pen',         'Ka-varga'),
('ख', 'kha', 'consonant', 12, 'Aspirated k — breathe out!', 'खाना', 'food',       'Ka-varga'),
('ग', 'ga',  'consonant', 13, 'Like "g" in "go"',       'गाई',   'cow',         'Ka-varga'),
('घ', 'gha', 'consonant', 14, 'Aspirated g',            'घर',    'house',       'Ka-varga'),
('ङ', 'nga', 'consonant', 15, 'Like "ng" in "sing"',    'बङ्गुर','pig',         'Ka-varga'),
-- Cha varga
('च', 'cha', 'consonant', 16, 'Like "ch" in "cheese"',  'चिया',  'tea',         'Cha-varga'),
('छ', 'chha','consonant', 17, 'Aspirated ch',           'छाना',  'roof',        'Cha-varga'),
('ज', 'ja',  'consonant', 18, 'Like "j" in "jungle"',   'जल',    'water',       'Cha-varga'),
('झ', 'jha', 'consonant', 19, 'Aspirated j',            'झरना',  'waterfall',   'Cha-varga'),
-- Ta varga (retroflex)
('ट', 'tta', 'consonant', 21, 'Retroflex t — tongue curled back', 'टाउको', 'head', 'Ta-varga'),
('ठ', 'ttha','consonant', 22, 'Aspirated retroflex t',  'ठूलो',  'big',         'Ta-varga'),
('ड', 'dda', 'consonant', 23, 'Retroflex d',            'डाली',  'branch',      'Ta-varga'),
('ढ', 'ddha','consonant', 24, 'Aspirated retroflex d',  'ढाँट',  'pretend',     'Ta-varga'),
-- Ta varga (dental)
('त', 'ta',  'consonant', 26, 'Soft t — like "t" in Italian', 'तारा', 'star',   'Tha-varga'),
('थ', 'tha', 'consonant', 27, 'Like "t" + breath out',  'थाल',   'plate',       'Tha-varga'),
('द', 'da',  'consonant', 28, 'Soft d — tongue on teeth', 'दिन',  'day/sun',    'Tha-varga'),
('ध', 'dha', 'consonant', 29, 'Aspirated dental d',     'धन',    'wealth',      'Tha-varga'),
('न', 'na',  'consonant', 30, 'Like "n" in "name"',     'नाम',   'name',        'Tha-varga'),
-- Pa varga
('प', 'pa',  'consonant', 31, 'Like "p" in "pot"',      'पानी',  'water',       'Pa-varga'),
('फ', 'pha', 'consonant', 32, 'Like "ph" — aspirated p','फूल',   'flower',      'Pa-varga'),
('ब', 'ba',  'consonant', 33, 'Like "b" in "ball"',     'बाबा',  'father',      'Pa-varga'),
('भ', 'bha', 'consonant', 34, 'Aspirated b',            'भाई',   'brother',     'Pa-varga'),
('म', 'ma',  'consonant', 35, 'Like "m" in "mama"',     'माछा',  'fish',        'Pa-varga'),
-- Semi-vowels & sibilants
('य', 'ya',  'consonant', 36, 'Like "y" in "yes"',      'यो',    'this',        'Semi-vowel'),
('र', 'ra',  'consonant', 37, 'Rolled r',               'रात',   'night',       'Semi-vowel'),
('ल', 'la',  'consonant', 38, 'Like "l" in "lamp"',     'लाल',   'red',         'Semi-vowel'),
('व', 'wa',  'consonant', 39, 'Like "w" or "v"',        'वन',    'forest',      'Semi-vowel'),
('स', 'sa',  'consonant', 40, 'Like "s" in "sun"',      'साथी',  'friend',      'Sibilant'),
('ह', 'ha',  'consonant', 41, 'Like "h" in "hat"',      'हात',   'hand',        'Sibilant');

-- Nepali Numbers
INSERT INTO alphabet_characters (character, romanized, type, order_index, mnemonic_en, example_word, example_meaning, group_name) VALUES
('०', '0', 'number', 50, 'Zero', NULL, NULL, 'Numbers'),
('१', '1', 'number', 51, 'One',  NULL, NULL, 'Numbers'),
('२', '2', 'number', 52, 'Two',  NULL, NULL, 'Numbers'),
('३', '3', 'number', 53, 'Three',NULL, NULL, 'Numbers'),
('४', '4', 'number', 54, 'Four', NULL, NULL, 'Numbers'),
('५', '5', 'number', 55, 'Five', NULL, NULL, 'Numbers'),
('६', '6', 'number', 56, 'Six',  NULL, NULL, 'Numbers'),
('७', '7', 'number', 57, 'Seven',NULL, NULL, 'Numbers'),
('८', '8', 'number', 58, 'Eight',NULL, NULL, 'Numbers'),
('९', '9', 'number', 59, 'Nine', NULL, NULL, 'Numbers');

-- ============================================================
-- SEED DATA: Core Vocabulary
-- ============================================================

-- FAMILY (परिवार)
INSERT INTO vocabulary (nepali, romanized, english, part_of_speech, level, category, example_ne, example_en) VALUES
('आमा',    'aama',     'mother',          'noun', 'beginner', 'family', 'मेरी आमा राम्री छिन्।',      'My mother is kind.'),
('बाबा',   'baba',     'father',          'noun', 'beginner', 'family', 'मेरो बाबा काम गर्नुहुन्छ।', 'My father works.'),
('दाई',    'dai',      'older brother',   'noun', 'beginner', 'family', 'मेरो दाई स्कूल जान्छ।',     'My older brother goes to school.'),
('दिदी',   'didi',     'older sister',    'noun', 'beginner', 'family', 'दिदी खाना पकाउनुहुन्छ।',   'Older sister cooks food.'),
('भाई',    'bhai',     'younger brother', 'noun', 'beginner', 'family', 'भाई खेल्छ।',                 'Younger brother plays.'),
('बहिनी',  'bahini',   'younger sister',  'noun', 'beginner', 'family', 'बहिनी सुत्छे।',              'Younger sister sleeps.'),
('हजुरआमा','hajuraama','grandmother',     'noun', 'beginner', 'family', 'हजुरआमा कथा भन्नुहुन्छ।', 'Grandmother tells stories.'),
('हजुरबुबा','hajurbuwa','grandfather',    'noun', 'beginner', 'family', 'हजुरबुबा बूढानुहुन्छ।',   'Grandfather is old.'),
('परिवार', 'pariwar',  'family',          'noun', 'beginner', 'family', 'मेरो परिवार ठूलो छ।',       'My family is big.');

-- GREETINGS (अभिवादन)
INSERT INTO vocabulary (nepali, romanized, english, part_of_speech, level, category, example_ne, example_en, cultural_note) VALUES
('नमस्ते',     'namaste',       'hello / greetings', 'interjection', 'beginner', 'greetings',
  'तपाईंलाई नमस्ते।', 'Hello to you.',
  'Namaste is a respectful greeting with hands pressed together. It means "I bow to the divine in you."'),
('धन्यवाद',    'dhanyabad',     'thank you',         'interjection', 'beginner', 'greetings',
  'धन्यवाद, साथी।', 'Thank you, friend.', NULL),
('माफ गर्नुस्', 'maaf garnuhos','excuse me / sorry', 'phrase',       'beginner', 'greetings',
  'माफ गर्नुस्, म बुझिनँ।', 'Excuse me, I did not understand.', NULL),
('ठीक छ',      'thik chha',    'okay / fine',        'phrase',       'beginner', 'greetings',
  'म ठीक छु।', 'I am fine.', NULL),
('कस्तो छ?',   'kasto chha?',  'how are you?',       'phrase',       'beginner', 'greetings',
  'तपाईंलाई कस्तो छ?', 'How are you?', NULL),
('शुभ प्रभात', 'shubha prabhat','good morning',      'phrase',       'beginner', 'greetings',
  'शुभ प्रभात, दिदी।', 'Good morning, sister.', NULL),
('शुभ रात्री', 'shubha ratri', 'good night',         'phrase',       'beginner', 'greetings',
  'शुभ रात्री, बाबा।', 'Good night, father.', NULL);

-- COLORS (रङ)
INSERT INTO vocabulary (nepali, romanized, english, part_of_speech, level, category) VALUES
('रातो',   'rato',    'red',    'adjective', 'beginner', 'colors'),
('निलो',   'nilo',    'blue',   'adjective', 'beginner', 'colors'),
('हरियो',  'hariyo',  'green',  'adjective', 'beginner', 'colors'),
('पहेंलो', 'pahelo',  'yellow', 'adjective', 'beginner', 'colors'),
('सेतो',   'seto',    'white',  'adjective', 'beginner', 'colors'),
('कालो',   'kalo',    'black',  'adjective', 'beginner', 'colors'),
('सुन्तला रङ', 'suntala rang', 'orange', 'adjective', 'beginner', 'colors'),
('बैजनी',  'baijani', 'purple', 'adjective', 'beginner', 'colors');

-- NUMBERS (संख्या)
INSERT INTO vocabulary (nepali, romanized, english, part_of_speech, level, category) VALUES
('एक',     'ek',      'one',    'number', 'beginner', 'numbers'),
('दुई',    'dui',     'two',    'number', 'beginner', 'numbers'),
('तीन',    'tin',     'three',  'number', 'beginner', 'numbers'),
('चार',    'char',    'four',   'number', 'beginner', 'numbers'),
('पाँच',   'paanch',  'five',   'number', 'beginner', 'numbers'),
('छ',      'chha',    'six',    'number', 'beginner', 'numbers'),
('सात',    'saat',    'seven',  'number', 'beginner', 'numbers'),
('आठ',     'aath',    'eight',  'number', 'beginner', 'numbers'),
('नौ',     'nau',     'nine',   'number', 'beginner', 'numbers'),
('दस',     'das',     'ten',    'number', 'beginner', 'numbers'),
('बीस',    'bis',     'twenty', 'number', 'beginner', 'numbers'),
('सय',     'say',     'hundred','number', 'beginner', 'numbers');

-- FOOD (खाना)
INSERT INTO vocabulary (nepali, romanized, english, part_of_speech, level, category, cultural_note) VALUES
('दाल',    'daal',    'lentil soup', 'noun', 'beginner', 'food', 'Dal Bhat is Nepal''s national dish, eaten twice daily'),
('भात',    'bhaat',   'cooked rice', 'noun', 'beginner', 'food', 'Rice is the staple grain of Nepal'),
('तरकारी', 'tarkari', 'vegetable curry', 'noun', 'beginner', 'food', NULL),
('रोटी',   'roti',    'flatbread',   'noun', 'beginner', 'food', NULL),
('चिया',   'chiya',   'tea',         'noun', 'beginner', 'food', 'Nepali tea (chiya) is often made with milk, sugar, and spices'),
('पानी',   'paani',   'water',       'noun', 'beginner', 'food', NULL),
('मोमो',   'momo',    'dumplings',   'noun', 'beginner', 'food', 'Momos are a beloved Nepali snack, originally from Tibet'),
('सेल रोटी','sel roti','rice doughnut', 'noun', 'beginner', 'food', 'A traditional sweet, ring-shaped rice bread made during festivals');

-- BODY PARTS (शरीर)
INSERT INTO vocabulary (nepali, romanized, english, part_of_speech, level, category) VALUES
('हात',   'haat',   'hand',  'noun', 'beginner', 'body'),
('खुट्टा','khutta',  'leg/foot', 'noun', 'beginner', 'body'),
('आँखा',  'aankha', 'eye',   'noun', 'beginner', 'body'),
('कान',   'kaan',   'ear',   'noun', 'beginner', 'body'),
('नाक',   'naak',   'nose',  'noun', 'beginner', 'body'),
('मुख',   'mukh',   'mouth', 'noun', 'beginner', 'body'),
('टाउको', 'tauko',  'head',  'noun', 'beginner', 'body'),
('पेट',   'pet',    'stomach', 'noun', 'beginner', 'body');

-- ANIMALS (जनावर)
INSERT INTO vocabulary (nepali, romanized, english, part_of_speech, level, category) VALUES
('कुकुर',  'kukur',  'dog',      'noun', 'beginner', 'animals'),
('बिरालो', 'biralo', 'cat',      'noun', 'beginner', 'animals'),
('गाई',    'gai',    'cow',      'noun', 'beginner', 'animals'),
('हात्ती', 'haatti', 'elephant', 'noun', 'beginner', 'animals'),
('बाघ',    'baagh',  'tiger',    'noun', 'beginner', 'animals'),
('माछा',   'macha',  'fish',     'noun', 'beginner', 'animals'),
('चरा',    'chara',  'bird',     'noun', 'beginner', 'animals'),
('घोडा',   'ghoda',  'horse',    'noun', 'beginner', 'animals');

-- ============================================================
-- SEED DATA: Badges
-- ============================================================

INSERT INTO badges (slug, name_en, name_ne, description, icon, category, requirement, xp_reward) VALUES
('first-lesson',      'First Step',         'पहिलो कदम',    'Complete your very first lesson',             '🌱', 'completion', '{"type":"lessons_completed","value":1}',    50),
('alphabet-master',   'Alphabet Master',    'वर्णमाला गुरु', 'Learn all Devanagari vowels and consonants',  '🔤', 'mastery',    '{"type":"alphabet_completed","value":true}', 200),
('week-streak',       '7-Day Streak',       '७ दिन निरन्तर', 'Study for 7 days in a row',                  '🔥', 'streak',     '{"type":"streak_days","value":7}',          100),
('month-streak',      '30-Day Streak',      '३० दिन निरन्तर','Study for 30 days in a row',                 '⚡', 'streak',     '{"type":"streak_days","value":30}',         500),
('vocab-100',         'Word Collector',     'शब्द संग्रहक',  'Learn 100 vocabulary words',                  '📚', 'mastery',    '{"type":"vocab_learned","value":100}',      150),
('perfect-quiz',      'Perfect Score',      'पूर्ण अंक',     'Get 100% on any quiz',                        '⭐', 'completion', '{"type":"quiz_perfect","value":1}',         75),
('early-bird',        'Early Bird',         'बिहानी चरा',    'Complete a lesson before 8 AM',               '🌅', 'special',    '{"type":"early_lesson","value":true}',      30),
('namaste-badge',     'Namaste!',           'नमस्ते!',       'Say hello to a classmate',                    '🙏', 'social',     '{"type":"social_interaction","value":1}',   25),
('course-complete',   'Course Graduate',    'कोर्स स्नातक',  'Complete an entire course',                   '🎓', 'completion', '{"type":"course_completed","value":1}',     300),
('cultural-explorer', 'Cultural Explorer',  'सांस्कृतिक अन्वेषक', 'Read 10 cultural content pieces',     '🏔️', 'special',    '{"type":"cultural_read","value":10}',       100);

-- ============================================================
-- SEED DATA: Courses and Curriculum
-- ============================================================

INSERT INTO courses (slug, title_en, title_ne, description, level, order_index) VALUES
('nepali-foundations',
 'Nepali Foundations',
 'नेपाली आधार',
 'Start your Nepali journey. Learn the Devanagari alphabet, basic greetings, numbers, and everyday vocabulary.',
 'beginner', 1),
('everyday-nepali',
 'Everyday Nepali',
 'दैनिक नेपाली',
 'Build practical communication skills. Learn to talk about family, food, daily routines, and simple conversations.',
 'elementary', 2),
('nepali-culture-language',
 'Culture & Language',
 'संस्कृति र भाषा',
 'Explore Nepal through its festivals, stories, proverbs, and intermediate grammar.',
 'intermediate', 3);

-- Units for Foundations course
INSERT INTO units (course_id, slug, title_en, title_ne, description, order_index, color, icon) VALUES
((SELECT id FROM courses WHERE slug='nepali-foundations'),
 'devanagari-vowels', 'Devanagari Vowels', 'देवनागरी स्वर',
 'Master the 11 vowels of the Nepali alphabet with pronunciation guides and examples.',
 1, '#DC143C', 'Type'),
((SELECT id FROM courses WHERE slug='nepali-foundations'),
 'devanagari-consonants', 'Devanagari Consonants', 'देवनागरी व्यञ्जन',
 'Learn all 33 consonants organized by phonetic groups.',
 2, '#D4831A', 'BookOpen'),
((SELECT id FROM courses WHERE slug='nepali-foundations'),
 'greetings-basics', 'Greetings & Basics', 'अभिवादन र आधार',
 'Say hello, thank you, and have your first Nepali conversations.',
 3, '#B86213', 'MessageCircle'),
((SELECT id FROM courses WHERE slug='nepali-foundations'),
 'numbers-counting', 'Numbers & Counting', 'संख्या र गणना',
 'Count from 1 to 100 in Nepali and learn Devanagari numerals.',
 4, '#954614', 'Hash');
