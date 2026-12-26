import { Button } from '#/components/ui/button'
import { aceternityComponents } from '#/data/aceternity-components'
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'

const heroTransition = (index: number) => ({
  duration: 0.35,
  delay: index * 0.06,
  ease: [0.22, 1, 0.36, 1] as const,
})

export function Hero() {
  return (
    <section>
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 pt-20 pb-20 text-center md:px-8 md:pt-28 md:pb-28">
        <div className="flex max-w-5xl flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(0)}
            className="text-sm font-medium text-muted-foreground"
          >
            {aceternityComponents.length} free Aceternity UI components
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(1)}
            className="mt-3 text-4xl font-semibold tracking-[-0.025em] text-balance text-foreground sm:text-5xl"
          >
            Aceternity UI free components, indexed in one place.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(2)}
            className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            Browse and search every free Aceternity UI component with direct
            links to official docs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(3)}
            className="mt-8 flex flex-col gap-6"
          >
            <Link to="/aceternity">
              <Button>Browse Components</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
