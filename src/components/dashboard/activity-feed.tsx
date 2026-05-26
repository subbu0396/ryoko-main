"use client"

import {
  MapPin,
  Download,
  CheckCircle2,
  Share2,
  PlusCircle,
} from "lucide-react"

const activities = [
  {
    icon: <PlusCircle className="w-4 h-4 text-blue-500" />,
    text: "Created trip Bali Adventure",
    time: "2 hours ago",
  },
  {
    icon: <Download className="w-4 h-4 text-orange-500" />,
    text: "Imported 3 reels from Instagram",
    time: "5 hours ago",
  },
  {
    icon: <MapPin className="w-4 h-4 text-green-500" />,
    text: "Added Tanah Lot Temple to research list",
    time: "1 day ago",
  },
  {
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
    text: "Verified 5 place cards",
    time: "2 days ago",
  },
  {
    icon: <Share2 className="w-4 h-4 text-violet-500" />,
    text: "Shared Tokyo Food Tour with Sarah",
    time: "3 days ago",
  },
]

export function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-neu-sm">
      <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
              {activity.icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-gray-700">{activity.text}</p>
              <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
