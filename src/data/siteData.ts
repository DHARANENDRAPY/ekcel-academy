export interface TimelineMilestone {
  phase: string;
  label: string;
  title: string;
  description: string;
}

export interface CSStage {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  focusPoints: string[];
  audienceNote: string;
}

export interface LearningFeature {
  number: string;
  title: string;
  description: string;
  highlight: string;
  iconName:
    | 'video'
    | 'book-open'
    | 'user-check'
    | 'bar-chart'
    | 'clipboard-check'
    | 'headset';
}

export interface Testimonial {
  id: string;
  name: string;
  stage: string;
  quote: string;
  image: string;
}

export const BRAND = {
  name: 'Ekcel Academy',
  tagline: 'Guiding Tomorrow’s Company Secretaries, Today.',
  phoneDisplay: '+91 9739733400',
  phoneHref: 'tel:+919739733400',
  whatsappUrl: 'https://wa.me/919739733400',
  whatsappCommunityUrl: 'https://chat.whatsapp.com/F8Wxt19GKhVFY5OKLrlCpp',
  coursesPortalUrl: 'https://courses.ekcelacademy.com/learn',
  email: 'ekcelacademyonline@gmail.com',
  emailHref: 'mailto:ekcelacademyonline@gmail.com',
  hours: 'Monday to Saturday — 10:00 AM to 7:00 PM',
  addressLines: [
    '#59, 2nd Floor, 5th Main,',
    'Adichunchungiri Road, Kuvempunagar,',
    'Mysore – 570023, Karnataka.',
  ],
  addressFull:
    '#59, 2nd Floor, 5th Main, Adichunchungiri Road, Kuvempunagar, Mysore – 570023, Karnataka.',
  mapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=76.6419%2C12.2934%2C76.6579%2C12.3054&layer=mapnik&marker=12.2994%2C76.6499',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ekcel+Academy+59+2nd+Floor+5th+Main+Adichunchungiri+Road+Kuvempunagar+Mysore+570023',
  logo: 'assets/logo-ekcel.jpg',
  founderImage: 'assets/alok-alt.png',
  academyImage: 'assets/academy-img.jpg',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Learning Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    phase: 'September 2011',
    label: 'The Beginning',
    title: 'Founded in Mysore with a Focused Vision',
    description:
      'Established by Mr. Alok, a Practising Company Secretary, to create an exclusive and reliable learning space dedicated solely to CS aspirants when no dedicated CS coaching centres existed locally.',
  },
  {
    phase: 'Methodology',
    label: 'Concept-First Philosophy',
    title: 'Beyond Memorisation to Real Application',
    description:
      'Built on concept-based learning, simplified explanations, and practical insights drawn directly from corporate practice to bridge textbook theory and real-world expectations.',
  },
  {
    phase: 'Personal Care',
    label: 'Mentorship & Accountability',
    title: 'Structured Guidance for Every Aspirant',
    description:
      'Integrated one-to-one personal mentorship, regular weekly tests, mock exams with corrections and feedback, and a dedicated student support team.',
  },
  {
    phase: 'Today',
    label: 'Pan-India Online Learning',
    title: 'A Trusted Name in CS Education',
    description:
      'Steadily grown from an offline classroom setup in Mysore into a trusted online learning platform supporting students across India through CSEET, Executive, and Professional stages.',
  },
];

