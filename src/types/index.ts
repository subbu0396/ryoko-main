// ── Union Types ──────────────────────────────────────────────────────────────

export type Platform = "instagram" | "tiktok"

export type PlaceCategory =
  | "restaurant"
  | "hotel"
  | "attraction"
  | "cafe"
  | "bar"
  | "shop"
  | "landmark"

export type PriceLevel = "$" | "$$" | "$$$" | "$$$$"

export type TipCategory =
  | "transport"
  | "food"
  | "safety"
  | "budget"
  | "culture"
  | "weather"

export type TipPriority = "essential" | "recommended" | "optional"

export type TransportMode =
  | "walk"
  | "taxi"
  | "scooter"
  | "bus"
  | "boat"
  | "flight"

export type VerificationStatus = "unverified" | "verified" | "rejected"

export type PacePreference = "relaxed" | "normal" | "packed"

export type TripStatus = "planning" | "active" | "completed"

export type ImportJobStatus = "pending" | "processing" | "complete" | "failed"

export type CollaboratorRole = "organizer" | "member" | "viewer"

export type RsvpStatus = "pending" | "accepted" | "declined"

export type TaskStatus = "todo" | "in_progress" | "done"

export type TaskCategory = "booking" | "transport" | "gear" | "other"

export type ProcessingStep = "analyzing" | "extracting" | "building" | "done"

// ── Interfaces ───────────────────────────────────────────────────────────────

export interface Reel {
  id: string
  url: string
  platform: Platform
  thumbnailUrl: string
  creatorName: string
  creatorAvatar?: string
  caption?: string
  submittedAt: string
}

export interface Place {
  id: string
  guideId: string
  name: string
  category: PlaceCategory
  description: string
  address?: string
  coordinates?: { lat: number; lng: number }
  priceLevel: PriceLevel
  rating: number
  imageUrl: string
  tags: string[]
  openingHours?: string
}

export interface PlaceCard extends Place {
  confidenceScore: number
  verificationStatus: VerificationStatus
  sourceReelId: string
  researchListId?: string
  tripId?: string
  dayNumber?: number
  notes?: string
  estimatedDuration: string
  mapX: number
  mapY: number
}

export interface TravelGuide {
  id: string
  reelId: string
  destination: string
  country: string
  countryCode: string
  title: string
  summary: string
  coverImageUrl: string
  tags: string[]
  estimatedBudget: { min: number; max: number; currency: string }
  bestTimeToVisit: string
  places: PlaceCard[]
  itinerary: ItineraryDay[]
  tips: Tip[]
  createdAt: string
}

export interface ItineraryDay {
  dayNumber: number
  title: string
  summary: string
  items: ItineraryItem[]
}

export interface ItineraryItem {
  id: string
  time: string
  placeId?: string
  activity: string
  duration: string
  transportMode?: TransportMode
  transportNote?: string
}

export interface Tip {
  id: string
  guideId: string
  category: TipCategory
  title: string
  content: string
  priority: TipPriority
}

export interface Trip {
  id: string
  name: string
  destination: string
  startDate: string
  endDate: string
  travelersCount: number
  pacePreference: PacePreference
  baseLocation: string
  status: TripStatus
  coverImageUrl: string
  createdAt: string
  updatedAt: string
  guideId?: string
}

export interface DaySlot {
  dayNumber: number
  date: string
  title: string
  placeIds: string[]
  totalDuration?: string
  totalTravelTime?: string
}

export interface ResearchList {
  id: string
  name: string
  description: string
  placeCardIds: string[]
  tags: string[]
  createdAt: string
}

export interface ReelImportJob {
  id: string
  urls: string[]
  status: ImportJobStatus
  progress: number
  results: PlaceCard[]
  createdAt: string
}

export interface Collaborator {
  id: string
  tripId: string
  name: string
  email: string
  role: CollaboratorRole
  rsvpStatus: RsvpStatus
  invitedAt: string
}

export interface Task {
  id: string
  tripId: string
  title: string
  description?: string
  assigneeId?: string
  dueDate?: string
  status: TaskStatus
  category: TaskCategory
  createdAt: string
}

export interface Comment {
  id: string
  tripId: string
  itemId: string
  itemType: "place" | "day" | "task"
  authorName: string
  authorAvatar?: string
  content: string
  createdAt: string
}

export interface RoutePreview {
  dayNumber: number
  stops: { placeId: string; name: string; mapX: number; mapY: number }[]
  totalDistance: string
  totalTravelTime: string
  segments: {
    from: string
    to: string
    distance: string
    duration: string
    mode: TransportMode
  }[]
}

export interface MockUser {
  id: string
  name: string
  email: string
  avatarUrl: string | null
}

export interface UserState {
  isAuthenticated: boolean
  signIn: () => void
  signOut: () => void
}
