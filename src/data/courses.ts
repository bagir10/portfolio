import type { Localized, Pictured } from './types'

export interface Course extends Pictured {
  slug: string
  /** Title exactly as printed on the certificate. */
  title: string
  /** Meaning of the title when it is not in English. */
  subtitle?: Localized
  issuer: Localized
  badge: string
  /** YYYY-MM-DD */
  date: string
  credentialId?: string
  verifyUrl?: string
  signedBy: Localized
  summary: Localized
  /** Skill slugs from skills.ts. */
  skills: string[]
}

const file = (name: string, ratio: number) => ({
  image: `/images/certificates/${name}.webp`,
  thumb: `/images/certificates/${name}-800.webp`,
  ratio,
})

const google = {
  issuer: { en: 'Google via Coursera', az: 'Google, Coursera vasitəsilə' },
  badge: 'G',
  signedBy: {
    en: 'Amanda Brophy, Global Director of Google Career Certificates',
    az: 'Amanda Brophy, Google Career Certificates-in qlobal direktoru',
  },
}

const tyza = {
  issuer: { en: 'Türkiye Yapay Zeka Akademisi', az: 'Türkiye Yapay Zeka Akademisi' },
  badge: 'TY',
  signedBy: { en: 'Kaan Can Yılmaz, instructor', az: 'Kaan Can Yılmaz, təlimçi' },
}

const mathworks = {
  issuer: { en: 'MathWorks Training Services', az: 'MathWorks Training Services' },
  badge: 'MW',
  signedBy: {
    en: 'Director, Training Services (MathWorks)',
    az: 'Direktor, Training Services (MathWorks)',
  },
}

