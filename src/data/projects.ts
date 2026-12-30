import type { ExternalLink, Localized, Pictured } from './types'

export interface Project extends Pictured {
  slug: string
  /** Repository name on GitHub. */
  repo: string
  title: Localized
  /** Featured projects are shown in the moving row; the rest only in the repository list. */
  featured: boolean
  commits: number
  /** Main language, as reported by GitHub. */
  language: string
  role?: Localized
  context?: Localized
  summary: Localized
  /** Full breakdown for the detail window. `code` marks identifiers. */
  highlights: Localized[]
  stack: string[]
  links: ExternalLink[]
  /** Skill slugs from skills.ts. */
  skills: string[]
  /** Drawn cover from src/artwork. Set `image` to use a screenshot instead. */
  art: 'aztourism' | 'codeclash' | 'gemini' | 'sql'
}

const github = { en: 'GitHub', az: 'GitHub' }

export const projects: Project[] = [
  {
    slug: 'aztourism-guide',
    repo: 'AzTourismGuided',
    title: { en: 'AzTourism Guide', az: 'AzTourism Guide' },
    featured: true,
    commits: 26,
    language: 'JavaScript',
    role: {
      en: 'Backend & AI Integration Contributor',
      az: 'Backend və süni intellekt inteqrasiyası üzrə iştirakçı',
    },
    context: { en: 'Team project', az: 'Komanda layihəsi' },
    summary: {
      en: 'Trilingual (AZ / EN / RU) tourism platform covering Shusha, Khankendi, and 33 districts of Azerbaijan, with 170+ mapped places.',
      az: 'Şuşa, Xankəndi və Azərbaycanın 33 rayonunu əhatə edən üçdilli (AZ / EN / RU) turizm platforması: xəritədə 170-dən çox məkan.',
    },
    highlights: [
      {
        en: 'Node.js/Express + Supabase/PostgreSQL backend',
        az: 'Node.js/Express və Supabase/PostgreSQL üzərində backend',
      },
      {
        en: 'Google Gemini API AI assistant (`/v1/ai/ask`) and hourly itinerary planner',
        az: 'Google Gemini API əsaslı süni intellekt köməkçisi (`/v1/ai/ask`) və saatbasaat marşrut planlayıcısı',
      },
      {
        en: 'Multi-company custom trip routing',
        az: 'Fərdi səyahət sorğularının bir neçə tur şirkətinə yönləndirilməsi',
      },
      { en: 'Booking and subscription flows', az: 'Rezervasiya və abunə prosesləri' },
      { en: 'Gamified GPS check-ins and coins', az: 'Oyunlaşdırılmış GPS check-in və coin sistemi' },
      { en: 'Admin and Business panels', az: 'Admin və biznes panelləri' },
      { en: 'PWA offline support', az: 'PWA oflayn dəstəyi' },
    ],
    stack: [
      'JavaScript',
      'Node.js',
      'Express',
      'Supabase',
      'PostgreSQL',
      'PL/pgSQL',
      'Google Gemini API',
      'Google Maps API',
    ],
    links: [
      { label: github, href: 'https://github.com/bagir10/AzTourismGuided' },
      {
        label: { en: 'Live demo', az: 'Canlı demo' },
        href: 'https://hesenliseide774-coder.github.io/my-project-Turizm/',
      },
      {
        // /v1 has no page of its own (it answers 404), so the link opens the health check under it.
        label: { en: 'Live API', az: 'Canlı API' },
        href: 'https://aztourismguide.onrender.com/v1/health',
        text: 'https://aztourismguide.onrender.com/v1',
        note: {
          en: 'The server sleeps when idle, so the first request can take up to a minute.',
          az: 'Server istifadə olunmayanda yuxu rejiminə keçir, ona görə ilk sorğu bir dəqiqəyə qədər çəkə bilər.',
        },
      },
    ],
    skills: ['nodejs-express', 'supabase', 'postgresql-plpgsql', 'google-gemini-api', 'javascript'],
    art: 'aztourism',
  },
  {
    slug: 'codeclash-database',
    repo: 'CodeClash-VBIS-Milestone3',
    title: {
      en: 'CodeClash — Database Architecture',
      az: 'CodeClash — verilənlər bazası arxitekturası',
    },
    featured: true,
    commits: 5,
    language: 'PLpgSQL',
    context: {
      en: 'Karabakh University, Database Management Systems, team of two',
      az: 'Qarabağ Universiteti, Verilənlər Bazasının İdarəetmə Sistemləri, iki nəfərlik komanda',
    },
    summary: {
      en: 'Physical 3NF PostgreSQL database for CodeClash, a 1v1 real-time algorithmic code-golf duel platform where developers solve problems using the fewest characters.',
      az: 'CodeClash üçün 3NF PostgreSQL verilənlər bazasının fiziki reallaşdırılması. CodeClash proqramçıların real vaxtda təkbətək (1v1) yarışıb alqoritmik məsələni ən az simvolla həll etdiyi platformadır.',
    },
    highlights: [
      {
        en: 'Isolated `codeclash` schema: `users`, `questions`, `matches`, `submissions`, `leaderboard`',
        az: 'Ayrıca `codeclash` sxemi: `users`, `questions`, `matches`, `submissions`, `leaderboard`',
      },
      {
        en: '`JSONB` storage for automated test cases',
        az: 'Avtomatik testlərin `JSONB` formatında saxlanması',
      },
      {
        en: 'PL/pgSQL trigger `trg_before_insert_submission` that calculates `char_count` automatically',
        az: '`char_count` dəyərini avtomatik hesablayan PL/pgSQL triggeri `trg_before_insert_submission`',
      },
      {
        en: 'Reporting views `vw_leaderboard_details` and `vw_match_overview`',
        az: 'Hesabat görünüşləri `vw_leaderboard_details` və `vw_match_overview`',
      },
      {
        en: 'Strict `CHECK` / `UNIQUE` / `FK` validation suites',
        az: 'Ciddi `CHECK` / `UNIQUE` / `FK` yoxlama dəstləri',
      },
    ],
    stack: ['PostgreSQL', 'PL/pgSQL', 'SQL', '3NF Modeling', 'pgAdmin 4'],
    links: [{ label: github, href: 'https://github.com/bagir10/CodeClash-VBIS-Milestone3' }],
    skills: ['postgresql-plpgsql', 'data-structures-algorithms'],
    art: 'codeclash',
  },
  {
    slug: 'gemini-pdf-summarizer',
    repo: 'Gemini_belge_ozetleme',
    title: {
      en: 'Gemini PDF Document Summarizer',
      az: 'Gemini ilə PDF sənədlərinin xülasəsi',
    },
    featured: true,
    commits: 3,
    language: 'Python',
    summary: {
      en: 'Python AI document-processing tool that extracts text from PDF files and produces clean, structured Turkish summaries powered by the Google Gemini API.',
      az: 'PDF fayllarından mətni çıxarıb Google Gemini API ilə aydın, strukturlaşdırılmış türkcə xülasə hazırlayan Python aləti.',
    },
    highlights: [
      {
        en: 'Text extraction with `pypdf`, including `PdfReadError` handling',
        az: '`pypdf` ilə mətnin çıxarılması və `PdfReadError` xətalarının idarə olunması',
      },
      {
        en: 'Structured summaries through the `google-genai` client: purpose, key points, decisions, points to watch',
        az: '`google-genai` ilə strukturlaşdırılmış xülasə: məqsəd, əsas maddələr, qərarlar, diqqət tələb edən məqamlar',
      },
      {
        en: 'Token usage and estimated cost printed after each run',
        az: 'Hər işə salınmadan sonra token sərfiyyatı və təxmini xərc göstərilir',
      },
      {
        en: '`.env` configuration via `python-dotenv` for the API key and model name',
        az: 'API açarı və model adı üçün `python-dotenv` ilə `.env` konfiqurasiyası',
      },
    ],
    stack: ['Python', 'Google Gemini API', 'pypdf', 'python-dotenv'],
    links: [{ label: github, href: 'https://github.com/bagir10/Gemini_belge_ozetleme' }],
    skills: ['python', 'google-gemini-api', 'generative-ai-llms'],
    art: 'gemini',
  },
  {
    slug: 'vbis-chapter3-sql',
    repo: 'VBIS-Chapter3-SQL',
    title: { en: 'VBIS-Chapter3-SQL', az: 'VBIS-Chapter3-SQL' },
    featured: false,
    commits: 29,
    language: 'SQL',
    summary: {
      en: 'SQL database practice queries and relational exercises for Karabakh University (Group MRM24).',
      az: 'Qarabağ Universiteti (MRM24 qrupu) üçün SQL praktik sorğuları və relyasiya tapşırıqları.',
    },
    highlights: [
      {
        en: 'Mandatory exercises: 3.11 (a–d), 3.15 (a–c), 3.24, 3.25',
        az: 'Məcburi tapşırıqlar: 3.11 (a–d), 3.15 (a–c), 3.24, 3.25',
      },
      {
        en: 'Additional exercises: 3.26, 3.27, 3.28, 3.31, 3.32, 3.33, 3.34, 3.35',
        az: 'Əlavə tapşırıqlar: 3.26, 3.27, 3.28, 3.31, 3.32, 3.33, 3.34, 3.35',
      },
      {
        en: 'Written explanation of the queries and the challenges behind them',
        az: 'Sorğuların və qarşıya çıxan çətinliklərin yazılı izahı',
      },
    ],
    stack: ['SQL'],
    links: [{ label: github, href: 'https://github.com/bagir10/VBIS-Chapter3-SQL' }],
    skills: ['postgresql-plpgsql'],
    art: 'sql',
  },
]
