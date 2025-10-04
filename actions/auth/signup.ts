'use server'

import { z } from 'zod'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

// Validation schema with comprehensive rules
const SignupSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least 1 number'),
})

export type SignupFormState = {
  success?: boolean
  message?: string
  errors?: {
    name?: string[]
    email?: string[]
    password?: string[]
  }
}

export async function signupAction(
  prevState: SignupFormState,
  formData: FormData
): Promise<SignupFormState> {
  // Validate form data
  const validatedFields = SignupSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  })

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Please fix the errors below',
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { name, email, password } = validatedFields.data
  const supabase = await createClient()

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    })

    if (error) {
      // Handle specific Supabase auth errors
      if (error.message.includes('User already registered')) {
        return {
          success: false,
          message: 'An account with this email already exists. Please sign in instead.',
        }
      }

      if (error.message.includes('Password should be at least 6 characters')) {
        return {
          success: false,
          errors: {
            password: ['Password must be at least 6 characters'],
          },
        }
      }

      return {
        success: false,
        message: error.message,
      }
    }

    if (data.user) {
      // Check if user needs email confirmation
      if (data.user.email_confirmed_at === null) {
        return {
          success: true,
          message: 'Account created successfully! Please check your email to confirm your account.',
        }
      }

      // If user is immediately confirmed, redirect to dashboard
      redirect('/home')
    }

    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    }
  } catch (error) {
    console.error('Signup error:', error)
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    }
  }
}