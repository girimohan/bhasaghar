// Nepal's 7 provinces and 77 districts (Constitution of Nepal 2015, Schedule 4), with each
// district's headquarters, and the 14 zones and 5 development regions used from the 1960s to 2015.
// Sources: Wikipedia "List of districts of Nepal", "Provinces of Nepal", "Former administrative
// units of Nepal" and the individual zone articles. Written in our own words for young learners.

export type ProvinceId = 'koshi' | 'madhesh' | 'bagmati' | 'gandaki' | 'lumbini' | 'karnali' | 'sudurpashchim'
export type RegionId = 'eastern' | 'central' | 'western' | 'midwestern' | 'farwestern'
export type ZoneId =
  | 'mechi' | 'koshi' | 'sagarmatha' | 'janakpur' | 'bagmati' | 'narayani' | 'gandaki'
  | 'lumbini' | 'dhaulagiri' | 'rapti' | 'karnali' | 'bheri' | 'seti' | 'mahakali'

export type Province = {
  id: ProvinceId; en: string; ne: string; capital: string; areaKm2: number; color: string; fact: string
}

export const PROVINCES: Province[] = [
  { id: 'koshi', en: 'Koshi', ne: 'कोशी', capital: 'Biratnagar', areaKm2: 25905, color: '#F6C9B8',
    fact: 'The far east of Nepal. It reaches from the tea gardens of Ilam to Mount Everest and Kanchenjunga.' },
  { id: 'madhesh', en: 'Madhesh', ne: 'मधेश', capital: 'Janakpur', areaKm2: 9661, color: '#F8E3A6',
    fact: 'The smallest province by area, all on the flat Terai plains. Janakpur is famous for the Janaki Temple and Mithila art.' },
  { id: 'bagmati', en: 'Bagmati', ne: 'बागमती', capital: 'Hetauda', areaKm2: 20300, color: '#CFE3C0',
    fact: 'Home to Kathmandu, the capital of Nepal, and to Chitwan National Park with its rhinos.' },
  { id: 'gandaki', en: 'Gandaki', ne: 'गण्डकी', capital: 'Pokhara', areaKm2: 21504, color: '#BFDDE8',
    fact: 'Lakes and big mountains: Pokhara sits under Machhapuchhre and the Annapurna range.' },
  { id: 'lumbini', en: 'Lumbini', ne: 'लुम्बिनी', capital: 'Deukhuri', areaKm2: 22288, color: '#D7CDEB',
    fact: 'Named after Lumbini, the birthplace of Gautama Buddha, a UNESCO World Heritage Site.' },
  { id: 'karnali', en: 'Karnali', ne: 'कर्णाली', capital: 'Birendranagar', areaKm2: 27984, color: '#C6E5D5',
    fact: 'The largest province by area, with Rara, the biggest lake in Nepal, and the Karnali, its longest river.' },
  { id: 'sudurpashchim', en: 'Sudurpashchim', ne: 'सुदूरपश्चिम', capital: 'Godawari', areaKm2: 19999, color: '#F2CFE0',
    fact: '"Far west". The Mahakali river along its western edge is the border with India.' },
]

export type District = { id: string; en: string; ne: string; hq: string; province: ProvinceId; zone: ZoneId }

