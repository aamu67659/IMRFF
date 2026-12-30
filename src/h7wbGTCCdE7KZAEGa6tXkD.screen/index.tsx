'use client'

import React from 'react'

import logo from './assets/imrf-logo.png'
import road from './assets/road.jpg'
import facebook from './assets/social-facebook.png'
import imrf from './assets/social-imrf.png'
import linkedin from './assets/social-linkedin.png'
import vimeo from './assets/social-vimeo.png'
import x from './assets/social-x.png'
import { LoginForm } from './components/LoginForm'
import { PlaceholderLink } from './components/PlaceholderLink'

type Props = Partial<typeof args>

export default function EmployerAccess(props: Props) {
  const { state } = { ...args, ...props }
  return (
    <div className="flex min-h-screen flex-col bg-employer-footer font-login text-[15px] leading-[17.25px] text-white">
      <main className="grid flex-1 grid-rows-[auto_1fr] md:grid-cols-[54.3%_1fr] md:grid-rows-1">
        <div className="relative h-48 bg-navy-deep md:h-auto">
          <img src={road} alt="" className="absolute inset-0 size-full object-cover object-right" />
        </div>

        <div className="relative isolate min-w-0 pb-[35px] pl-[15px] pr-[15px] pt-[11px] md:pr-[11px]">
          {/* The road shows faintly through the grey panel. */}
          <img src={road} alt="" className="absolute inset-0 -z-20 size-full object-cover object-left-bottom" />
          <div className="absolute inset-0 -z-10 bg-employer-panel/90" />

          <img src={logo} alt="IMRF" width={162} height={99} className="block h-[99px] w-[162px]" />

          <div className="mt-[25px] flex items-start justify-between gap-4 border-b border-employer-rule pb-0.5">
            <h1 className="text-[22.5px] leading-[26px]">Sign In</h1>
            <PlaceholderLink>Need Help?</PlaceholderLink>
          </div>

          <div className="mt-[33px] space-y-2.5">
            <p>Welcome to IMRF Member Access!</p>
            <p>This website provides the information and tools you need to manage your IMRF benefits.</p>
            <p>Please enter your user ID and password to access the site.</p>
            <p>If this is your first time logging in, please use the self-registration link.</p>
            <p>If you need help logging in, contact IMRF Member Services at 1-800-ASK-IMRF (275-4673).</p>
          </div>

          <LoginForm key={state} initial={state} />
        </div>
      </main>

      <footer className="flex flex-col-reverse gap-4 px-3.5 py-3.5 sm:min-h-[69px] sm:flex-row sm:items-start sm:justify-between sm:pb-[7px] sm:pr-[7px]">
        <ul className="flex gap-2 sm:mt-[22px]">
          {SOCIALS.map(({ name, icon }) => (
            <li key={name}>
              <PlaceholderLink label={name}>
                <img src={icon} alt="" width={25} height={25} className="block size-[25px]" />
              </PlaceholderLink>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-y-2 text-employer-link sm:justify-end">
          {['About this Site', 'Privacy Policies and Legal Disclaimers', 'Accessibility', 'Contact Us'].map((label) => (
            <li key={label} className="border-r border-employer-link px-2.5 first:pl-0 last:border-r-0 last:pr-0">
              <PlaceholderLink>{label}</PlaceholderLink>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  )
}

export const args = {
  state: 'default',
}

export const argTypes = {
  state: { control: 'select', options: ['default', 'error', 'submitted'] },
}

const SOCIALS = [
  { name: 'IMRF', icon: imrf },
  { name: 'Facebook', icon: facebook },
  { name: 'X', icon: x },
  { name: 'LinkedIn', icon: linkedin },
  { name: 'Vimeo', icon: vimeo },
]
