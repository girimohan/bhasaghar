// Shared vocabulary list: the Vocabulary flashcards and the quiz bank both read it.

export const CATEGORIES = ['all', 'family', 'greetings', 'food', 'colors', 'numbers', 'animals', 'body', 'nature', 'school', 'home']

export const VOCAB_DATA = [
  // Family
  { id:'1', ne:'आमा',    ro:'aama',    en:'mother',          cat:'family',    level:'beginner', note: null },
  { id:'2', ne:'बाबा',   ro:'baba',    en:'father',          cat:'family',    level:'beginner', note: null },
  { id:'3', ne:'दाइ',    ro:'dai',     en:'older brother',   cat:'family',    level:'beginner', note: null },
  { id:'4', ne:'दिदी',   ro:'didi',    en:'older sister',    cat:'family',    level:'beginner', note: null },
  { id:'5', ne:'भाइ',    ro:'bhai',    en:'younger brother', cat:'family',    level:'beginner', note: null },
  { id:'6', ne:'बहिनी',  ro:'bahini',  en:'younger sister',  cat:'family',    level:'beginner', note: null },
  { id:'7', ne:'हजुरआमा',ro:'hajuraama',en:'grandmother',    cat:'family',    level:'beginner', note: null },
  { id:'8', ne:'हजुरबुबा',ro:'hajurbuwa',en:'grandfather',   cat:'family',    level:'beginner', note: null },
  // Greetings
  { id:'9',  ne:'नमस्ते',     ro:'namaste',      en:'hello / greetings', cat:'greetings', level:'beginner', note:'Palms pressed together, means "I bow to the divine in you"' },
  { id:'10', ne:'धन्यवाद',    ro:'dhanyabad',    en:'thank you',         cat:'greetings', level:'beginner', note: null },
  { id:'11', ne:'माफ गर्नुस्',ro:'maaf garnuhos',en:'excuse me / sorry', cat:'greetings', level:'beginner', note: null },
  { id:'12', ne:'ठीक छ',      ro:'thik chha',    en:'okay / fine',       cat:'greetings', level:'beginner', note: null },
  { id:'13', ne:'कस्तो छ?',   ro:'kasto chha?',  en:'how are you?',      cat:'greetings', level:'beginner', note: null },
  { id:'14', ne:'शुभ प्रभात', ro:'shubha prabhat',en:'good morning',     cat:'greetings', level:'beginner', note: null },
  // Food
  { id:'15', ne:'दाल',    ro:'daal',   en:'lentil soup',   cat:'food', level:'beginner', note:'Dal Bhat is Nepal\'s national dish, eaten twice daily' },
  { id:'16', ne:'भात',    ro:'bhaat',  en:'cooked rice',   cat:'food', level:'beginner', note: null },
  { id:'17', ne:'चिया',   ro:'chiya',  en:'tea',           cat:'food', level:'beginner', note:'Nepali chiya is spiced with milk and sugar' },
  { id:'18', ne:'मोमो',   ro:'momo',   en:'dumplings',     cat:'food', level:'beginner', note:'Nepal\'s most beloved street snack' },
  { id:'19', ne:'पानी',   ro:'paani',  en:'water',         cat:'food', level:'beginner', note: null },
  { id:'20', ne:'रोटी',   ro:'roti',   en:'flatbread',     cat:'food', level:'beginner', note: null },
  // Colors
  { id:'21', ne:'रातो',   ro:'rato',   en:'red',    cat:'colors', level:'beginner', note: null },
  { id:'22', ne:'निलो',   ro:'nilo',   en:'blue',   cat:'colors', level:'beginner', note: null },
  { id:'23', ne:'हरियो',  ro:'hariyo', en:'green',  cat:'colors', level:'beginner', note: null },
  { id:'24', ne:'पहेंलो', ro:'pahelo', en:'yellow', cat:'colors', level:'beginner', note: null },
  { id:'25', ne:'सेतो',   ro:'seto',   en:'white',  cat:'colors', level:'beginner', note: null },
  { id:'26', ne:'कालो',   ro:'kalo',   en:'black',  cat:'colors', level:'beginner', note: null },
  // Numbers
  { id:'27', ne:'एक',   ro:'ek',    en:'one',   cat:'numbers', level:'beginner', note: null },
  { id:'28', ne:'दुई',  ro:'dui',   en:'two',   cat:'numbers', level:'beginner', note: null },
  { id:'29', ne:'तीन',  ro:'tin',   en:'three', cat:'numbers', level:'beginner', note: null },
  { id:'30', ne:'चार',  ro:'char',  en:'four',  cat:'numbers', level:'beginner', note: null },
  { id:'31', ne:'पाँच', ro:'paanch',en:'five',  cat:'numbers', level:'beginner', note: null },
  { id:'32', ne:'छ',    ro:'chha',  en:'six',   cat:'numbers', level:'beginner', note: null },
  { id:'33', ne:'सात',  ro:'saat',  en:'seven', cat:'numbers', level:'beginner', note: null },
  { id:'34', ne:'आठ',   ro:'aath',  en:'eight', cat:'numbers', level:'beginner', note: null },
  { id:'35', ne:'नौ',   ro:'nau',   en:'nine',  cat:'numbers', level:'beginner', note: null },
  { id:'36', ne:'दस',   ro:'das',   en:'ten',   cat:'numbers', level:'beginner', note: null },
  // Animals
  { id:'37', ne:'कुकुर',  ro:'kukur',  en:'dog',      cat:'animals', level:'beginner', note: null },
  { id:'38', ne:'बिरालो', ro:'biralo', en:'cat',      cat:'animals', level:'beginner', note: null },
  { id:'39', ne:'गाई',    ro:'gai',    en:'cow',      cat:'animals', level:'beginner', note:'The cow is Nepal\'s national animal and is sacred in Hinduism' },
  { id:'40', ne:'हात्ती', ro:'haatti', en:'elephant', cat:'animals', level:'beginner', note: null },
  { id:'41', ne:'बाघ',    ro:'baagh',  en:'tiger',    cat:'animals', level:'beginner', note: null },
  { id:'42', ne:'माछा',   ro:'macha',  en:'fish',     cat:'animals', level:'beginner', note: null },
  // Body
  { id:'43', ne:'हात',   ro:'haat',   en:'hand',    cat:'body', level:'beginner', note: null },
  { id:'44', ne:'आँखा',  ro:'aankha', en:'eye',     cat:'body', level:'beginner', note: null },
  { id:'45', ne:'कान',   ro:'kaan',   en:'ear',     cat:'body', level:'beginner', note: null },
  { id:'46', ne:'नाक',   ro:'naak',   en:'nose',    cat:'body', level:'beginner', note: null },
  { id:'47', ne:'मुख',   ro:'mukh',   en:'mouth',   cat:'body', level:'beginner', note: null },
  { id:'48', ne:'टाउको', ro:'tauko',  en:'head',    cat:'body', level:'beginner', note: null },
  { id:'49', ne:'घाम', ro:'ghaam', en:'sunshine', cat:'nature', level:'beginner', note: null },
  { id:'50', ne:'हिउँ', ro:'hiũ', en:'snow', cat:'nature', level:'beginner', note: null },
  { id:'51', ne:'बादल', ro:'baadal', en:'cloud', cat:'nature', level:'beginner', note: null },
  { id:'52', ne:'हावा', ro:'haawaa', en:'wind', cat:'nature', level:'beginner', note: null },
  { id:'53', ne:'किताब', ro:'kitaab', en:'book', cat:'school', level:'beginner', note: null },
  { id:'54', ne:'झोला', ro:'jholaa', en:'bag', cat:'school', level:'beginner', note: null },
  { id:'55', ne:'कलम', ro:'kalam', en:'pen', cat:'school', level:'beginner', note: null },
  { id:'56', ne:'कापी', ro:'kaapi', en:'notebook', cat:'school', level:'beginner', note: null },
  { id:'57', ne:'थाल', ro:'thaal', en:'plate', cat:'home', level:'beginner', note: null },
  { id:'58', ne:'चम्चा', ro:'chamchaa', en:'spoon', cat:'home', level:'beginner', note: null },
  { id:'59', ne:'टोपी', ro:'topi', en:'hat', cat:'home', level:'beginner', note: null },
  { id:'60', ne:'जुत्ता', ro:'juttaa', en:'shoes', cat:'home', level:'beginner', note: null },
]

export type Vocab = typeof VOCAB_DATA[number]
