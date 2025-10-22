// Types compartidos para la aplicación
export interface ContactInfo {
  id: number
  platform: string
  url: string
  handle: string
}

export interface Skill {
  id: string
  emoji: string
  name: string
}

export interface Project {
  id: string
  emoji: string
  title: string
  description: string
  tags: string[]
}

export interface PersonalInfo {
  fullName: string
  role: string
  avatarUrl: string
  about: string
  age: number
}