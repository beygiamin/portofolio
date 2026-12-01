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
    company: 'Sepidz Software Solutions',
    position: 'Senior Software Developer',
    status: 'CURRENT',
    description:
      'Leading core architecture and full-stack feature delivery for enterprise-grade applications. Designing high-throughput APIs, optimizing database queries, and mentoring engineers on clean code practices.',
    technologies: ['.NET', 'Angular', 'SQL', 'MongoDB'],
  },
  {
    company: 'IraniExpert',
    position: 'Software Developer',
    status: 'PREVIOUS',
    description:
      'Engineered reliable backend services and responsive web interfaces. Built modular RESTful APIs, managed relational schemas, and delivered end-to-end business workflows.',
    technologies: ['.NET', 'Angular', 'SQL'],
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
    name: 'PulseOps Enterprise Core',
    description:
      'High-availability microservice orchestrator built with .NET 8, SQL Server, and an Angular real-time operations dashboard.',
    stack: ['.NET', 'Angular', 'SQL'],
    repository: 'https://github.com',
  },
  {
    number: 'PROJECT_02',
    name: 'ForgeDesk Telemetry',
    description:
      'Lightweight cross-platform desktop system monitor powered by Rust + Tauri with a snappy React + TypeScript UI.',
    stack: ['Rust', 'Tauri', 'React'],
    repository: 'https://github.com',
  },
  {
    number: 'PROJECT_03',
    name: 'LedgerFlow Mesh',
    description:
      'Event-driven financial ledger engine engineered with Java, Spring Boot, Hibernate, and MongoDB for audit-grade reliability.',
    stack: ['Java', 'Spring', 'MongoDB'],
    repository: 'https://github.com',
  },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com', icon: '↗', tone: 'github' },
  { label: 'Telegram', href: 'https://t.me', icon: '✈', tone: 'telegram' },
  { label: 'Instagram', href: 'https://instagram.com', icon: '◎', tone: 'instagram' },
  { label: 'Letterboxd', href: 'https://letterboxd.com', icon: '▣', tone: 'letterboxd' },
] as const

export const contactEmail = 'contact@developer.portfolio'
