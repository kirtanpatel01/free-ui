import * as React from 'react'
import { cn } from '#/lib/utils'

const baseInputClasses =
  'flex w-full rounded-full border border-border bg-background text-foreground shadow-xs inset-shadow-2xs inset-shadow-secondary transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-transparent'

const inputSizeClasses = {
  sm: 'h-8 px-3 text-xs',
  default: 'h-9 px-4 text-sm',
  lg: 'h-10 px-5 text-sm',
} as const

export type InputSize = keyof typeof inputSizeClasses

export function inputStyles({
  size = 'default',
  className,
}: {
  size?: InputSize
  className?: string
} = {}) {
  return cn(baseInputClasses, inputSizeClasses[size], className)
}

export interface InputProps
  extends Omit<React.ComponentProps<'input'>, 'size'> {
  size?: InputSize
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', size = 'default', ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        data-slot="input"
        data-size={size}
        className={inputStyles({ size, className })}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'
