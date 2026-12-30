import type { Localized } from './types'

/** Selected results from the Karabakh University transcript issued on 8 July 2026. */
export interface TranscriptRow {
  id: string
  subject: Localized
  score: number
  letter: 'A' | 'B' | 'C' | 'D' | 'E'
}

export const transcript: TranscriptRow[] = [
  {
    id: 'ict',
    subject: {
      en: 'ICT',
      az: 'İnformasiya kommunikasiya texnologiyaları',
    },
    score: 100,
    letter: 'A',
  },
  {
    id: 'programming',
    subject: { en: 'Fundamentals of Programming', az: 'Proqramlaşdırmanın əsasları' },
    score: 91,
    letter: 'A',
  },
  {
    id: 'electrotechnics',
    subject: { en: 'Electrotechnics', az: 'Elektrotexnika' },
    score: 87,
    letter: 'B',
  },
  {
    id: 'data-structures',
    subject: { en: 'Data Structures & Algorithms', az: 'Verilənlərin strukturu və alqoritmlər' },
    score: 86,
    letter: 'B',
  },
  {
    id: 'teaching-practice',
    subject: { en: 'Teaching Practice', az: 'Tədris təcrübəsi' },
    score: 85,
    letter: 'B',
  },
  {
    id: 'applied-math',
    subject: { en: 'Applied Math', az: 'Tətbiqi riyaziyyat' },
    score: 84,
    letter: 'B',
  },
  {
    id: 'materials-science',
    subject: { en: 'Materials Science', az: 'Materialşünaslıq' },
    score: 83,
    letter: 'B',
  },
]

export const gpa = {
  overall: { label: { en: 'Overall GPA', az: 'Ümumi ÜOMG' } satisfies Localized, value: 77.75 },
  year: {
    label: { en: '2025–2026 Year GPA', az: '2025–2026 tədris ili ÜOMG' } satisfies Localized,
    value: 81.7,
  },
}
