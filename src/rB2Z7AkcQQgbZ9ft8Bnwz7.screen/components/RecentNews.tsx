'use client'

import React, { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { newsPages } from './news'
import { SectionHeading } from './SectionHeading'

export function RecentNews() {
  const [page, setPage] = useState(0)
  return (
    <section aria-labelledby="recent-news">
      <SectionHeading id="recent-news" title="IMRF Recent News" tint="bg-tint-gold">
        <div className="flex items-center gap-4">
          <span aria-live="polite" className="font-serif text-xl">
            <span className="sr-only">Page </span>
            {page + 1}/{newsPages.length}
          </span>
          <PagerButton label="Previous news" disabled={page === 0} onClick={() => setPage(page - 1)}>
            <ArrowLeft size={27} strokeWidth={1.7} aria-hidden="true" />
          </PagerButton>
          <PagerButton
            label="More news"
            disabled={page === newsPages.length - 1}
            onClick={() => setPage(page + 1)}
          >
            <ArrowRight size={27} strokeWidth={1.7} aria-hidden="true" />
          </PagerButton>
        </div>
      </SectionHeading>

      <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:min-h-[482px] xl:grid-cols-4">
        {newsPages[page].map((item) => (
          <li key={item.id}>
            <a
              href="#placeholder"
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <div className="aspect-[3/2] overflow-hidden bg-mist">
                {item.image ? (
                  <img
                    src={item.image}
                    alt=""
                    width={535}
                    height={356}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-semibold">[News image]</div>
                )}
              </div>
              <p className="mt-[22px] text-base font-semibold uppercase leading-6 text-ink">{item.date}</p>
              <h3 className="mt-2.5 font-serif text-[30px] font-semibold leading-[36.5px] decoration-1 underline-offset-4 group-hover:underline group-focus-visible:underline">
                {item.title}
              </h3>
              <p className="mt-3 text-[18px] leading-[27.5px] text-ink">{item.summary}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

type PagerButtonProps = {
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}

function PagerButton({ label, disabled, onClick, children }: PagerButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-12 items-center justify-center rounded-md bg-navy text-paper transition-colors duration-150 ease-out hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:bg-navy-muted"
    >
      {children}
    </button>
  )
}
