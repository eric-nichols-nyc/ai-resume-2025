'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createResumeAction, type CreateResumeState } from '@/actions/resume/create-resume'
import { useRouter } from 'next/navigation'

const CreateResumeSchema = z.object({
  title: z
    .string()
    .min(1, 'Resume title is required')
    .max(100, 'Title must be less than 100 characters')
    .trim(),
})

type CreateResumeFormData = z.infer<typeof CreateResumeSchema>

interface CreateResumeDialogProps {
  children?: React.ReactNode
}

export function CreateResumeDialog({ children }: CreateResumeDialogProps) {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [formState, setFormState] = useState<CreateResumeState>({})
  const router = useRouter()
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<CreateResumeFormData>({
    resolver: zodResolver(CreateResumeSchema),
    defaultValues: {
      title: '',
    },
  })

  const onSubmit = async (data: CreateResumeFormData) => {
    console.log('🔍 Modal - Form data received:', data)
    
    startTransition(async () => {
      const formData = new FormData()
      formData.append('title', data.title)
      
      try {
        console.log('🔍 Modal - Calling createResumeAction...')
        const result = await createResumeAction({}, formData)
        console.log('🔍 Modal - Action result:', result)
        setFormState(result)
        
        if (result.success && result.resumeId) {
          // Success - close dialog and redirect to resume editor
          setOpen(false)
          reset()
          router.push(`/resumes/${result.resumeId}`)
        } else if (result.errors) {
          // Set field-specific errors
          Object.entries(result.errors).forEach(([field, messages]) => {
            if (messages?.length) {
              setError(field as keyof CreateResumeFormData, {
                message: messages[0],
              })
            }
          })
        }
      } catch (error: any) {
        // Handle redirect errors (which are actually success)
        if (error?.message === 'NEXT_REDIRECT' || error?.digest?.includes('NEXT_REDIRECT')) {
          // This is a successful creation with redirect - close the dialog
          setOpen(false)
          reset()
          return
        }
        
        // Handle other errors
        console.log('🚀 Modal - Setting error state')
        setFormState({
          success: false,
          message: 'An unexpected error occurred. Please try again.',
        })
      }
    })
  }

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen) {
      // Reset form when dialog closes
      reset()
      setFormState({})
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children || (
          <Button>
            Create Resume
          </Button>
        )}
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Resume</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Resume Title</Label>
            <Input
              {...register('title')}
              id="title"
              type="text"
              placeholder="e.g., Software Engineer Resume, Marketing Manager CV..."
              disabled={isPending}
              className={errors.title ? 'border-destructive' : ''}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          {formState.message && !formState.success && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-md">
              {formState.message}
            </div>
          )}

          <div className="flex justify-end space-x-2">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isPending}
            >
              {isPending ? 'Creating...' : 'Create Resume'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}