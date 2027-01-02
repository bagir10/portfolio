import type { Localized } from './types'

/**
 * Where a skill comes from. Each source is an address of something else on the site:
 *   projects/<slug>, certifications/<slug>, courses/<slug>, honors/<slug>,
 *   experience/<slug> or transcript/<id>
 */
export type SkillSource =
  | `projects/${string}`
  | `certifications/${string}`
  | `courses/${string}`
  | `honors/${string}`
  | `experience/${string}`
  | `transcript/${string}`

/** Icon names map to lucide icons in src/components/SkillIcon.tsx. */
export type SkillIconName =
  | 'sparkles'
  | 'gem'
  | 'message'
  | 'brain'
  | 'python'
  | 'database'
  | 'server'
  | 'layers'
  | 'braces'
  | 'chart'
  | 'binary'
  | 'send'
  | 'ruler'
  | 'zap'
  | 'bot'
  | 'cpu'
  | 'flag'
  | 'puzzle'

export interface Skill {
  slug: string
  name: Localized
  icon: SkillIconName
  /** The line under the skill name on the card. */
  via: Localized
  summary: Localized
  sources: SkillSource[]
}

export const skills: Skill[] = [
  {
    slug: 'generative-ai-llms',
    name: { en: 'Generative AI & LLMs', az: 'Generativ AI və LLM-lər' },
    icon: 'sparkles',
    via: { en: 'DeepLearning.AI & AWS / Holberton', az: 'DeepLearning.AI və AWS / Holberton' },
    summary: {
      en: 'Building with large language models: the Holberton GenAI program, the DeepLearning.AI and AWS certificate, and the Gemini document summarizer.',
      az: 'Böyük dil modelləri ilə iş: Holberton GenAI proqramı, DeepLearning.AI və AWS sertifikatı, sənəd xülasəsi aləti.',
    },
    sources: [
      'certifications/generative-ai-with-llms',
      'certifications/holberton-genai',
      'experience/holberton-genai',
      'projects/gemini-pdf-summarizer',
      'courses/large-language-models',
      'courses/ai-fundamentals',
    ],
  },
  {
    slug: 'google-gemini-api',
    name: { en: 'Google Gemini API', az: 'Google Gemini API' },
    icon: 'gem',
    via: { en: 'AzTourism Guide & PDF Summarizer', az: 'AzTourism Guide və PDF xülasəsi' },
    summary: {
      en: 'The travel assistant behind `/v1/ai/ask` in AzTourism Guide, and structured Turkish summaries of PDF files.',
      az: 'AzTourism Guide-dakı `/v1/ai/ask` səyahət köməkçisi və PDF fayllarının strukturlaşdırılmış türkcə xülasəsi.',
    },
    sources: ['projects/aztourism-guide', 'projects/gemini-pdf-summarizer'],
  },
  {
    slug: 'prompt-engineering',
    name: { en: 'Prompt Engineering', az: 'Prompt mühəndisliyi' },
    icon: 'message',
    via: { en: 'Google AI Essentials / Holberton', az: 'Google AI Essentials / Holberton' },
    summary: {
      en: 'Practiced through Google AI Essentials and applied to real tasks in the Holberton GenAI program.',
      az: 'Google AI Essentials ilə öyrənilib, Holberton GenAI proqramında real tapşırıqlarda tətbiq olunub.',
    },
    sources: [
      'certifications/google-ai-essentials',
      'certifications/holberton-genai',
      'experience/holberton-genai',
      'courses/ai-brainstorming-planning',
      'courses/ai-writing-communicating',
    ],
  },
  {
    slug: 'neural-networks-deep-learning',
    name: { en: 'Neural Networks & Deep Learning', az: 'Neyron şəbəkələr və dərin öyrənmə' },
    icon: 'brain',
    via: { en: 'DeepLearning.AI', az: 'DeepLearning.AI' },
    summary: {
      en: 'Certified by DeepLearning.AI in the course taught by Andrew Ng.',
      az: 'Andrew Ng-nin tədris etdiyi kurs üzrə DeepLearning.AI sertifikatı ilə təsdiqlənib.',
    },
    sources: ['certifications/neural-networks-deep-learning', 'courses/machine-learning-onramp'],
  },
  {
    slug: 'python',
    name: { en: 'Python', az: 'Python' },
    icon: 'python',
    via: { en: 'TYZA / Gemini Summarizer / Holberton', az: 'TYZA / Gemini xülasəsi / Holberton' },
    summary: {
      en: 'Used for the Gemini PDF summarizer and for automation at Holberton, with a course certificate from Türkiye Yapay Zeka Akademisi.',
      az: 'Gemini PDF xülasəsi alətində və Holberton-da avtomatlaşdırmada istifadə olunub. Türkiye Yapay Zeka Akademisinin kurs sertifikatı var.',
    },
    sources: ['projects/gemini-pdf-summarizer', 'courses/python-for-ai', 'experience/holberton-genai'],
  },
  {
    slug: 'postgresql-plpgsql',
    name: { en: 'PostgreSQL & PL/pgSQL', az: 'PostgreSQL və PL/pgSQL' },
    icon: 'database',
    via: { en: 'CodeClash & AzTourism Guide', az: 'CodeClash və AzTourism Guide' },
    summary: {
      en: 'A 3NF schema with triggers, views and constraints for CodeClash, and the database behind AzTourism Guide.',
      az: 'CodeClash üçün trigger, görünüş və məhdudiyyətləri olan 3NF sxemi və AzTourism Guide-ın verilənlər bazası.',
    },
    sources: ['projects/codeclash-database', 'projects/aztourism-guide', 'projects/vbis-chapter3-sql'],
  },
  {
    slug: 'nodejs-express',
    name: { en: 'Node.js & Express', az: 'Node.js və Express' },
    icon: 'server',
    via: { en: 'AzTourism Guide Backend', az: 'AzTourism Guide backend-i' },
    summary: {
      en: 'The REST API that serves AzTourism Guide.',
      az: 'AzTourism Guide-a xidmət edən REST API.',
    },
    sources: ['projects/aztourism-guide'],
  },
  {
    slug: 'supabase',
    name: { en: 'Supabase', az: 'Supabase' },
    icon: 'layers',
    via: { en: 'AzTourism Guide Backend', az: 'AzTourism Guide backend-i' },
    summary: {
      en: 'Hosted PostgreSQL for AzTourism Guide, reached from the Express backend.',
      az: 'AzTourism Guide üçün Express backend-inin qoşulduğu PostgreSQL xidməti.',
    },
    sources: ['projects/aztourism-guide'],
  },
  {
    slug: 'javascript',
    name: { en: 'JavaScript', az: 'JavaScript' },
    icon: 'braces',
    via: { en: 'AzTourism Guide', az: 'AzTourism Guide' },
    summary: {
      en: 'The main language of AzTourism Guide.',
      az: 'AzTourism Guide-ın əsas proqramlaşdırma dili.',
    },
    sources: ['projects/aztourism-guide'],
  },
  {
    slug: 'data-science',
    name: { en: 'Data Science', az: 'Verilənlər elmi' },
    icon: 'chart',
    via: { en: 'Türkiye Yapay Zeka Akademisi', az: 'Türkiye Yapay Zeka Akademisi' },
    summary: {
      en: 'Course certificate from Türkiye Yapay Zeka Akademisi.',
      az: 'Türkiye Yapay Zeka Akademisinin kurs sertifikatı.',
    },
    sources: ['courses/data-science', 'courses/matlab-onramp', 'courses/machine-learning-onramp'],
  },
  {
    slug: 'data-structures-algorithms',
    name: { en: 'Data Structures & Algorithms', az: 'Verilənlərin strukturu və alqoritmlər' },
    icon: 'binary',
    via: { en: 'Karabakh University, 86/B', az: 'Qarabağ Universiteti, 86/B' },
    summary: {
      en: 'Studied at Karabakh University with a final grade of 86/B, and put to work in competition rounds.',
      az: 'Qarabağ Universitetində 86/B yekun qiyməti ilə öyrənilib və yarış mərhələlərində tətbiq olunub.',
    },
    sources: ['transcript/data-structures', 'transcript/programming', 'experience/wrc-2025'],
  },
  {
    slug: 'telegram-bots-automation',
    name: { en: 'Telegram Bots & Automation', az: 'Telegram botları və avtomatlaşdırma' },
    icon: 'send',
    via: { en: 'Holberton GenAI', az: 'Holberton GenAI' },
    summary: {
      en: 'Bots for practical tasks and API integrations, built and deployed during the Holberton GenAI program.',
      az: 'Holberton GenAI proqramında praktik tapşırıqlar və API inteqrasiyaları üçün hazırlanıb işə salınan botlar.',
    },
    sources: ['experience/holberton-genai', 'certifications/holberton-genai'],
  },
  {
    slug: 'autocad-3d-design',
    name: { en: 'AutoCAD & 3D Design', az: 'AutoCAD və 3D dizayn' },
    icon: 'ruler',
    via: { en: 'Karabakh University / Holberton GenAI', az: 'Qarabağ Universiteti / Holberton GenAI' },
    summary: {
      en: 'Engineering drawing in AutoCAD, and 3D design workflows sped up with generative AI tools.',
      az: 'AutoCAD-da mühəndis qrafikası və generativ süni intellektlə sürətləndirilmiş 3D dizayn prosesləri.',
    },
    sources: ['experience/holberton-genai', 'experience/wrc-2025', 'certifications/holberton-genai'],
  },
  {
    slug: 'proteus-electronics',
    name: { en: 'Proteus & Electronics', az: 'Proteus və elektronika' },
    icon: 'zap',
    via: {
      en: 'Karabakh University, Electrotechnics 87/B',
      az: 'Qarabağ Universiteti, Elektrotexnika 87/B',
    },
    summary: {
      en: 'Circuit design and simulation in Proteus, backed by an 87/B in Electrotechnics.',
      az: 'Proteus-da sxemlərin qurulması və simulyasiyası, Elektrotexnikadan 87/B qiyməti.',
    },
    sources: ['transcript/electrotechnics', 'experience/wrc-2025'],
  },
  {
    slug: 'mechatronics-robotics',
    name: { en: 'Mechatronics & Robotics', az: 'Mexatronika və robototexnika' },
    icon: 'bot',
    via: {
      en: 'Karabakh University / WRC 2025 Finalist',
      az: 'Qarabağ Universiteti / WRC 2025 finalçısı',
    },
    summary: {
      en: 'My degree at Karabakh University, tested at the World Robot Championship 2025 with autonomous robot components.',
      az: 'Qarabağ Universitetindəki ixtisasım. World Robot Championship 2025-də avtonom robot hissələri ilə sınaqdan keçib.',
    },
    sources: ['honors/wrc-2025', 'experience/wrc-2025', 'transcript/overall', 'courses/matlab-onramp'],
  },
  {
    slug: 'it-essentials-hardware',
    name: { en: 'IT Essentials & Hardware', az: 'İT əsasları və aparat təminatı' },
    icon: 'cpu',
    via: { en: 'Cisco Networking Academy', az: 'Cisco Networking Academy' },
    summary: {
      en: 'Certified through the Cisco Networking Academy program, with hands-on broadcast support at the 3rd CIS Games.',
      az: 'Cisco Networking Academy proqramı üzrə sertifikatla təsdiqlənib, III MDB Oyunlarında yayım dəstəyi zamanı praktikada tətbiq olunub.',
    },
    sources: ['certifications/it-essentials', 'experience/cis-games-2025', 'transcript/ict'],
  },
  {
    slug: 'project-management-leadership',
    name: { en: 'Project Management & Leadership', az: 'Layihə idarəetməsi və liderlik' },
    icon: 'flag',
    via: { en: 'RİİB / Team Projects', az: 'RİİB / komanda layihələri' },
    summary: {
      en: 'Community and youth programs at RİİB, event coordination at the CIS Games, and team software projects.',
      az: 'RİİB-də icma və gənclər proqramları, MDB Oyunlarında tədbir koordinasiyası və komanda layihələri.',
    },
    sources: [
      'experience/riib',
      'experience/cis-games-2025',
      'projects/aztourism-guide',
      'honors/develup-appreciation',
    ],
  },
  {
    slug: 'critical-thinking-teamwork',
    name: { en: 'Critical Thinking & Teamwork', az: 'Tənqidi düşüncə və komanda işi' },
    icon: 'puzzle',
    via: { en: 'WRC 2025 / 3rd CIS Games', az: 'WRC 2025 / III MDB Oyunları' },
    summary: {
      en: 'Solving problems with a multidisciplinary team in competition rounds and during live broadcasts.',
      az: 'Yarış mərhələlərində və canlı yayımlar zamanı müxtəlif sahələrdən olan komanda ilə problemlərin həlli.',
    },
    sources: ['experience/wrc-2025', 'experience/cis-games-2025', 'honors/cis-games-2025'],
  },
]
