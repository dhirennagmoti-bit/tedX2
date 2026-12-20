// Centralized TEDxKKWIEER 2027 Content Configuration
// Verified institutional, contact, historical edition, speaker, sponsor,
// gallery, and team data extracted from tedxkkwieer.com and github.com/dhirennagmoti-bit/tedX.
// Unconfirmed 2027 details are clearly flagged for organizer confirmation.

export interface SpeakerProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  edition: '2026' | '2025' | '2027';
  category: string;
  talkTitle?: string;
  spotlight: string;
  bio: string;
  image?: string;
  accent: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  duration?: string;
  description: string;
  type: 'ceremony' | 'talk' | 'panel' | 'performance' | 'break';
  accent: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  act: string;
  genre: string;
  description: string;
  image?: string;
  accent: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
}

export interface SponsorItem {
  name: string;
  role?: string;
  tier: 'Powered By' | 'Associate Sponsors' | 'Driven By' | 'Partners';
  logo?: string;
  website?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  image?: string;
  instagram?: string;
  linkedin?: string;
  mail?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const EVENT_CONFIG = {
  brandPrefix: 'TED',
  brandSuffix: 'x',
  eventName: 'KKWIEER',
  editionYear: '2027',
  themeTitle: 'REFRAME REALITY',
  tagline: 'ONE REALITY. INFINITE PERSPECTIVES.',
  logoWhite: '/brand/tedxkkwieer-logo-white.png',
  logoColor: '/brand/tedxkkwieer-logo.png',

  // 2027 Edition Status (Update these once officially confirmed)
  status: {
    dateLabel: 'Date To Be Announced • 2027 Edition',
    dateConfirmed: false,
    venueLabel: 'K. K. Wagh Institute of Engineering Education and Research, Nashik',
    venueConfirmed: true,
    address: 'Hirabai Haridas Vidyanagari, Amrutdham, Panchavati, Nashik – 422003, Maharashtra, India',
    ticketsLabel: '2027 Passes • Opening Soon',
    previousPriceReference: 'Previous edition reference: ₹500 via KonfHub',
    ticketsUrl: 'https://konfhub.com/tedxkkwieer',
    speakerLineupNotice:
      'TEDxKKWIEER 2027 speakers are currently being curated. Explore the verified voices from our 2025 & 2026 editions below, or nominate a speaker.',
  },

  // Historical Editions (for context only)
  pastEditions: [
    {
      year: '2025',
      title: 'Inaugural Edition — Rise Through Resonance',
      date: 'March 5, 2025',
      note: 'Held as part of K. K. Wagh Institute’s 40th anniversary celebrations.',
    },
    {
      year: '2026',
      title: 'Second Edition — Sankalp',
      date: 'March 18, 2026',
      note: 'Featured 7 verified speakers, classical fusion, indie acoustic performances, and candid panel dialogue.',
    },
  ],

  // Verified Contact & Official Forms
  email: 'tedxkkwieer@kkwagh.edu.in',
  websiteUrl: 'https://www.tedxkkwieer.com/',
  instituteUrl: 'https://www.kkwagh.edu.in/engineering/',
  societyUrl: 'https://www.kkwagh.edu.in/',
  forms: {
    callForSpeakers: 'https://forms.gle/E4yo5nEdKUgmLs7r6',
    showcaseTalent: 'https://forms.gle/AaT4p1TUYKymfbAX8',
    callForSponsors: 'https://forms.gle/U4gWY1E5EXjDaLb76',
  },
  contacts: [
    { name: 'Shivanjay Bajpai', role: 'Organizer', phone: '+91 7020637824' },
    { name: 'Malhar Deshmukh', role: 'Co-Organizer', phone: '+91 7775967199' },
  ],
  socials: {
    instagram: 'https://www.instagram.com/tedxkkwieer/',
    linkedin: 'https://www.linkedin.com/company/tedxkkwieer',
    facebook: 'https://www.facebook.com/tedxkkwieer',
    twitter: 'https://twitter.com/tedxkkwieer',
    youtubeSearch: 'https://www.youtube.com/results?search_query=TEDxKKWIEER',
  },
  youtubeVideos: [
    { id: 'qgmhSBNVjCo', title: 'TEDxKKWIEER Highlights' },
    { id: '5zQD6vC5tys', title: 'Keynote Moment — Innovation' },
    { id: 'jQM7Uwa8fvQ', title: 'Performance — Harmony' },
  ],
  licenseNotice:
    'This independent TEDx event is operated under license from TED.',
  licenseDetail:
    'In the spirit of ideas worth spreading, TEDx is a program of local, self-organized events that bring people together to share a TED-like experience. At a TEDx event, TED Talks video and live speakers combine to spark deep discussion and connection.',
};

// Verified speakers from TEDxKKWIEER 2026 & 2025 (from tedxkkwieer.com & repository)
// Note: Some 2026 Cloudinary images hosted on legacy account `dh4xushgf` currently return HTTP 401;
// the SpeakerCard gracefully renders a cinematic architectural monogram portrait when an image fails.
export const VERIFIED_SPEAKERS: SpeakerProfile[] = [
  {
    id: 'yogender-singh-yadav',
    name: 'Yogender Singh Yadav',
    initials: 'YY',
    role: 'Param Vir Chakra Awardee and Kargil War Hero',
    edition: '2026',
    category: 'Courage',
    spotlight: "TEDxKKWIEER'26 Keynote",
    bio: 'India’s youngest Param Vir Chakra recipient, sharing firsthand lessons in unwavering resolve, duty, and courage from the heights of Kargil.',
    image: '/speakers/yogender-singh-yadav.jpg',
    accent: '#e62b1e',
  },
  {
    id: 'avinash-dharmadhikari',
    name: 'Avinash Dharmadhikari',
    initials: 'AD',
    role: 'Former IAS Officer, Renowned Educator & Founder of Chanakya Mandal Pariwar',
    edition: '2026',
    category: 'Leadership',
    spotlight: "TEDxKKWIEER'26 Speaker",
    bio: 'Former Indian Administrative Service officer, author, and mentor shaping generations of public leaders through Chanakya Mandal Pariwar.',
    image: '/speakers/avinash-dharmadhikari.jpg',
    accent: '#8b5cf6',
  },
  {
    id: 'ashish-bharatvanshi',
    name: 'Ashish Bharatvanshi',
    initials: 'AB',
    role: 'Spiritual Thinker & Motivational Speaker',
    edition: '2026',
    category: 'Philosophy',
    spotlight: "TEDxKKWIEER'26 Speaker",
    bio: 'Explores how purposeful stillness and grounded conviction transform everyday struggles into meaningful direction.',
    image: '/speakers/ashish-bharatvanshi.jpg',
    accent: '#3b82f6',
  },
  {
    id: 'komal-somani',
    name: 'Komal Somani',
    initials: 'KS',
    role: 'Entrepreneur & Community Builder Empowering Women',
    edition: '2026',
    category: 'Enterprise',
    spotlight: "TEDxKKWIEER'26 Speaker",
    bio: 'Entrepreneur and ecosystem builder championing women-led ventures, resilience, and collective upliftment.',
    accent: '#a855f7',
  },
  {
    id: 'smriti-kunchal',
    name: 'Smriti Kunchal',
    initials: 'SK',
    role: 'Educator & Motivational Speaker',
    edition: '2026',
    category: 'Education',
    spotlight: "TEDxKKWIEER'26 Panel Dialogue",
    bio: 'Educator and speaker engaging students in candid dialogue on curiosity, self-belief, and bridging learning with life.',
    accent: '#38bdf8',
  },
  {
    id: 'bharat-chandak',
    name: 'Bharat Chandak',
    initials: 'BC',
    role: 'Popular Youth Influencer & Singer',
    edition: '2026',
    category: 'Music & Culture',
    spotlight: "TEDxKKWIEER'26 Talk & Acoustic Set",
    bio: 'Blends heartfelt acoustic storytelling with youth perspective, connecting campus audiences through music and authenticity.',
    image: 'https://res.cloudinary.com/dl8nhul9t/image/upload/v1773434557/file_00000000ad10720b95e28b3b2d2a45a9_dechpb.png',
    accent: '#ec4899',
  },
  {
    id: 'ankita-mehra',
    name: 'Ankita Mehra',
    initials: 'AM',
    role: 'Motivational Speaker, Corporate Professional & Social Activist',
    edition: '2026',
    category: 'Impact',
    spotlight: "TEDxKKWIEER'26 Speaker",
    bio: 'Bridges corporate leadership and grassroots social activism to turn empathy into measurable community change.',
    accent: '#6366f1',
  },
  // Verified 2025 Inaugural Edition Speakers (HTTP 206 verified portraits)
  {
    id: 'sandeep-karnik',
    name: 'Hon. Shri Sandeepji Karnik (I.P.S.)',
    initials: 'SK',
    role: 'Commissioner of Police, Nashik City',
    edition: '2025',
    category: 'Public Service',
    spotlight: "TEDxKKWIEER'25 Keynote",
    bio: 'Senior Indian Police Service officer bringing civic perspective, leadership under pressure, and community policing insights to Nashik.',
    image: 'https://res.cloudinary.com/dsskod2f3/image/upload/v1771383916/speaker6_wnvme6.png',
    accent: '#3b82f6',
  },
  {
    id: 'ranjit-bajaj',
    name: 'Ranjit Bajaj',
    initials: 'RB',
    role: 'Founder of Minerva Punjab FC',
    edition: '2025',
    category: 'Sports & Grit',
    spotlight: "TEDxKKWIEER'25 Speaker",
    bio: 'Entrepreneur and football pioneer who transformed grassroots Indian football through resilience and unconventional thinking.',
    image: 'https://res.cloudinary.com/dsskod2f3/image/upload/v1771383915/speaker1_kojfnt.png',
    accent: '#e62b1e',
  },
  {
    id: 'shivender-kanwar',
    name: 'Col. Shivender Pratap Singh Kanwar',
    initials: 'SK',
    role: 'Founder of Team Global Security Solutions',
    edition: '2025',
    category: 'Strategy',
    spotlight: "TEDxKKWIEER'25 Speaker",
    bio: 'Decorated veteran turned entrepreneur sharing perspectives on discipline, adaptability, and strategic clarity.',
    image: 'https://res.cloudinary.com/dsskod2f3/image/upload/v1771383916/speaker2_th7vnx.png',
    accent: '#8b5cf6',
  },
  {
    id: 'isha-chande',
    name: 'Ms. Isha Chande',
    initials: 'IC',
    role: 'Woman Entrepreneur & Business Leader',
    edition: '2025',
    category: 'Leadership',
    spotlight: "TEDxKKWIEER'25 Speaker",
    bio: 'Business leader and entrepreneur unpacking ambition, identity, and building lasting enterprises with empathy.',
    image: 'https://res.cloudinary.com/dsskod2f3/image/upload/v1771383915/speaker3_qchofc.png',
    accent: '#a855f7',
  },
  {
    id: 'zeeshan-ali-syed',
    name: 'Mr. Zesshan Ali Syed',
    initials: 'ZA',
    role: 'Tech-Influencer & Entrepreneur',
    edition: '2025',
    category: 'Technology',
    spotlight: "TEDxKKWIEER'25 Speaker",
    bio: 'Creator and entrepreneur demystifying digital storytelling, modern technology, and the creator economy.',
    image: 'https://res.cloudinary.com/dsskod2f3/image/upload/v1771383917/speaker4_u6fiyg.png',
    accent: '#38bdf8',
  },
  {
    id: 'iqlipse-nova',
    name: 'Mr. Iqlipse Nova',
    initials: 'IN',
    role: 'Musician & Digital Creator',
    edition: '2025',
    category: 'Music',
    spotlight: "TEDxKKWIEER'25 Speaker & Artist",
    bio: 'Blending contemporary soundscapes with candid storytelling to reimagine how youth express art and emotion.',
    image: 'https://res.cloudinary.com/dsskod2f3/image/upload/v1771384724/speaker5_c7klkl.png',
    accent: '#ec4899',
  },
];

// Verified Event Experience highlights from TEDxKKWIEER editions
export const EXPERIENCE_HIGHLIGHTS: ExperienceItem[] = [
  {
    id: 'invocation',
    number: '01',
    title: 'Ganesh Vandana',
    act: 'Invocation Dance Performance',
    genre: 'Devotional · Classical',
    description: 'An atmospheric opening rooted in grace, rhythm, and heritage before stepping into ideas that challenge convention.',
    accent: '#e62b1e',
  },
  {
    id: 'keynotes',
    number: '02',
    title: 'Signature Red-Dot Talks',
    act: 'Thought-Provoking Keynotes',
    genre: 'Ideas Worth Spreading',
    description: 'Intimate, tightly crafted talks across defense, civil service, enterprise, education, spirituality, and culture.',
    image: 'https://www.tedxkkwieer.com/Main%20Event/CANR3545.JPG',
    accent: '#8b5cf6',
  },
  {
    id: 'fusion',
    number: '03',
    title: 'Avadhoot Gandhi',
    act: 'Classical Fusion Performance',
    genre: 'Hindustani · Contemporary Fusion',
    description: 'Where classical Hindustani traditions intersect with modern sonic architecture to shift how audiences hear rhythm.',
    accent: '#3b82f6',
  },
  {
    id: 'acoustic',
    number: '04',
    title: 'Clover Beats & Bharat Chandak',
    act: 'Live Musical & Acoustic Sets',
    genre: 'Indie Folk · Hindi Covers · Acoustic',
    description: 'High-energy live performances turning the auditorium into a shared sonic memory between talks.',
    image: 'https://www.tedxkkwieer.com/Main%20Event/DSC_0200.JPG',
    accent: '#ec4899',
  },
  {
    id: 'dialogue',
    number: '05',
    title: 'Campus Conversations',
    act: 'Panel Dialogue & Networking',
    genre: 'Community · Interdisciplinary Exchange',
    description: 'Unscripted Q&As and campus mixers across Hirabai Haridas Vidyanagari where perspectives collide and new collaborations begin.',
    image: 'https://www.tedxkkwieer.com/ThemeTimeline/IMG_20260218_180023.jpg',
    accent: '#38bdf8',
  },
];

// Actual verified schedule from TEDxKKWIEER'26 — clearly marked as Reference Blueprint for 2027
export const REFERENCE_SCHEDULE: ScheduleItem[] = [
  {
    time: '10:00 AM',
    title: 'Doors Open & Invocation',
    duration: '45 min',
    description: 'Event begins with introduction, Puja, opening speeches, and Ganesh Vandana invocation.',
    type: 'ceremony',
    accent: '#8b5cf6',
  },
  {
    time: '10:45 AM',
    title: 'TEDx Talk 1',
    duration: '25 min',
    description: 'First speaker takes the stage — 25 minutes of ideas worth spreading.',
    type: 'talk',
    accent: '#e62b1e',
  },
  {
    time: '11:15 AM',
    title: 'TEDx Talk 2 & Cultural Act',
    duration: '45 min',
    description: 'Second talk followed by a live cultural performance.',
    type: 'performance',
    accent: '#3b82f6',
  },
  {
    time: '12:15 PM',
    title: 'TEDx Talk 3',
    duration: '30 min',
    description: 'Third speaker takes the spotlight as perspectives continue to build.',
    type: 'talk',
    accent: '#e62b1e',
  },
  {
    time: '12:50 PM',
    title: 'TEDx Panel Talk',
    duration: '24 min',
    description: 'Smriti Kuchhal & Kanishka Thakur — a candid 24-minute panel conversation.',
    type: 'panel',
    accent: '#a855f7',
  },
  {
    time: '01:25 PM',
    title: 'Lunch Break & Campus Mixer',
    duration: '50 min',
    description: 'A breather across campus to connect with speakers, artists, and attendees.',
    type: 'break',
    accent: '#38bdf8',
  },
  {
    time: '03:15 PM',
    title: 'TEDx Talk 4',
    duration: '25 min',
    description: 'Energy renewed. Fourth speaker brings a fresh lens to the room.',
    type: 'talk',
    accent: '#e62b1e',
  },
  {
    time: '03:45 PM',
    title: 'TEDx Talk 5 — Finale Talk',
    duration: '20 min',
    description: 'Bharat Talk — the final talk of the day to close the speaking program strong.',
    type: 'talk',
    accent: '#ec4899',
  },
  {
    time: '05:10 PM',
    title: 'Closing Ceremony',
    duration: 'Outro',
    description: 'Organizers’ speech, vote of thanks — and a day remembered across perspectives.',
    type: 'ceremony',
    accent: '#8b5cf6',
  },
];

// Verified photographs hosted on https://www.tedxkkwieer.com/ (all checked 206 image/jpeg)
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Red Dot Awakens',
    subtitle: 'Main Stage • KKWIEER Auditorium',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/Main%20Event/CANR3545.JPG',
    aspect: 'wide',
  },
  {
    id: 'g2',
    title: 'Voices in Perspective',
    subtitle: 'Live Audience Moment',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/Main%20Event/CANR3556.JPG',
    aspect: 'tall',
  },
  {
    id: 'g3',
    title: 'Theme Reveal Evening',
    subtitle: 'Campus Unveiling',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/ThemeTimeline/IMG_20260218_180023.jpg',
    aspect: 'wide',
  },
  {
    id: 'g4',
    title: 'Captured Resonance',
    subtitle: 'Speaker Session',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/Main%20Event/CANR3563.JPG',
    aspect: 'square',
  },
  {
    id: 'g5',
    title: 'Between Ideas',
    subtitle: 'Main Event Atmosphere',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/Main%20Event/DSC_0200.JPG',
    aspect: 'wide',
  },
  {
    id: 'g6',
    title: 'Collective Focus',
    subtitle: 'Nashik Community',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/Main%20Event/CANR3588.JPG',
    aspect: 'tall',
  },
  {
    id: 'g7',
    title: 'Across the Room',
    subtitle: 'Hall Reflection',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/Main%20Event/CANR3649.JPG',
    aspect: 'square',
  },
  {
    id: 'g8',
    title: 'Rise Through Resonance',
    subtitle: 'Edition Archive',
    year: '2025',
    image: 'https://www.tedxkkwieer.com/ThemeTimeline/time.jpg',
    aspect: 'wide',
  },
];

