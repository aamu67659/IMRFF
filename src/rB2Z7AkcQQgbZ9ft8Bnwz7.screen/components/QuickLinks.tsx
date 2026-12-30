import React from 'react'
import { ArrowRight } from 'lucide-react'

import { SectionHeading } from './SectionHeading'

export function QuickLinks() {
  return (
    <section aria-labelledby="quick-links">
      <SectionHeading id="quick-links" title="Quick Links" tint="bg-tint-blue" />
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {LINKS.map((title) => (
          <li key={title}>
            <a
              href="#placeholder"
              className="group flex h-full min-h-[221px] flex-col border border-card-line bg-white px-6 pb-[21px] pt-10 transition-[background-color,border-color,box-shadow] duration-200 ease-out hover:border-navy hover:bg-card-hover hover:shadow-[0_18px_28px_rgb(0_0_0/0.14)] focus-visible:border-navy focus-visible:bg-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:pt-14"
            >
              <h3 className="line-clamp-3 font-serif text-[30px] font-semibold leading-[36.5px] decoration-1 underline-offset-4 group-hover:underline group-focus-visible:underline">
                {title}
              </h3>
              <span className="mt-auto flex items-center gap-3 pt-2 text-[18px] font-semibold leading-6">
                Explore
                <ArrowRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

// \u200B lets "Partner/Reciprocal" break after the slash.
const LINKS = [
  'Create a Member Access Account',
  'Employer Access Learning Center',
  'Member Access Learning Center',
  'Partner/\u200BReciprocal Access Learning Center',
  'Partner/\u200BReciprocal Systems Login',
  'Welcome New IMRF Members',
  'Understanding Plans and Tiers',
  'Freedom of Information Act Requests',
]
