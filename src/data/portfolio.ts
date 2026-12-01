import angularIcon from '../../assets/icons/technologies/angular.svg'
import csharpIcon from '../../assets/icons/technologies/csharp.svg'
import hibernateIcon from '../../assets/icons/technologies/hibernate.svg'
import javaIcon from '../../assets/icons/technologies/java.svg'
import javascriptIcon from '../../assets/icons/technologies/javascript.svg'
import microsoftSqlServerIcon from '../../assets/icons/technologies/microsoftsqlserver.svg'
import nextjsIcon from '../../assets/icons/technologies/nextjs.svg'
import rustIcon from '../../assets/icons/technologies/rust.svg'
import springIcon from '../../assets/icons/technologies/spring.svg'
import tauriIcon from '../../assets/icons/technologies/tauri.svg'
import typescriptIcon from '../../assets/icons/technologies/typescript.svg'
import viteIcon from '../../assets/icons/technologies/vite.svg'
import dotnetIcon from '../../assets/icons/dotnet.svg'
import mongodbIcon from '../../assets/icons/mongodb.svg'
import reactIcon from '../../assets/icons/react.svg'

export interface Technology {
  name: string
  icon?: string
  iconClass?: string
}

export interface Experience {
  company: string
  position: string
  status: string
  period: string
  description: string
  technologies: string[]
}

export interface TechnologyGroup {
  name: string
  icon: string
  tone: 'blue' | 'pink' | 'green'
  technologies: Technology[]
}

export interface Project {
  number: string
  name: string
  description: string
  stack: string[]
  repository: string
}

export const experiences: Experience[] = [
  {
    company: 'Sepidz',
    position: 'Software Developer / Web Developer',
    status: 'CURRENT',
    period: 'JUN 2024–PRESENT',
    description:
      'Develops Sepidz and Sima accounting products, REST APIs, and scalable systems with SQL Server optimization, legacy refactoring, Clean Architecture, and DDD.',
    technologies: [
      'React',
      'Next.js',
      'C#',
      'ASP.NET Core',
      'EF Core',
      'SQL Server',
      'Angular',
      'Clean Architecture',
      'DDD',
      'Docker',
    ],
  },
  {
    company: 'IraniExpert',
    position: 'Front-End Developer',
    status: 'PREVIOUS',
    period: 'DEC 2021–MAY 2024',
    description:
      'Built websites, user panels, dashboards, and supporting APIs for financial and Forex products using modern frontend frameworks and SSG/SSR.',
    technologies: ['Angular', '.NET', 'TypeScript', 'RxJS', 'SSG / SSR', 'Node.js', 'Express'],
  },
]

export const technologyGroups: TechnologyGroup[] = [
  {
    name: 'Backend & Systems',
    icon: dotnetIcon,
    tone: 'blue',
    technologies: [
      { name: 'C#', icon: csharpIcon },
      { name: '.NET', icon: dotnetIcon },
      { name: 'Java', icon: javaIcon },
      { name: 'Spring', icon: springIcon },
      { name: 'Spring Boot', icon: springIcon },
      { name: 'JDBC / JPA', icon: javaIcon },
      { name: 'Hibernate', icon: hibernateIcon },
      { name: 'Rust', icon: rustIcon, iconClass: 'technology-icon-invert' },
      { name: 'Tauri', icon: tauriIcon },
    ],
  },
  {
    name: 'Frontend',
    icon: reactIcon,
    tone: 'pink',
    technologies: [
      { name: 'Angular', icon: angularIcon },
      { name: 'React', icon: reactIcon },
      { name: 'Next.js', icon: nextjsIcon },
      { name: 'Vite', icon: viteIcon },
      { name: 'JavaScript', icon: javascriptIcon },
      { name: 'TypeScript', icon: typescriptIcon },
    ],
  },
  {
    name: 'Databases',
    icon: mongodbIcon,
    tone: 'green',
    technologies: [
      { name: 'SQL', icon: microsoftSqlServerIcon },
      { name: 'MongoDB', icon: mongodbIcon },
    ],
  },
]

export const projects: Project[] = [
  {
    number: 'PROJECT_01',
    name: 'Vidly Practice API',
    description:
      'REST API for a movie-rental application, using DDD to separate business rules and Jest with TDD for reliable endpoints.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Pug', 'Joi', 'Jest', 'TDD', 'DDD'],
    repository: 'https://github.com/beygiamin/vidly-practice-api',
  },
  {
    number: 'PROJECT_02',
    name: 'Loomi',
    description:
      'Desktop movie-library app in development. Its shell and frontend are in place; local scanning and metadata integration are planned.',
    stack: ['React', 'Rust', 'Tauri', 'Vite'],
    repository: 'https://github.com/beygiamin/Loomi',
  },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/beygiamin', tone: 'github' },
  { label: 'Telegram', href: 'https://t.me/beygi_a', tone: 'telegram' },
  { label: 'Instagram', href: 'https://www.instagram.com/beygi_a/', tone: 'instagram' },
  { label: 'Letterboxd', href: 'https://boxd.it/7WykT', tone: 'letterboxd' },
] as const

export const contactEmail = 'contact@developer.portfolio'