// Verified Sponsors & Partners from TEDxKKWIEER 2026 (real logos verified HTTP 206)
export const SPONSORS: SponsorItem[] = [
  { name: 'ESDS', tier: 'Powered By', role: 'Cloud & Innovation Partner' },
  { name: 'DBD', tier: 'Associate Sponsors' },
  { name: 'T.I.M.E', tier: 'Associate Sponsors' },
  {
    name: 'Wasan Toyota',
    tier: 'Driven By',
    logo: 'https://res.cloudinary.com/dl8nhul9t/image/upload/v1773580185/WhatsApp_Image_2026-03-15_at_5.41.42_PM_k7poi8.jpg',
  },
  {
    name: 'Shodh Career Institute',
    tier: 'Partners',
    role: 'Associate Partner',
    logo: 'https://res.cloudinary.com/dl8nhul9t/image/upload/v1773580185/WhatsApp_Image_2026-03-15_at_5.41.41_PM_1_wurm51.jpg',
  },
  {
    name: 'Fizzy Fox',
    tier: 'Partners',
    role: 'Marketing Partner',
    logo: 'https://res.cloudinary.com/dl8nhul9t/image/upload/v1773580186/WhatsApp_Image_2026-03-15_at_5.41.41_PM_2_x1fqid.jpg',
  },
  { name: 'RedFM 93.5', tier: 'Partners', role: 'Radio Partner' },
  { name: 'Treat Hotel', tier: 'Partners', role: 'Hospitality Partner' },
  {
    name: 'Hotel Shagun Tadka',
    tier: 'Partners',
    role: 'Food Partner',
    logo: 'https://res.cloudinary.com/dl8nhul9t/image/upload/v1773580185/WhatsApp_Image_2026-03-15_at_5.41.41_PM_i26gku.jpg',
  },
];

