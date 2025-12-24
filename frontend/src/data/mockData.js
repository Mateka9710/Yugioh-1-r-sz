// Yu-Gi-Oh! Magyarország - Mock Data

// Image base URLs
export const YUGIOH_IMAGES = {
  dmBanner: 'https://m.media-amazon.com/images/M/MV5BODcxMGMwOGEtMDUxMi00MzE5LTgxMTYtNTkyNTBlNjc5NTM3XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg',
  gxBanner: 'https://m.media-amazon.com/images/M/MV5BYmE1ZjBhYjItOGE4MC00ZDkwLTk0OTQtYjcxZjMxNjE2MjQyXkEyXkFqcGdeQXVyMzM4MjM0Nzg@._V1_.jpg',
  fiveDsBanner: 'https://m.media-amazon.com/images/M/MV5BZDJhOTA1ZGMtNzNjYy00NDJhLTk2MWEtZTRhYjMyN2FjZTEwXkEyXkFqcGdeQXVyMzM4MjM0Nzg@._V1_.jpg',
};

// Series Data
export const yugiohSeries = [
  {
    id: 'dm',
    title: 'Yu-Gi-Oh! Duel Monsters',
    shortTitle: 'Yu-Gi-Oh! DM',
    description: 'Mutou Yugi egy félénk középiskolás, aki egy ősi egyiptomi kirakós játékot old meg, és ezzel felszabadítja a Fáraó szellemét. Együtt vívják meg párbajaikat a Duel Monsters kártyajátékban, miközben megmentik a világot a gonosz erőktől.',
    year: '2000-2004',
    episodes: 224,
    rating: 92,
    genres: ['Anime', 'Akció', 'Fantasy', 'Kaland'],
    banner: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/2mqal3ew_yugi.jpg',
    poster: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/2mqal3ew_yugi.jpg',
    thumbnail: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/2mqal3ew_yugi.jpg',
    characters: ['Yugi Mutou', 'Seto Kaiba', 'Joey Wheeler', 'Tea Gardner', 'Yami Yugi'],
    youtubePlaylist: 'PLMBTl5yXyrGQ68hpMsXl2lUaT5cHopDvH',
  },
  {
    id: 'gx',
    title: 'Yu-Gi-Oh! GX',
    shortTitle: 'Yu-Gi-Oh! GX',
    description: 'Jaden Yuki egy lelkes párbajozó, aki bekerül a Duel Academy-be, ahol a legjobb párbajozókat képzik. Kalandjai során barátokra lel, és szembenéz a sötét erőkkel, miközben arra törekszik, hogy a legjobb párbajozóvá váljon.',
    year: '2004-2008',
    episodes: 180,
    rating: 88,
    genres: ['Anime', 'Akció', 'Fantasy', 'Iskola'],
    banner: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/m8dp546h_11.jpg',
    poster: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/m8dp546h_11.jpg',
    thumbnail: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/m8dp546h_11.jpg',
    characters: ['Jaden Yuki', 'Syrus Truesdale', 'Chazz Princeton', 'Alexis Rhodes', 'Zane Truesdale'],
    youtubePlaylist: 'PLfhHPvJ3Vw3_L2X0Y0rJxc9A7k4Tgp9wF',
  },
  {
    id: '5ds',
    title: "Yu-Gi-Oh! 5D's",
    shortTitle: "Yu-Gi-Oh! 5D's",
    description: 'A jövőbeli Neo Domino Cityben Yusei Fudo és barátai motorokon párbajoznak a "Turbo Duels" versenyeken. A Signerek csoportjaként egyesülve harcolnak a sötét erők ellen, hogy megmentsék a világot a pusztulástól.',
    year: '2008-2011',
    episodes: 154,
    rating: 90,
    genres: ['Anime', 'Akció', 'Sci-Fi', 'Fantasy'],
    banner: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/e1lob406_5d.jpg',
    poster: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/e1lob406_5d.jpg',
    thumbnail: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/e1lob406_5d.jpg',
    characters: ['Yusei Fudo', 'Jack Atlas', 'Crow Hogan', 'Akiza Izinski', 'Leo & Luna'],
    youtubePlaylist: 'PLfhHPvJ3Vw3_jO_aw9v3Tqn7G3VhsT_vR',
  },
];

