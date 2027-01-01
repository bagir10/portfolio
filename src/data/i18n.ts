import type { Collection, Localized, SectionId } from './types'

/** Order of the sections; also the order in every navigation menu. */
export const sections: { id: SectionId; label: Localized }[] = [
  { id: 'overview', label: { en: 'Overview', az: 'İcmal' } },
  { id: 'experience', label: { en: 'Experience', az: 'Təcrübə' } },
  { id: 'projects', label: { en: 'Projects', az: 'Layihələr' } },
  { id: 'certifications', label: { en: 'Certifications', az: 'Sertifikatlar' } },
  { id: 'courses', label: { en: 'Courses', az: 'Kurslar' } },
  { id: 'skills', label: { en: 'Skills', az: 'Bacarıqlar' } },
  { id: 'honors', label: { en: 'Honors', az: 'Mükafatlar' } },
  { id: 'github', label: { en: 'GitHub', az: 'GitHub' } },
  { id: 'contact', label: { en: 'Contact', az: 'Əlaqə' } },
]

/** Every fixed piece of interface text. */
export const ui = {
  // navigation
  skipToContent: { en: 'Skip to content', az: 'Məzmuna keç' },
  mainNav: { en: 'Main navigation', az: 'Əsas naviqasiya' },
  dockNav: { en: 'Section navigation', az: 'Bölmələr üzrə naviqasiya' },
  allSections: { en: 'All sections', az: 'Bütün bölmələr' },
  language: { en: 'Language', az: 'Dil' },
  switchToEnglish: { en: 'Switch to English', az: 'İngilis dilinə keç' },
  switchToAzerbaijani: { en: 'Switch to Azerbaijani', az: 'Azərbaycan dilinə keç' },
  sound: { en: 'Interface sounds', az: 'İnterfeys səsləri' },

  // hero
  metricProjects: { en: 'projects & repos', az: 'layihə və repo' },
  metricCertifications: { en: 'certifications', az: 'sertifikat' },
  metricCourses: { en: 'courses', az: 'kurs' },
  metricHonors: { en: 'honors', az: 'mükafat' },
  metricRoles: { en: 'roles', az: 'rol' },
  metricSkills: { en: 'skills', az: 'bacarıq' },
  contactMe: { en: 'Contact me', az: 'Əlaqə saxlayın' },
  readMore: { en: 'Read more', az: 'Davamını oxu' },
  showLess: { en: 'Show less', az: 'Daha az göstər' },

  // section headings
  experienceTitle: { en: 'Experience', az: 'Təcrübə' },
  experienceIntro: {
    en: 'Programs, competitions and volunteer work.',
    az: 'Proqramlar, yarışlar və könüllülük.',
  },
  projectsTitle: { en: 'Projects', az: 'Layihələr' },
  projectsIntro: {
    en: 'Open a project for the full breakdown, stack and links.',
    az: 'Ətraflı təsvir, texnologiyalar və linklər üçün layihəni açın.',
  },
  reposTitle: { en: 'GitHub repositories', az: 'GitHub repoları' },
  reposIntro: { en: 'The code is open to read.', az: 'Kod hamı üçün açıqdır.' },
  certificationsTitle: { en: 'Certifications', az: 'Sertifikatlar' },
  certificationsIntro: {
    en: 'Open a certificate to see the original document.',
    az: 'Sənədin əslini görmək üçün sertifikatı açın.',
  },
  coursesTitle: { en: 'Courses', az: 'Kurslar' },
  coursesIntro: {
    en: 'Google, Türkiye Yapay Zeka Akademisi and MathWorks, each with its certificate.',
    az: 'Google, Türkiye Yapay Zeka Akademisi və MathWorks kursları, hər biri sertifikatı ilə.',
  },
  skillsTitle: { en: 'Skills', az: 'Bacarıqlar' },
  skillsIntro: {
    en: 'Each skill names the course, project, certificate or role behind it.',
    az: 'Hər bacarığın altında onun arxasında duran kurs, layihə, sertifikat və ya rol göstərilib.',
  },
  honorsTitle: { en: 'Honors, forums & appreciation', az: 'Mükafatlar, forumlar və təşəkkürnamələr' },
  githubTitle: { en: 'A year on GitHub', az: 'GitHub-da bir il' },
  contactTitle: { en: 'Write to me', az: 'Mənə yazın' },

  // carousels
  pause: { en: 'Pause', az: 'Dayandır' },
  play: { en: 'Play', az: 'Davam etdir' },
  previous: { en: 'Previous', az: 'Əvvəlki' },
  next: { en: 'Next', az: 'Növbəti' },
  featuredProjects: { en: 'Featured projects', az: 'Seçilmiş layihələr' },

  // labels
  commits: { en: 'commits', az: 'commit' },
  viewDetails: { en: 'View details', az: 'Ətraflı bax' },
  viewCertificate: { en: 'View certificate', az: 'Sertifikata bax' },
  verifyCredential: { en: 'Verify credential', az: 'Sertifikatı yoxla' },
  credentialId: { en: 'Credential ID', az: 'Sertifikat nömrəsi' },
  issuer: { en: 'Issued by', az: 'Verən təşkilat' },
  signedBy: { en: 'Signed by', az: 'İmzalayan' },
  date: { en: 'Date', az: 'Tarix' },
  completed: { en: 'Completed', az: 'Tamamlanıb' },
  role: { en: 'Role', az: 'Rol' },
  context: { en: 'Context', az: 'Kontekst' },
  repository: { en: 'Repository', az: 'Repo' },
  mainLanguage: { en: 'Main language', az: 'Əsas dil' },
  stack: { en: 'Stack', az: 'Texnologiyalar' },
  skillsUsed: { en: 'Skills', az: 'Bacarıqlar' },
  breakdown: { en: 'What it includes', az: 'Nələr daxildir' },
  links: { en: 'Links', az: 'Linklər' },
  courseWord: { en: 'courses completed', az: 'kurs tamamlanıb' },
  coursesInside: { en: 'Courses in the specialization', az: 'İxtisaslaşmaya daxil olan kurslar' },
  whereFrom: { en: 'Where it comes from', az: 'Harada qazanılıb' },
  openImage: { en: 'Open full size', az: 'Tam ölçüdə aç' },

  // transcript
  transcriptTitle: {
    en: 'Academic Transcript Highlights — Karabakh University',
    az: 'Akademik transkriptdən seçilmiş nəticələr — Qarabağ Universiteti',
  },

  // github
  contributions: { en: 'contributions in the last year', az: 'töhfə son bir il ərzində' },
  contributionOne: { en: 'contribution', az: 'töhfə' },
  contributionMany: { en: 'contributions', az: 'töhfə' },
  noContributions: { en: 'No contributions', az: 'Töhfə yoxdur' },
  less: { en: 'Less', az: 'Az' },
  more: { en: 'More', az: 'Çox' },
  githubProfile: { en: 'GitHub profile', az: 'GitHub profili' },
  allRepositories: { en: 'All repositories', az: 'Bütün repolar' },
  busiestDay: { en: 'Busiest day', az: 'Ən fəal gün' },
  liveData: { en: 'Live from GitHub', az: 'GitHub-dan canlı' },
  snapshotData: { en: 'As of', az: 'Məlumatın tarixi:' },
  heatmapLabel: {
    en: 'Contribution calendar for the last 12 months',
    az: 'Son 12 ayın töhfə təqvimi',
  },

  // contact
  writeEmail: { en: 'Write an email', az: 'Email yazın' },
  copyEmail: { en: 'Copy email', az: 'Emaili kopyala' },
  copied: { en: 'Copied!', az: 'Kopyalandı!' },
  call: { en: 'Call', az: 'Zəng et' },
  cvTitle: { en: 'CV', az: 'CV' },
  cvText: {
    en: 'My CV is available on request. Ask for it by email and I will send it.',
    az: 'CV-m sorğu əsasında təqdim olunur. Email yazın, göndərim.',
  },
  cvButton: { en: 'Ask for the CV', az: 'CV istə' },
  footerNav: { en: 'Contact links', az: 'Əlaqə linkləri' },

  // detail windows
  close: { en: 'Close', az: 'Bağla' },
  previousItem: { en: 'Previous', az: 'Əvvəlki' },
  nextItem: { en: 'Next', az: 'Növbəti' },
  opensInNewTab: { en: 'opens in a new tab', az: 'yeni vərəqdə açılır' },
} satisfies Record<string, Localized>

