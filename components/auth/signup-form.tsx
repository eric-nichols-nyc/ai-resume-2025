'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabase } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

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

type SignupFormData = z.infer<typeof SignupSchema>

interface SignupFormProps {
  onSuccess?: () => void
}

export function SignupForm({ onSuccess }: SignupFormProps) {
  const [isPending, startTransition] = useTransition()
  const [formState, setFormState] = useState<{success?: boolean; message?: string; errors?: any}>({})
  const router = useRouter()
  
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    setError,
    watch,
  } = useForm<SignupFormData>({
    resolver: zodResolver(SignupSchema),
    mode: 'onTouched',
  })

  // Watch password field to show real-time validation feedback
  const password = watch('password')

  const onSubmit = async (data: SignupFormData) => {
    startTransition(async () => {
      try {
        const { data: authData, error } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
          options: {
            data: {
              name: data.name,
            },
          },
        })

        if (error) {
          if (error.message.includes('User already registered')) {
            setFormState({
              success: false,
              message: 'An account with this email already exists. Please sign in instead.',
            })
          } else {
            setFormState({
              success: false,
              message: error.message,
            })
          }
          return
        }

        if (authData.user) {
          // Check if email confirmation is needed
          if (authData.user.email_confirmed_at === null) {
            setFormState({
              success: true,
              message: 'Account created successfully! Please check your email to confirm your account.',
            })
          } else {
            // User is immediately confirmed and signed in
            onSuccess?.()
            router.push('/home')
          }
        }
      } catch (error: any) {
        setFormState({
          success: false,
          message: 'An unexpected error occurred. Please try again.',
        })
      }
    })
  }

  // Password validation helpers for real-time feedback
  const getPasswordValidationStatus = (rule: string): 'valid' | 'invalid' | 'neutral' => {
    if (!password || !touchedFields.password) return 'neutral'
    
    switch (rule) {
      case 'length':
        return password.length >= 6 ? 'valid' : 'invalid'
      case 'uppercase':
        return /[A-Z]/.test(password) ? 'valid' : 'invalid'
      case 'number':
        return /[0-9]/.test(password) ? 'valid' : 'invalid'
      default:
        return 'neutral'
    }
  }

  const ValidationIndicator = ({ status }: { status: 'valid' | 'invalid' | 'neutral' }) => {
    if (status === 'neutral') return null
    return (
      <span className={`text-xs ${status === 'valid' ? 'text-green-600' : 'text-destructive'}`}>
        {status === 'valid' ? '✓' : '✗'}
      </span>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          {...register('name')}
          id="name"
          type="text"
          placeholder="Enter your full name"
          disabled={isPending}
          className={errors.name ? 'border-destructive' : ''}
        />
        {touchedFields.name && errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          {...register('email')}
          id="email"
          type="email"
          placeholder="Enter your email"
          disabled={isPending}
          className={errors.email ? 'border-destructive' : ''}
        />
        {touchedFields.email && errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          {...register('password')}
          id="password"
          type="password"
          placeholder="Enter your password"
          disabled={isPending}
          className={errors.password ? 'border-destructive' : ''}
        />
        
        {/* Real-time password validation feedback */}
        {touchedFields.password && (
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <span className={getPasswordValidationStatus('length') === 'valid' ? 'text-green-600' : 'text-muted-foreground'}>
                At least 6 characters
              </span>
              <ValidationIndicator status={getPasswordValidationStatus('length')} />
            </div>
            <div className="flex items-center justify-between">
              <span className={getPasswordValidationStatus('uppercase') === 'valid' ? 'text-green-600' : 'text-muted-foreground'}>
                1 uppercase letter
              </span>
              <ValidationIndicator status={getPasswordValidationStatus('uppercase')} />
            </div>
            <div className="flex items-center justify-between">
              <span className={getPasswordValidationStatus('number') === 'valid' ? 'text-green-600' : 'text-muted-foreground'}>
                1 number
              </span>
              <ValidationIndicator status={getPasswordValidationStatus('number')} />
            </div>
          </div>
        )}

        {touchedFields.password && errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      {formState.message && !formState.success && (
        <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-md">
          {formState.message}
        </div>
      )}

      {formState.message && formState.success && (
        <div className="p-3 text-sm text-green-600 bg-green-50 rounded-md">
          {formState.message}
        </div>
      )}

      <Button 
        type="submit" 
        className="w-full" 
        disabled={isPending}
      >
        {isPending ? 'Creating account...' : 'Create Account'}
      </Button>
    </form>
  )
}