// Devanagari letters and digits: the Alphabet page and the quiz bank both read them.

export type CharData = { char: string; roman: string; mnemonic: string; example: string | null; meaning: string | null; group: string }

// Full Devanagari data embedded for offline-first reliability
export const VOWELS: CharData[] = [
  { char: 'अ', roman: 'a',   mnemonic: '"a" in about',   example: 'अनार', meaning: 'pomegranate', group: 'Swar' },
  { char: 'आ', roman: 'aa',  mnemonic: '"a" in father',  example: 'आमा',  meaning: 'mother',      group: 'Swar' },
  { char: 'इ', roman: 'i',   mnemonic: '"i" in bit',     example: 'इनार', meaning: 'well',        group: 'Swar' },
  { char: 'ई', roman: 'ee',  mnemonic: '"ee" in feet',   example: 'ईश्वर',meaning: 'God',         group: 'Swar' },
  { char: 'उ', roman: 'u',   mnemonic: '"u" in put',     example: 'उखु',  meaning: 'sugarcane',   group: 'Swar' },
  { char: 'ऊ', roman: 'oo',  mnemonic: '"oo" in food',   example: 'ऊन',   meaning: 'wool',        group: 'Swar' },
  { char: 'ए', roman: 'e',   mnemonic: '"e" in hey',     example: 'एक',   meaning: 'one',         group: 'Swar' },
  { char: 'ऐ', roman: 'ai',  mnemonic: '"ai" in aisle',  example: 'ऐना',  meaning: 'mirror',      group: 'Swar' },
  { char: 'ओ', roman: 'o',   mnemonic: '"o" in go',      example: 'ओठ',   meaning: 'lip',         group: 'Swar' },
  { char: 'औ', roman: 'au',  mnemonic: '"ou" in out',    example: 'औषधि', meaning: 'medicine',    group: 'Swar' },
  { char: 'अं', roman: 'an', mnemonic: 'nasal vowel',   example: 'अंक',  meaning: 'number',      group: 'Swar' },
]

