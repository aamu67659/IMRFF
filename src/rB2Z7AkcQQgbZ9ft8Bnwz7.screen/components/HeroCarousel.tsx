'use client'

import React, { useEffect, useState } from 'react'

import { slides } from './slides'

type Props = { startSlide: number; autoplay: boolean; secondsPerSlide: number }

export function HeroCarousel({ startSlide, autoplay, secondsPerSlide }: Props) {
  const [index, setIndex] = useState(startSlide - 1)
  const [playing, setPlaying] = useState(autoplay)
  const slide = slides[index]
  const step = (by: number) => setIndex((current) => (current + by + slides.length) % slides.length)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  return (
    <section aria-roledescription="carousel" aria-label="Featured" className="bg-navy text-paper">
      <div className="site-container grid lg:grid-cols-[42.85%_57.15%]">
        <div className="flex min-w-0 flex-col pb-6 pt-7 lg:pb-[30px]">
          <div aria-live={playing ? 'off' : 'polite'}>
            <p className="text-base font-semibold uppercase leading-6">{slide.eyebrow}</p>
            <h1 className="mt-1.5 min-h-[2.4em] max-w-[400px] font-serif text-[44px] leading-[1.2] tracking-[-0.033em] sm:text-[56.5px]">
              {slide.headline}
            </h1>
            <a
              href={slide.href}
              className="mt-3.5 inline-flex min-h-16 max-w-full items-center rounded-md bg-paper px-4 py-3 text-center text-[15px] font-semibold text-navy transition-colors duration-150 ease-out hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper sm:px-6 sm:text-[18px] lg:px-4 lg:text-base xl:px-6 xl:text-[18px]"
            >
              {slide.cta}
            </a>
          </div>

          <div className="mt-3.5 flex h-12 items-center justify-between lg:pr-[41px]">
            <div className="-ml-1 flex">
              {slides.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1} of ${slides.length}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => setIndex(i)}
                  className="group px-1 py-4 focus-visible:outline-2 focus-visible:outline-paper"
                >
                  <span
                    className={`block h-[5px] ${i === index ? 'w-[30px] bg-paper' : 'w-5 bg-mist group-hover:bg-paper'}`}
                  />
                </button>
              ))}
            </div>
            <div className="-mr-2.5 flex gap-[5px] lg:mr-0">
              <ArrowButton label="Previous slide" onClick={() => step(-1)} />
              <ArrowButton label="Next slide" onClick={() => step(1)} flipped />
            </div>
          </div>
        </div>

        <div className="relative -mx-5 aspect-video overflow-hidden md:mx-0 lg:aspect-auto lg:min-h-full">
          {slide.image ? (
            <img
              src={slide.image}
              alt={slide.imageAlt}
              width={1296}
              height={729}
              className="block aspect-video h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-mist p-6 text-center text-xl font-semibold text-navy lg:aspect-video">
              [{slide.imageAlt}]
            </div>
          )}
          <button
            type="button"
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying((value) => !value)}
            className="absolute bottom-[21px] right-[21px] flex size-12 items-center justify-center rounded-full border border-mist bg-paper text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" fill="none" aria-hidden="true">
              <circle
                key={index}
                cx="24"
                cy="24"
                r="21.5"
                pathLength={100}
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="100"
                onAnimationEnd={() => step(1)}
                style={{
                  animation: `slide-progress ${secondsPerSlide}s linear both`,
                  animationPlayState: playing ? 'running' : 'paused',
                }}
              />
            </svg>
            {playing ? (
              <svg viewBox="0 0 10 12" className="h-3 w-2.5" fill="currentColor" aria-hidden="true">
                <path d="M1 0h2.4v12H1zM6.6 0H9v12H6.6z" />
              </svg>
            ) : (
              <svg viewBox="0 0 10 12" className="ml-0.5 h-3 w-2.5" fill="currentColor" aria-hidden="true">
                <path d="M0 0l10 6-10 6z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}

function ArrowButton({ label, onClick, flipped }: { label: string; onClick: () => void; flipped?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-sm transition-colors duration-150 ease-out hover:text-mist focus-visible:outline-2 focus-visible:outline-paper"
    >
      <svg viewBox="0 0 24 20" className={`h-5 w-6 ${flipped ? 'rotate-180' : ''}`} fill="none" aria-hidden="true">
        <path
          d="M23 10H1.5M10 1.5L1.5 10l8.5 8.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
