import Link from "next/link"

interface QuickActionCardProps {
  icon: React.ReactNode
  title: string
  description: string
  href: string
}

export function QuickActionCard({
  icon,
  title,
  description,
  href,
}: QuickActionCardProps) {
  return (
    <Link href={href} className="block group">
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-neu-sm transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-neu">
        <div className="flex items-start gap-3">
          <div className="text-gray-400 mt-0.5">{icon}</div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
            <p className="text-xs text-gray-500 mt-0.5">{description}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