/** All 77 districts. `zone` is the zone that area belonged to before 2015. */
export const DISTRICTS: District[] = [
  // Koshi (14)
  { id: 'bhojpur', en: 'Bhojpur', ne: 'भोजपुर', hq: 'Bhojpur', province: 'koshi', zone: 'koshi' },
  { id: 'dhankuta', en: 'Dhankuta', ne: 'धनकुटा', hq: 'Dhankuta', province: 'koshi', zone: 'koshi' },
  { id: 'ilam', en: 'Ilam', ne: 'इलाम', hq: 'Ilam', province: 'koshi', zone: 'mechi' },
  { id: 'jhapa', en: 'Jhapa', ne: 'झापा', hq: 'Bhadrapur', province: 'koshi', zone: 'mechi' },
  { id: 'khotang', en: 'Khotang', ne: 'खोटाङ', hq: 'Diktel', province: 'koshi', zone: 'sagarmatha' },
  { id: 'morang', en: 'Morang', ne: 'मोरङ', hq: 'Biratnagar', province: 'koshi', zone: 'koshi' },
  { id: 'okhaldhunga', en: 'Okhaldhunga', ne: 'ओखलढुङ्गा', hq: 'Okhaldhunga', province: 'koshi', zone: 'sagarmatha' },
  { id: 'panchthar', en: 'Panchthar', ne: 'पाँचथर', hq: 'Phidim', province: 'koshi', zone: 'mechi' },
  { id: 'sankhuwasabha', en: 'Sankhuwasabha', ne: 'सङ्खुवासभा', hq: 'Khandbari', province: 'koshi', zone: 'koshi' },
  { id: 'solukhumbu', en: 'Solukhumbu', ne: 'सोलुखुम्बु', hq: 'Salleri', province: 'koshi', zone: 'sagarmatha' },
  { id: 'sunsari', en: 'Sunsari', ne: 'सुनसरी', hq: 'Inaruwa', province: 'koshi', zone: 'koshi' },
  { id: 'taplejung', en: 'Taplejung', ne: 'ताप्लेजुङ', hq: 'Phungling', province: 'koshi', zone: 'mechi' },
  { id: 'tehrathum', en: 'Tehrathum', ne: 'तेह्रथुम', hq: 'Myanglung', province: 'koshi', zone: 'koshi' },
  { id: 'udayapur', en: 'Udayapur', ne: 'उदयपुर', hq: 'Gaighat', province: 'koshi', zone: 'sagarmatha' },
  // Madhesh (8)
  { id: 'bara', en: 'Bara', ne: 'बारा', hq: 'Kalaiya', province: 'madhesh', zone: 'narayani' },
  { id: 'dhanusha', en: 'Dhanusha', ne: 'धनुषा', hq: 'Janakpur', province: 'madhesh', zone: 'janakpur' },
  { id: 'mahottari', en: 'Mahottari', ne: 'महोत्तरी', hq: 'Jaleshwar', province: 'madhesh', zone: 'janakpur' },
  { id: 'parsa', en: 'Parsa', ne: 'पर्सा', hq: 'Birgunj', province: 'madhesh', zone: 'narayani' },
  { id: 'rautahat', en: 'Rautahat', ne: 'रौतहट', hq: 'Gaur', province: 'madhesh', zone: 'narayani' },
  { id: 'saptari', en: 'Saptari', ne: 'सप्तरी', hq: 'Rajbiraj', province: 'madhesh', zone: 'sagarmatha' },
  { id: 'sarlahi', en: 'Sarlahi', ne: 'सर्लाही', hq: 'Malangwa', province: 'madhesh', zone: 'janakpur' },
  { id: 'siraha', en: 'Siraha', ne: 'सिराहा', hq: 'Siraha', province: 'madhesh', zone: 'sagarmatha' },
  // Bagmati (13)
  { id: 'bhaktapur', en: 'Bhaktapur', ne: 'भक्तपुर', hq: 'Bhaktapur', province: 'bagmati', zone: 'bagmati' },
  { id: 'chitwan', en: 'Chitwan', ne: 'चितवन', hq: 'Bharatpur', province: 'bagmati', zone: 'narayani' },
  { id: 'dhading', en: 'Dhading', ne: 'धादिङ', hq: 'Dhading Besi', province: 'bagmati', zone: 'bagmati' },
  { id: 'dolakha', en: 'Dolakha', ne: 'दोलखा', hq: 'Charikot', province: 'bagmati', zone: 'janakpur' },
  { id: 'kathmandu', en: 'Kathmandu', ne: 'काठमाडौँ', hq: 'Kathmandu', province: 'bagmati', zone: 'bagmati' },
  { id: 'kavrepalanchok', en: 'Kavrepalanchok', ne: 'काभ्रेपलाञ्चोक', hq: 'Dhulikhel', province: 'bagmati', zone: 'bagmati' },
  { id: 'lalitpur', en: 'Lalitpur', ne: 'ललितपुर', hq: 'Lalitpur', province: 'bagmati', zone: 'bagmati' },
  { id: 'makwanpur', en: 'Makwanpur', ne: 'मकवानपुर', hq: 'Hetauda', province: 'bagmati', zone: 'narayani' },
  { id: 'nuwakot', en: 'Nuwakot', ne: 'नुवाकोट', hq: 'Bidur', province: 'bagmati', zone: 'bagmati' },
  { id: 'ramechhap', en: 'Ramechhap', ne: 'रामेछाप', hq: 'Manthali', province: 'bagmati', zone: 'janakpur' },
  { id: 'rasuwa', en: 'Rasuwa', ne: 'रसुवा', hq: 'Dhunche', province: 'bagmati', zone: 'bagmati' },
  { id: 'sindhuli', en: 'Sindhuli', ne: 'सिन्धुली', hq: 'Sindhulimadhi', province: 'bagmati', zone: 'janakpur' },
  { id: 'sindhupalchok', en: 'Sindhupalchok', ne: 'सिन्धुपाल्चोक', hq: 'Chautara', province: 'bagmati', zone: 'bagmati' },
  // Gandaki (11)
  { id: 'baglung', en: 'Baglung', ne: 'बागलुङ', hq: 'Baglung', province: 'gandaki', zone: 'dhaulagiri' },
  { id: 'gorkha', en: 'Gorkha', ne: 'गोरखा', hq: 'Gorkha', province: 'gandaki', zone: 'gandaki' },
  { id: 'kaski', en: 'Kaski', ne: 'कास्की', hq: 'Pokhara', province: 'gandaki', zone: 'gandaki' },
  { id: 'lamjung', en: 'Lamjung', ne: 'लमजुङ', hq: 'Besisahar', province: 'gandaki', zone: 'gandaki' },
  { id: 'manang', en: 'Manang', ne: 'मनाङ', hq: 'Chame', province: 'gandaki', zone: 'gandaki' },
  { id: 'mustang', en: 'Mustang', ne: 'मुस्ताङ', hq: 'Jomsom', province: 'gandaki', zone: 'dhaulagiri' },
  { id: 'myagdi', en: 'Myagdi', ne: 'म्याग्दी', hq: 'Beni', province: 'gandaki', zone: 'dhaulagiri' },
  { id: 'nawalpur', en: 'Nawalpur', ne: 'नवलपुर', hq: 'Kawasoti', province: 'gandaki', zone: 'lumbini' },
  { id: 'parbat', en: 'Parbat', ne: 'पर्वत', hq: 'Kusma', province: 'gandaki', zone: 'dhaulagiri' },
  { id: 'syangja', en: 'Syangja', ne: 'स्याङ्जा', hq: 'Putalibazar', province: 'gandaki', zone: 'gandaki' },
  { id: 'tanahun', en: 'Tanahun', ne: 'तनहुँ', hq: 'Damauli', province: 'gandaki', zone: 'gandaki' },
  // Lumbini (12)
  { id: 'arghakhanchi', en: 'Arghakhanchi', ne: 'अर्घाखाँची', hq: 'Sandhikharka', province: 'lumbini', zone: 'lumbini' },
  { id: 'banke', en: 'Banke', ne: 'बाँके', hq: 'Nepalgunj', province: 'lumbini', zone: 'bheri' },
  { id: 'bardiya', en: 'Bardiya', ne: 'बर्दिया', hq: 'Gulariya', province: 'lumbini', zone: 'bheri' },
  { id: 'dang', en: 'Dang', ne: 'दाङ', hq: 'Ghorahi', province: 'lumbini', zone: 'rapti' },
  { id: 'gulmi', en: 'Gulmi', ne: 'गुल्मी', hq: 'Tamghas', province: 'lumbini', zone: 'lumbini' },
  { id: 'kapilvastu', en: 'Kapilvastu', ne: 'कपिलवस्तु', hq: 'Taulihawa', province: 'lumbini', zone: 'lumbini' },
  { id: 'palpa', en: 'Palpa', ne: 'पाल्पा', hq: 'Tansen', province: 'lumbini', zone: 'lumbini' },
  { id: 'parasi', en: 'Parasi', ne: 'परासी', hq: 'Ramgram', province: 'lumbini', zone: 'lumbini' },
  { id: 'pyuthan', en: 'Pyuthan', ne: 'प्युठान', hq: 'Pyuthan', province: 'lumbini', zone: 'rapti' },
  { id: 'rolpa', en: 'Rolpa', ne: 'रोल्पा', hq: 'Liwang', province: 'lumbini', zone: 'rapti' },
  { id: 'rukum-east', en: 'Rukum East', ne: 'पूर्वी रुकुम', hq: 'Rukumkot', province: 'lumbini', zone: 'rapti' },
  { id: 'rupandehi', en: 'Rupandehi', ne: 'रुपन्देही', hq: 'Bhairahawa', province: 'lumbini', zone: 'lumbini' },
  // Karnali (10)
  { id: 'dailekh', en: 'Dailekh', ne: 'दैलेख', hq: 'Dailekh', province: 'karnali', zone: 'bheri' },
  { id: 'dolpa', en: 'Dolpa', ne: 'डोल्पा', hq: 'Dunai', province: 'karnali', zone: 'karnali' },
  { id: 'humla', en: 'Humla', ne: 'हुम्ला', hq: 'Simikot', province: 'karnali', zone: 'karnali' },
  { id: 'jajarkot', en: 'Jajarkot', ne: 'जाजरकोट', hq: 'Khalanga', province: 'karnali', zone: 'bheri' },
  { id: 'jumla', en: 'Jumla', ne: 'जुम्ला', hq: 'Chandannath', province: 'karnali', zone: 'karnali' },
  { id: 'kalikot', en: 'Kalikot', ne: 'कालिकोट', hq: 'Manma', province: 'karnali', zone: 'karnali' },
  { id: 'mugu', en: 'Mugu', ne: 'मुगु', hq: 'Gamgadhi', province: 'karnali', zone: 'karnali' },
  { id: 'rukum-west', en: 'Rukum West', ne: 'पश्चिमी रुकुम', hq: 'Musikot', province: 'karnali', zone: 'rapti' },
  { id: 'salyan', en: 'Salyan', ne: 'सल्यान', hq: 'Salyan Khalanga', province: 'karnali', zone: 'rapti' },
  { id: 'surkhet', en: 'Surkhet', ne: 'सुर्खेत', hq: 'Birendranagar', province: 'karnali', zone: 'bheri' },
  // Sudurpashchim (9)
  { id: 'achham', en: 'Achham', ne: 'अछाम', hq: 'Mangalsen', province: 'sudurpashchim', zone: 'seti' },
  { id: 'baitadi', en: 'Baitadi', ne: 'बैतडी', hq: 'Baitadi', province: 'sudurpashchim', zone: 'mahakali' },
  { id: 'bajhang', en: 'Bajhang', ne: 'बझाङ', hq: 'Chainpur', province: 'sudurpashchim', zone: 'seti' },
  { id: 'bajura', en: 'Bajura', ne: 'बाजुरा', hq: 'Martadi', province: 'sudurpashchim', zone: 'seti' },
  { id: 'dadeldhura', en: 'Dadeldhura', ne: 'डडेलधुरा', hq: 'Dadeldhura', province: 'sudurpashchim', zone: 'mahakali' },
  { id: 'darchula', en: 'Darchula', ne: 'दार्चुला', hq: 'Darchula', province: 'sudurpashchim', zone: 'mahakali' },
  { id: 'doti', en: 'Doti', ne: 'डोटी', hq: 'Dipayal Silgadhi', province: 'sudurpashchim', zone: 'seti' },
  { id: 'kailali', en: 'Kailali', ne: 'कैलाली', hq: 'Dhangadhi', province: 'sudurpashchim', zone: 'seti' },
  { id: 'kanchanpur', en: 'Kanchanpur', ne: 'कञ्चनपुर', hq: 'Mahendranagar', province: 'sudurpashchim', zone: 'mahakali' },
]

