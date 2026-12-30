import type { Localized } from './types'

export interface ExperienceEntry {
  slug: string
  role: Localized
  organization: Localized
  period: Localized
  place?: Localized
  points: Localized[]
  /** Pills under each role. `skill` is a slug from skills.ts. */
  skills: { label: Localized; skill: string }[]
}

export const experience: ExperienceEntry[] = [
  {
    slug: 'holberton-genai',
    role: { en: 'GenAI Program Graduate', az: 'GenAI proqramının məzunu' },
    organization: {
      en: 'Holberton School Baku (GenAI Program)',
      az: 'Holberton School Baku (GenAI proqramı)',
    },
    period: { en: 'Completed May 2026', az: 'May 2026 (tamamlanıb)' },
    place: { en: 'Baku', az: 'Bakı' },
    points: [
      {
        en: 'Optimized 3D design workflows and digital asset generation pipelines with Generative AI tools.',
        az: 'Generativ süni intellekt alətləri ilə 3D dizayn proseslərini və rəqəmsal materialların hazırlanmasını optimallaşdırdım.',
      },
      {
        en: 'Developed and deployed automated bots (including Telegram bots) for practical tasks and API integrations.',
        az: 'Praktik tapşırıqlar və API inteqrasiyaları üçün avtomatlaşdırılmış botlar (o cümlədən Telegram botları) hazırlayıb işə saldım.',
      },
      {
        en: 'Applied prompt engineering and LLM integration techniques to solve real-world industrial and digital projects.',
        az: 'Real sənaye və rəqəmsal layihələrdə prompt mühəndisliyi və LLM inteqrasiyası üsullarını tətbiq etdim.',
      },
    ],
    skills: [
      { label: { en: 'Generative AI', az: 'Generativ AI' }, skill: 'generative-ai-llms' },
      { label: { en: 'Prompt Engineering', az: 'Prompt mühəndisliyi' }, skill: 'prompt-engineering' },
      { label: { en: 'Python', az: 'Python' }, skill: 'python' },
      { label: { en: 'Telegram Bots', az: 'Telegram botları' }, skill: 'telegram-bots-automation' },
      { label: { en: '3D Design', az: '3D dizayn' }, skill: 'autocad-3d-design' },
    ],
  },
  {
    slug: 'wrc-2025',
    role: { en: 'Finalist', az: 'Finalçı' },
    organization: {
      en: 'World Robot Championship (WRC) 2025',
      az: 'World Robot Championship (WRC) 2025',
    },
    period: { en: '2025', az: '2025' },
    points: [
      {
        en: 'Designed and programmed autonomous robot components to solve complex mechanical challenges under time constraints.',
        az: 'Məhdud vaxtda mürəkkəb mexaniki tapşırıqları həll edən avtonom robot hissələrini layihələndirib proqramlaşdırdım.',
      },
      {
        en: 'Collaborated with a multidisciplinary team to brainstorm, prototype, and refine engineering solutions.',
        az: 'Müxtəlif sahələrdən olan komanda ilə ideyalar hazırladım, prototiplər qurdum və mühəndis həllərini təkmilləşdirdim.',
      },
      {
        en: 'Demonstrated rapid troubleshooting, critical thinking, and adaptability across high-pressure competition rounds.',
        az: 'Gərgin yarış mərhələlərində nasazlıqları sürətlə aradan qaldırdım, tənqidi düşüncə və çeviklik nümayiş etdirdim.',
      },
    ],
    skills: [
      { label: { en: 'Robotics', az: 'Robototexnika' }, skill: 'mechatronics-robotics' },
      { label: { en: 'Algorithms', az: 'Alqoritmlər' }, skill: 'data-structures-algorithms' },
      { label: { en: 'AutoCAD', az: 'AutoCAD' }, skill: 'autocad-3d-design' },
      { label: { en: 'Proteus', az: 'Proteus' }, skill: 'proteus-electronics' },
      { label: { en: 'Teamwork', az: 'Komanda işi' }, skill: 'critical-thinking-teamwork' },
    ],
  },
  {
    slug: 'cis-games-2025',
    role: { en: 'IT & Broadcast Volunteer', az: 'İT və yayım könüllüsü' },
    organization: {
      en: '3rd CIS Games Azerbaijan 2025',
      az: 'III MDB Oyunları, Azərbaycan 2025',
    },
    period: { en: 'Sep\u00a028 – Oct\u00a08, 2025', az: '28\u00a0sentyabr – 8\u00a0oktyabr 2025' },
    place: { en: 'Azerbaijan', az: 'Azərbaycan' },
    points: [
      {
        en: 'Provided technical support for live broadcasts and ensured smooth operation of audiovisual equipment.',
        az: 'Canlı yayımlara texniki dəstək göstərdim və audiovizual avadanlığın fasiləsiz işləməsini təmin etdim.',
      },
      {
        en: 'Collaborated with operations teams to troubleshoot technical incidents and maintain system stability during large-scale international events.',
        az: 'Genişmiqyaslı beynəlxalq tədbir zamanı əməliyyat komandaları ilə birgə texniki nasazlıqları aradan qaldırdım və sistemin sabit işini qorudum.',
      },
      {
        en: 'Awarded an official Certificate of Appreciation by the Ministry of Youth and Sport of Azerbaijan & Baku City Circuit.',
        az: 'Azərbaycan Respublikası Gənclər və İdman Nazirliyi və Bakı Şəhər Halqası tərəfindən rəsmi təşəkkürnamə ilə təltif olundum.',
      },
    ],
    skills: [
      { label: { en: 'IT Essentials', az: 'İT əsasları' }, skill: 'it-essentials-hardware' },
      { label: { en: 'Troubleshooting', az: 'Nasazlıqların həlli' }, skill: 'it-essentials-hardware' },
      { label: { en: 'Teamwork', az: 'Komanda işi' }, skill: 'critical-thinking-teamwork' },
      { label: { en: 'Event Coordination', az: 'Tədbir koordinasiyası' }, skill: 'project-management-leadership' },
    ],
  },
  {
    slug: 'riib',
    role: { en: 'Volunteer', az: 'Könüllü' },
    organization: {
      en: 'RİİB (Regional Development Public Union)',
      az: 'RİİB (“Regional İnkişaf” İctimai Birliyi)',
    },
    period: { en: '2024 – Present', az: '2024 – hazırda' },
    place: { en: 'Azerbaijan', az: 'Azərbaycan' },
    points: [
      {
        en: 'Assisted in organizing community and youth development programs focused on education and technology.',
        az: 'Təhsil və texnologiyaya yönəlmiş icma və gənclərin inkişafı proqramlarının təşkilinə kömək etdim.',
      },
      {
        en: 'Prepared structured reports and presentations for public engagement initiatives.',
        az: 'İctimai təşəbbüslər üçün strukturlaşdırılmış hesabatlar və təqdimatlar hazırladım.',
      },
    ],
    skills: [
      { label: { en: 'Leadership', az: 'Liderlik' }, skill: 'project-management-leadership' },
      { label: { en: 'Project Management', az: 'Layihə idarəetməsi' }, skill: 'project-management-leadership' },
      { label: { en: 'Time Management', az: 'Vaxtın idarə edilməsi' }, skill: 'project-management-leadership' },
    ],
  },
]
