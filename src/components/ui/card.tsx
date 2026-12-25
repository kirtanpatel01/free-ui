import * as React from 'react'
import { cn } from '#/lib/utils'

function Card({
  className,
  size = 'default',
  featured = false,
  ...props
}: React.ComponentProps<'div'> & {
  size?: 'default' | 'sm'
  featured?: boolean
}) {
  return (
    <div
      data-slot="card-bezel"
      className={cn(
        'h-full rounded-[20px] p-1 transition-all duration-200 ring-1',
        featured
          ? 'bg-muted/80 ring-orange-500/20 shadow-sm shadow-orange-500/5 hover:ring-orange-500/35'
          : 'bg-muted/60 ring-foreground/5 hover:bg-muted hover:ring-foreground/10 dark:ring-foreground/10 dark:hover:ring-foreground/20',
      )}
    >
      <div
        data-slot="card"
        data-size={size}
        className={cn(
          'group/card flex h-full flex-col gap-(--card-spacing) overflow-hidden rounded-2xl bg-card py-(--card-spacing) text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_6px_16px_rgba(0,0,0,0.03)] ring-1 ring-foreground/5 dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)] dark:ring-foreground/10 [--card-spacing:--spacing(5)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)]',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        'group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)',
        className,
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={cn('text-base font-medium tracking-tight', className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('text-muted-foreground', className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        className,
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cn('px-(--card-spacing)', className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'flex items-center px-(--card-spacing) [.border-t]:pt-(--card-spacing)',
        className,
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
