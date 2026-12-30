import React from 'react'

export function Footer() {
  return (
    <footer className="border-t-[5px] border-leaf bg-navy-deep text-paper">
      <div className="site-container pb-14 pt-14 xl:pb-[77px] xl:pt-[81px]">
        <div className="grid gap-10 lg:grid-cols-[69.7%_1fr] lg:gap-0">
          <p className="max-w-[655px] text-[18px] leading-[27.4px]">
            The IMRF website provides a brief summary of IMRF benefits and the administration of those benefits. IMRF
            members' and employers' rights and obligations are governed by Article 7 of the Illinois Pension Code.
            Statements on the IMRF website are general, and the Illinois state law governing IMRF is complex and
            specific. If a conflict arises between information in the IMRF website and the law, all decisions are based
            on the law.
          </p>
          <div id="contact">
            <a href="#contact" className={`font-serif text-xl leading-6 ${LINK}`}>
              Contact Us
            </a>
            <ul className="-ml-3 mt-1.5 flex gap-1">
              {SOCIALS.map(({ name, path }) => (
                <li key={name}>
                  <a
                    href="#placeholder"
                    aria-label={`IMRF on ${name}`}
                    className="flex size-11 items-center justify-center rounded-sm transition-colors duration-150 ease-out hover:text-mist focus-visible:outline-2 focus-visible:outline-paper"
                  >
                    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-[25px] gap-y-3 text-base leading-6 xl:mt-[53px]">
          <span>©2026 IMRF All Rights Reserved</span>
          <a href="#placeholder" className={LINK}>
            Privacy Policy and Legal Disclaimers
          </a>
          <a href="#placeholder" className={LINK}>
            Feedback on This Page
          </a>
        </div>
      </div>
    </footer>
  )
}

const LINK =
  'underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper'

const SOCIALS = [
  {
    name: 'X',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    name: 'LinkedIn',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'Facebook',
    path: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245z',
  },
]
