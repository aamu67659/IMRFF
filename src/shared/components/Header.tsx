'use client'

import React from 'react'

import logo from '../assets/imrf-logo.png'
import { Nav } from './Nav'

type Props = {
  /** The login's route: `/member-login` in Next.js. It opens in a new tab. */
  memberLoginHref?: string
  onMemberLogin?: (event: React.MouseEvent<HTMLAnchorElement>) => void
  /** Employer sign-in's route: `/employer-access` in Next.js. It opens in a new tab. */
  employerAccessHref?: string
  onEmployerAccess?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

export function Header({
  memberLoginHref = '#member-login',
  onMemberLogin,
  employerAccessHref = '#employer-access',
  onEmployerAccess,
}: Props) {
  return (
    <header className="sticky -top-16 z-20 sm:top-0 border-b-[5px] border-gold bg-paper">
      <div className="bg-navy">
        <div className="site-container flex h-16 items-center justify-end gap-2 sm:gap-[18px]">
          <a
            href="#contact"
            className="hidden text-[14.5px] text-paper underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper sm:block"
          >
            Contact Us
          </a>
          <a
            href={employerAccessHref}
            target="_blank"
            rel="noopener"
            onClick={onEmployerAccess}
            className="flex h-10 items-center gap-2.5 whitespace-nowrap rounded-md bg-mist px-2.5 text-[13px] font-semibold text-navy transition-colors duration-150 ease-out hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:h-[48px] sm:px-[11px] sm:pl-[15px] sm:text-[18px]"
          >
            <BuildingIcon />
            Employer Access
          </a>
          <a
            href={memberLoginHref}
            target="_blank"
            rel="noopener"
            onClick={onMemberLogin}
            className="flex h-10 items-center gap-2.5 whitespace-nowrap rounded-md bg-paper px-2.5 text-[13px] font-semibold text-navy transition-colors duration-150 ease-out hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:h-[48px] sm:px-[11px] sm:pl-[15px] sm:text-[18px]"
          >
            <PersonIcon />
            Member Login
          </a>
        </div>
      </div>

      <div className="site-container flex min-h-[89px] items-start justify-between gap-4 pb-3 xl:pb-0">
        <a
          href="#home"
          className="mt-3 block shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:-mt-7"
        >
          <img src={logo} alt="IMRF" width={101} height={60} className="block h-[60px] w-[101px]" />
          <span className="mt-[3px] block whitespace-nowrap text-[15px] italic leading-6 xl:text-[16.2px]">
            Locally funded, financially sound.
          </span>
        </a>
        <Nav />
      </div>
    </header>
  )
}

function BuildingIcon() {
  return (
    <svg viewBox="0 0 16 18" className="hidden h-[16px] w-[14px] sm:block" fill="none" aria-hidden="true">
      <rect x="1.2" y="1.2" width="13.6" height="15.6" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5.4 16.5v-3.2h5.2v3.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.2 4.8h1.5M7.25 4.8h1.5M10.3 4.8h1.5M4.2 7.6h1.5M7.25 7.6h1.5M10.3 7.6h1.5M4.2 10.4h1.5M7.25 10.4h1.5M10.3 10.4h1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 14 16" className="hidden h-[14px] w-[13px] sm:block" fill="currentColor" aria-hidden="true">
      <circle cx="7" cy="4.2" r="4.1" />
      <path d="M0.4 15.6v-1.8C0.4 11.4 2.2 9.6 4.6 9.6h4.8c2.4 0 4.2 1.8 4.2 4.2v1.8z" />
    </svg>
  )
}
