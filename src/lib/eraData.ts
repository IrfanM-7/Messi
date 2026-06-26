export type EraId = 'barca' | 'arg' | 'miami' | 'king'

export interface Stat {
  value: string | number
  label: string
  animated?: boolean
}

export interface TimelineEvent {
  year: string
  title: string
  detail: string
}

export interface Trophy {
  name: string
  count: string
}

export interface EraRecord {
  label: string
  value: string
}

export interface EraData {
  id: EraId
  name: string
  subtitle: string
  tagline: string
  years: string
  badgeText: string
  gradient: string
  glowColor: string
  accentColor: string
  textAccent: string
  bgClass: string
  stats: Stat[]
  trophies: Trophy[]
  timeline: TimelineEvent[]
  records: EraRecord[]
  quote?: string
}

export const eras: { [K in EraId]: EraData } = {
  barca: {
    id: 'barca',
    name: 'Barcelona',
    subtitle: 'FC Barcelona',
    tagline: 'The greatest footballer the world has ever seen',
    years: '2004 — 2021',
    badgeText: 'FCB · 2004–2021',
    gradient: 'linear-gradient(145deg, #001f5a, #004D98 40%, #A50044 70%, #6a0030)',
    glowColor: 'rgba(0,77,152,0.6)',
    accentColor: '#EDBB00',
    textAccent: '#6bb3ff',
    bgClass: 'barca',
    stats: [
      { value: 778, label: 'Goals Scored', animated: true },
      { value: 672, label: 'Appearances', animated: true },
      { value: 428, label: 'Assists', animated: true },
      { value: 34, label: 'Major Titles', animated: true },
    ],
    trophies: [
      { name: 'UEFA Champions League', count: '4×' },
      { name: 'La Liga', count: '10×' },
      { name: 'Copa del Rey', count: '7×' },
      { name: 'FIFA Club World Cup', count: '3×' },
      { name: 'UEFA Super Cup', count: '3×' },
      { name: 'Supercopa de España', count: '8×' },
    ],
    timeline: [
      { year: '2004', title: 'Debut at 17', detail: 'Became the youngest to play and score for Barcelona in La Liga — a new era had begun.' },
      { year: '2009', title: 'The Sextuple', detail: 'Won 6 trophies in one historic year — a feat never achieved before by a European club.' },
      { year: '2012', title: '91 Goals', detail: 'Shattered Gerd Müller\'s 40-year-old record — 91 goals in all competitions in a single calendar year.' },
      { year: '2015', title: 'The Treble & 5th Ballon d\'Or', detail: 'Clive Tyldesley: "I am not sure we will ever see anything like this again."' },
      { year: '2019', title: '6th Ballon d\'Or', detail: 'Became the first player to win six Ballon d\'Or awards, cementing his place in history.' },
      { year: '2021', title: 'Goodbye Camp Nou', detail: 'An emotional farewell ending a 21-year love story — the greatest player ever left his only home.' },
    ],
    records: [
      { label: 'All-time top scorer, FC Barcelona', value: '778' },
      { label: 'La Liga all-time top scorer', value: '474' },
      { label: 'Most hat-tricks in La Liga history', value: '36+' },
      { label: 'Most Ballon d\'Or at Barcelona', value: '6' },
      { label: 'Most assists in a La Liga season', value: '20' },
      { label: 'Most goals in a Champions League season', value: '14' },
    ],
  },

  arg: {
    id: 'arg',
    name: 'Argentina',
    subtitle: 'La Albiceleste',
    tagline: 'The long road to the dream fulfilled',
    years: '2005 — Present',
    badgeText: '🏆 World Champions',
    gradient: 'linear-gradient(145deg, #0d4f82, #74ACDF 40%, #3a7bb0 70%, #1a4f8a)',
    glowColor: 'rgba(116,172,223,0.5)',
    accentColor: '#F6B40E',
    textAccent: '#9fd4f5',
    bgClass: 'arg',
    stats: [
      { value: 180, label: 'International Caps', animated: true },
      { value: 112, label: 'Goals', animated: true },
      { value: 56, label: 'Assists', animated: true },
      { value: 4, label: 'Major Titles', animated: true },
    ],
    trophies: [
      { name: 'FIFA World Cup', count: '2022' },
      { name: 'Copa América', count: '2021' },
      { name: 'Finalissima', count: '2022' },
      { name: 'FIFA U-20 World Cup', count: '2005' },
      { name: 'Olympic Gold Medal', count: '2008' },
    ],
    timeline: [
      { year: '2006', title: 'World Cup Debut — Germany', detail: 'Burst onto the global stage, but Argentina bowed out in the quarter-finals against Germany.' },
      { year: '2010', title: 'South Africa — The Hunt Begins', detail: 'Messi dazzled in the group stage but Argentina fell in the quarters again.' },
      { year: '2014', title: 'Brazil — One Step Away', detail: 'Led Argentina to the final in Maracanã — lost 1-0 to Germany in extra time. He wept.' },
      { year: '2021', title: 'Copa América — Finally', detail: 'First major international title. Argentina beat Brazil in the final at the Maracanã. The monkey off his back.' },
      { year: '2022', title: 'Qatar — World Champion 👑', detail: 'The greatest World Cup final ever. 3-3, penalties, 36 years old — Messi finally held the trophy.' },
    ],
    records: [
      { label: 'Argentina all-time top scorer', value: '112' },
      { label: 'World Cup goals — career total', value: '13' },
      { label: 'World Cup Golden Ball awards', value: '2' },
      { label: 'World Cup Golden Boot 2022', value: '★' },
      { label: 'Caps for Argentina (most ever)', value: '180+' },
      { label: 'Only player: World Cup + UCL as captain', value: 'Unique' },
    ],
  },

  miami: {
    id: 'miami',
    name: 'Inter Miami',
    subtitle: 'Inter Miami CF',
    tagline: 'A new chapter. The same magic. A new city falls in love.',
    years: '2023 — Present',
    badgeText: 'Inter Miami CF',
    gradient: 'linear-gradient(145deg, #080808, #141414, #1e0f18 60%, #2a1520)',
    glowColor: 'rgba(247,181,205,0.4)',
    accentColor: '#F7B5CD',
    textAccent: '#F7B5CD',
    bgClass: 'miami',
    stats: [
      { value: 50, label: 'MLS Goals', animated: true },
      { value: 35, label: 'Assists', animated: true },
      { value: 10, label: 'Leagues Cup Goals', animated: true },
      { value: 1, label: 'Leagues Cup Won', animated: true },
    ],
    trophies: [
      { name: 'Leagues Cup', count: '2023' },
      { name: 'MLS Best XI', count: '2023' },
      { name: 'Ballon d\'Or', count: '2023' },
      { name: 'MLS Season MVP', count: '2023' },
    ],
    timeline: [
      { year: 'July 2023', title: 'The Announcement', detail: 'Messi chose MLS over Saudi Arabia and a Barcelona return — choosing a new adventure at 36.' },
      { year: 'Debut Night', title: 'Free-kick in the 94th minute', detail: 'On debut, he curled a free-kick into the top corner in stoppage time. Of course he did.' },
      { year: 'Leagues Cup', title: 'Golden Boot + Golden Ball', detail: 'Led Inter Miami to the Leagues Cup title — 10 goals in 7 games. The city erupted.' },
      { year: '2024', title: 'Rewriting MLS Records', detail: 'Broke multiple MLS records for assists, goals, and consecutive contributions in a season.' },
      { year: '2024', title: '8th Ballon d\'Or', detail: 'Won the Ballon d\'Or for a record 8th time — still the best player on the planet at 37.' },
    ],
    records: [
      { label: 'Fastest to 20 MLS goals', value: 'Record' },
      { label: 'Leagues Cup 2023 top scorer', value: '10' },
      { label: 'Inter Miami all-time top scorer', value: '★' },
      { label: 'MLS Season MVP', value: '2023' },
      { label: 'Ballon d\'Or at Miami', value: '8th' },
      { label: 'MLS TV viewership record', value: 'Broken' },
    ],
  },

  king: {
    id: 'king',
    name: 'King Messi',
    subtitle: 'The Complete Legacy',
    tagline: 'Greatest. Of. All. Time.',
    years: '1987 — ∞',
    badgeText: '★ Greatest of All Time',
    gradient: 'linear-gradient(145deg, #120e00, #2a2000 30%, #D4AF37 60%, #7a6010 80%, #2a2000)',
    glowColor: 'rgba(212,175,55,0.7)',
    accentColor: '#D4AF37',
    textAccent: '#D4AF37',
    bgClass: 'king',
    stats: [
      { value: 838, label: 'Career Goals', animated: true },
      { value: 8, label: 'Ballon d\'Or', animated: true },
      { value: 45, label: 'Major Trophies', animated: true },
      { value: 1000, label: 'Career Appearances', animated: true },
    ],
    trophies: [
      { name: 'FIFA World Cup', count: '2022' },
      { name: 'Champions League', count: '×4' },
      { name: 'La Liga', count: '×10' },
      { name: 'Copa América', count: '2021' },
      { name: 'Copa del Rey', count: '×7' },
      { name: 'Club World Cup', count: '×3' },
      { name: 'Leagues Cup', count: '2023' },
      { name: 'Olympic Gold', count: '2008' },
      { name: 'Ballon d\'Or', count: '×8' },
      { name: 'FIFA Best', count: '×6' },
    ],
    timeline: [
      { year: '2004', title: 'The Beginning', detail: 'A 17-year-old from Rosario steps onto the Camp Nou pitch and changes football forever.' },
      { year: '2009', title: 'First Ballon d\'Or', detail: 'The world confirms what everyone already knew. He would win it 7 more times.' },
      { year: '2012', title: '91 Goals', detail: 'The year that proved he was not human. Records that may never be broken.' },
      { year: '2021', title: 'Copa América', detail: 'The long wait ends. Argentina win their first major title in 28 years. Messi weeps.' },
      { year: '2022', title: 'World Champion', detail: 'The last missing piece. At 36. In the greatest final ever played. The debate ends.' },
      { year: '∞', title: 'The Legacy', detail: 'The numbers stop mattering. What remains is the feeling — the impossibility of what he did.' },
    ],
    records: [
      { label: 'Most Ballon d\'Or in history', value: '8' },
      { label: 'Most goals in a calendar year (2012)', value: '91' },
      { label: 'La Liga all-time top scorer', value: '474' },
      { label: 'Most assists in La Liga history', value: '192+' },
      { label: 'Most hat-tricks in La Liga', value: '36+' },
      { label: 'Only player: World Cup + UCL as captain', value: 'Unique' },
      { label: 'Argentina all-time top scorer', value: '112' },
      { label: 'Most UCL goals in a single season', value: '14' },
    ],
    quote: 'There is no debate. There is no argument. There is only one name.',
  },
}
