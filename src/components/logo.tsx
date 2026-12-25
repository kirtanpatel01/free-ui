import { Link } from '@tanstack/react-router'

export function Logo() {
  return (
    <Link
      to="/"
      aria-label="free-ui home"
      className="inline-flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 rounded-md"
      >
        <rect width="32" height="32" rx="8" fill="#171717" />
        <rect
          x="7"
          y="7"
          width="11"
          height="11"
          rx="2.5"
          stroke="#FAFAFA"
          strokeWidth="2"
        />
        <rect
          x="14"
          y="14"
          width="11"
          height="11"
          rx="2.5"
          fill="#171717"
          stroke="#FAFAFA"
          strokeWidth="2"
        />
        <circle cx="22.5" cy="9.5" r="2" fill="#3B82F6" />
      </svg>
      <span className="text-base font-semibold tracking-tight text-foreground">
        free-ui
      </span>
    </Link>
  )
}