export const CONSONANTS: CharData[] = [
  // Ka-varga
  { char: 'क', roman: 'ka',  mnemonic: '"k" in kite',    example: 'कलम',  meaning: 'pen',         group: 'Ka-varga' },
  { char: 'ख', roman: 'kha', mnemonic: 'aspirated k',    example: 'खाना', meaning: 'food',        group: 'Ka-varga' },
  { char: 'ग', roman: 'ga',  mnemonic: '"g" in go',      example: 'गाई',  meaning: 'cow',         group: 'Ka-varga' },
  { char: 'घ', roman: 'gha', mnemonic: 'aspirated g',    example: 'घर',   meaning: 'house',       group: 'Ka-varga' },
  { char: 'ङ', roman: 'nga', mnemonic: '"ng" in sing',   example: 'बङ्गुर',meaning: 'pig',        group: 'Ka-varga' },
  // Cha-varga
  { char: 'च', roman: 'cha', mnemonic: '"ch" in cheese', example: 'चिया', meaning: 'tea',         group: 'Cha-varga' },
  { char: 'छ', roman: 'chha',mnemonic: 'aspirated ch',   example: 'छाना', meaning: 'roof',        group: 'Cha-varga' },
  { char: 'ज', roman: 'ja',  mnemonic: '"j" in jungle',  example: 'जल',   meaning: 'water',       group: 'Cha-varga' },
  { char: 'झ', roman: 'jha', mnemonic: 'aspirated j',    example: 'झरना', meaning: 'waterfall',   group: 'Cha-varga' },
  { char: 'ञ', roman: 'nya', mnemonic: '"ny" sound',     example: 'पञ्च',  meaning: 'five',   group: 'Cha-varga' },
  // Ta-varga (retroflex)
  { char: 'ट', roman: 'tta', mnemonic: 'retroflex t',    example: 'टाउको',meaning: 'head',        group: 'Ta-varga' },
  { char: 'ठ', roman: 'ttha',mnemonic: 'aspirated ṭ',    example: 'ठूलो', meaning: 'big',         group: 'Ta-varga' },
  { char: 'ड', roman: 'dda', mnemonic: 'retroflex d',    example: 'डाली', meaning: 'branch',      group: 'Ta-varga' },
  { char: 'ढ', roman: 'ddha',mnemonic: 'aspirated ḍ',    example: 'ढोका', meaning: 'door',     group: 'Ta-varga' },
  { char: 'ण', roman: 'nna', mnemonic: 'retroflex n',    example: 'बाण',  meaning: 'arrow',       group: 'Ta-varga' },
  // Tha-varga (dental)
  { char: 'त', roman: 'ta',  mnemonic: 'soft t on teeth',example: 'तारा', meaning: 'star',        group: 'Tha-varga' },
  { char: 'थ', roman: 'tha', mnemonic: 'aspirated t',    example: 'थाल',  meaning: 'plate',       group: 'Tha-varga' },
  { char: 'द', roman: 'da',  mnemonic: 'soft d on teeth',example: 'दिन',  meaning: 'day',         group: 'Tha-varga' },
  { char: 'ध', roman: 'dha', mnemonic: 'aspirated d',    example: 'धन',   meaning: 'wealth',      group: 'Tha-varga' },
  { char: 'न', roman: 'na',  mnemonic: '"n" in name',    example: 'नाम',  meaning: 'name',        group: 'Tha-varga' },
  // Pa-varga
  { char: 'प', roman: 'pa',  mnemonic: '"p" in pot',     example: 'पानी', meaning: 'water',       group: 'Pa-varga' },
  { char: 'फ', roman: 'pha', mnemonic: 'aspirated p',    example: 'फूल',  meaning: 'flower',      group: 'Pa-varga' },
  { char: 'ब', roman: 'ba',  mnemonic: '"b" in ball',    example: 'बाबा', meaning: 'father',      group: 'Pa-varga' },
  { char: 'भ', roman: 'bha', mnemonic: 'aspirated b',    example: 'भाई',  meaning: 'brother',     group: 'Pa-varga' },
  { char: 'म', roman: 'ma',  mnemonic: '"m" in mama',    example: 'माछा', meaning: 'fish',        group: 'Pa-varga' },
  // Semi-vowels
  { char: 'य', roman: 'ya',  mnemonic: '"y" in yes',     example: 'यो',   meaning: 'this',        group: 'Semi-vowel' },
  { char: 'र', roman: 'ra',  mnemonic: 'rolled r',       example: 'रात',  meaning: 'night',       group: 'Semi-vowel' },
  { char: 'ल', roman: 'la',  mnemonic: '"l" in lamp',    example: 'लाल',  meaning: 'red',         group: 'Semi-vowel' },
  { char: 'व', roman: 'wa',  mnemonic: '"w" or "v"',     example: 'वन',   meaning: 'forest',      group: 'Semi-vowel' },
  { char: 'श', roman: 'sha', mnemonic: '"sh" in shoe',   example: 'शक्ति',meaning: 'power',       group: 'Sibilant' },
  { char: 'ष', roman: 'sha', mnemonic: 'retroflex sh',   example: 'षट्',  meaning: 'six',         group: 'Sibilant' },
  { char: 'स', roman: 'sa',  mnemonic: '"s" in sun',     example: 'साथी', meaning: 'friend',      group: 'Sibilant' },
  { char: 'ह', roman: 'ha',  mnemonic: '"h" in hat',     example: 'हात',  meaning: 'hand',        group: 'Sibilant' },
]

export const NUMBERS: CharData[] = [
  { char: '०', roman: '0', mnemonic: 'zero',  example: null, meaning: null, group: 'Numbers' },
  { char: '१', roman: '1', mnemonic: 'one',   example: null, meaning: null, group: 'Numbers' },
  { char: '२', roman: '2', mnemonic: 'two',   example: null, meaning: null, group: 'Numbers' },
  { char: '३', roman: '3', mnemonic: 'three', example: null, meaning: null, group: 'Numbers' },
  { char: '४', roman: '4', mnemonic: 'four',  example: null, meaning: null, group: 'Numbers' },
  { char: '५', roman: '5', mnemonic: 'five',  example: null, meaning: null, group: 'Numbers' },
  { char: '६', roman: '6', mnemonic: 'six',   example: null, meaning: null, group: 'Numbers' },
  { char: '७', roman: '7', mnemonic: 'seven', example: null, meaning: null, group: 'Numbers' },
  { char: '८', roman: '8', mnemonic: 'eight', example: null, meaning: null, group: 'Numbers' },
  { char: '९', roman: '9', mnemonic: 'nine',  example: null, meaning: null, group: 'Numbers' },
]
