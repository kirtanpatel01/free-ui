import * as React from 'react'
import {
  Tabs as TabsPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  TabsTab as TabsTabPrimitive,
} from '@ui-sdk/react/tabs'
import { motion } from 'motion/react'
import { cn } from '#/lib/utils'

interface TabsMotionContextValue {
  activeValue: string | null | undefined
  indicatorId: string
}

const TabsMotionContext = React.createContext<TabsMotionContextValue>({
  activeValue: undefined,
  indicatorId: 'tabs-active-indicator',
})

function Tabs({
  className,
  orientation = 'horizontal',
  value: controlledValue,
  defaultValue,
  onValueChange,
  ...props
}: React.ComponentProps<typeof TabsPrimitive>) {
  const reactId = React.useId()
  const [uncontrolledValue, setUncontrolledValue] = React.useState<
    string | null | undefined
  >(defaultValue)

  const activeValue =
    controlledValue !== undefined ? controlledValue : uncontrolledValue

  const handleValueChange: React.ComponentProps<
    typeof TabsPrimitive
  >['onValueChange'] = (nextValue, details) => {
    if (controlledValue === undefined) {
      setUncontrolledValue(nextValue)
    }
    onValueChange?.(nextValue, details)
  }

  return (
    <TabsMotionContext.Provider
      value={{ activeValue, indicatorId: `tabs-indicator-${reactId}` }}
    >
      <TabsPrimitive
        data-slot="tabs"
        orientation={orientation}
        value={controlledValue}
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        className={cn(
          'group/tabs flex gap-2 data-[orientation=horizontal]:flex-col',
          className,
        )}
        {...props}
      />
    </TabsMotionContext.Provider>
  )
}

const tabsListVariantClasses = {
  default:
    'rounded-full bg-secondary p-px shadow inset-shadow-xs',
  line: 'gap-2 border-b border-border bg-transparent p-0',
} as const

type TabsListVariant = keyof typeof tabsListVariantClasses

function TabsList({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof TabsListPrimitive> & {
  variant?: TabsListVariant
}) {
  return (
    <TabsListPrimitive
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(
        'group/tabs-list relative inline-flex w-fit items-center justify-center text-muted-foreground group-data-[orientation=horizontal]/tabs:h-10 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col',
        tabsListVariantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  value,
  children,
  ...props
}: React.ComponentProps<typeof TabsTabPrimitive>) {
  const { activeValue, indicatorId } = React.useContext(TabsMotionContext)
  const isSelected = activeValue === value

  return (
    <TabsTabPrimitive
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        'relative inline-flex h-full flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-transparent px-3.5 py-1 font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 aria-selected:text-secondary-foreground data-[selected]:text-secondary-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
        className,
      )}
      {...props}
    >
      {isSelected && (
        <motion.span
          layoutId={indicatorId}
          aria-hidden="true"
          transition={{
            type: 'spring',
            stiffness: 450,
            damping: 30,
            mass: 0.8,
          }}
          className="absolute inset-0 rounded-full bg-linear-to-tr from-primary-subtle to-primary shadow inset-shadow-xs inset-shadow-primary-inset text-black"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children as React.ReactNode}
      </span>
    </TabsTabPrimitive>
  )
}

function TabsContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPanelPrimitive>) {
  return (
    <TabsPanelPrimitive
      data-slot="tabs-content"
      className={cn('flex-1 outline-none', className)}
      {...props}
    >
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {children as React.ReactNode}
      </motion.div>
    </TabsPanelPrimitive>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