// Verified Leadership & Organizing Team (from tedxkkwieer.com /leadership & /committee)
export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Dr. K. N. Nandurkar',
    role: 'Director, Principal & Licensee',
    department: 'Guiding Leadership',
    mail: 'principal@kkwagh.edu.in',
  },
  {
    name: 'Shivanjay Bajpai',
    role: 'Organizer',
    department: 'Organizer Team',
    instagram: 'https://www.instagram.com/shivanjay.bajpai',
    linkedin: 'https://www.linkedin.com/in/shivanjay-bajpai-298179234',
  },
  {
    name: 'Malhar Deshmukh',
    role: 'Co-Organizer',
    department: 'Organizer Team',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773466943/file_0000000047c472089f5a6ed935cb19de_-_Malhar_Deshmukh_xvfl7v.png',
    instagram: 'https://www.instagram.com/_malhardeshmukh',
    linkedin: 'https://www.linkedin.com/in/malhar-deshmukh-b518a0307',
  },
];

export const CORE_TEAM: TeamMember[] = [
  {
    name: 'Om Pawar',
    role: 'Event Management Head',
    department: 'Event Management',
    linkedin: 'https://www.linkedin.com/in/om-pawar-39b1581b6',
  },
  {
    name: 'Aryan Bhanuse',
    role: 'EPM Head',
    department: 'EPM',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773485818/file_00000000688c71fabe23da484f77a927_-_aryan_bhanuse_h8ggxu.png',
    linkedin: 'https://www.linkedin.com/in/aryan-bhanuse-b4471a288',
  },
  {
    name: 'Ayush Sharma',
    role: 'EPM Co-Head',
    department: 'EPM',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773503999/Confident_elegance_in_dramatic_light_-_Ayush_Sharma_hc4dmp.png',
    instagram: 'https://www.instagram.com/_ayush2608',
    linkedin: 'https://www.linkedin.com/in/ayushsharma26',
  },
  {
    name: 'Om Bhamare',
    role: 'Social Media Head',
    department: 'Digital & Social',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773466946/IMG_9971_-_Om_Bhamare_mwkfkp.png',
    linkedin: 'https://www.linkedin.com/in/ombhamare8',
  },
  {
    name: 'Vaibhavi Dhokale',
    role: 'Social Media Co-Head',
    department: 'Digital & Social',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773489958/file_00000000ec7071fa9c6744502d7c6173_-_vaibhavi_dhokale_vajqqb.png',
    linkedin: 'https://www.linkedin.com/in/vaibhavi-dhokale-b784b5295',
  },
  {
    name: 'Prasad Borade',
    role: 'Design Head',
    department: 'Design',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773485818/IMG-20260314-WA0023_-_Prasad_Borade_idbabf.jpg',
  },
  {
    name: 'Riya Sequeira',
    role: 'Design Co-Head',
    department: 'Design',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773485819/WhatsApp_Image_2026-03-14_at_01.54.26_-_Riya_Sequeira_pjykx3.jpg',
    linkedin: 'https://www.linkedin.com/in/riya-sequeira-bb8281213',
  },
  {
    name: 'Atharva Jadhav',
    role: 'Curation Head',
    department: 'Management & Curation',
  },
  {
    name: 'Suhani Mahapatra',
    role: 'Curation Co-Head',
    department: 'Management & Curation',
  },
  {
    name: 'Sagar Sahu',
    role: 'Editorial Head',
    department: 'Editorial',
    linkedin: 'https://www.linkedin.com/in/sagar-sahu-543423394',
  },
  {
    name: 'Tanvi Thakre',
    role: 'Editorial Co-Head',
    department: 'Editorial',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773485816/file_00000000ef6471fa958a1f1ee23387a3_-_Pranita_Thakre_besho3.png',
    instagram: 'https://www.instagram.com/_tanvithakare_',
    linkedin: 'https://www.linkedin.com/in/tanvi-thakare-b44824290',
  },
  {
    name: 'Aniket More',
    role: 'Technical Head',
    department: 'Technical',
  },
  {
    name: 'Piyush Sanap',
    role: 'Technical Co-Head (Display)',
    department: 'Technical',
  },
  {
    name: 'Vedant Purkar',
    role: 'Website Manager',
    department: 'Technical',
  },
  {
    name: 'Ishaan Pande',
    role: 'Sponsorships & Marketing Head',
    department: 'Sponsorships',
    image: 'https://res.cloudinary.com/dudg96kh2/image/upload/v1773489703/WhatsApp_Image_2026-03-14_at_5.23.01_PM_2_cacsj3.jpg',
  },
  {
    name: 'Sharyu Patil',
    role: 'Hospitality Head',
    department: 'Hospitality',
  },
];