export const CS_STAGES: CSStage[] = [
  {
    number: '01',
    id: 'cseet',
    title: 'CSEET',
    subtitle: 'Foundation Stage',
    badge: 'Entry Stage',
    description:
      'Begin your Company Secretary journey with strong conceptual foundations, clear study structure, and calm, confident preparation designed for first-time aspirants.',
    focusPoints: [
      'Structured introductory classes built from first principles',
      'Simplified notes for clear understanding and revision',
      'Regular practice tests and daily quizzes for exam readiness',
    ],
    audienceNote: 'Ideal for students taking their first step into the CS qualification.',
  },
  {
    number: '02',
    id: 'executive',
    title: 'CS Executive',
    subtitle: 'Professional Learning & Development',
    badge: 'Intermediate Stage',
    description:
      'Deepen your command of corporate, commercial, and regulatory frameworks with application-oriented teaching, writing practice, and consistent mentor check-ins.',
    focusPoints: [
      'In-depth concept-based lectures across Modules 1 & 2',
      'Answer-writing practice with mock exam corrections and feedback',
      'One-to-one mentorship to track weekly progress and stay consistent',
    ],
    audienceNote: 'Builds analytical depth and practical corporate understanding.',
  },
  {
    number: '03',
    id: 'professional',
    title: 'CS Professional',
    subtitle: 'Advanced Professional Preparation',
    badge: 'Final Stage',
    description:
      'Master the final leg of the CS qualification with exam-oriented strategy, real-world insights from a Practising Company Secretary, and focused evaluation.',
    focusPoints: [
      'Strategic exam-oriented preparation bridging theory and practice',
      'Practical perspectives from a Practising Company Secretary',
      'Dedicated student support team guiding you through final readiness',
    ],
    audienceNote: 'Prepares future Company Secretaries for boardroom responsibility.',
  },
];

export const LEARNING_FEATURES: LearningFeature[] = [
  {
    number: '01',
    title: 'Interactive live and recorded lectures',
    description:
      'Learn directly from experienced faculty through engaging live sessions, with recorded access that lets you revisit complex topics at your own pace.',
    highlight: 'Flexible & Structured',
    iconName: 'video',
  },
  {
    number: '02',
    title: 'Simplified notes and writing practice',
    description:
      'Concept-driven notes strip away unnecessary jargon so you can understand deeply, retain longer, and present structured answers in the examination hall.',
    highlight: 'Concept Clarity',
    iconName: 'book-open',
  },
  {
    number: '03',
    title: 'One-to-one personal mentorship',
    description:
      'Individual mentorship calls keep every student accountable, motivated, and supported with realistic study plans tailored to their pace and schedule.',
    highlight: 'Personal Guidance',
    iconName: 'user-check',
  },
  {
    number: '04',
    title: 'Weekly tests and progress tracking',
    description:
      'Consistent weekly assessments and daily quizzes transform steady preparation into measurable confidence well before exam day.',
    highlight: 'Consistent Growth',
    iconName: 'bar-chart',
  },
  {
    number: '05',
    title: 'Mock examinations with corrections and feedback',
    description:
      'Full-scale mock exams reviewed with thoughtful corrections and actionable feedback help sharpen presentation, timing, and accuracy.',
    highlight: 'Exam Readiness',
    iconName: 'clipboard-check',
  },
  {
    number: '06',
    title: 'Dedicated student support team',
    description:
      'A responsive, approachable team available Monday to Saturday (10:00 AM to 7:00 PM) to resolve doubts, share guidance, and stand beside every student.',
    highlight: 'Always Approachable',
    iconName: 'headset',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'deshika',
    name: 'Deshika R.',
    stage: 'Ekcel Academy Student',
    quote:
      'Ekcel academy is completely helpful for their students.. The faculties teach the concepts in depth which becomes easy to understand... The weekly tests and daily quizzes boosts one’s confidence... I am really thankful for Ekcel academy for always standing beside their students... Thank you ekcel academy..',
    image: 'assets/deshika.jpg',
  },
  {
    id: 'rachel',
    name: 'Rachel George',
    stage: 'CS Executive — Module 1',
    quote:
      'A best platform for cs students to enhance their knowledge with amazing teachers who are supportive to students throughout the journey. This is the only online class that helped me clear executive 1st module with lot of informative knowledge and ease. Notes and personal mentorship provided by ekcel are really good. They not only provide knowledge but also motivate students. THANK YOU to all teachers and staff of ekcel academy for efforts you put in to provide the best for the students. Thank you',
    image: 'assets/rachel.jpg',
  },
  {
    id: 'charan',
    name: 'Charan S.',
    stage: 'CS Inter — Group 2',
    quote:
      'I have completed my CS Inter Group - 2 exam with the help of Ekcel academy in my very first attempt. Staffs are too nice and the mentorship calls and weekly test helped me a lot throughout the journey. Good place to pursue CS dream.',
    image: 'assets/charan.jpg',
  },
];
