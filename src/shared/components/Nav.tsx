'use client'

import React, { useState } from 'react'
import { ChevronDown, Menu, Search, X } from 'lucide-react'

export function Nav() {
  // The one panel that is open: a menu's label, 'search', or nothing.
  const [open, setOpen] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggle = (id: string) => setOpen((current) => (current === id ? null : id))

  return (
    <nav
      aria-label="Main"
      className="self-center"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(null)
          setMobileOpen(false)
        }
      }}
    >
      <div className="flex items-center xl:gap-1">
        <ul className="hidden items-center gap-[18px] xl:flex">
          {MENUS.map((label) => {
            const wraps = label === 'Publications and Archive'
            return (
              <li key={label} className={wraps ? 'relative' : 'relative -translate-y-1'}>
                <button
                  type="button"
                  aria-expanded={open === label}
                  onClick={() => toggle(label)}
                  className="flex items-center gap-[3px] rounded-sm py-2 text-left text-[16.2px] font-semibold leading-4 underline-offset-[6px] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span className={wraps ? 'w-[146px]' : 'whitespace-nowrap'}>{label}</span>
                  <Chevron open={open === label} />
                </button>
                {open === label && (
                  <ul
                    className={`absolute top-full mt-3 w-60 rounded-md border border-mist bg-paper py-2 shadow-lg ${wraps ? 'right-0' : 'left-0'}`}
                  >
                    <PlaceholderLinks />
                  </ul>
                )}
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          aria-label={open === 'search' ? 'Close search' : 'Search'}
          aria-expanded={open === 'search'}
          onClick={() => {
            setMobileOpen(false)
            toggle('search')
          }}
          className="flex size-11 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-gold xl:-mr-[13px]"
        >
          {open === 'search' ? <X size={20} /> : <Search size={20} strokeWidth={1.9} />}
        </button>
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => {
            setOpen(null)
            setMobileOpen((value) => !value)
          }}
          className="-mr-2.5 flex size-11 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-gold xl:hidden"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open === 'search' && (
        <div className="absolute inset-x-0 top-full mt-[5px] border-b border-mist bg-paper shadow-lg">
          <form role="search" onSubmit={(event) => event.preventDefault()} className="site-container flex gap-3 py-5">
            <input
              autoFocus
              type="search"
              aria-label="Search IMRF"
              placeholder="Search"
              className="h-12 min-w-0 flex-1 rounded-md border border-navy bg-white px-4 text-base placeholder:text-navy/70 focus-visible:outline-2 focus-visible:outline-gold"
            />
            <button type="submit" className="h-12 rounded-md bg-navy px-6 font-semibold text-paper">
              Search
            </button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="absolute inset-x-0 top-full mt-[5px] border-b border-mist max-h-[calc(100dvh-12rem)] overflow-y-auto bg-paper shadow-lg xl:hidden">
          <ul className="site-container py-2">
            {MENUS.map((label) => (
              <li key={label} className="border-b border-mist">
                <button
                  type="button"
                  aria-expanded={open === label}
                  onClick={() => toggle(label)}
                  className="flex w-full items-center justify-between py-3.5 text-left font-semibold"
                >
                  {label}
                  <Chevron open={open === label} />
                </button>
                {open === label && (
                  <ul className="-mx-4 pb-3">
                    <PlaceholderLinks />
                  </ul>
                )}
              </li>
            ))}
            <li className="sm:hidden">
              <a href="#contact" className="block py-3.5">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

const MENUS = ['Members', 'Retirees', 'Employers', 'Investments', 'About IMRF', 'Publications and Archive']

function Chevron({ open }: { open: boolean }) {
  return (
    <ChevronDown
      size={22}
      strokeWidth={2}
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-150 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
    />
  )
}

/** The real submenu links are not known yet, so these say what they are. */
function PlaceholderLinks() {
  return (
    <>
      {[1, 2, 3].map((n) => (
        <li key={n}>
          <a href="#placeholder" className="block px-4 py-2 text-[15px] hover:bg-mist focus-visible:bg-mist">
            [Placeholder link {n}]
          </a>
        </li>
      ))}
    </>
  )
}
