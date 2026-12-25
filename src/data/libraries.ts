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
  componentsCount: number
  extraCount?: number
  extraLabel?: string
}

export const libraries: LibraryEntry[] = [
  {
    name: 'Aceternity UI',
    to: '/acerternity',
    website: 'https://ui.aceternity.com',
    category: 'Copy-paste',
    componentsCount: aceternityComponents.length,
  },
  {
    name: 'Ark UI',
    to: '/ark-ui',
    website: 'https://ark-ui.com',
    category: 'Primitives',
    componentsCount: arkUiComponents.length,
  },
  {
    name: 'Base UI',
    to: '/base-ui',
    website: 'https://base-ui.com',
    category: 'Primitives',
    componentsCount: baseUiComponents.length,
  },
  {
    name: 'Chakra UI',
    to: '/chakra-ui',
    website: 'https://chakra-ui.com',
    category: 'Component Kit',
    componentsCount: chakraUiComponents.length,
  },
  {
    name: 'HeroUI',
    to: '/heroui',
    website: 'https://www.heroui.com',
    category: 'Component Kit',
    componentsCount: heroUiComponents.length,
  },
  {
    name: 'Magic UI',
    to: '/magic-ui',
    website: 'https://magicui.design',
    category: 'Copy-paste',
    componentsCount: magicUiComponents.length,
  },
  {
    name: 'Mantine',
    to: '/mantine',
    website: 'https://mantine.dev',
    category: 'Component Kit',
    componentsCount: mantineComponents.length,
    extraCount: mantineBlocks.length,
    extraLabel: 'Blocks',
  },
  {
    name: 'MUI',
    to: '/mui',
    website: 'https://mui.com/material-ui',
    category: 'Component Kit',
    componentsCount: muiComponents.length,
    extraCount: muiTemplates.length,
    extraLabel: 'Templates',
  },
  {
    name: 'Radix UI',
    to: '/radix-ui',
    website: 'https://www.radix-ui.com',
    category: 'Primitives',
    componentsCount: radixUiComponents.length,
  },
  {
    name: 'React Aria',
    to: '/react-aria',
    website: 'https://react-aria.adobe.com',
    category: 'Primitives',
    componentsCount: reactAriaComponents.length,
    extraCount: reactAriaExamples.length,
    extraLabel: 'Examples',
  },
  {
    name: 'Untitled UI',
    to: '/untitled-ui',
    website: 'https://www.untitledui.com/react',
    category: 'Copy-paste',
    componentsCount: untitledUiComponents.length,
  },
]
