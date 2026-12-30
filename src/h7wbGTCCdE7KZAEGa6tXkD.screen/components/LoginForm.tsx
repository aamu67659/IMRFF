'use client'

import React, { useState } from 'react'

import { PlaceholderLink } from './PlaceholderLink'

type FieldName = 'user-id' | 'email' | 'password'
type Errors = Partial<Record<FieldName, string>>

const EMPTY: Errors = {
  'user-id': 'Enter your user ID.',
  email: 'Enter your email address.',
  password: 'Enter your password.',
}

/** A mock: it checks the boxes are filled in, and sends, stores and logs nothing. */
export function LoginForm({ initial }: { initial: string }) {
  const [errors, setErrors] = useState<Errors>(initial === 'error' ? EMPTY : {})
  const [submitted, setSubmitted] = useState(initial === 'submitted')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = {}
    let first: HTMLInputElement | null = null
    for (const input of event.currentTarget.querySelectorAll('input')) {
      if (input.validity.valid) continue
      const field = input.dataset.field as FieldName
      next[field] = input.validity.valueMissing
        ? EMPTY[field]
        : 'Enter an email address in the format name@example.com.'
      first ??= input
    }
    setErrors(next)
    setSubmitted(first === null)
    first?.focus()
  }

  // POST and unnamed inputs, so nothing typed can reach the URL if this submits before React loads.
  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="mt-5 flex flex-col gap-5">
      <Field
        field="user-id"
        label="User ID:"
        type="text"
        autoComplete="username"
        error={errors['user-id']}
        aside={<PlaceholderLink>Forgot your User ID?</PlaceholderLink>}
      />
      <Field field="email" label="Email:" type="email" autoComplete="email" error={errors.email} />
      <Field
        field="password"
        label="Password:"
        type="password"
        autoComplete="current-password"
        error={errors.password}
        aside={<PlaceholderLink>Forgot your Password?</PlaceholderLink>}
      />
      <div className="flex items-start justify-between gap-4">
        <button
          type="submit"
          className="h-[45px] w-[152px] rounded-[5px] bg-navy text-white transition-colors duration-150 ease-out hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Sign In
        </button>
        <span className="pt-0.5">
          <PlaceholderLink>Self-registration</PlaceholderLink>
        </span>
      </div>
      <p role="status" className={submitted ? 'bg-white px-4 py-3 text-ink' : 'sr-only'}>
        {submitted ? 'This is a preview. Nothing you entered was sent or saved.' : ''}
      </p>
    </form>
  )
}

type FieldProps = {
  field: FieldName
  label: string
  type: string
  autoComplete: string
  error?: string
  aside?: React.ReactNode
}

function Field({ field, label, type, autoComplete, error, aside }: FieldProps) {
  const id = `employer-${field}`
  return (
    <div>
      <div className="mb-[7px] flex justify-between gap-4">
        <label htmlFor={id} className="font-bold">
          {label}
        </label>
        {aside}
      </div>
      <input
        id={id}
        data-field={field}
        type={type}
        required
        autoComplete={autoComplete}
        autoCapitalize="none"
        spellCheck={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`block h-[52px] w-full rounded-[5px] border bg-login-field px-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-white ${error ? 'border-employer-error' : 'border-login-line'}`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-employer-error">
          {error}
        </p>
      )}
    </div>
  )
}
