import * as React from 'react'
import { cn } from '#/lib/utils'

const baseButtonClasses =
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg shadow border border-transparent inset-shadow-2xs inset-shadow-orange-300/30 bg-clip-padding font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4'

const buttonVariantClasses = {
  default:
    'border-orange-700 bg-linear-to-b from-orange-400 to-orange-600 text-primary-foreground hover:bg-primary/85',
  outline:
    'border-border inset-shadow-secondary bg-background text-foreground hover:bg-muted hover:text-foreground dark:bg-transparent dark:hover:bg-muted',
  secondary:
    'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground',
  ghost: 'text-foreground hover:bg-muted hover:text-foreground',
  destructive:
    'bg-destructive text-destructive-foreground hover:bg-destructive/85',
  link: 'text-foreground underline-offset-4 hover:underline',
} as const

const buttonSizeClasses = {
  default: 'h-9 gap-1.5 px-4',
  xs: 'h-6 gap-1 px-2 [&_svg:not([class*="size-"])]:size-3',
  sm: 'h-8 gap-1.5 px-3 text-xs',
  lg: 'h-10 gap-2 px-5',
  icon: 'size-9',
  'icon-xs': 'size-6 [&_svg:not([class*="size-"])]:size-3',
  'icon-sm': 'size-8',
  'icon-lg': 'size-10',
} as const

export type ButtonVariant = keyof typeof buttonVariantClasses
export type ButtonSize = keyof typeof buttonSizeClasses

export function buttonStyles({
  variant = 'default',
  size = 'default',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}) {
  return cn(
    baseButtonClasses,
    buttonVariantClasses[variant],
    buttonSizeClasses[size],
    className,
  )
}

export interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  className,
  variant = 'default',
  size = 'default',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  )
}