export type Region = { id: RegionId; en: string; ne: string; hq: string; color: string }

export const REGIONS: Region[] = [
  { id: 'eastern', en: 'Eastern', ne: 'पूर्वाञ्चल', hq: 'Dhankuta', color: '#F6C9B8' },
  { id: 'central', en: 'Central', ne: 'मध्यमाञ्चल', hq: 'Kathmandu', color: '#CFE3C0' },
  { id: 'western', en: 'Western', ne: 'पश्चिमाञ्चल', hq: 'Pokhara', color: '#BFDDE8' },
  { id: 'midwestern', en: 'Mid-Western', ne: 'मध्यपश्चिमाञ्चल', hq: 'Birendranagar', color: '#D7CDEB' },
  { id: 'farwestern', en: 'Far-Western', ne: 'सुदूरपश्चिमाञ्चल', hq: 'Dipayal', color: '#F2CFE0' },
]

export type Zone = { id: ZoneId; en: string; ne: string; region: RegionId; hq: string; namedAfter: string; color: string }

/** The 14 zones (अञ्चल), east to west. Most were named after a river. */
export const ZONES: Zone[] = [
  { id: 'mechi', en: 'Mechi', ne: 'मेची', region: 'eastern', hq: 'Ilam', namedAfter: 'the Mechi river', color: '#F4B9A4' },
  { id: 'koshi', en: 'Koshi', ne: 'कोशी', region: 'eastern', hq: 'Biratnagar', namedAfter: 'the Koshi river', color: '#F8D9C9' },
  { id: 'sagarmatha', en: 'Sagarmatha', ne: 'सगरमाथा', region: 'eastern', hq: 'Rajbiraj', namedAfter: 'Mount Everest (Sagarmatha)', color: '#F1C4A8' },
  { id: 'janakpur', en: 'Janakpur', ne: 'जनकपुर', region: 'central', hq: 'Jaleshwar', namedAfter: 'the city of Janakpur', color: '#BFDAA9' },
  { id: 'bagmati', en: 'Bagmati', ne: 'बागमती', region: 'central', hq: 'Kathmandu', namedAfter: 'the Bagmati river', color: '#DCEBCF' },
  { id: 'narayani', en: 'Narayani', ne: 'नारायणी', region: 'central', hq: 'Birgunj', namedAfter: 'the Narayani river', color: '#C6E0B4' },
  { id: 'gandaki', en: 'Gandaki', ne: 'गण्डकी', region: 'western', hq: 'Pokhara', namedAfter: 'the Gandaki river', color: '#A9D1E0' },
  { id: 'lumbini', en: 'Lumbini', ne: 'लुम्बिनी', region: 'western', hq: 'Butwal', namedAfter: 'Lumbini, birthplace of the Buddha', color: '#D3E8F0' },
  { id: 'dhaulagiri', en: 'Dhaulagiri', ne: 'धौलागिरि', region: 'western', hq: 'Baglung', namedAfter: 'Mount Dhaulagiri', color: '#B9DCE9' },
  { id: 'rapti', en: 'Rapti', ne: 'राप्ती', region: 'midwestern', hq: 'Tulsipur', namedAfter: 'the Rapti river', color: '#C9BCE4' },
  { id: 'bheri', en: 'Bheri', ne: 'भेरी', region: 'midwestern', hq: 'Nepalgunj', namedAfter: 'the Bheri river', color: '#E3DCF2' },
  { id: 'karnali', en: 'Karnali', ne: 'कर्णाली', region: 'midwestern', hq: 'Jumla', namedAfter: 'the Karnali river', color: '#D2C7EA' },
  { id: 'seti', en: 'Seti', ne: 'सेती', region: 'farwestern', hq: 'Dipayal Silgadhi', namedAfter: 'the Seti river', color: '#EDBBD3' },
  { id: 'mahakali', en: 'Mahakali', ne: 'महाकाली', region: 'farwestern', hq: 'Mahendranagar', namedAfter: 'the Mahakali river', color: '#F6DCE8' },
]

/** How Nepal has been divided, for the "then and now" timeline. */
export const TIMELINE = [
  { year: '1961', text: 'Nepal is divided into 14 zones (अञ्चल), and soon after into 75 districts.' },
  { year: '1972', text: 'The zones are grouped into 4 development regions to plan roads, schools and health posts.' },
  { year: '1981', text: 'A fifth region, the Mid-Western, is added.' },
  { year: '2015', text: 'The new Constitution (20 September) creates 7 provinces. Two districts, Nawalparasi and Rukum, are each split in two, making 77.' },
  { year: '2018–2023', text: 'The provinces choose their names and capitals. Province No. 1 becomes Koshi in 2023.' },
]

export const provinceOf = (id: ProvinceId) => PROVINCES.find(p => p.id === id)!
export const zoneOf = (id: ZoneId) => ZONES.find(z => z.id === id)!
export const regionOf = (id: RegionId) => REGIONS.find(r => r.id === id)!
export const districtsIn = (id: ProvinceId) => DISTRICTS.filter(d => d.province === id)
