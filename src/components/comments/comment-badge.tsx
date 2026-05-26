interface CommentBadgeProps {
  count: number
  className?: string
}

export function CommentBadge({ count, className = "" }: CommentBadgeProps) {
  if (count === 0) return null

  return (
    <span
      className={`flex h-5 w-5 items-center justify-center rounded-full bg-brand-accent text-xs font-bold text-white ${className}`}
    >
      {count}
    </span>
  )
}
