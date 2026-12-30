import React, { useState } from 'react'
import { createPortal } from 'react-dom'

import Home from '../rB2Z7AkcQQgbZ9ft8Bnwz7.screen'
import MemberLogin from '../nNALNWTEYTa3Rg32DxAAcs.screen'
import EmployerAccess from '../h7wbGTCCdE7KZAEGa6tXkD.screen'
import { openTab } from './components/openTab'

const HOME = 'rB2Z7AkcQQgbZ9ft8Bnwz7'
const MEMBER_LOGIN = 'nNALNWTEYTa3Rg32DxAAcs'
const EMPLOYER_ACCESS = 'h7wbGTCCdE7KZAEGa6tXkD'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export default function Prototype({ start }: { start?: string }) {
  // Each link's own address also lands on its page, for a middle-click or a copied link.
  const [screen] = useState(() => {
    if (window.location.hash === '#member-login') return MEMBER_LOGIN
    if (window.location.hash === '#employer-access') return EMPLOYER_ACCESS
    return start ?? HOME
  })
  const [loginTab, setLoginTab] = useState<HTMLElement | null>(null)
  const [employerTab, setEmployerTab] = useState<HTMLElement | null>(null)

  function openInTab(
    event: React.MouseEvent<HTMLAnchorElement>,
    tab: HTMLElement | null,
    setTab: (root: HTMLElement) => void,
    title: string,
  ) {
    // Let the browser handle ctrl, cmd and shift clicks as usual.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    const open = tab?.ownerDocument.defaultView
    if (open && !open.closed) {
      event.preventDefault()
      open.focus()
      return
    }
    const root = openTab(title)
    if (!root) return
    event.preventDefault()
    setTab(root)
  }

  if (screen === MEMBER_LOGIN) return <MemberLogin state="default" />
  if (screen === EMPLOYER_ACCESS) return <EmployerAccess state="default" />
  return (
    <>
      <Home
        onMemberLogin={(event) => openInTab(event, loginTab, setLoginTab, 'IMRF Member Login')}
        onEmployerAccess={(event) => openInTab(event, employerTab, setEmployerTab, 'IMRF Employer Access')}
      />
      {loginTab && createPortal(<MemberLogin state="default" />, loginTab)}
      {employerTab && createPortal(<EmployerAccess state="default" />, employerTab)}
    </>
  )
}
