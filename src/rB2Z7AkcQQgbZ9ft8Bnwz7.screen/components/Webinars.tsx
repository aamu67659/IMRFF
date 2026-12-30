import React from 'react'

import employerAccess from '../assets/webinar-employer-access.jpg'
import map from '../assets/webinar-map.jpg'
import meeting from '../assets/webinar-meeting.jpg'
import road from '../assets/webinar-road.jpg'
import { SectionHeading } from './SectionHeading'

export function Webinars() {
  return (
    <section aria-labelledby="webinars">
      <SectionHeading id="webinars" title="Register for Webinars" tint="bg-tint-green" />
      <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {WEBINARS.map((webinar) => (
          <li key={webinar.image}>
            <img
              src={webinar.image}
              alt={webinar.alt}
              width={578}
              height={385}
              className="block aspect-[3/2] w-full object-cover"
            />
            <p className="mt-[22px] text-base font-semibold uppercase leading-6 text-ink">{webinar.date}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const WEBINARS = [
  { image: map, alt: 'Hiker with a backpack reading a map above a forested valley', date: 'May 11, 2026' },
  { image: road, alt: 'Country road winding through green fields', date: 'May 11, 2026' },
  { image: meeting, alt: 'Two people talking over paperwork at a table', date: 'November 30, 2026' },
  { image: employerAccess, alt: 'Employer Access screen with training icons', date: 'November 30, 2026' },
]
