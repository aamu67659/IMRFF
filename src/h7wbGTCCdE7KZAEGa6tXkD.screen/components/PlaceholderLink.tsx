import React from 'react'

/** Where these lead is not known yet, so they stay on the page. */
export function PlaceholderLink({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <a
      href="#placeholder"
      aria-label={label}
      onClick={(event) => event.preventDefault()}
      className="underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {children}
    </a>
  )
}
