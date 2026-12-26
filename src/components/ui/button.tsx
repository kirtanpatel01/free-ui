import * as React from 'react'
import { cn } from '#/lib/utils'

const baseButtonClasses =
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full shadow border border-transparent inset-shadow-xs bg-clip-padding font-medium whitespace-nowrap transition-all duration-200 ease-in-out outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4'

const buttonVariantClasses = {
  default:
    'border-primary-border bg-linear-to-b from-primary-subtle to-primary text-primary-foreground inset-shadow-primary-inset hover:from-primary hover:to-primary-hover',
  outline:
    'border-outline-border bg-linear-to-b from-outline to-outline-subtle text-outline-foreground hover:from-outline-subtle hover:to-outline-hover',
  secondary:
    'border-secondary-border bg-linear-to-b from-secondary-subtle to-secondary text-secondary-foreground inset-shadow-secondary-inset hover:from-secondary hover:to-secondary-hover',
  ghost: 'text-foreground hover:bg-muted hover:text-foreground',
  destructive:
    'bg-destructive text-destructive-foreground hover:bg-destructive/85',
  link: 'text-foreground underline-offset-4 hover:underline',
} as const

const buttonSizeClasses = {
  default: 'h-10 gap-1.5 px-4',
  xs: 'h-6 gap-1 px-2 [&_svg:not([class*="size-"])]:size-3 text-xs font-light tracking-wide',
  sm: 'h-8 gap-1.5 px-3 text-sm',
  lg: 'h-12 gap-2 px-5 text-lg font-medium tracking-wide',
  icon: 'size-9 border-none',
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