// Full department directory counts from the verified 2026 committee archive
export const TEAM_DEPARTMENTS = [
  { name: 'Organizer Team', count: 2 },
  { name: 'Event Management', count: 1 },
  { name: 'EPM Team', count: 8 },
  { name: 'Social Media & Digital Content', count: 8 },
  { name: 'Design Team', count: 6 },
  { name: 'Editorial Team', count: 5 },
  { name: 'Hospitality Team', count: 3 },
  { name: 'Technical Team', count: 7 },
  { name: 'Management & Curation', count: 8 },
  { name: 'Sponsorships & Marketing', count: 10 },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is TEDxKKWIEER?',
    answer:
      'TEDxKKWIEER is an independently organized TEDx event operated under license from TED, hosted at K. K. Wagh Institute of Engineering Education and Research in Nashik, Maharashtra. It brings together speakers, performers, students, and thinkers to share Ideas Worth Spreading.',
  },
  {
    question: 'What does “REFRAME REALITY” mean for the 2027 edition?',
    answer:
      'One Reality. Infinite Perspectives. The 2027 theme invites speakers and audiences to challenge default assumptions and examine how shifting perspective transforms understanding across science, design, leadership, art, and everyday life.',
  },
  {
    question: 'When and where is TEDxKKWIEER 2027 taking place?',
    answer:
      'The event is hosted at K. K. Wagh Institute of Engineering Education and Research, Hirabai Haridas Vidyanagari, Amrutdham, Panchavati, Nashik – 422003. The exact 2027 date and final session schedule will be announced through official TEDxKKWIEER channels.',
  },
  {
    question: 'Are the speakers listed currently confirmed for 2027?',
    answer:
      'The 2027 speaker lineup is currently under curation. All speaker profiles currently displayed are verified speakers from TEDxKKWIEER 2025 and 2026. If you know a remarkable voice, submit a nomination via the Call for Speakers form.',
  },
  {
    question: 'How can I attend, speak, perform, or sponsor?',
    answer:
      'Registrations for past editions ran through KonfHub (reference fee: ₹500). You can use the official Call for Speakers, Showcase Your Talent, and Call for Sponsors links on this site or email tedxkkwieer@kkwagh.edu.in for inquiries.',
  },
  {
    question: 'Is this accessible on mobile and reduced-motion setups?',
    answer:
      'Yes. The cinematic opening is skippable at any moment, 3D visuals automatically scale down for smaller viewports, touch and swipe gestures work across the Perspective Experiment and gallery, and system reduced-motion preferences are respected.',
  },
];
