import React from 'react'

type Props = { id: string; title: string; tint: string; children?: React.ReactNode }

export function SectionHeading({ id, title, tint, children }: Props) {
  return (
    <div
      className={`mb-8 flex min-h-[82px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 xl:py-0 ${tint}`}
    >
      <h2 id={id} className="font-serif text-[36px] leading-[1.2] text-ink sm:text-[48px]">
        {title}
      </h2>
      {children}
    </div>
  )
}
