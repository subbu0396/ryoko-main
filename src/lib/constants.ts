export const PLACE_CATEGORIES = [
  {
    value: "restaurant",
    label: "Restaurant",
    icon: "UtensilsCrossed",
    bgColor: "#FFF7ED",
    textColor: "#C2410C",
    iconColor: "#EA580C",
  },
  {
    value: "hotel",
    label: "Hotel",
    icon: "Hotel",
    bgColor: "#EFF6FF",
    textColor: "#1D4ED8",
    iconColor: "#3B82F6",
  },
  {
    value: "attraction",
    label: "Attraction",
    icon: "Camera",
    bgColor: "#F0FDF4",
    textColor: "#15803D",
    iconColor: "#22C55E",
  },
  {
    value: "cafe",
    label: "Cafe",
    icon: "Coffee",
    bgColor: "#FDF4FF",
    textColor: "#7E22CE",
    iconColor: "#A855F7",
  },
  {
    value: "bar",
    label: "Bar",
    icon: "Wine",
    bgColor: "#FFF1F2",
    textColor: "#BE123C",
    iconColor: "#F43F5E",
  },
  {
    value: "shop",
    label: "Shop",
    icon: "ShoppingBag",
    bgColor: "#FFFBEB",
    textColor: "#A16207",
    iconColor: "#EAB308",
  },
  {
    value: "landmark",
    label: "Landmark",
    icon: "Landmark",
    bgColor: "#F0F9FF",
    textColor: "#0369A1",
    iconColor: "#0EA5E9",
  },
] as const

export const TIP_CATEGORIES = [
  {
    value: "transport",
    label: "Transport",
    icon: "Bus",
    bgColor: "#EFF6FF",
    textColor: "#1D4ED8",
  },
  {
    value: "food",
    label: "Food",
    icon: "UtensilsCrossed",
    bgColor: "#FFF7ED",
    textColor: "#C2410C",
  },
  {
    value: "safety",
    label: "Safety",
    icon: "ShieldAlert",
    bgColor: "#FEF2F2",
    textColor: "#B91C1C",
  },
  {
    value: "budget",
    label: "Budget",
    icon: "Wallet",
    bgColor: "#F0FDF4",
    textColor: "#15803D",
  },
  {
    value: "culture",
    label: "Culture",
    icon: "Globe",
    bgColor: "#FDF4FF",
    textColor: "#7E22CE",
  },
  {
    value: "weather",
    label: "Weather",
    icon: "CloudSun",
    bgColor: "#F0F9FF",
    textColor: "#0369A1",
  },
] as const

export const TRANSPORT_MODES = [
  { value: "walk", label: "Walk", icon: "Footprints" },
  { value: "taxi", label: "Taxi", icon: "Car" },
  { value: "scooter", label: "Scooter", icon: "Bike" },
  { value: "bus", label: "Bus", icon: "Bus" },
  { value: "boat", label: "Boat", icon: "Ship" },
  { value: "flight", label: "Flight", icon: "Plane" },
] as const

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/app", icon: "LayoutDashboard" },
  { label: "Import", href: "/app/import", icon: "Download" },
  { label: "Places", href: "/app/places", icon: "MapPin" },
] as const

export const MOCK_USER = {
  id: "user_1",
  name: "Alex Rivera",
  email: "alex@ryoko.app",
  avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&h=96&fit=crop&crop=face",
} as const

export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.15,
    normal: 0.3,
    slow: 0.5,
    entrance: 0.7,
  },
  ease: [0.16, 1, 0.3, 1] as const,
  staggerDelay: 0.1,
  marqueeSpeed: 30,
} as const
