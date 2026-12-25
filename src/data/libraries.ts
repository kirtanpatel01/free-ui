import { aceternityComponents } from './aceternity-components'
import { arkUiComponents } from './ark-ui-components'
import { baseUiComponents } from './base-ui-components'
import { chakraUiComponents } from './chakra-ui-components'
import { heroUiComponents } from './heroui-components'
import { magicUiComponents } from './magic-ui-components'
import { mantineBlocks } from './mantine-blocks'
import { mantineComponents } from './mantine-components'
import { muiComponents } from './mui-components'
import { muiTemplates } from './mui-templates'
import { radixUiComponents } from './radix-ui-components'
import { reactAriaComponents } from './react-aria-components'
import { reactAriaExamples } from './react-aria-examples'
import { untitledUiComponents } from './untitled-ui-components'

export interface LibraryEntry {
  name: string
  to: string
  website: string
  category: 'Copy-paste' | 'Primitives' | 'Component Kit'
  description: string
  componentsCount: number
  extraCount?: number
  extraLabel?: string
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
  {
    name: 'Ark UI',
    to: '/ark-ui',
    website: 'https://ark-ui.com',
    category: 'Primitives',
    description:
      'State-machine driven headless UI primitives powered by Zag.js for React.',
    componentsCount: arkUiComponents.length,
  },
  {
    name: 'Base UI',
    to: '/base-ui',
    website: 'https://base-ui.com',
    category: 'Primitives',
    description:
      'Unstyled React components from the MUI and Radix teams focused on accessibility.',
    componentsCount: baseUiComponents.length,
  },
  {
    name: 'Chakra UI',
    to: '/chakra-ui',
    website: 'https://chakra-ui.com',
    category: 'Component Kit',
    description:
      'Accessible, composable React component system with style props and built-in theming.',
    componentsCount: chakraUiComponents.length,
  },
  {
    name: 'HeroUI',
    to: '/heroui',
    website: 'https://www.heroui.com',
    category: 'Component Kit',
    description:
      'Tailwind CSS and React Aria based UI kit with built-in dark mode and variants.',
    componentsCount: heroUiComponents.length,
  },
  {
    name: 'Magic UI',
    to: '/magic-ui',
    website: 'https://magicui.design',
    category: 'Copy-paste',
    description:
      'Motion-heavy marketing components, marquees, beams, and text effects.',
    componentsCount: magicUiComponents.length,
  },
  {
    name: 'Mantine',
    to: '/mantine',
    website: 'https://mantine.dev',
    category: 'Component Kit',
    description:
      'Full-featured React suite with 130+ components, hooks, and 120+ responsive UI blocks.',
    componentsCount: mantineComponents.length,
    extraCount: mantineBlocks.length,
    extraLabel: 'Blocks',
  },
  {
    name: 'MUI',
    to: '/mui',
    website: 'https://mui.com/material-ui',
    category: 'Component Kit',
    description:
      'Material Design React components alongside free dashboard, blog, and checkout templates.',
    componentsCount: muiComponents.length,
    extraCount: muiTemplates.length,
    extraLabel: 'Templates',
  },
  {
    name: 'Radix UI',
    to: '/radix-ui',
    website: 'https://www.radix-ui.com',
    category: 'Primitives',
    description:
      'Unstyled, accessible low-level UI primitives with complete WAI-ARIA keyboard support.',
    componentsCount: radixUiComponents.length,
  },
  {
    name: 'React Aria',
    to: '/react-aria',
    website: 'https://react-aria.adobe.com',
    category: 'Primitives',
    description:
      'Adobe’s accessible, internationalized UI primitives and interactive pattern examples.',
    componentsCount: reactAriaComponents.length,
    extraCount: reactAriaExamples.length,
    extraLabel: 'Examples',
  },
  {
    name: 'Untitled UI',
    to: '/untitled-ui',
    website: 'https://www.untitledui.com/react',
    category: 'Copy-paste',
    description:
      'Production-ready Tailwind CSS and React Aria components for SaaS interfaces.',
    componentsCount: untitledUiComponents.length,
  },
]
