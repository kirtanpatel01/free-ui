import { libraries } from '#/data/libraries'

interface StatsSectionProps {
  totalComponents: number
  totalExtra: number
}

export function StatsSection({
  totalComponents,
  totalExtra,
}: StatsSectionProps) {
  const stats = [
    { label: 'Libraries', value: libraries.length },
    { label: 'Components', value: totalComponents },
    { label: 'Blocks & Templates', value: totalExtra },
    { label: 'Views', value: '2' },
  ]

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8">
      <div className="rounded-[20px] bg-muted/60 p-1.5 ring-1 ring-foreground/5 dark:ring-foreground/10">
        <div className="grid grid-cols-2 divide-y divide-border/80 rounded-2xl bg-card shadow-xs ring-1 ring-foreground/5 md:grid-cols-4 md:divide-x md:divide-y-0 dark:ring-foreground/10">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-7">
              <p className="text-xs font-medium tracking-wider uppercase text-orange-600 dark:text-orange-400">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-foreground">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
