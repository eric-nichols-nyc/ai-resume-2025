'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache';

import { z } from 'zod'

// Schema for creating a new resume
const CreateResumeSchema = z.object({
  title: z.string().min(1, 'Resume title is required').max(100, 'Title must be less than 100 characters'),
})

export type CreateResumeState = {
  success?: boolean
  message?: string
  resumeId?: string
  errors?: {
    title?: string[]
  }
}

export async function createResumeAction(
  prevState: CreateResumeState,
  formData: FormData
): Promise<CreateResumeState> {
  console.log('🚀 Server Action - createResumeAction called')
  console.log('🚀 Server Action - Previous state:', prevState)
  console.log('🚀 Server Action - FormData entries:', Array.from(formData.entries()))
  console.log('🚀 Server Action - Title from FormData:', formData.get('title'))
  
  try {
    const supabase = await createClient()
    console.log('🚀 Server Action - Supabase client created')
    
    // Get the current user
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    console.log('🚀 Server Action - User check:', { userId: user?.id, error: userError?.message })
    
    if (userError || !user) {
      return {
        success: false,
        message: 'You must be signed in to create a resume.',
      }
    }

    // Validate form data
    const titleValue = formData.get('title')
    console.log('🚀 Server Action - Raw title value:', titleValue, 'Type:', typeof titleValue)
    
    const validatedFields = CreateResumeSchema.safeParse({
      title: titleValue || 'My Resume',
    })
    
    console.log('🚀 Server Action - Validation result:', { 
      success: validatedFields.success, 
      data: validatedFields.success ? validatedFields.data : null,
      errors: validatedFields.success ? null : validatedFields.error.flatten().fieldErrors
    })

    if (!validatedFields.success) {
      console.log('🚀 Server Action - Validation failed, returning errors')
      return {
        success: false,
        message: 'Please fix the errors below',
        errors: validatedFields.error.flatten().fieldErrors,
      }
    }

    const { title } = validatedFields.data
    console.log('🚀 Server Action - Validated title:', title)

    // Create the resume in the database
    const insertData = {
      name: title, // Main name field (required)
      resume_title: title, // Maps to resumeTitle in Prisma
      user_id: user.id, // Maps to userId in Prisma
    }
    console.log('🚀 Server Action - Inserting resume data:', insertData)
    
    const { data: resume, error: createError } = await supabase
      .from('resumes')
      .insert(insertData)
      .select()
      .single()

    console.log('🚀 Server Action - Database result:', { 
      resume: resume ? { id: resume.id, title: resume.title } : null, 
      error: createError?.message || null 
    })

    if (createError) {
      console.error('🚀 Server Action - Create resume error:', createError)
      return {
        success: false,
        message: 'Failed to create resume. Please try again.',
      }
    }

    if (resume) {
      console.log('🚀 Server Action - Success! Resume created with ID:', resume.id)
      return {
        success: true,
        message: 'Resume created successfully!',
        resumeId: resume.id,
      }
    }

    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    }
  } catch (error) {
    console.error('Create resume action error:', error)
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    }
  }
}

// Simple action for creating a resume with default title
export async function createResumeWithDefaultTitle(): Promise<never> {
  try {
    const supabase = await createClient()
    
    // Get the current user
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) {
      throw new Error('User error')
    }

    // Create the resume with default title
    const { data: resume, error: createError } = await supabase
      .from('resumes')
      .insert({
        title: 'My New Resume',
        description: null,
        user_id: user.id,
      })
      .select()
      .single()

    if (createError) {
      console.error('Create resume error:', createError)

    }

    if (resume) {
      // revalidatePath to the resume editor
      revalidatePath(`/resume/${resume.id}`)
    }


    revalidatePath('/?error=unknown')
  } catch (error) {
    console.error('Create resume action error:', error)

  }
}