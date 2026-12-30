import type { Lang, Localized } from './types'

const email = 'esadullayevbagir2007@gmail.com'

export const profile = {
  name: { en: 'Baghir Asadullayev', az: 'Bağır Əsədullayev' } satisfies Localized,
  /** The hero title is set on two lines on phones, so first and last name are kept apart. */
  nameParts: {
    en: ['Baghir', 'Asadullayev'],
    az: ['Bağır', 'Əsədullayev'],
  } satisfies Record<Lang, [string, string]>,
  /** Letters drawn in dots across the bottom of the page. */
  wordmark: ['BAGHIR', 'ASADULLAYEV'],
  monogram: 'BA',

  tagline: {
    en: 'Mechatronics & Robotics Engineering | Generative AI, Backend & Automation',
    az: 'Mexatronika və Robototexnika Mühəndisliyi | Generativ AI, Backend və Avtomatlaşdırma',
  } satisfies Localized,

  availability: { en: 'Open to opportunities', az: 'Yeni imkanlara açıq' } satisfies Localized,

  bio: {
    short: {
      en: 'Mechatronics and Robotics Engineering student at Karabakh University building practical Generative AI applications, backend/database architectures, and automated tools.',
      az: 'Qarabağ Universitetində Mexatronika və Robototexnika Mühəndisliyi ixtisası üzrə təhsil alıram. Praktik generativ süni intellekt tətbiqləri, backend və verilənlər bazası arxitekturaları, avtomatlaşdırılmış alətlər hazırlayıram.',
    } satisfies Localized,
    full: {
      en: 'I bridge hardware engineering foundations (AutoCAD, Proteus, electronics, autonomous robotics) with modern AI and software development—building LLM-powered document pipelines with Google Gemini API, Node.js/Supabase backends, normalized PostgreSQL/PLpgSQL schemas, Telegram automation bots, and AI-accelerated 3D design workflows. Holberton School Baku GenAI graduate, World Robot Championship (WRC) 2025 Finalist, and IT & Broadcast volunteer at the 3rd CIS Games Azerbaijan 2025.',
      az: 'Mühəndisliyin aparat tərəfini (AutoCAD, Proteus, elektronika, avtonom robototexnika) müasir süni intellekt və proqramlaşdırma ilə birləşdirirəm: Google Gemini API ilə LLM əsaslı sənəd emalı, Node.js/Supabase backend-ləri, normallaşdırılmış PostgreSQL/PLpgSQL sxemləri, Telegram avtomatlaşdırma botları və süni intellektlə sürətləndirilmiş 3D dizayn prosesləri qururam. Holberton School Baku-nun GenAI proqramının məzunu və World Robot Championship (WRC) 2025-in finalçısıyam. Azərbaycanda keçirilən III MDB Oyunları 2025-də İT və yayım könüllüsü olmuşam.',
    } satisfies Localized,
  },

  /** The bordered table under the bio. */
  facts: [
    {
      label: { en: 'Education', az: 'Təhsil' },
      value: {
        en: 'B.Sc. Mechatronics & Robotics Engineering, Karabakh University',
        az: 'Mexatronika və Robototexnika Mühəndisliyi üzrə bakalavr, Qarabağ Universiteti',
      },
      details: [
        { en: '2024–Present', az: '2024 – hazırda' },
        { en: 'GPA 77.75/100', az: 'ÜOMG 77,75/100' },
        { en: '2025–2026 Year GPA 81.70/100', az: '2025–2026 tədris ili ÜOMG 81,70/100' },
      ],
    },
    {
      label: { en: 'AI Program', az: 'Süni intellekt proqramı' },
      value: { en: 'Holberton School Baku, GenAI', az: 'Holberton School Baku, GenAI' },
      details: [{ en: 'Completed May 2026', az: 'May 2026-da tamamlanıb' }],
    },
    {
      label: { en: 'Languages', az: 'Dillər' },
      value: {
        en: 'Azerbaijani (Native), Turkish (C1), English (B2)',
        az: 'Azərbaycan dili (ana dili), türk dili (C1), ingilis dili (B2)',
      },
      details: [],
    },
    {
      label: { en: 'Location', az: 'Məkan' },
      value: { en: 'Azerbaijan (Khankendi / Baku)', az: 'Azərbaycan (Xankəndi / Bakı)' },
      details: [],
    },
  ] satisfies { label: Localized; value: Localized; details: Localized[] }[],

  contact: {
    email,
    mailto: `mailto:${email}`,
    cvMailto: `mailto:${email}?subject=CV%20Request%20%E2%80%94%20Baghir%20Asadullayev`,
    phone: '+994 70 664 15 35',
    phoneHref: 'tel:+994706641535',
    github: 'https://github.com/bagir10',
    githubUser: 'bagir10',
    githubRepos: 'https://github.com/bagir10?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/baghir-asadullayev-521377261',
  },

  /**
   * Portrait layers. The hero shows `cutout` over `aura`. If the cutout is missing it
   * falls back to `photo`, and if that is missing too, to a drawn monogram tile.
   */
  portrait: {
    cutout: '/images/profile-cutout.webp',
    aura: '/images/profile-aura.svg',
    photo: '/images/profile.jpg',
    alt: { en: 'Portrait of Baghir Asadullayev', az: 'Bağır Əsədullayevin portreti' } satisfies Localized,
  },

  /** Read by search engines (JSON-LD in the page head). */
  seo: {
    title: {
      en: 'Baghir Asadullayev | Mechatronics, Generative AI & Backend',
      az: 'Bağır Əsədullayev | Mexatronika, Generativ AI və Backend',
    } satisfies Localized,
    description: {
      en: 'Mechatronics and Robotics Engineering student at Karabakh University building Generative AI applications, backend and database architectures, and automated tools.',
      az: 'Qarabağ Universitetinin Mexatronika və Robototexnika Mühəndisliyi tələbəsi: generativ süni intellekt tətbiqləri, backend və verilənlər bazası arxitekturaları, avtomatlaşdırılmış alətlər.',
    } satisfies Localized,
  },
}
