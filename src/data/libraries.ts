import { aceternityComponents } from './aceternity-components'

export interface LibraryEntry {
  name: string
  to: string
  website: string
  category: 'Copy-paste'
  description: string
  componentsCount: number
}

export const libraries: LibraryEntry[] = [
  {
    name: 'Aceternity UI',
    to: '/aceternity',
    website: 'https://ui.aceternity.com',
    category: 'Copy-paste',
    description:
      'Animated landing-page sections, cards, and backgrounds built with Tailwind CSS and Motion.',
    componentsCount: aceternityComponents.length,
  },
]