// Avatar options for profile selection
export const avatarOptions = [
  { id: 'yugi', name: 'Yugi Mutou', image: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/2mqal3ew_yugi.jpg', series: 'dm' },
  { id: 'jaden', name: 'Jaden Yuki', image: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/m8dp546h_11.jpg', series: 'gx' },
  { id: 'yusei', name: 'Yusei Fudo', image: 'https://customer-assets.emergentagent.com/job_fec33695-bc84-4a61-8892-77b3aa201325/artifacts/e1lob406_5d.jpg', series: '5ds' },
];

// Episodes for each series
export const episodes = {
  dm: [
    { id: 'dm-1', number: 1, title: 'A Szív a Kártyákban', description: 'Yugi és barátai megismerkednek a Duel Monsters játékkal.', duration: '22 perc', youtubeId: '1CgRmOI4zQA', thumbnail: 'https://i.ytimg.com/vi/1CgRmOI4zQA/hqdefault.jpg' },
    { id: 'dm-2', number: 2, title: 'A Gonosz Kaiba', description: 'Seto Kaiba kihívja Yugit egy párbajra.', duration: '22 perc', youtubeId: 'Q8AuIKSd9bk', thumbnail: 'https://i.ytimg.com/vi/Q8AuIKSd9bk/hqdefault.jpg' },
    { id: 'dm-3', number: 3, title: 'Exodia Útja', description: 'Yugi szembenéz Kaibával a döntő párbajban.', duration: '22 perc', youtubeId: 'j7O4XHXL9pM', thumbnail: 'https://i.ytimg.com/vi/j7O4XHXL9pM/hqdefault.jpg' },
    { id: 'dm-4', number: 4, title: 'A Bajnok Kihívása', description: 'Pegasus meghívót küld Yuginak a Duelist Kingdomba.', duration: '22 perc', youtubeId: 'fxYNRSoh9RU', thumbnail: 'https://i.ytimg.com/vi/fxYNRSoh9RU/hqdefault.jpg' },
    { id: 'dm-5', number: 5, title: 'A Sziget', description: 'Yugi és Joey megérkeznek a Duelist Kingdom szigetére.', duration: '22 perc', youtubeId: '0d3M8aI-Zb8', thumbnail: 'https://i.ytimg.com/vi/0d3M8aI-Zb8/hqdefault.jpg' },
    { id: 'dm-6', number: 6, title: 'Az Első Párbaj', description: 'Yugi első párbaja a szigeten.', duration: '22 perc', youtubeId: 'vYJvOIiG5IM', thumbnail: 'https://i.ytimg.com/vi/vYJvOIiG5IM/hqdefault.jpg' },
    { id: 'dm-7', number: 7, title: 'A Barátság Ereje', description: 'Joey első komoly párbaja.', duration: '22 perc', youtubeId: 'MGOxR5rVLYs', thumbnail: 'https://i.ytimg.com/vi/MGOxR5rVLYs/hqdefault.jpg' },
    { id: 'dm-8', number: 8, title: 'A Sötét Varázsló', description: 'Yugi legenda kártyája akcióban.', duration: '22 perc', youtubeId: 'aToSXFmYiSg', thumbnail: 'https://i.ytimg.com/vi/aToSXFmYiSg/hqdefault.jpg' },
  ],
  gx: [
    { id: 'gx-1', number: 1, title: 'A Következő Király', description: 'Jaden Yuki felvételi vizsgája a Duel Academy-be.', duration: '22 perc', youtubeId: 'NCW7PGEs6Dw', thumbnail: 'https://i.ytimg.com/vi/NCW7PGEs6Dw/hqdefault.jpg' },
    { id: 'gx-2', number: 2, title: 'Üdvözöljük a Duel Academy-ben', description: 'Jaden első napja az akadémián.', duration: '22 perc', youtubeId: 'TH8xJ5V0oEo', thumbnail: 'https://i.ytimg.com/vi/TH8xJ5V0oEo/hqdefault.jpg' },
    { id: 'gx-3', number: 3, title: 'Slifer Vörös', description: 'Jaden és a Slifer Red kollégium.', duration: '22 perc', youtubeId: 'zcPJ8SRQpHM', thumbnail: 'https://i.ytimg.com/vi/zcPJ8SRQpHM/hqdefault.jpg' },
    { id: 'gx-4', number: 4, title: 'Az Obelisk Kék', description: 'A rivális kollégium bemutatása.', duration: '22 perc', youtubeId: '9i1lnHNV1sw', thumbnail: 'https://i.ytimg.com/vi/9i1lnHNV1sw/hqdefault.jpg' },
    { id: 'gx-5', number: 5, title: 'Chazz Princeton', description: 'Jaden új riválisa.', duration: '22 perc', youtubeId: '5lTLk7KQHHA', thumbnail: 'https://i.ytimg.com/vi/5lTLk7KQHHA/hqdefault.jpg' },
    { id: 'gx-6', number: 6, title: 'A Párbaj Szelleme', description: 'Jaden felfedezte a párbajozás igazi értelmét.', duration: '22 perc', youtubeId: 'DWgP1gSm9DE', thumbnail: 'https://i.ytimg.com/vi/DWgP1gSm9DE/hqdefault.jpg' },
  ],
  '5ds': [
    { id: '5ds-1', number: 1, title: 'A Jel', description: 'Yusei Fudo és a Signer jel megjelenése.', duration: '22 perc', youtubeId: 'XKi28xnZ-KE', thumbnail: 'https://i.ytimg.com/vi/XKi28xnZ-KE/hqdefault.jpg' },
    { id: '5ds-2', number: 2, title: 'Turbo Duel', description: 'Az első Turbo Duel bemutatása.', duration: '22 perc', youtubeId: 'oWIPxrT1zPc', thumbnail: 'https://i.ytimg.com/vi/oWIPxrT1zPc/hqdefault.jpg' },
    { id: '5ds-3', number: 3, title: 'Stardust Dragon', description: 'Yusei legendás sárkánya.', duration: '22 perc', youtubeId: 'uoK38vx3gjI', thumbnail: 'https://i.ytimg.com/vi/uoK38vx3gjI/hqdefault.jpg' },
    { id: '5ds-4', number: 4, title: 'Jack Atlas', description: 'A király bemutatása.', duration: '22 perc', youtubeId: 'f4-4wGJfYjA', thumbnail: 'https://i.ytimg.com/vi/f4-4wGJfYjA/hqdefault.jpg' },
    { id: '5ds-5', number: 5, title: 'A Satellite', description: 'Yusei otthona, a Satellite.', duration: '22 perc', youtubeId: 'D1VcKlBqxlY', thumbnail: 'https://i.ytimg.com/vi/D1VcKlBqxlY/hqdefault.jpg' },
  ],
};

// Featured cards/monsters
export const featuredCards = [
  { id: 1, name: 'Sötét Varázsló', series: 'dm', image: 'https://images.ygoprodeck.com/images/cards/46986414.jpg', attack: 2500, defense: 2100 },
  { id: 2, name: 'Kék Szemű Fehér Sárkány', series: 'dm', image: 'https://images.ygoprodeck.com/images/cards/89631139.jpg', attack: 3000, defense: 2500 },
  { id: 3, name: 'Vörös Szemű Fekete Sárkány', series: 'dm', image: 'https://images.ygoprodeck.com/images/cards/74677422.jpg', attack: 2400, defense: 2000 },
  { id: 4, name: 'Elemental HERO Neos', series: 'gx', image: 'https://images.ygoprodeck.com/images/cards/89943723.jpg', attack: 2500, defense: 2000 },
  { id: 5, name: 'Stardust Dragon', series: '5ds', image: 'https://images.ygoprodeck.com/images/cards/44508094.jpg', attack: 2500, defense: 2000 },
  { id: 6, name: 'Red Dragon Archfiend', series: '5ds', image: 'https://images.ygoprodeck.com/images/cards/70902743.jpg', attack: 3000, defense: 2000 },
];

// Navigation items
export const navItems = [
  { id: 1, label: 'Főoldal', href: '/' },
  { id: 2, label: 'Yu-Gi-Oh! DM', href: '/series/dm' },
  { id: 3, label: 'Yu-Gi-Oh! GX', href: '/series/gx' },
  { id: 4, label: "Yu-Gi-Oh! 5D's", href: '/series/5ds' },
  { id: 5, label: 'Kedvencek', href: '/favorites' },
];

// Categories for homepage
export const categories = [
  { id: 'trending', title: 'Felkapott', items: yugiohSeries },
  { id: 'dm-episodes', title: 'Yu-Gi-Oh! Duel Monsters - Epizódok', items: episodes.dm },
  { id: 'gx-episodes', title: 'Yu-Gi-Oh! GX - Epizódok', items: episodes.gx },
  { id: '5ds-episodes', title: "Yu-Gi-Oh! 5D's - Epizódok", items: episodes['5ds'] },
];

// Profile data
export const profiles = [
  { id: 1, name: 'Párbajozó', avatar: 'https://images.ygoprodeck.com/images/cards/46986414.jpg' },
  { id: 2, name: 'Duelist', avatar: 'https://images.ygoprodeck.com/images/cards/89631139.jpg' },
];
