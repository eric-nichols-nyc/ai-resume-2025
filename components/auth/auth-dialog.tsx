'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LoginForm } from './login-form'
import { SignupForm } from './signup-form'
import { useAuth } from '@/app/contexts/auth-context'

interface AuthDialogProps {
  children?: React.ReactNode
  defaultTab?: 'signin' | 'signup'
}

export function AuthDialog({ children, defaultTab = 'signin' }: AuthDialogProps) {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(defaultTab)
  const { user } = useAuth()

  // Don't show the dialog if user is already authenticated
  if (user) {
    return null
  }

  const handleSuccess = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="default">
            Sign In
          </Button>
        )}
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center">
            Welcome to AI Resume
          </DialogTitle>
        </DialogHeader>
        
        <Tabs 
          value={activeTab} 
          onValueChange={(value) => setActiveTab(value as 'signin' | 'signup')}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Create Account</TabsTrigger>
          </TabsList>
          
          <TabsContent value="signin" className="space-y-4 mt-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-medium">Sign in to your account</h3>
              <p className="text-sm text-muted-foreground">
                Enter your credentials to access your resumes
              </p>
            </div>
            <LoginForm onSuccess={handleSuccess} />
            <div className="text-center text-sm text-muted-foreground">
              Don't have an account?{' '}
              <button
                onClick={() => setActiveTab('signup')}
                className="text-primary hover:underline font-medium"
              >
                Create one here
              </button>
            </div>
          </TabsContent>
          
          <TabsContent value="signup" className="space-y-4 mt-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-medium">Create your account</h3>
              <p className="text-sm text-muted-foreground">
                Start building professional resumes today
              </p>
            </div>
            <SignupForm onSuccess={handleSuccess} />
            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <button
                onClick={() => setActiveTab('signin')}
                className="text-primary hover:underline font-medium"
              >
                Sign in here
              </button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}