export type UiKey = keyof typeof ui

/** Name of a single item, shown at the top of its detail window. */
export const collectionLabel: Record<Collection, Localized> = {
  projects: { en: 'Project', az: 'Layihə' },
  certifications: { en: 'Certification', az: 'Sertifikat' },
  courses: { en: 'Course', az: 'Kurs' },
  skills: { en: 'Skill', az: 'Bacarıq' },
  honors: { en: 'Honor', az: 'Mükafat' },
}

const months: Record<'en' | 'az', { short: string[]; long: string[] }> = {
  en: {
    short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    long: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  },
  az: {
    short: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'İyn', 'İyl', 'Avq', 'Sen', 'Okt', 'Noy', 'Dek'],
    long: [
      'yanvar',
      'fevral',
      'mart',
      'aprel',
      'may',
      'iyun',
      'iyul',
      'avqust',
      'sentyabr',
      'oktyabr',
      'noyabr',
      'dekabr',
    ],
  },
}

export const monthShort = (month: number, lang: 'en' | 'az') => months[lang].short[month - 1]

/** 2026-07-22 gives "Jul 22, 2026" or "22 iyul 2026"; 2026-05 gives "May 2026" or "may 2026". */
export function formatDate(iso: string, lang: 'en' | 'az'): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (lang === 'en') {
    const name = months.en.short[month - 1]
    return day ? `${name} ${day}, ${year}` : `${name} ${year}`
  }
  const name = months.az.long[month - 1]
  return day ? `${day} ${name} ${year}` : `${name} ${year}`
}

/** 77.75 gives "77.75" or "77,75". */
export function formatDecimal(value: number, lang: 'en' | 'az', digits = 2): string {
  const text = value.toFixed(digits)
  return lang === 'az' ? text.replace('.', ',') : text
}
