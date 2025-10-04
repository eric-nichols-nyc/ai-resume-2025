export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      resumes: {
        Row: {
          id: string
          title: string
          description: string | null
          user_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          user_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          user_id?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "resumes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      experiences: {
        Row: {
          id: string
          company: string
          position: string
          description: string | null
          start_date: string
          end_date: string | null
          is_current: boolean
          resume_id: string
        }
        Insert: {
          id?: string
          company: string
          position: string
          description?: string | null
          start_date: string
          end_date?: string | null
          is_current?: boolean
          resume_id: string
        }
        Update: {
          id?: string
          company?: string
          position?: string
          description?: string | null
          start_date?: string
          end_date?: string | null
          is_current?: boolean
          resume_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "experiences_resume_id_fkey"
            columns: ["resume_id"]
            isOneToOne: false
            referencedRelation: "resumes"
            referencedColumns: ["id"]
          }
        ]
      }
      educations: {
        Row: {
          id: string
          school: string
          degree: string
          field: string | null
          start_date: string
          end_date: string | null
          gpa: number | null
          resume_id: string
        }
        Insert: {
          id?: string
          school: string
          degree: string
          field?: string | null
          start_date: string
          end_date?: string | null
          gpa?: number | null
          resume_id: string
        }
        Update: {
          id?: string
          school?: string
          degree?: string
          field?: string | null
          start_date?: string
          end_date?: string | null
          gpa?: number | null
          resume_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "educations_resume_id_fkey"
            columns: ["resume_id"]
            isOneToOne: false
            referencedRelation: "resumes"
            referencedColumns: ["id"]
          }
        ]
      }
      skills: {
        Row: {
          id: string
          name: string
          category: string
          level: string
          resume_id: string
        }
        Insert: {
          id?: string
          name: string
          category: string
          level: string
          resume_id: string
        }
        Update: {
          id?: string
          name?: string
          category?: string
          level?: string
          resume_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skills_resume_id_fkey"
            columns: ["resume_id"]
            isOneToOne: false
            referencedRelation: "resumes"
            referencedColumns: ["id"]
          }
        ]
      }
      projects: {
        Row: {
          id: string
          name: string
          description: string
          technologies: string[]
          url: string | null
          github_url: string | null
          start_date: string | null
          end_date: string | null
          resume_id: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          technologies: string[]
          url?: string | null
          github_url?: string | null
          start_date?: string | null
          end_date?: string | null
          resume_id: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          technologies?: string[]
          url?: string | null
          github_url?: string | null
          start_date?: string | null
          end_date?: string | null
          resume_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_resume_id_fkey"
            columns: ["resume_id"]
            isOneToOne: false
            referencedRelation: "resumes"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}