export const courses: Course[] = [
  {
    slug: 'ai-fundamentals',
    title: 'AI Fundamentals',
    ...google,
    date: '2026-07-22',
    credentialId: '6M5V906C40Q5',
    verifyUrl: 'https://coursera.org/verify/6M5V906C40Q5',
    summary: {
      en: 'The basics of working with AI tools.',
      az: 'Süni intellekt alətləri ilə işin əsasları.',
    },
    skills: ['generative-ai-llms'],
    ...file('ai-fundamentals', 1.304),
  },
  {
    slug: 'ai-brainstorming-planning',
    title: 'AI for Brainstorming and Planning',
    ...google,
    date: '2026-07-22',
    credentialId: '5V2MVX3J00K6',
    verifyUrl: 'https://coursera.org/verify/5V2MVX3J00K6',
    summary: {
      en: 'Using AI to generate ideas and turn them into plans.',
      az: 'İdeyalar yaratmaq və onları plana çevirmək üçün süni intellektdən istifadə.',
    },
    skills: ['prompt-engineering'],
    ...file('ai-brainstorming-planning', 1.304),
  },
  {
    slug: 'ai-research-insights',
    title: 'AI for Research and Insights',
    ...google,
    date: '2026-07-22',
    credentialId: 'ORNIJVO0M9GD',
    verifyUrl: 'https://coursera.org/verify/ORNIJVO0M9GD',
    summary: {
      en: 'Using AI to research a topic and draw insights from it.',
      az: 'Mövzunu araşdırmaq və ondan nəticə çıxarmaq üçün süni intellektdən istifadə.',
    },
    skills: ['prompt-engineering'],
    ...file('ai-research-insights', 1.304),
  },
  {
    slug: 'ai-writing-communicating',
    title: 'AI for Writing and Communicating',
    ...google,
    date: '2026-07-22',
    credentialId: 'QPSU8ST805NO',
    verifyUrl: 'https://coursera.org/verify/QPSU8ST805NO',
    summary: {
      en: 'Using AI to draft, edit and communicate.',
      az: 'Mətn hazırlamaq, redaktə etmək və ünsiyyət qurmaq üçün süni intellektdən istifadə.',
    },
    skills: ['prompt-engineering'],
    ...file('ai-writing-communicating', 1.304),
  },
  {
    slug: 'ai-content-creation',
    title: 'AI for Content Creation',
    ...google,
    date: '2026-07-24',
    credentialId: 'TBMX0Z9867AG',
    verifyUrl: 'https://coursera.org/verify/TBMX0Z9867AG',
    summary: {
      en: 'Using AI to create content.',
      az: 'Məzmun yaratmaq üçün süni intellektdən istifadə.',
    },
    skills: ['generative-ai-llms', 'prompt-engineering'],
    ...file('ai-content-creation', 1.304),
  },
  {
    slug: 'python-for-ai',
    title: 'Yapay Zeka için Python',
    subtitle: { en: 'Python for Artificial Intelligence', az: 'Süni intellekt üçün Python' },
    ...tyza,
    date: '2026-08-30',
    credentialId: 'TYZA-0B9456E787',
    summary: {
      en: 'Python for artificial intelligence, taught in Turkish.',
      az: 'Süni intellekt üçün Python, türk dilində.',
    },
    skills: ['python'],
    ...file('python-for-ai', 1.912),
  },
  {
    slug: 'data-science',
    title: 'Veri Bilimi',
    subtitle: { en: 'Data Science', az: 'Verilənlər elmi' },
    ...tyza,
    date: '2026-09-03',
    credentialId: 'TYZA-94D3292770',
    summary: {
      en: 'Data science, taught in Turkish.',
      az: 'Verilənlər elmi, türk dilində.',
    },
    skills: ['data-science'],
    ...file('data-science', 1.912),
  },
  {
    slug: 'ai-awareness-literacy',
    title: 'Yapay Zeka Farkındalığı ve Okuryazarlığı',
    subtitle: { en: 'AI Awareness and Literacy', az: 'Süni intellekt məlumatlılığı və savadlılığı' },
    ...tyza,
    date: '2026-09-16',
    credentialId: 'TYZA-8A5C55F5F3',
    summary: {
      en: 'AI awareness and literacy, taught in Turkish.',
      az: 'Süni intellekt məlumatlılığı və savadlılığı, türk dilində.',
    },
    skills: ['generative-ai-llms'],
    ...file('ai-awareness-literacy', 1.912),
  },
  {
    slug: 'chatgpt',
    title: 'ChatGPT',
    ...tyza,
    date: '2026-11-26',
    credentialId: 'TYZA-43F414280C',
    summary: {
      en: 'Working with ChatGPT, taught in Turkish.',
      az: 'ChatGPT ilə iş, türk dilində.',
    },
    skills: ['generative-ai-llms', 'prompt-engineering'],
    ...file('chatgpt', 1.912),
  },
  {
    slug: 'large-language-models',
    title: 'Büyük Dil Modelleri (LLM)',
    subtitle: { en: 'Large Language Models (LLM)', az: 'Böyük dil modelləri (LLM)' },
    ...tyza,
    date: '2026-11-27',
    credentialId: 'TYZA-D17F7C59D5',
    summary: {
      en: 'Large language models, taught in Turkish.',
      az: 'Böyük dil modelləri, türk dilində.',
    },
    skills: ['generative-ai-llms'],
    ...file('large-language-models', 1.912),
  },
  {
    slug: 'claude',
    title: 'Claude',
    ...tyza,
    date: '2026-12-29',
    credentialId: 'TYZA-D1AAE9A5CF',
    summary: {
      en: 'Working with Claude, taught in Turkish.',
      az: 'Claude ilə iş, türk dilində.',
    },
    skills: ['generative-ai-llms', 'prompt-engineering'],
    ...file('claude', 1.912),
  },
  {
    slug: 'matlab-onramp',
    title: 'MATLAB Onramp',
    ...mathworks,
    date: '2027-01-01',
    summary: {
      en: 'Self-paced MATLAB Onramp training course (3 hours 35 minutes), completed 100%.',
      az: 'Öz sürətli MATLAB Onramp təlim kursu (3 saat 35 dəqiqə), 100% tamamlanıb.',
    },
    skills: ['mechatronics-robotics', 'data-science'],
    image: '/images/certificates/matlab-onramp.jpg',
    thumb: '/images/certificates/matlab-onramp-800.jpg',
    ratio: 1.458,
  },
  {
    slug: 'machine-learning-onramp',
    title: 'Machine Learning Onramp',
    ...mathworks,
    date: '2027-01-02',
    summary: {
      en: 'Self-paced Machine Learning Onramp training course (2 hours), completed 100%.',
      az: 'Öz sürətli Machine Learning Onramp təlim kursu (2 saat), 100% tamamlanıb.',
    },
    skills: ['neural-networks-deep-learning', 'data-science'],
    image: '/images/certificates/machine-learning-onramp.jpg',
    thumb: '/images/certificates/machine-learning-onramp-800.jpg',
    ratio: 1.458,
  },
]
