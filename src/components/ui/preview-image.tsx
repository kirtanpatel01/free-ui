import { cn } from '#/lib/utils'
import * as React from 'react'

interface PreviewImageProps {
  src?: string
  alt: string
  className?: string
  imgClassName?: string
}

export function PreviewImage({
  src,
  alt,
  className,
  imgClassName,
}: PreviewImageProps) {
  const [failed, setFailed] = React.useState(false)

  if (!src || failed) {
    return (
      <div
        data-slot="preview-image"
        className={cn(
          'flex aspect-[1200/630] w-full items-center justify-center border-b border-border/70 bg-muted/50 px-4 text-center',
          className,
        )}
      >
        <span className="truncate text-xs font-medium text-muted-foreground">
          {alt}
        </span>
      </div>
    )
  }

  return (
    <div
      data-slot="preview-image"
      className={cn(
        'aspect-[1200/630] w-full overflow-hidden border-b border-border/70 bg-muted/50',
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        width={1200}
        height={630}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={cn(
          'size-full transition-transform duration-300 group-hover:scale-[1.02]',
          src.includes('assets.aceternity.com')
            ? 'object-cover'
            : 'object-contain',
          imgClassName,
        )}
      />
    </div>
  )
}
