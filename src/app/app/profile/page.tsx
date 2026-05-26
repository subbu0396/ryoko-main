"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { AnimatedSection } from "@/components/shared/animated-section"
import { MOCK_USER, PLACE_CATEGORIES } from "@/lib/constants"
import { useTripStore } from "@/stores/trip-store"
import { usePlaceStore } from "@/stores/place-store"
import { useReelStore } from "@/stores/reel-store"

export default function ProfilePage() {
  const trips = useTripStore((s) => s.trips)
  const placeCards = usePlaceStore((s) => s.placeCards)
  const researchLists = usePlaceStore((s) => s.researchLists)
  const importJobs = useReelStore((s) => s.importJobs)

  const [name, setName] = useState<string>(MOCK_USER.name)
  const [email, setEmail] = useState<string>(MOCK_USER.email)
  const [bio, setBio] = useState("Travel enthusiast and reel collector. Always planning the next adventure.")
  const [pace, setPace] = useState("normal")
  const [currency, setCurrency] = useState("USD")
  const [favoriteCategories, setFavoriteCategories] = useState<string[]>([
    "restaurant",
    "attraction",
    "cafe",
  ])

  const initial = MOCK_USER.name.charAt(0).toUpperCase()

  function toggleCategory(value: string) {
    setFavoriteCategories((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    )
  }

  function handleSaveInfo(e: React.FormEvent) {
    e.preventDefault()
    toast.success("Profile updated successfully!")
  }

  function handleSavePreferences(e: React.FormEvent) {
    e.preventDefault()
    toast.success("Preferences saved!")
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/app"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      {/* Profile header */}
      <AnimatedSection>
        <div className="flex items-center gap-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-200 text-gray-600 text-3xl font-semibold shrink-0">
            {initial}
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{MOCK_USER.name}</h1>
            <p className="text-sm text-gray-500">{MOCK_USER.email}</p>
            <p className="text-sm text-gray-400 mt-0.5">Member since March 2026</p>
          </div>
        </div>
      </AnimatedSection>

      {/* Section 1: Personal Information */}
      <AnimatedSection delay={0.1}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h2>
          <form onSubmit={handleSaveInfo} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="profile-name" className="text-sm font-medium text-gray-700">
                  Name
                </label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-email" className="text-sm font-medium text-gray-700">
                  Email
                </label>
                <Input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="profile-bio" className="text-sm font-medium text-gray-700">
                Bio
              </label>
              <Textarea
                id="profile-bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
              />
            </div>
            <div className="flex justify-end">
              <Button
                type="submit"
                className="rounded-full bg-brand-accent text-white hover:bg-brand-accent/90"
              >
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </AnimatedSection>

      {/* Section 2: Travel Preferences */}
      <AnimatedSection delay={0.2}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Travel Preferences</h2>
          <form onSubmit={handleSavePreferences} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Preferred pace
                </label>
                <Select value={pace} onValueChange={setPace}>
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relaxed">Relaxed</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="packed">Packed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Default currency
                </label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                    <SelectItem value="JPY">JPY</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">
                Favorite categories
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PLACE_CATEGORIES.map((cat) => (
                  <div key={cat.value} className="flex items-center gap-2">
                    <Checkbox
                      id={`cat-${cat.value}`}
                      checked={favoriteCategories.includes(cat.value)}
                      onCheckedChange={() => toggleCategory(cat.value)}
                    />
                    <label htmlFor={`cat-${cat.value}`} className="text-sm text-gray-600 cursor-pointer">
                      {cat.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                className="rounded-full bg-brand-accent text-white hover:bg-brand-accent/90"
              >
                Save Preferences
              </Button>
            </div>
          </form>
        </div>
      </AnimatedSection>

      {/* Section 3: Stats */}
      <AnimatedSection delay={0.3}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Stats</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Trips", value: trips.length },
              { label: "Places", value: placeCards.length },
              { label: "Lists", value: researchLists.length },
              { label: "Reels", value: importJobs.length },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-gray-50 p-4 text-center shadow-neu-sm"
              >
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Section 4: Danger Zone */}
      <AnimatedSection delay={0.4}>
        <div className="rounded-2xl bg-white p-6 shadow-neu border border-red-100">
          <h2 className="text-lg font-semibold text-red-600 mb-4">Danger Zone</h2>
          <p className="text-sm text-gray-500 mb-4">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <Dialog>
            <DialogTrigger
              render={
                <Button variant="destructive" className="rounded-full">
                  Delete Account
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete Account</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete your account? This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose
                  render={
                    <Button variant="outline">
                      Cancel
                    </Button>
                  }
                />
                <Button
                  variant="destructive"
                  onClick={() => toast.info("This is a demo — no account deleted")}
                >
                  Delete
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </AnimatedSection>
    </div>
  )
}
