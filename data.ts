import type { ContactInfo, PersonalInfo, Project, Skill } from './types'

export const personalInfo: PersonalInfo = {
  fullName: 'Juan Carlos Pérez',
  role: 'Desarrollador Full Stack',
  avatarUrl:
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', // Avatar generado aleatoriamente
  about:
    'Desarrollador apasionado por crear soluciones tecnológicas innovadoras. Especializado en React, React Native y Node.js.',
  age: 23,
}

export const contacts: ContactInfo[] = [
  {
    id: 1,
    platform: 'GitHub',
    url: 'https://github.com/juanperez',
    handle: '@juanperez',
  },
  {
    id: 2,
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/juanperez',
    handle: '@juanperez',
  },
  {
    id: 3,
    platform: 'Twitter',
    url: 'https://twitter.com/juanperez',
    handle: '@juanperez',
  },
]

export const skills: Skill[] = [
  { id: '1', emoji: '⚛️', name: 'React / React Native' },
  { id: '2', emoji: '🟨', name: 'JavaScript / TypeScript' },
  { id: '3', emoji: '🟢', name: 'Node.js' },
  { id: '4', emoji: '🎨', name: 'UI/UX Design' },
  { id: '5', emoji: '🔄', name: 'Git / GitHub' },
]

export const projects: Project[] = [
  {
    id: '1',
    emoji: '📱',
    title: 'App de Tareas',
    description: 'Aplicación móvil para gestión de tareas diarias con recordatorios',
    tags: ['React Native', 'TypeScript', 'Firebase'],
  },
  {
    id: '2',
    emoji: '🌐',
    title: 'Portfolio Personal',
    description: 'Sitio web responsive para mostrar proyectos y habilidades',
    tags: ['React', 'TailwindCSS', 'Vercel'],
  },
  {
    id: '3',
    emoji: '🛒',
    title: 'E-commerce API',
    description: 'API RESTful para una plataforma de comercio electrónico',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
]