import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface ResumeEditorProps {
  params: {
    id: string
  }
}

export default function ResumeEditor({ params }: ResumeEditorProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/home">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Dashboard
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <h1 className="text-2xl font-bold">Resume Editor</h1>
              <p className="text-lg">Resume ID: <code className="bg-gray-100 px-2 py-1 rounded">{params.id}</code></p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}