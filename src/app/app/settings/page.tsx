"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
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

function ToggleSwitch({
  id,
  label,
  checked,
  onChange,
}: {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <label htmlFor={id} className="text-sm text-gray-700 cursor-pointer">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? "bg-brand-accent" : "bg-gray-200"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(false)
  const [tripReminders, setTripReminders] = useState(true)
  const [collaborationUpdates, setCollaborationUpdates] = useState(true)
  const [weeklyDigest, setWeeklyDigest] = useState(false)

  const [profileVisibility, setProfileVisibility] = useState("friends")
  const [showTripsOnExplore, setShowTripsOnExplore] = useState(true)
  const [allowSharingInvites, setAllowSharingInvites] = useState(true)

  return (
    <div className="space-y-6">
      {/* Header */}
      <AnimatedSection>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your account and preferences</p>
        </div>
      </AnimatedSection>

      {/* Section 1: Notifications */}
      <AnimatedSection delay={0.1}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Notifications</h2>
          <div className="divide-y divide-gray-100">
            <ToggleSwitch
              id="email-notifications"
              label="Email notifications"
              checked={emailNotifications}
              onChange={setEmailNotifications}
            />
            <ToggleSwitch
              id="push-notifications"
              label="Push notifications"
              checked={pushNotifications}
              onChange={setPushNotifications}
            />
            <ToggleSwitch
              id="trip-reminders"
              label="Trip reminders"
              checked={tripReminders}
              onChange={setTripReminders}
            />
            <ToggleSwitch
              id="collaboration-updates"
              label="Collaboration updates"
              checked={collaborationUpdates}
              onChange={setCollaborationUpdates}
            />
            <ToggleSwitch
              id="weekly-digest"
              label="Weekly digest"
              checked={weeklyDigest}
              onChange={setWeeklyDigest}
            />
          </div>
        </div>
      </AnimatedSection>

      {/* Section 2: Privacy */}
      <AnimatedSection delay={0.2}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Privacy</h2>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">
                Profile visibility
              </label>
              <Select value={profileVisibility} onValueChange={setProfileVisibility}>
                <SelectTrigger className="h-10 w-full sm:w-60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="friends">Friends Only</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="show-trips"
                checked={showTripsOnExplore}
                onCheckedChange={(checked) => setShowTripsOnExplore(checked === true)}
              />
              <label htmlFor="show-trips" className="text-sm text-gray-700 cursor-pointer">
                Show my trips on explore
              </label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="allow-invites"
                checked={allowSharingInvites}
                onCheckedChange={(checked) => setAllowSharingInvites(checked === true)}
              />
              <label htmlFor="allow-invites" className="text-sm text-gray-700 cursor-pointer">
                Allow trip sharing invites
              </label>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Section 3: Connected Accounts */}
      <AnimatedSection delay={0.3}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Connected Accounts</h2>
          <div className="divide-y divide-gray-100">
            {/* Instagram */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <svg className="h-5 w-5 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-gray-900">Instagram</p>
                  <p className="text-xs text-gray-500">Connected as @alex.travels</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.success("Instagram disconnected")}
              >
                Disconnect
              </Button>
            </div>
            {/* TikTok */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.28 0 .56.04.81.11v-3.5a6.37 6.37 0 0 0-.81-.05A6.34 6.34 0 0 0 3.15 15.2 6.34 6.34 0 0 0 9.49 21.54a6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.8 1.54V6.82a4.85 4.85 0 0 1-1.04-.13z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-gray-900">TikTok</p>
                  <p className="text-xs text-gray-500">Not connected</p>
                </div>
              </div>
              <Button
                size="sm"
                className="rounded-full bg-brand-accent text-white hover:bg-brand-accent/90"
                onClick={() => toast.success("TikTok connected")}
              >
                Connect
              </Button>
            </div>
            {/* Google */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-gray-900">Google</p>
                  <p className="text-xs text-gray-500">Connected</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.success("Google disconnected")}
              >
                Disconnect
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Section 4: Data & Export */}
      <AnimatedSection delay={0.4}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Data & Export</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => toast.success("Data export started. You'll receive an email.")}
            >
              Export all data
            </Button>
            <Dialog>
              <DialogTrigger
                render={
                  <Button variant="destructive">
                    Clear all places
                  </Button>
                }
              />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Clear All Places</DialogTitle>
                  <DialogDescription>
                    This will remove all saved places from your account. This action cannot be undone.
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
                    onClick={() => toast.info("This is a demo — no data cleared")}
                  >
                    Clear
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button
              variant="outline"
              onClick={() => toast.success("Search history cleared")}
            >
              Clear search history
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* Section 5: About */}
      <AnimatedSection delay={0.5}>
        <div className="rounded-2xl bg-white p-6 shadow-neu">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
          <div className="space-y-2 text-sm">
            <p className="text-gray-500">
              Version: <span className="text-gray-700 font-medium">Ryoko v0.1.0</span>
            </p>
            <Separator />
            <div className="flex flex-col gap-1 pt-1">
              <a href="#" className="text-brand-accent hover:underline">Terms of Service</a>
              <a href="#" className="text-brand-accent hover:underline">Privacy Policy</a>
              <a href="#" className="text-brand-accent hover:underline">Contact Support</a>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
