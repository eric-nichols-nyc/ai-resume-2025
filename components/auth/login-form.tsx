'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabase } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

const LoginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof LoginSchema>

interface LoginFormProps {
  onSuccess?: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [isPending, startTransition] = useTransition()
  const [formState, setFormState] = useState<{success?: boolean; message?: string; errors?: any}>({})
  const router = useRouter()
  
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    mode: 'onTouched',
  })

  const onSubmit = async (data: LoginFormData) => {
    startTransition(async () => {
      try {
        const { data: authData, error } = await supabase.auth.signInWithPassword({
          email: data.email,
          password: data.password,
        })

        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            setFormState({
              success: false,
              message: 'Invalid email or password. Please try again.',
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
          // Success - the AuthContext will automatically update
          onSuccess?.()
          router.push('/home')
        }
      } catch (error: any) {
        setFormState({
          success: false,
          message: 'An unexpected error occurred. Please try again.',
        })
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
        {touchedFields.password && errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Link 
          href="/forgot-password" 
          className="text-sm text-muted-foreground hover:text-primary underline-offset-4 hover:underline"
        >
          Forgot password?
        </Link>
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
        {isPending ? 'Signing in...' : 'Sign In'}
      </Button>
    </form>
  )
}