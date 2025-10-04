'use client'

import { useAuth } from '@/app/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PlusCircle, FileText, User, Settings } from 'lucide-react'
import Link from 'next/link'
import { CreateResumeDialog } from '@/components/resume/create-resume-dialog'

export default function DashboardHome() {
  const { user, signOut, loading } = useAuth()

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  // If not authenticated after loading, redirect to home
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">You must be signed in to access the dashboard.</p>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">AI Resume</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Welcome, {user.user_metadata?.name || user.email}
              </span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => signOut()}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">
              Welcome to your Resume Dashboard
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Create, manage, and customize your professional resumes with AI-powered assistance.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <PlusCircle className="h-12 w-12 mx-auto text-blue-600" />
                <CardTitle className="text-lg">Create New Resume</CardTitle>
                <CardDescription>
                  Start building a new resume from scratch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CreateResumeDialog>
                  <Button className="w-full">
                    Get Started
                  </Button>
                </CreateResumeDialog>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <FileText className="h-12 w-12 mx-auto text-green-600" />
                <CardTitle className="text-lg">My Resumes</CardTitle>
                <CardDescription>
                  View and manage your existing resumes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/resumes">
                    View All
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <User className="h-12 w-12 mx-auto text-purple-600" />
                <CardTitle className="text-lg">Profile</CardTitle>
                <CardDescription>
                  Update your personal information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/profile">
                    Edit Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <Settings className="h-12 w-12 mx-auto text-gray-600" />
                <CardTitle className="text-lg">Settings</CardTitle>
                <CardDescription>
                  Customize your account settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/settings">
                    Manage
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity or Getting Started */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Getting Started</CardTitle>
                <CardDescription>
                  Follow these steps to create your first resume
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Complete your profile</p>
                    <p className="text-sm text-gray-600">Add your personal information and contact details</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Create your first resume</p>
                    <p className="text-sm text-gray-600">Use our AI-powered tools to build a professional resume</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Export and share</p>
                    <p className="text-sm text-gray-600">Download your resume as PDF or share it online</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tips & Tricks</CardTitle>
                <CardDescription>
                  Maximize your resume's impact
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <p className="font-medium">Use action verbs</p>
                  <p className="text-sm text-gray-600">Start bullet points with strong action verbs like "achieved," "led," or "developed"</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <p className="font-medium">Quantify achievements</p>
                  <p className="text-sm text-gray-600">Include numbers and percentages to show your impact</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <p className="font-medium">Tailor for each job</p>
                  <p className="text-sm text-gray-600">Customize your resume keywords for each application</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}