import React from 'react'

import { Footer } from '../shared/components/Footer'
import { Header } from '../shared/components/Header'
import { HeroCarousel } from './components/HeroCarousel'
import { QuickLinks } from './components/QuickLinks'
import { RecentNews } from './components/RecentNews'
import { Webinars } from './components/Webinars'

type Props = Partial<typeof args> & {
  onMemberLogin?: (event: React.MouseEvent<HTMLAnchorElement>) => void
  onEmployerAccess?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

export default function Home(props: Props) {
  const { startSlide, autoplay, secondsPerSlide, onMemberLogin, onEmployerAccess } = { ...args, ...props }
  return (
    <div className="flex min-h-screen flex-col bg-band font-sans text-navy antialiased">
      <Header onMemberLogin={onMemberLogin} onEmployerAccess={onEmployerAccess} />
      <main className="flex-1">
        <HeroCarousel
          key={`${startSlide}-${autoplay}`}
          startSlide={startSlide}
          autoplay={autoplay}
          secondsPerSlide={secondsPerSlide}
        />
        <div className="site-container flex flex-col gap-14 py-14 xl:gap-[81px] xl:py-[81px]">
          <QuickLinks />
          <Webinars />
          <RecentNews />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export const args = {
  startSlide: 5,
  autoplay: false,
  secondsPerSlide: 10,
}

export const argTypes = {
  startSlide: { control: 'select', options: [1, 2, 3, 4, 5] },
  autoplay: { control: 'boolean' },
  secondsPerSlide: { control: 'range', min: 4, max: 20, step: 1 },
}
