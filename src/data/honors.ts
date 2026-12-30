import type { Localized, Pictured } from './types'

/**
 * `image` is optional. Leave it out and the card draws an emblem instead.
 * To add the WRC 2025 picture later, put the file in public/images/certificates/ and
 * add one line to that entry:
 *
 *   image: '/images/certificates/wrc-2025.jpg',
 */
export interface Honor extends Pictured {
  slug: string
  title: Localized
  issuer: Localized
  badge: string
  period: Localized
  summary: Localized
  signedBy?: Localized
  /** Skill slugs from skills.ts. */
  skills: string[]
  /** Text drawn on the emblem when there is no image. */
  emblem?: { top: string; bottom: Localized }
}

const file = (name: string, ratio: number) => ({
  image: `/images/certificates/${name}.webp`,
  thumb: `/images/certificates/${name}-800.webp`,
  ratio,
})

export const honors: Honor[] = [
  {
    slug: 'wrc-2025',
    title: {
      en: 'World Robot Championship (WRC) 2025 — Finalist',
      az: 'World Robot Championship (WRC) 2025 — finalçı',
    },
    issuer: { en: 'World Robot Championship', az: 'World Robot Championship' },
    badge: 'WR',
    period: { en: '2025', az: '2025' },
    summary: {
      en: 'Reached the final with a multidisciplinary team, designing and programming autonomous robot components for mechanical challenges set against the clock.',
      az: 'Müxtəlif sahələrdən olan komanda ilə finala çıxdım: məhdud vaxtda həll olunmalı mexaniki tapşırıqlar üçün avtonom robot hissələrini layihələndirib proqramlaşdırdım.',
    },
    skills: ['mechatronics-robotics', 'critical-thinking-teamwork', 'proteus-electronics', 'autocad-3d-design'],
    emblem: { top: 'WRC 2025', bottom: { en: 'Finalist', az: 'Finalçı' } },
  },
  {
    slug: 'cis-games-2025',
    title: {
      en: '3rd CIS Games Azerbaijan 2025 — Certificate of Appreciation',
      az: 'III MDB Oyunları, Azərbaycan 2025 — təşəkkürnamə',
    },
    issuer: {
      en: 'Ministry of Youth and Sport of the Republic of Azerbaijan & Baku City Circuit',
      az: 'Azərbaycan Respublikası Gənclər və İdman Nazirliyi və Bakı Şəhər Halqası',
    },
    badge: 'AZ',
    period: { en: 'Sep\u00a028 – Oct\u00a08, 2025', az: '28\u00a0sentyabr – 8\u00a0oktyabr 2025' },
    summary: {
      en: 'In recognition of excellent efforts during the 3rd CIS Games Azerbaijan 2025.',
      az: 'III MDB Oyunları, Azərbaycan 2025 zamanı göstərilən yüksək səylərə görə.',
    },
    signedBy: {
      en: 'Farid Gayibov, Minister of Youth and Sport',
      az: 'Fərid Qayıbov, gənclər və idman naziri',
    },
    skills: ['it-essentials-hardware', 'critical-thinking-teamwork', 'project-management-leadership'],
    ...file('cis-games-2025', 1.415),
  },
  {
    slug: 'ai-science-forum-2026',
    title: {
      en: 'AI & Science Forum 2026 — Certificate of Participation',
      az: 'AI & Science Forum 2026 — iştirak sertifikatı',
    },
    issuer: {
      en: 'Khazar University, AEIK Initiative, “BIR” Volunteer Students Cooperation Public Union & Science and Innovation Program',
      az: 'Xəzər Universiteti, AEİK təşəbbüsü, “Bir Könüllü” Tələbələrin Əməkdaşlığı İctimai Birliyi, Elm və İnnovasiya Proqramı',
    },
    badge: 'SF',
    period: { en: 'Jun 22–23, 2026', az: '22–23 iyun 2026' },
    summary: {
      en: 'Took part in the two-day forum on artificial intelligence and science, held with the support of Khazar University.',
      az: 'Xəzər Universitetinin dəstəyi ilə keçirilən, süni intellekt və elmə həsr olunmuş ikigünlük forumda iştirak etmişəm.',
    },
    signedBy: { en: 'Nemet Rzayev, Javid Guluyev', az: 'Nemət Rzayev, Cavid Quluyev' },
    skills: ['generative-ai-llms'],
    ...file('ai-science-forum-2026', 1.415),
  },
  {
    slug: 'develup-appreciation',
    title: {
      en: 'DevelUp / Təkamül Akademiya — Certificate of Appreciation',
      az: 'DevelUp / Təkamül Akademiya — təşəkkürnamə',
    },
    issuer: { en: 'DevelUp / Təkamül Akademiya', az: 'DevelUp / Təkamül Akademiya' },
    badge: 'DU',
    period: { en: 'Apr 27, 2025', az: '27 aprel 2025' },
    summary: {
      en: 'For taking part in the training “Manipulyasiya Texnikaları və İdarəetmə” (Manipulation Techniques and Management).',
      az: '“Manipulyasiya Texnikaları və İdarəetmə” təlimində iştiraka görə.',
    },
    signedBy: {
      en: 'Sübhan Bəylərzadə, Cavad Məmmədli, Orxan Şahbaz',
      az: 'Sübhan Bəylərzadə, Cavad Məmmədli, Orxan Şahbaz',
    },
    skills: ['project-management-leadership'],
    ...file('develup-appreciation', 1.415),
  },
]
