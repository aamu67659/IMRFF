import boardroom from '../assets/news-boardroom.jpg'
import papers from '../assets/news-papers.jpg'

export type NewsItem = {
  id: string
  image: string | null
  date: string
  title: string
  summary: string
}

/** Pages 2 and 3 are placeholders until their real stories are supplied. */
const placeholderPage = (page: number): NewsItem[] =>
  [1, 2, 3, 4].map((n) => ({
    id: `page-${page}-${n}`,
    image: null,
    date: '[Date]',
    title: '[News title]',
    summary: '[News summary]',
  }))

export const newsPages: NewsItem[][] = [
  [
    {
      id: 'december-investments',
      image: papers,
      date: 'December 18, 2026',
      title: 'IMRF Investments News',
      summary: 'Information from the December 2026 meeting.',
    },
    {
      id: 'november-board-meeting',
      image: boardroom,
      date: 'December 7, 2026',
      title: 'Highlights of the November 2026 Board Meeting',
      summary:
        'Board honors Executive Trustee Gwen Henry, approves 2027 rates, and reviews experience study results and approves updated actuarial assumptions.',
    },
    {
      id: 'november-investments',
      image: papers,
      date: 'November 20, 2026',
      title: 'IMRF Investments News',
      summary: 'Information from the November 2026 meeting.',
    },
    {
      id: 'update-your-information',
      image: papers,
      date: 'November 20, 2026',
      title: 'Update Your Information',
      summary: 'It is important to remember to update your information if there are changes.',
    },
  ],
  placeholderPage(2),
  placeholderPage(3),
]
