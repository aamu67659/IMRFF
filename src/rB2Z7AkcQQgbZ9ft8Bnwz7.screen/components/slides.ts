import employerAccess from '../assets/employer-access.jpg'

export type Slide = {
  id: string
  eyebrow: string
  headline: string
  cta: string
  href: string
  image: string | null
  imageAlt: string
}

/** Slides 1 to 4 are placeholders until their real content is supplied. */
const placeholder = (n: number): Slide => ({
  id: `slide-${n}`,
  eyebrow: '[Category]',
  headline: `[Slide ${n} headline]`,
  cta: `[Slide ${n} button]`,
  href: '#placeholder',
  image: null,
  imageAlt: `Slide ${n} image`,
})

export const slides: Slide[] = [
  placeholder(1),
  placeholder(2),
  placeholder(3),
  placeholder(4),
  {
    id: 'employer-access',
    eyebrow: 'Employers',
    headline: 'Helpful how-to resources are…',
    cta: 'Visit the Employer Access Learning Center',
    href: '#learning-center',
    image: employerAccess,
    imageAlt: 'Employer Access logo over rays of green binary code',
  },
]
