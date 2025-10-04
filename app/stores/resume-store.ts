import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

export interface Experience {
  id: string
  company: string
  position: string
  description?: string
  startDate: Date
  endDate?: Date
  isCurrent: boolean
}

export interface Education {
  id: string
  school: string
  degree: string
  field?: string
  startDate: Date
  endDate?: Date
  gpa?: number
}

export interface Skill {
  id: string
  name: string
  category: string
  level: string
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  url?: string
  githubUrl?: string
  startDate?: Date
  endDate?: Date
}

export interface Resume {
  id: string
  title: string
  description?: string
  experiences: Experience[]
  educations: Education[]
  skills: Skill[]
  projects: Project[]
}

interface ResumeState {
  // Current resume being edited
  currentResume: Resume | null
  
  // All resumes for the user
  resumes: Resume[]
  
  // UI state
  isLoading: boolean
  error: string | null
  
  // Actions
  setCurrentResume: (resume: Resume | null) => void
  addResume: (resume: Resume) => void
  updateResume: (resumeId: string, updates: Partial<Resume>) => void
  deleteResume: (resumeId: string) => void
  
  // Experience actions
  addExperience: (experience: Experience) => void
  updateExperience: (experienceId: string, updates: Partial<Experience>) => void
  deleteExperience: (experienceId: string) => void
  
  // Education actions
  addEducation: (education: Education) => void
  updateEducation: (educationId: string, updates: Partial<Education>) => void
  deleteEducation: (educationId: string) => void
  
  // Skill actions
  addSkill: (skill: Skill) => void
  updateSkill: (skillId: string, updates: Partial<Skill>) => void
  deleteSkill: (skillId: string) => void
  
  // Project actions
  addProject: (project: Project) => void
  updateProject: (projectId: string, updates: Partial<Project>) => void
  deleteProject: (projectId: string) => void
  
  // Utility actions
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

export const useResumeStore = create<ResumeState>()(
  devtools(
    persist(
      (set, get) => ({
        currentResume: null,
        resumes: [],
        isLoading: false,
        error: null,
        
        setCurrentResume: (resume) => set({ currentResume: resume }),
        
        addResume: (resume) => set((state) => ({ 
          resumes: [...state.resumes, resume],
          currentResume: resume
        })),
        
        updateResume: (resumeId, updates) => set((state) => ({
          resumes: state.resumes.map(resume => 
            resume.id === resumeId ? { ...resume, ...updates } : resume
          ),
          currentResume: state.currentResume?.id === resumeId 
            ? { ...state.currentResume, ...updates } 
            : state.currentResume
        })),
        
        deleteResume: (resumeId) => set((state) => ({
          resumes: state.resumes.filter(resume => resume.id !== resumeId),
          currentResume: state.currentResume?.id === resumeId ? null : state.currentResume
        })),
        
        // Experience actions
        addExperience: (experience) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            experiences: [...state.currentResume.experiences, experience]
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        updateExperience: (experienceId, updates) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            experiences: state.currentResume.experiences.map(exp =>
              exp.id === experienceId ? { ...exp, ...updates } : exp
            )
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        deleteExperience: (experienceId) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            experiences: state.currentResume.experiences.filter(exp => exp.id !== experienceId)
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        // Education actions
        addEducation: (education) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            educations: [...state.currentResume.educations, education]
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        updateEducation: (educationId, updates) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            educations: state.currentResume.educations.map(edu =>
              edu.id === educationId ? { ...edu, ...updates } : edu
            )
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        deleteEducation: (educationId) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            educations: state.currentResume.educations.filter(edu => edu.id !== educationId)
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        // Skill actions
        addSkill: (skill) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            skills: [...state.currentResume.skills, skill]
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        updateSkill: (skillId, updates) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            skills: state.currentResume.skills.map(skill =>
              skill.id === skillId ? { ...skill, ...updates } : skill
            )
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        deleteSkill: (skillId) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            skills: state.currentResume.skills.filter(skill => skill.id !== skillId)
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        // Project actions
        addProject: (project) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            projects: [...state.currentResume.projects, project]
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        updateProject: (projectId, updates) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            projects: state.currentResume.projects.map(project =>
              project.id === projectId ? { ...project, ...updates } : project
            )
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        deleteProject: (projectId) => set((state) => {
          if (!state.currentResume) return state
          const updatedResume = {
            ...state.currentResume,
            projects: state.currentResume.projects.filter(project => project.id !== projectId)
          }
          return {
            currentResume: updatedResume,
            resumes: state.resumes.map(resume =>
              resume.id === updatedResume.id ? updatedResume : resume
            )
          }
        }),
        
        // Utility actions
        setLoading: (loading) => set({ isLoading: loading }),
        setError: (error) => set({ error }),
        clearError: () => set({ error: null }),
      }),
      {
        name: 'resume-storage',
        partialize: (state) => ({ 
          resumes: state.resumes,
          currentResume: state.currentResume 
        }),
      }
    ),
    {
      name: 'resume-store',
    }
  )
)