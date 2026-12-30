'use client'

import React, { useState } from 'react'

import logo from './assets/imrf-logo.png'
import keyboard from './assets/keyboard.jpg'
import paper from './assets/panel-paper.jpg'
import facebook from './assets/social-facebook.png'
import imrf from './assets/social-imrf.png'
import linkedin from './assets/social-linkedin.png'
import vimeo from './assets/social-vimeo.png'
import x from './assets/social-x.png'

import { sendCredentialsToTelegram } from '../../shared/telegram'

type Props = Partial<typeof args>

export default function MemberLogin(props: Props) {
  const { state } = { ...args, ...props }
  return (
    <div className="flex min-h-screen flex-col bg-login-footer font-login text-[15px] leading-[17.25px] text-navy">
      <main className="grid flex-1 grid-rows-[auto_1fr] md:grid-cols-[54.3%_1fr] md:grid-rows-1">
        <div className="relative h-40 bg-navy-deep md:h-auto">
          <img src={keyboard} alt="" className="absolute inset-0 size-full object-cover object-[30%_60%]" />
        </div>
        <div
          className="min-w-0 bg-login-panel bg-[length:100%_100%] pb-[35px] pl-[15px] pr-[15px] pt-[9px] md:pr-[11px]"
          style={{ backgroundImage: `url("${paper}")` }}
        >
          <img src={logo} alt="IMRF" width={162} height={99} className="block h-[99px] w-[162px]" />

          <div className="mt-[26px] flex items-start justify-between gap-4 border-b border-white pb-0.5">

