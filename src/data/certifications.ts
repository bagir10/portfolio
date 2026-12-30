import type { Localized, Pictured } from './types'

export interface Certification extends Pictured {
  slug: string
  title: Localized
  issuer: Localized
  /** One or two letters for the issuer badge. */
  badge: string
  /** YYYY-MM-DD, or YYYY-MM when the certificate names only the month. */
  date: string
  credentialId?: string
  verifyUrl?: string
  signedBy?: Localized
  summary: Localized
  /** Courses inside a specialization; drives the cube progress indicator. */
  courses?: string[]
  /** Skill slugs from skills.ts. */
  skills: string[]
}

const file = (name: string, ratio: number) => ({
  image: `/images/certificates/${name}.webp`,
  thumb: `/images/certificates/${name}-800.webp`,
  ratio,
})

export const certifications: Certification[] = [
  {
    slug: 'holberton-genai',
    title: {
      en: 'Holberton School Baku — GenAI Program',
      az: 'Holberton School Baku — GenAI proqramı',
    },
    issuer: { en: 'Holberton School Baku', az: 'Holberton School Baku' },
    badge: 'H',
    date: '2026-05',
    credentialId: '13462',
    signedBy: {
      en: 'Florian Bucher, CEO of Holberton School',
      az: 'Florian Bucher, Holberton School-un baş direktoru',
    },
    summary: {
      en: 'Certificate of completion for the GenAI program: generative tools for 3D design, automation bots, prompt engineering and LLM integration.',
      az: 'GenAI proqramını bitirmə sertifikatı: 3D dizayn üçün generativ alətlər, avtomatlaşdırma botları, prompt mühəndisliyi və LLM inteqrasiyası.',
    },
    skills: ['generative-ai-llms', 'prompt-engineering', 'python', 'telegram-bots-automation', 'autocad-3d-design'],
    ...file('holberton-genai', 1.413),
  },
  {
    slug: 'google-ai-essentials',
    title: {
      en: 'Google AI Essentials Specialization',
      az: 'Google AI Essentials ixtisaslaşması',
    },
    issuer: { en: 'Google via Coursera', az: 'Google, Coursera vasitəsilə' },
    badge: 'G',
    date: '2026-06-29',
    credentialId: 'YBI759J0Q2U4',
    verifyUrl: 'https://coursera.org/verify/specialization/YBI759J0Q2U4',
    signedBy: {
      en: 'Amanda Brophy, Global Director of Google Career Certificates',
      az: 'Amanda Brophy, Google Career Certificates-in qlobal direktoru',
    },
    summary: {
      en: 'Five courses developed by Google, with hands-on practice in using AI tools responsibly and working more productively.',
      az: 'Google-un hazırladığı beş kurs: süni intellekt alətlərindən məsuliyyətlə istifadə və daha məhsuldar iş üzrə praktik təcrübə.',
    },
    courses: [
      'Introduction to AI',
      'Maximize Productivity With AI Tools',
      'Discover the Art of Prompting',
      'Use AI Responsibly',
      'Stay Ahead of the AI Curve',
    ],
    skills: ['prompt-engineering', 'generative-ai-llms'],
    ...file('google-ai-essentials', 1.255),
  },
  {
    slug: 'generative-ai-with-llms',
    title: {
      en: 'Generative AI with Large Language Models',
      az: 'Generative AI with Large Language Models',
    },
    issuer: {
      en: 'DeepLearning.AI & AWS via Coursera',
      az: 'DeepLearning.AI və AWS, Coursera vasitəsilə',
    },
    badge: 'DL',
    date: '2026-07-06',
    credentialId: 'KULVOFGHTQZ2',
    verifyUrl: 'https://coursera.org/verify/KULVOFGHTQZ2',
    signedBy: {
      en: 'Antje Barth, Chris Fregly, Shelbee Eigenbrode, Mike Chambers',
      az: 'Antje Barth, Chris Fregly, Shelbee Eigenbrode, Mike Chambers',
    },
    summary: {
      en: 'How large language models work and how to build with them, from prompting and fine-tuning to evaluation and deployment.',
      az: 'Böyük dil modellərinin iş prinsipi və onlarla tətbiq hazırlanması: promptlardan və fine-tuning-dən qiymətləndirməyə və istifadəyə verilməyə qədər.',
    },
    skills: ['generative-ai-llms'],
    ...file('generative-ai-with-llms', 1.304),
  },
  {
    slug: 'neural-networks-deep-learning',
    title: {
      en: 'Neural Networks and Deep Learning',
      az: 'Neural Networks and Deep Learning',
    },
    issuer: {
      en: 'DeepLearning.AI, Andrew Ng, via Coursera',
      az: 'DeepLearning.AI, Andrew Ng, Coursera vasitəsilə',
    },
    badge: 'DL',
    date: '2026-07-17',
    credentialId: 'VSPFL421BPKJ',
    verifyUrl: 'https://coursera.org/verify/VSPFL421BPKJ',
    signedBy: {
      en: 'Andrew Ng, Founder of DeepLearning.AI and Co-founder of Coursera',
      az: 'Andrew Ng, DeepLearning.AI-ın təsisçisi, Coursera-nın həmtəsisçisi',
    },
    summary: {
      en: 'The foundations of deep learning: building and training neural networks from a single neuron up to deep, layered models.',
      az: 'Dərin öyrənmənin əsasları: tək neyrondan çoxqatlı dərin modellərə qədər neyron şəbəkələrin qurulması və öyrədilməsi.',
    },
    skills: ['neural-networks-deep-learning'],
    ...file('neural-networks-deep-learning', 1.304),
  },
  {
    slug: 'it-essentials',
    title: { en: 'IT Essentials 8', az: 'IT Essentials 8' },
    issuer: {
      en: 'Cisco Networking Academy / ANTEC',
      az: 'Cisco Networking Academy / ANTEC',
    },
    badge: 'CN',
    date: '2026-05-16',
    credentialId: 'ec847fb2-5f35-4fd3-98ce-995af5abd49d',
    summary: {
      en: 'Computer hardware, operating systems, networking and troubleshooting, offered by ANTEC through the Cisco Networking Academy program.',
      az: 'Kompüter avadanlığı, əməliyyat sistemləri, şəbəkələr və nasazlıqların həlli. Kursu ANTEC Cisco Networking Academy proqramı çərçivəsində təşkil edib.',
    },
    skills: ['it-essentials-hardware'],
    ...file('it-essentials', 1.498),
  },
]
