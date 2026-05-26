import type {
  Reel,
  PlaceCard,
  TravelGuide,
  ItineraryDay,
  Tip,
  Trip,
  DaySlot,
  ResearchList,
  Collaborator,
  Task,
  Comment,
  RoutePreview,
  MockUser,
  TransportMode,
} from "@/types"

// ── Helpers ──────────────────────────────────────────────────────────────────

let idCounter = 0
export function genId(prefix: string): string {
  return `${prefix}_${++idCounter}`
}

// ── Mock User ────────────────────────────────────────────────────────────────

export const mockUser: MockUser = {
  id: genId("user"),
  name: "Alex Rivera",
  email: "alex@ryoko.app",
  avatarUrl:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&h=96&fit=crop&crop=face",
}

// ── Reels ────────────────────────────────────────────────────────────────────

const baliReel: Reel = {
  id: genId("reel"),
  url: "https://www.instagram.com/reel/CxBali2024",
  platform: "instagram",
  thumbnailUrl:
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=600&fit=crop",
  creatorName: "@balivibes",
  creatorAvatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face",
  caption:
    "3 days in Bali you NEED to try!! Temples, rice terraces, beach clubs & the best food spots",
  submittedAt: "2026-03-20T10:30:00Z",
}

const tokyoReel: Reel = {
  id: genId("reel"),
  url: "https://www.tiktok.com/@tokyofoodtour/video/7312345678",
  platform: "tiktok",
  thumbnailUrl:
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=600&fit=crop",
  creatorName: "@tokyofoodtour",
  creatorAvatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face",
  caption:
    "Tokyo food tour in 48 hours - ramen, sushi, street food & the BEST hidden gems",
  submittedAt: "2026-03-22T14:15:00Z",
}

const santoriniReel: Reel = {
  id: genId("reel"),
  url: "https://www.instagram.com/reel/CxSantorini2024",
  platform: "instagram",
  thumbnailUrl:
    "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&h=600&fit=crop",
  creatorName: "@greekislands",
  creatorAvatar:
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop&crop=face",
  caption:
    "Santorini sunsets, wine tasting & hidden beaches - the ultimate romantic getaway",
  submittedAt: "2026-03-25T08:45:00Z",
}

// ── Bali PlaceCards ──────────────────────────────────────────────────────────

const baliGuideId = genId("guide")

const tanahLot: PlaceCard = {
  id: genId("place"),
  guideId: baliGuideId,
  name: "Tanah Lot Temple",
  category: "landmark",
  description:
    "An iconic sea temple perched on a rocky outcrop off the coast, famous for its stunning sunset silhouette and centuries-old Hindu heritage.",
  address: "Beraban, Kediri, Tabanan Regency, Bali",
  coordinates: { lat: -8.6212, lng: 115.0868 },
  priceLevel: "$$",
  rating: 4.7,
  imageUrl:
    "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&h=600&fit=crop",
  tags: ["sunset", "temple", "cultural", "photography", "iconic"],
  openingHours: "7:00 AM - 7:00 PM",
  confidenceScore: 92,
  verificationStatus: "verified",
  sourceReelId: baliReel.id,
  estimatedDuration: "2 hours",
  mapX: 65,
  mapY: 48,
}

const riceTerraces: PlaceCard = {
  id: genId("place"),
  guideId: baliGuideId,
  name: "Tegallalang Rice Terrace",
  category: "attraction",
  description:
    "Dramatic cascading rice paddies carved into a steep valley, offering breathtaking green vistas and traditional Balinese irrigation systems.",
  address: "Tegallalang, Gianyar Regency, Bali",
  coordinates: { lat: -8.4312, lng: 115.2793 },
  priceLevel: "$",
  rating: 4.5,
  imageUrl:
    "https://images.unsplash.com/photo-1531592937781-344ad608fabf?w=800&h=600&fit=crop",
  tags: ["nature", "rice-terrace", "photography", "hiking", "instagram"],
  openingHours: "8:00 AM - 6:00 PM",
  confidenceScore: 88,
  verificationStatus: "verified",
  sourceReelId: baliReel.id,
  estimatedDuration: "2 hours",
  mapX: 72,
  mapY: 42,
}

const seminyakBeachClub: PlaceCard = {
  id: genId("place"),
  guideId: baliGuideId,
  name: "Potato Head Beach Club",
  category: "bar",
  description:
    "Seminyak's most iconic beach club with infinity pools, world-class DJs, craft cocktails, and a striking architectural facade made from recycled shutters.",
  address: "Jl. Petitenget No. 51B, Seminyak, Bali",
  coordinates: { lat: -8.6818, lng: 115.1553 },
  priceLevel: "$$$",
  rating: 4.3,
  imageUrl:
    "https://images.unsplash.com/photo-1559628233-100c798642d4?w=800&h=600&fit=crop",
  tags: ["nightlife", "beach-club", "cocktails", "sunset", "pool"],
  openingHours: "11:00 AM - 2:00 AM",
  confidenceScore: 85,
  verificationStatus: "verified",
  sourceReelId: baliReel.id,
  estimatedDuration: "3 hours",
  mapX: 67,
  mapY: 55,
}

const monkeyForest: PlaceCard = {
  id: genId("place"),
  guideId: baliGuideId,
  name: "Sacred Monkey Forest Sanctuary",
  category: "attraction",
  description:
    "A lush jungle sanctuary in the heart of Ubud home to over 1,260 long-tailed macaques, ancient temple ruins, and towering banyan trees.",
  address: "Jl. Monkey Forest, Ubud, Gianyar Regency, Bali",
  coordinates: { lat: -8.5186, lng: 115.2588 },
  priceLevel: "$",
  rating: 4.6,
  imageUrl:
    "https://images.unsplash.com/photo-1578469550956-0e16b69c6a3d?w=800&h=600&fit=crop",
  tags: ["nature", "wildlife", "temple", "jungle", "family-friendly"],
  openingHours: "9:00 AM - 5:00 PM",
  confidenceScore: 90,
  verificationStatus: "verified",
  sourceReelId: baliReel.id,
  estimatedDuration: "1.5 hours",
  mapX: 73,
  mapY: 45,
}

const laFavela: PlaceCard = {
  id: genId("place"),
  guideId: baliGuideId,
  name: "La Favela",
  category: "restaurant",
  description:
    "A multi-level restaurant and lounge draped in tropical plants, serving inventive fusion cuisine in a lively, eclectic atmosphere that transforms into a club after dark.",
  address: "Jl. Kayu Aya No.177X, Seminyak, Bali",
  coordinates: { lat: -8.6867, lng: 115.1612 },
  priceLevel: "$$$",
  rating: 4.4,
  imageUrl:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
  tags: ["dining", "nightlife", "fusion", "cocktails", "trendy"],
  openingHours: "5:00 PM - 2:00 AM",
  confidenceScore: 78,
  verificationStatus: "verified",
  sourceReelId: baliReel.id,
  estimatedDuration: "2.5 hours",
  mapX: 68,
  mapY: 56,
}

const comoUma: PlaceCard = {
  id: genId("place"),
  guideId: baliGuideId,
  name: "COMO Uma Canggu",
  category: "hotel",
  description:
    "A sleek beachfront resort in the surf-friendly neighborhood of Canggu, featuring minimalist suites, a world-class spa, and direct access to Echo Beach.",
  address: "Jl. Pantai Batu Mejan, Canggu, Bali",
  coordinates: { lat: -8.6532, lng: 115.1318 },
  priceLevel: "$$$$",
  rating: 4.8,
  imageUrl:
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
  tags: ["luxury", "beachfront", "spa", "surf", "boutique"],
  openingHours: "24 hours",
  confidenceScore: 94,
  verificationStatus: "verified",
  sourceReelId: baliReel.id,
  estimatedDuration: "overnight",
  mapX: 66,
  mapY: 52,
}

const baliPlaces: PlaceCard[] = [
  tanahLot,
  riceTerraces,
  seminyakBeachClub,
  monkeyForest,
  laFavela,
  comoUma,
]

// ── Bali Itinerary ───────────────────────────────────────────────────────────

const baliItinerary: ItineraryDay[] = [
  {
    dayNumber: 1,
    title: "Temples & Culture",
    summary:
      "Explore Ubud's cultural heart with sacred temples, the monkey forest, and the famous rice terraces before heading to Tanah Lot for a legendary sunset.",
    items: [
      {
        id: genId("item"),
        time: "9:00 AM",
        placeId: monkeyForest.id,
        activity:
          "Explore the Sacred Monkey Forest Sanctuary and ancient temple ruins",
        duration: "1.5 hours",
      },
      {
        id: genId("item"),
        time: "10:45 AM",
        activity: "Travel to Tegallalang",
        duration: "20 min",
        transportMode: "scooter",
        transportNote: "15 min ride north through Ubud",
      },
      {
        id: genId("item"),
        time: "11:00 AM",
        placeId: riceTerraces.id,
        activity:
          "Walk through the terraced rice paddies and enjoy the valley views",
        duration: "2 hours",
      },
      {
        id: genId("item"),
        time: "1:00 PM",
        activity: "Lunch at a local warung near the terraces",
        duration: "1 hour",
      },
      {
        id: genId("item"),
        time: "2:30 PM",
        activity: "Travel to Tanah Lot",
        duration: "1 hour",
        transportMode: "taxi",
        transportNote: "45 min drive southwest to the coast",
      },
      {
        id: genId("item"),
        time: "3:30 PM",
        placeId: tanahLot.id,
        activity:
          "Explore Tanah Lot Temple grounds and wait for the sunset",
        duration: "2.5 hours",
      },
    ],
  },
  {
    dayNumber: 2,
    title: "Nature & Adventure",
    summary:
      "A full day of adventure starting with a sunrise trek, followed by waterfall chasing and ending at Canggu's famous surf beach.",
    items: [
      {
        id: genId("item"),
        time: "5:30 AM",
        activity: "Sunrise trek at Mount Batur (optional early start)",
        duration: "3 hours",
        transportMode: "taxi",
        transportNote: "Pre-arranged pickup from hotel",
      },
      {
        id: genId("item"),
        time: "9:00 AM",
        activity: "Breakfast with volcano views",
        duration: "45 min",
      },
      {
        id: genId("item"),
        time: "10:00 AM",
        activity: "Visit Tegenungan Waterfall for a swim",
        duration: "1.5 hours",
        transportMode: "scooter",
        transportNote: "30 min ride south",
      },
      {
        id: genId("item"),
        time: "12:00 PM",
        activity: "Lunch at a smoothie bowl cafe in Canggu",
        duration: "1 hour",
        transportMode: "scooter",
        transportNote: "40 min ride to Canggu",
      },
      {
        id: genId("item"),
        time: "2:00 PM",
        placeId: comoUma.id,
        activity:
          "Check in and relax at COMO Uma Canggu, hit the pool or spa",
        duration: "3 hours",
      },
      {
        id: genId("item"),
        time: "5:30 PM",
        activity: "Surf lesson at Echo Beach or watch the sunset",
        duration: "1.5 hours",
      },
    ],
  },
  {
    dayNumber: 3,
    title: "Beach & Nightlife",
    summary:
      "Ease into the day at Seminyak's beach clubs, indulge in upscale dining, and close out the trip with Bali's vibrant nightlife scene.",
    items: [
      {
        id: genId("item"),
        time: "10:00 AM",
        activity: "Sleep in, leisurely breakfast at the hotel",
        duration: "1 hour",
      },
      {
        id: genId("item"),
        time: "11:30 AM",
        placeId: seminyakBeachClub.id,
        activity:
          "Full day at Potato Head Beach Club: pool, cocktails, beachside lounging",
        duration: "4 hours",
      },
      {
        id: genId("item"),
        time: "4:00 PM",
        activity: "Stroll along Seminyak beach and browse local shops",
        duration: "1.5 hours",
        transportMode: "walk",
      },
      {
        id: genId("item"),
        time: "6:00 PM",
        placeId: laFavela.id,
        activity:
          "Dinner at La Favela followed by late-night drinks and dancing",
        duration: "3 hours",
      },
      {
        id: genId("item"),
        time: "9:30 PM",
        activity: "Bar hop along Jalan Kayu Aya",
        duration: "2 hours",
        transportMode: "walk",
        transportNote: "Everything is walkable in Seminyak",
      },
    ],
  },
]

// ── Bali Tips ────────────────────────────────────────────────────────────────

const baliTips: Tip[] = [
  {
    id: genId("tip"),
    guideId: baliGuideId,
    category: "transport",
    title: "Scooter Rentals",
    content:
      "Renting a scooter costs around 70,000-100,000 IDR per day and is the fastest way to get around. Make sure you have an international driving permit and always wear a helmet. Traffic in Seminyak and Kuta can be intense during rush hours.",
    priority: "essential",
  },
  {
    id: genId("tip"),
    guideId: baliGuideId,
    category: "budget",
    title: "Bargaining Etiquette",
    content:
      "Haggling is expected at markets and with street vendors. Start at about 40% of the asking price and work your way up. Always keep it friendly and smile. Fixed-price shops and restaurants do not expect bargaining.",
    priority: "recommended",
  },
  {
    id: genId("tip"),
    guideId: baliGuideId,
    category: "culture",
    title: "Temple Dress Code",
    content:
      "All temples require visitors to wear a sarong and sash covering the knees. Many temples provide free rentals at the entrance, but carrying your own is more hygienic. Shoulders should also be covered.",
    priority: "essential",
  },
  {
    id: genId("tip"),
    guideId: baliGuideId,
    category: "safety",
    title: "Water Safety",
    content:
      "Never drink tap water in Bali. Stick to sealed bottled water or refill stations. Be cautious with ice in drinks at smaller warungs. Most upscale restaurants use filtered water for their ice.",
    priority: "essential",
  },
  {
    id: genId("tip"),
    guideId: baliGuideId,
    category: "weather",
    title: "Best Time to Visit",
    content:
      "The dry season from April to October offers the best weather, with November to March being the rainy season. Shoulder months like November and April can offer fewer crowds and lower prices while still enjoying decent weather.",
    priority: "recommended",
  },
]

// ── Bali Guide ───────────────────────────────────────────────────────────────

export const baliGuide: TravelGuide = {
  id: baliGuideId,
  reelId: baliReel.id,
  destination: "Bali, Indonesia",
  country: "Indonesia",
  countryCode: "ID",
  title: "Hidden Gems of Bali",
  summary:
    "From ancient sea temples to lush rice terraces and buzzing beach clubs, this 3-day Bali itinerary packs culture, adventure, and nightlife into one unforgettable trip. Discover the island's spiritual heart in Ubud before unwinding on Seminyak's golden shores.",
  coverImageUrl:
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&h=800&fit=crop",
  tags: ["beach", "culture", "temples", "nightlife", "surfing"],
  estimatedBudget: { min: 50, max: 120, currency: "USD" },
  bestTimeToVisit: "April - October (dry season)",
  places: baliPlaces,
  itinerary: baliItinerary,
  tips: baliTips,
  createdAt: "2026-03-20T10:35:00Z",
}

// ── Tokyo PlaceCards ─────────────────────────────────────────────────────────

const tokyoGuideId = genId("guide")

const tsukiji: PlaceCard = {
  id: genId("place"),
  guideId: tokyoGuideId,
  name: "Tsukiji Outer Market",
  category: "shop",
  description:
    "A sprawling open-air market packed with over 400 stalls selling the freshest seafood, Japanese street food, kitchen knives, and dried goods just steps from the former fish market site.",
  address: "4 Chome-16 Tsukiji, Chuo City, Tokyo",
  coordinates: { lat: 35.6654, lng: 139.7707 },
  priceLevel: "$$",
  rating: 4.6,
  imageUrl:
    "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&h=600&fit=crop",
  tags: ["food", "market", "seafood", "street-food", "shopping"],
  openingHours: "5:00 AM - 2:00 PM",
  confidenceScore: 91,
  verificationStatus: "verified",
  sourceReelId: tokyoReel.id,
  estimatedDuration: "2 hours",
  mapX: 32,
  mapY: 28,
}

const sensoji: PlaceCard = {
  id: genId("place"),
  guideId: tokyoGuideId,
  name: "Senso-ji Temple",
  category: "landmark",
  description:
    "Tokyo's oldest and most visited Buddhist temple, approached through the iconic Kaminarimon gate and a vibrant shopping street lined with traditional snacks and souvenirs.",
  address: "2 Chome-3-1 Asakusa, Taito City, Tokyo",
  coordinates: { lat: 35.7148, lng: 139.7967 },
  priceLevel: "$",
  rating: 4.7,
  imageUrl:
    "https://images.unsplash.com/photo-1570459027562-4a916cc6113f?w=800&h=600&fit=crop",
  tags: ["temple", "cultural", "photography", "historic", "iconic"],
  openingHours: "6:00 AM - 5:00 PM",
  confidenceScore: 95,
  verificationStatus: "verified",
  sourceReelId: tokyoReel.id,
  estimatedDuration: "1.5 hours",
  mapX: 35,
  mapY: 22,
}

const shibuyaCrossing: PlaceCard = {
  id: genId("place"),
  guideId: tokyoGuideId,
  name: "Shibuya Crossing",
  category: "attraction",
  description:
    "The world's busiest pedestrian intersection where up to 3,000 people cross simultaneously from all directions, surrounded by towering neon billboards and flagship stores.",
  address: "Shibuya, Tokyo",
  coordinates: { lat: 35.6595, lng: 139.7004 },
  priceLevel: "$",
  rating: 4.4,
  imageUrl:
    "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&h=600&fit=crop",
  tags: ["iconic", "photography", "urban", "nightlife", "shopping"],
  openingHours: "24 hours",
  confidenceScore: 87,
  verificationStatus: "verified",
  sourceReelId: tokyoReel.id,
  estimatedDuration: "1 hour",
  mapX: 25,
  mapY: 32,
}

const teamLab: PlaceCard = {
  id: genId("place"),
  guideId: tokyoGuideId,
  name: "teamLab Borderless",
  category: "attraction",
  description:
    "An immersive digital art museum where projections, lights, and interactive installations flow seamlessly from room to room, creating an otherworldly sensory experience.",
  address: "Azabudai Hills, Minato City, Tokyo",
  coordinates: { lat: 35.6604, lng: 139.7312 },
  priceLevel: "$$$",
  rating: 4.8,
  imageUrl:
    "https://images.unsplash.com/photo-1549877452-d2778e90efab?w=800&h=600&fit=crop",
  tags: ["art", "technology", "immersive", "instagram", "modern"],
  openingHours: "10:00 AM - 9:00 PM",
  confidenceScore: 93,
  verificationStatus: "verified",
  sourceReelId: tokyoReel.id,
  estimatedDuration: "2.5 hours",
  mapX: 28,
  mapY: 35,
}

const ichiranRamen: PlaceCard = {
  id: genId("place"),
  guideId: tokyoGuideId,
  name: "Ichiran Ramen Shibuya",
  category: "restaurant",
  description:
    "A legendary tonkotsu ramen chain famous for its individual booth seating and fully customizable bowls, from noodle firmness and broth richness to garlic and spice levels.",
  address: "1 Chome-22-7 Jinnan, Shibuya City, Tokyo",
  coordinates: { lat: 35.662, lng: 139.6995 },
  priceLevel: "$$",
  rating: 4.5,
  imageUrl:
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop",
  tags: ["ramen", "food", "solo-dining", "late-night", "iconic"],
  openingHours: "24 hours",
  confidenceScore: 82,
  verificationStatus: "verified",
  sourceReelId: tokyoReel.id,
  estimatedDuration: "1 hour",
  mapX: 26,
  mapY: 33,
}

const tokyoPlaces: PlaceCard[] = [
  tsukiji,
  sensoji,
  shibuyaCrossing,
  teamLab,
  ichiranRamen,
]

// ── Tokyo Itinerary ──────────────────────────────────────────────────────────

const tokyoItinerary: ItineraryDay[] = [
  {
    dayNumber: 1,
    title: "Traditional Tokyo",
    summary:
      "Discover Tokyo's historic side with an early morning market visit, ancient temples in Asakusa, and the lively backstreets of old-town Tokyo.",
    items: [
      {
        id: genId("item"),
        time: "7:00 AM",
        placeId: tsukiji.id,
        activity:
          "Early morning market tour: fresh sushi breakfast, tamagoyaki, and matcha",
        duration: "2 hours",
      },
      {
        id: genId("item"),
        time: "9:15 AM",
        activity: "Travel to Asakusa",
        duration: "20 min",
        transportMode: "bus",
        transportNote: "Tokyo Metro Hibiya Line to Asakusa",
      },
      {
        id: genId("item"),
        time: "9:30 AM",
        placeId: sensoji.id,
        activity:
          "Walk through Kaminarimon gate and Nakamise shopping street to Senso-ji",
        duration: "1.5 hours",
      },
      {
        id: genId("item"),
        time: "11:00 AM",
        activity:
          "Explore Asakusa backstreets and try melon pan and ningyo-yaki",
        duration: "1 hour",
        transportMode: "walk",
      },
      {
        id: genId("item"),
        time: "12:30 PM",
        activity: "Lunch at a traditional tempura restaurant in Asakusa",
        duration: "1 hour",
      },
      {
        id: genId("item"),
        time: "2:00 PM",
        activity: "Visit Ueno Park and the Tokyo National Museum",
        duration: "2.5 hours",
        transportMode: "walk",
        transportNote: "20 min walk north from Asakusa",
      },
      {
        id: genId("item"),
        time: "5:00 PM",
        activity:
          "Dinner at an izakaya under the Yurakucho train tracks",
        duration: "1.5 hours",
        transportMode: "bus",
        transportNote: "JR Yamanote Line to Yurakucho",
      },
    ],
  },
  {
    dayNumber: 2,
    title: "Modern Tokyo",
    summary:
      "Experience the futuristic side of Tokyo with digital art, the world's busiest crossing, and Shibuya's electric energy after dark.",
    items: [
      {
        id: genId("item"),
        time: "10:00 AM",
        placeId: teamLab.id,
        activity:
          "Immerse yourself in teamLab Borderless digital art installations",
        duration: "2.5 hours",
      },
      {
        id: genId("item"),
        time: "12:45 PM",
        activity: "Lunch at a conveyor belt sushi spot in Roppongi",
        duration: "1 hour",
        transportMode: "walk",
        transportNote: "10 min walk from Azabudai Hills",
      },
      {
        id: genId("item"),
        time: "2:00 PM",
        activity: "Shopping and exploring Harajuku's Takeshita Street",
        duration: "2 hours",
        transportMode: "bus",
        transportNote: "Metro to Harajuku station",
      },
      {
        id: genId("item"),
        time: "4:30 PM",
        placeId: shibuyaCrossing.id,
        activity:
          "Watch the famous scramble crossing from the Shibuya Sky observation deck",
        duration: "1 hour",
        transportMode: "walk",
        transportNote: "15 min walk from Harajuku",
      },
      {
        id: genId("item"),
        time: "6:00 PM",
        placeId: ichiranRamen.id,
        activity:
          "Customize your perfect bowl of tonkotsu ramen at Ichiran",
        duration: "1 hour",
      },
      {
        id: genId("item"),
        time: "7:30 PM",
        activity:
          "Explore Shibuya nightlife, karaoke, or bar hopping in Nonbei Yokocho",
        duration: "2.5 hours",
        transportMode: "walk",
      },
    ],
  },
]

// ── Tokyo Tips ───────────────────────────────────────────────────────────────

const tokyoTips: Tip[] = [
  {
    id: genId("tip"),
    guideId: tokyoGuideId,
    category: "transport",
    title: "Get an IC Card",
    content:
      "Purchase a Suica or Pasmo IC card at any station for seamless tap-and-go travel on all trains, buses, and even convenience store purchases. Load it with a few thousand yen and forget about buying individual tickets.",
    priority: "essential",
  },
  {
    id: genId("tip"),
    guideId: tokyoGuideId,
    category: "food",
    title: "Convenience Store Meals",
    content:
      "Japanese convenience stores like 7-Eleven, Lawson, and FamilyMart offer surprisingly high-quality meals. Their onigiri, egg sandwiches, and bento boxes are fresh, cheap, and a great option for quick breakfasts or late-night snacks.",
    priority: "recommended",
  },
  {
    id: genId("tip"),
    guideId: tokyoGuideId,
    category: "budget",
    title: "Cash is King",
    content:
      "Despite being a tech-forward city, many smaller restaurants, market stalls, and local shops in Tokyo are cash-only. Carry at least 10,000 yen in cash at all times. 7-Eleven ATMs accept most international cards.",
    priority: "essential",
  },
  {
    id: genId("tip"),
    guideId: tokyoGuideId,
    category: "culture",
    title: "Train Etiquette",
    content:
      "Keep your phone on silent mode and avoid taking calls on the train. Speak quietly, keep your backpack in front of you, and give up priority seats for elderly and pregnant passengers. Rush hour trains can be extremely packed.",
    priority: "recommended",
  },
]

// ── Tokyo Guide ──────────────────────────────────────────────────────────────

export const tokyoGuide: TravelGuide = {
  id: tokyoGuideId,
  reelId: tokyoReel.id,
  destination: "Tokyo, Japan",
  country: "Japan",
  countryCode: "JP",
  title: "Tokyo Food & Culture Tour",
  summary:
    "A whirlwind 48-hour journey through Tokyo's best eats and iconic sights. From sunrise sushi at Tsukiji to neon-lit ramen shops in Shibuya, this guide blends ancient traditions with cutting-edge experiences.",
  coverImageUrl:
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&h=800&fit=crop",
  tags: ["food", "technology", "culture", "anime", "trains"],
  estimatedBudget: { min: 80, max: 200, currency: "USD" },
  bestTimeToVisit: "March - May or October - November",
  places: tokyoPlaces,
  itinerary: tokyoItinerary,
  tips: tokyoTips,
  createdAt: "2026-03-22T14:20:00Z",
}

// ── Santorini PlaceCards ─────────────────────────────────────────────────────

const santoriniGuideId = genId("guide")

const oiaSunset: PlaceCard = {
  id: genId("place"),
  guideId: santoriniGuideId,
  name: "Oia Sunset Point",
  category: "landmark",
  description:
    "The most photographed sunset spot in the world, where hundreds gather each evening on the castle ruins to watch the sun dip below the caldera in a blaze of orange and pink.",
  address: "Oia Castle, Oia, Santorini",
  coordinates: { lat: 36.4618, lng: 25.3753 },
  priceLevel: "$",
  rating: 4.9,
  imageUrl:
    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop",
  tags: ["sunset", "romantic", "photography", "iconic", "free"],
  openingHours: "24 hours (sunset around 8:00 PM in summer)",
  confidenceScore: 95,
  verificationStatus: "verified",
  sourceReelId: santoriniReel.id,
  estimatedDuration: "1.5 hours",
  mapX: 42,
  mapY: 58,
}

const amoudiBay: PlaceCard = {
  id: genId("place"),
  guideId: santoriniGuideId,
  name: "Amoudi Bay",
  category: "attraction",
  description:
    "A tiny fishing harbor tucked beneath the cliffs of Oia, reached by 300 steep steps and famous for cliff jumping, fresh seafood tavernas, and crystal-clear swimming waters.",
  address: "Amoudi Bay, Oia, Santorini",
  coordinates: { lat: 36.4648, lng: 25.3687 },
  priceLevel: "$",
  rating: 4.6,
  imageUrl:
    "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=800&h=600&fit=crop",
  tags: ["swimming", "cliff-jumping", "seafood", "hidden-gem", "adventure"],
  openingHours: "Daylight hours",
  confidenceScore: 83,
  verificationStatus: "verified",
  sourceReelId: santoriniReel.id,
  estimatedDuration: "2 hours",
  mapX: 41,
  mapY: 56,
}

const santoWines: PlaceCard = {
  id: genId("place"),
  guideId: santoriniGuideId,
  name: "Santo Wines Winery",
  category: "bar",
  description:
    "A clifftop winery perched on the caldera rim offering guided tastings of volcanic Assyrtiko and Vinsanto wines paired with local cheeses, all with sweeping views of the Aegean Sea.",
  address: "Pyrgos Kallistis, Santorini",
  coordinates: { lat: 36.3869, lng: 25.4415 },
  priceLevel: "$$$",
  rating: 4.5,
  imageUrl:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
  tags: ["wine", "sunset", "romantic", "caldera-view", "tasting"],
  openingHours: "10:00 AM - 11:00 PM",
  confidenceScore: 88,
  verificationStatus: "verified",
  sourceReelId: santoriniReel.id,
  estimatedDuration: "2 hours",
  mapX: 48,
  mapY: 65,
}

const redBeach: PlaceCard = {
  id: genId("place"),
  guideId: santoriniGuideId,
  name: "Red Beach",
  category: "attraction",
  description:
    "A dramatic volcanic beach framed by towering red and black lava cliffs, creating a striking contrast against the deep blue Aegean waters. Access requires a short hike from the parking area.",
  address: "Akrotiri, Santorini",
  coordinates: { lat: 36.3475, lng: 25.3942 },
  priceLevel: "$",
  rating: 4.3,
  imageUrl:
    "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&h=600&fit=crop",
  tags: ["beach", "volcanic", "photography", "swimming", "unique"],
  openingHours: "Daylight hours",
  confidenceScore: 76,
  verificationStatus: "unverified",
  sourceReelId: santoriniReel.id,
  estimatedDuration: "2 hours",
  mapX: 45,
  mapY: 72,
}

const amoudiFishTavern: PlaceCard = {
  id: genId("place"),
  guideId: santoriniGuideId,
  name: "Ammoudi Fish Tavern",
  category: "restaurant",
  description:
    "A waterfront taverna right on the rocks of Amoudi Bay, serving the day's catch grilled to perfection alongside local white wine while waves lap at your feet.",
  address: "Amoudi Bay, Oia, Santorini",
  coordinates: { lat: 36.4645, lng: 25.369 },
  priceLevel: "$$$",
  rating: 4.7,
  imageUrl:
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&h=600&fit=crop",
  tags: ["seafood", "waterfront", "romantic", "fresh-catch", "sunset-dining"],
  openingHours: "12:00 PM - 11:00 PM",
  confidenceScore: 86,
  verificationStatus: "verified",
  sourceReelId: santoriniReel.id,
  estimatedDuration: "1.5 hours",
  mapX: 41,
  mapY: 57,
}

const santoriniPlaces: PlaceCard[] = [
  oiaSunset,
  amoudiBay,
  santoWines,
  redBeach,
  amoudiFishTavern,
]

// ── Santorini Itinerary ──────────────────────────────────────────────────────

const santoriniItinerary: ItineraryDay[] = [
  {
    dayNumber: 1,
    title: "Caldera & Wine",
    summary:
      "Settle into the island rhythm with a caldera hike, wine tasting at a cliffside winery, and the legendary Oia sunset.",
    items: [
      {
        id: genId("item"),
        time: "10:00 AM",
        activity: "Breakfast at your hotel terrace overlooking the caldera",
        duration: "1 hour",
      },
      {
        id: genId("item"),
        time: "11:30 AM",
        activity: "Hike the Fira to Oia trail along the caldera rim",
        duration: "3 hours",
        transportMode: "walk",
        transportNote: "10 km scenic coastal trail, moderate difficulty",
      },
      {
        id: genId("item"),
        time: "3:00 PM",
        activity: "Light lunch at a taverna in Oia town center",
        duration: "1 hour",
      },
      {
        id: genId("item"),
        time: "4:30 PM",
        placeId: santoWines.id,
        activity:
          "Wine tasting flight with caldera views at Santo Wines",
        duration: "2 hours",
        transportMode: "taxi",
        transportNote: "15 min drive to Pyrgos",
      },
      {
        id: genId("item"),
        time: "7:00 PM",
        placeId: oiaSunset.id,
        activity: "Catch the famous Oia sunset from the castle ruins",
        duration: "1.5 hours",
        transportMode: "taxi",
        transportNote: "Arrive early for a good spot",
      },
      {
        id: genId("item"),
        time: "8:30 PM",
        placeId: amoudiFishTavern.id,
        activity:
          "Seafood dinner at Ammoudi Fish Tavern by the water",
        duration: "1.5 hours",
        transportMode: "walk",
        transportNote: "300 steps down from Oia to the bay",
      },
    ],
  },
  {
    dayNumber: 2,
    title: "Beaches & Villages",
    summary:
      "Explore the island's volcanic beaches, ancient ruins at Akrotiri, and charming hilltop villages before a final sunset dinner.",
    items: [
      {
        id: genId("item"),
        time: "9:00 AM",
        activity:
          "Visit the Akrotiri archaeological site (Minoan ruins preserved under volcanic ash)",
        duration: "1.5 hours",
        transportMode: "taxi",
        transportNote: "20 min drive to the southern tip",
      },
      {
        id: genId("item"),
        time: "11:00 AM",
        placeId: redBeach.id,
        activity:
          "Swim and sunbathe at Red Beach beneath the volcanic cliffs",
        duration: "2 hours",
        transportMode: "walk",
        transportNote: "5 min walk from Akrotiri parking",
      },
      {
        id: genId("item"),
        time: "1:30 PM",
        activity: "Lunch at a seaside restaurant in Perivolos",
        duration: "1.5 hours",
        transportMode: "taxi",
        transportNote: "10 min drive east along the coast",
      },
      {
        id: genId("item"),
        time: "3:30 PM",
        placeId: amoudiBay.id,
        activity: "Swim and cliff jump at Amoudi Bay",
        duration: "2 hours",
        transportMode: "taxi",
        transportNote: "25 min drive back to Oia",
      },
      {
        id: genId("item"),
        time: "6:00 PM",
        activity: "Stroll through Oia's boutique shops and galleries",
        duration: "1.5 hours",
        transportMode: "walk",
      },
      {
        id: genId("item"),
        time: "7:30 PM",
        activity: "Farewell dinner at a caldera-view restaurant",
        duration: "2 hours",
      },
    ],
  },
]

// ── Santorini Tips ───────────────────────────────────────────────────────────

const santoriniTips: Tip[] = [
  {
    id: genId("tip"),
    guideId: santoriniGuideId,
    category: "food",
    title: "Book Sunset Restaurants Early",
    content:
      "Caldera-view restaurants in Oia and Fira book up fast, especially during peak season. Reserve dinner at least a week in advance for sunset tables. Walk-ins are nearly impossible at popular spots after 6 PM.",
    priority: "essential",
  },
  {
    id: genId("tip"),
    guideId: santoriniGuideId,
    category: "transport",
    title: "ATV Rental",
    content:
      "Renting an ATV or quad bike is the most flexible way to explore the island. Roads are well-paved but can be narrow and winding. Costs around 35-50 EUR per day. Book through your hotel for better rates and insurance coverage.",
    priority: "recommended",
  },
  {
    id: genId("tip"),
    guideId: santoriniGuideId,
    category: "weather",
    title: "Shoulder Season Advantage",
    content:
      "Visit in September or October for warm weather, swimmable seas, and significantly fewer crowds than July and August. Prices drop by 30-40% and the sunset views are just as spectacular without the packed viewing points.",
    priority: "recommended",
  },
]

// ── Santorini Guide ──────────────────────────────────────────────────────────

export const santoriniGuide: TravelGuide = {
  id: santoriniGuideId,
  reelId: santoriniReel.id,
  destination: "Santorini, Greece",
  country: "Greece",
  countryCode: "GR",
  title: "Santorini Sunsets & Secrets",
  summary:
    "White-washed villages perched on volcanic cliffs, legendary sunsets over the caldera, and hidden swimming coves make Santorini the ultimate romantic Greek island escape. This 2-day guide covers the best of Oia, local wines, and volcanic beaches.",
  coverImageUrl:
    "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&h=800&fit=crop",
  tags: ["sunset", "wine", "romantic", "beaches", "photography"],
  estimatedBudget: { min: 100, max: 250, currency: "USD" },
  bestTimeToVisit: "September - October (shoulder season)",
  places: santoriniPlaces,
  itinerary: santoriniItinerary,
  tips: santoriniTips,
  createdAt: "2026-03-25T08:50:00Z",
}

// ── Aggregated Guides ────────────────────────────────────────────────────────

export const mockGuides: TravelGuide[] = [
  baliGuide,
  tokyoGuide,
  santoriniGuide,
]

// ── All PlaceCards (flat) ────────────────────────────────────────────────────

export const mockPlaceCards: PlaceCard[] = [
  ...baliPlaces,
  ...tokyoPlaces,
  ...santoriniPlaces,
]

// ── Trips ────────────────────────────────────────────────────────────────────

const baliTrip: Trip = {
  id: genId("trip"),
  name: "Bali Adventure",
  destination: "Bali, Indonesia",
  startDate: "2026-06-15",
  endDate: "2026-06-18",
  travelersCount: 2,
  pacePreference: "packed",
  baseLocation: "Canggu",
  status: "planning",
  coverImageUrl:
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&h=800&fit=crop",
  createdAt: "2026-03-21T09:00:00Z",
  updatedAt: "2026-03-21T09:00:00Z",
  guideId: baliGuide.id,
}

const tokyoTrip: Trip = {
  id: genId("trip"),
  name: "Tokyo Food Tour",
  destination: "Tokyo, Japan",
  startDate: "2026-07-10",
  endDate: "2026-07-12",
  travelersCount: 1,
  pacePreference: "normal",
  baseLocation: "Shibuya",
  status: "active",
  coverImageUrl:
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&h=800&fit=crop",
  createdAt: "2026-03-23T11:30:00Z",
  updatedAt: "2026-03-23T11:30:00Z",
  guideId: tokyoGuide.id,
}

const santoriniTrip: Trip = {
  id: genId("trip"),
  name: "Santorini Honeymoon",
  destination: "Santorini, Greece",
  startDate: "2026-08-20",
  endDate: "2026-08-23",
  travelersCount: 2,
  pacePreference: "relaxed",
  baseLocation: "Oia",
  status: "planning",
  coverImageUrl:
    "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&h=800&fit=crop",
  createdAt: "2026-03-26T15:00:00Z",
  updatedAt: "2026-03-26T15:00:00Z",
  guideId: santoriniGuide.id,
}

export const mockTrips: Trip[] = [baliTrip, tokyoTrip, santoriniTrip]

// ── Assign places to their respective trips ─────────────────────────────────

const baliPlaceIds = [tanahLot.id, riceTerraces.id, seminyakBeachClub.id, monkeyForest.id, laFavela.id, comoUma.id]
const tokyoPlaceIds = [tsukiji.id, sensoji.id, shibuyaCrossing.id, teamLab.id, ichiranRamen.id]
const santoriniPlaceIds = [oiaSunset.id, amoudiBay.id, santoWines.id, redBeach.id, amoudiFishTavern.id]

for (const pc of mockPlaceCards) {
  if (baliPlaceIds.includes(pc.id)) pc.tripId = baliTrip.id
  else if (tokyoPlaceIds.includes(pc.id)) pc.tripId = tokyoTrip.id
  else if (santoriniPlaceIds.includes(pc.id)) pc.tripId = santoriniTrip.id
}

// ── Day Slots (Bali trip) ────────────────────────────────────────────────────

export const mockDaySlots: DaySlot[] = [
  {
    dayNumber: 1,
    date: "2026-06-15",
    title: "Temples & Culture",
    placeIds: [monkeyForest.id, riceTerraces.id, tanahLot.id],
    totalDuration: "6 hours",
    totalTravelTime: "1 hour 45 min",
  },
  {
    dayNumber: 2,
    date: "2026-06-16",
    title: "Nature & Adventure",
    placeIds: [comoUma.id],
    totalDuration: "3 hours",
    totalTravelTime: "1 hour 10 min",
  },
  {
    dayNumber: 3,
    date: "2026-06-17",
    title: "Beach & Nightlife",
    placeIds: [seminyakBeachClub.id, laFavela.id],
    totalDuration: "7 hours",
    totalTravelTime: "15 min",
  },
]

// ── Day Slots (Tokyo trip) ──────────────────────────────────────────────────

export const tokyoDaySlots: DaySlot[] = [
  {
    dayNumber: 1,
    date: "2026-07-10",
    title: "Traditional Tokyo",
    placeIds: [sensoji.id, tsukiji.id],
    totalDuration: "5 hours",
    totalTravelTime: "40 min",
  },
  {
    dayNumber: 2,
    date: "2026-07-11",
    title: "Modern Tokyo",
    placeIds: [shibuyaCrossing.id, teamLab.id, ichiranRamen.id],
    totalDuration: "7 hours",
    totalTravelTime: "55 min",
  },
]

// ── Day Slots (Santorini trip) ──────────────────────────────────────────────

export const santoriniDaySlots: DaySlot[] = [
  {
    dayNumber: 1,
    date: "2026-08-20",
    title: "Caldera & Wine",
    placeIds: [oiaSunset.id, santoWines.id],
    totalDuration: "5 hours",
    totalTravelTime: "25 min",
  },
  {
    dayNumber: 2,
    date: "2026-08-21",
    title: "Beaches & Villages",
    placeIds: [redBeach.id, amoudiBay.id, amoudiFishTavern.id],
    totalDuration: "6 hours",
    totalTravelTime: "35 min",
  },
]

// ── Research Lists ───────────────────────────────────────────────────────────

export const mockResearchLists: ResearchList[] = [
  {
    id: genId("list"),
    name: "Southeast Asia Gems",
    description:
      "Curated spots from Bali reels and other Southeast Asian travel content for our upcoming trip.",
    placeCardIds: [tanahLot.id, riceTerraces.id, monkeyForest.id, comoUma.id],
    tags: ["bali", "southeast-asia", "temples", "nature"],
    createdAt: "2026-03-21T10:00:00Z",
  },
  {
    id: genId("list"),
    name: "Japan Food Stops",
    description:
      "Must-try food spots in Tokyo extracted from various reel creators and food bloggers.",
    placeCardIds: [tsukiji.id, ichiranRamen.id, sensoji.id],
    tags: ["japan", "food", "ramen", "street-food"],
    createdAt: "2026-03-23T12:00:00Z",
  },
]

// ── Collaborators (Bali trip) ────────────────────────────────────────────────

const collabAlex: Collaborator = {
  id: genId("collab"),
  tripId: baliTrip.id,
  name: mockUser.name,
  email: mockUser.email,
  role: "organizer",
  rsvpStatus: "accepted",
  invitedAt: "2026-03-21T09:00:00Z",
}

const collabSarah: Collaborator = {
  id: genId("collab"),
  tripId: baliTrip.id,
  name: "Sarah Chen",
  email: "sarah.chen@gmail.com",
  role: "member",
  rsvpStatus: "accepted",
  invitedAt: "2026-03-21T09:15:00Z",
}

const collabMike: Collaborator = {
  id: genId("collab"),
  tripId: baliTrip.id,
  name: "Mike Johnson",
  email: "mike.j@outlook.com",
  role: "member",
  rsvpStatus: "pending",
  invitedAt: "2026-03-22T14:00:00Z",
}

const collabEmma: Collaborator = {
  id: genId("collab"),
  tripId: baliTrip.id,
  name: "Emma Davis",
  email: "emma.davis@yahoo.com",
  role: "viewer",
  rsvpStatus: "declined",
  invitedAt: "2026-03-22T14:05:00Z",
}

// ── Collaborators (Tokyo trip) ──────────────────────────────────────────────

const tokyoCollab1: Collaborator = {
  id: genId("collab"),
  tripId: tokyoTrip.id,
  name: mockUser.name,
  email: mockUser.email,
  role: "organizer",
  rsvpStatus: "accepted",
  invitedAt: "2026-03-24T10:00:00Z",
}

const tokyoCollab2: Collaborator = {
  id: genId("collab"),
  tripId: tokyoTrip.id,
  name: "Yuki Tanaka",
  email: "yuki@example.com",
  role: "member",
  rsvpStatus: "accepted",
  invitedAt: "2026-03-25T09:00:00Z",
}

export const mockCollaborators: Collaborator[] = [
  collabAlex,
  collabSarah,
  collabMike,
  collabEmma,
  tokyoCollab1,
  tokyoCollab2,
]

// ── Tasks (Bali trip) ────────────────────────────────────────────────────────

export const mockTasks: Task[] = [
  {
    id: genId("task"),
    tripId: baliTrip.id,
    title: "Book villa in Ubud",
    description:
      "Find a private villa with pool near the Monkey Forest for 3 nights. Budget around $80-120/night.",
    assigneeId: collabSarah.id,
    dueDate: "2026-05-01",
    status: "todo",
    category: "booking",
    createdAt: "2026-03-21T10:00:00Z",
  },
  {
    id: genId("task"),
    tripId: baliTrip.id,
    title: "Arrange airport transfer",
    description:
      "Book a private car from Ngurah Rai Airport to Canggu hotel. Flight arrives at 2:15 PM.",
    assigneeId: collabAlex.id,
    dueDate: "2026-06-01",
    status: "in_progress",
    category: "transport",
    createdAt: "2026-03-21T10:05:00Z",
  },
  {
    id: genId("task"),
    tripId: baliTrip.id,
    title: "Pack snorkeling gear",
    description:
      "Bring masks, snorkels, and fins for the Nusa Penida day trip.",
    assigneeId: collabMike.id,
    dueDate: "2026-06-10",
    status: "done",
    category: "gear",
    createdAt: "2026-03-22T08:00:00Z",
  },
  {
    id: genId("task"),
    tripId: baliTrip.id,
    title: "Reserve La Favela dinner",
    description:
      "Book a table for 4 at La Favela for Day 3 evening around 6 PM.",
    assigneeId: undefined,
    dueDate: "2026-05-15",
    status: "todo",
    category: "booking",
    createdAt: "2026-03-22T08:30:00Z",
  },
  {
    id: genId("task"),
    tripId: baliTrip.id,
    title: "Get travel insurance",
    description:
      "Purchase comprehensive travel insurance covering medical, cancellation, and adventure activities.",
    assigneeId: collabSarah.id,
    dueDate: "2026-05-20",
    status: "todo",
    category: "other",
    createdAt: "2026-03-23T09:00:00Z",
  },
  {
    id: genId("task"),
    tripId: baliTrip.id,
    title: "Rent scooters for Day 2",
    description:
      "Arrange 2 scooter rentals from the hotel for the full-day adventure. Need international driving permits.",
    assigneeId: collabMike.id,
    dueDate: "2026-06-01",
    status: "todo",
    category: "transport",
    createdAt: "2026-03-23T09:15:00Z",
  },
  // Tokyo trip tasks
  {
    id: genId("task"),
    tripId: tokyoTrip.id,
    title: "Book ramen restaurant reservations",
    description:
      "Reserve spots at Ichiran and Fuunji for the food tour days. Some places don't take reservations so confirm first.",
    assigneeId: tokyoCollab1.id,
    dueDate: "2026-06-20",
    status: "todo",
    category: "booking",
    createdAt: "2026-03-25T10:00:00Z",
  },
  {
    id: genId("task"),
    tripId: tokyoTrip.id,
    title: "Purchase Suica IC cards",
    description:
      "Buy rechargeable Suica cards at the airport for convenient train and bus travel throughout Tokyo.",
    assigneeId: tokyoCollab2.id,
    dueDate: "2026-07-09",
    status: "in_progress",
    category: "transport",
    createdAt: "2026-03-25T10:30:00Z",
  },
  {
    id: genId("task"),
    tripId: tokyoTrip.id,
    title: "Get teamLab Borderless tickets",
    description:
      "Book timed-entry tickets for teamLab Borderless online. They sell out fast, especially weekends.",
    assigneeId: tokyoCollab1.id,
    dueDate: "2026-06-15",
    status: "done",
    category: "booking",
    createdAt: "2026-03-26T08:00:00Z",
  },
]

// ── Comments ─────────────────────────────────────────────────────────────────

export const mockComments: Comment[] = [
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: tanahLot.id,
    itemType: "place",
    authorName: "Sarah Chen",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face",
    content:
      "I've been here before - go right before sunset for the best photos! The temple is absolutely magical when the tide comes in.",
    createdAt: "2026-03-22T16:30:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: monkeyForest.id,
    itemType: "place",
    authorName: "Alex Rivera",
    authorAvatar: mockUser.avatarUrl!,
    content:
      "Remember to secure all loose items - the monkeys WILL grab sunglasses, water bottles, and phones.",
    createdAt: "2026-03-22T17:00:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: "day_1",
    itemType: "day",
    authorName: "Mike Johnson",
    authorAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=face",
    content:
      "Day 1 looks packed. Should we start earlier at 8am to beat the crowds at the Monkey Forest?",
    createdAt: "2026-03-23T09:45:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: "day_1",
    itemType: "day",
    authorName: "Sarah Chen",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face",
    content:
      "Good idea Mike! Opening time is 9am though so 8:30 arrival would be perfect.",
    createdAt: "2026-03-23T10:00:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: seminyakBeachClub.id,
    itemType: "place",
    authorName: "Emma Davis",
    authorAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop&crop=face",
    content:
      "Potato Head gets really crowded on weekends. Try to go on a weekday if possible. Also their sunset sessions with live DJs are amazing.",
    createdAt: "2026-03-24T11:20:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: mockTasks[0].id,
    itemType: "task",
    authorName: "Sarah Chen",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face",
    content:
      "Found a great villa on Airbnb - 2 bedrooms, private pool, 10 min walk to the forest. $95/night. Should I book it?",
    createdAt: "2026-03-25T14:00:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: mockTasks[0].id,
    itemType: "task",
    authorName: "Alex Rivera",
    authorAvatar: mockUser.avatarUrl!,
    content:
      "That sounds perfect Sarah! Go ahead and book it. Make sure it has free cancellation in case plans change.",
    createdAt: "2026-03-25T14:30:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: laFavela.id,
    itemType: "place",
    authorName: "Mike Johnson",
    authorAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=face",
    content:
      "The cocktails here are incredible but pricey. Their jungle-themed interior is worth seeing even if you just pop in for one drink.",
    createdAt: "2026-03-26T08:15:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: "day_3",
    itemType: "day",
    authorName: "Alex Rivera",
    authorAvatar: mockUser.avatarUrl!,
    content:
      "Let's not plan too much for the last day - we'll probably want some downtime after two packed days. Beach club + dinner sounds right.",
    createdAt: "2026-03-26T10:00:00Z",
  },
  {
    id: genId("comment"),
    tripId: baliTrip.id,
    itemId: mockTasks[5].id,
    itemType: "task",
    authorName: "Mike Johnson",
    authorAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=face",
    content:
      "I'll check if the hotel can arrange scooter rentals directly. Usually cheaper than renting from the street and includes helmets.",
    createdAt: "2026-03-27T07:30:00Z",
  },
  // Tokyo trip comments
  {
    id: genId("comment"),
    tripId: tokyoTrip.id,
    itemId: sensoji.id,
    itemType: "place",
    authorName: "Yuki Tanaka",
    authorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=face",
    content:
      "Senso-ji is best visited early morning before the crowds arrive. The Nakamise shopping street opens around 10am.",
    createdAt: "2026-03-26T09:00:00Z",
  },
  {
    id: genId("comment"),
    tripId: tokyoTrip.id,
    itemId: tsukiji.id,
    itemType: "place",
    authorName: "Alex Rivera",
    authorAvatar: mockUser.avatarUrl!,
    content:
      "Should we go for the tuna auction or just the outer market? I heard the auction requires a very early start.",
    createdAt: "2026-03-26T11:00:00Z",
  },
  {
    id: genId("comment"),
    tripId: tokyoTrip.id,
    itemId: teamLab.id,
    itemType: "place",
    authorName: "Yuki Tanaka",
    authorAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=face",
    content:
      "Wear dark clothing so the projections show up better on you! Also the floors can be reflective so avoid skirts.",
    createdAt: "2026-03-27T14:00:00Z",
  },
  {
    id: genId("comment"),
    tripId: tokyoTrip.id,
    itemId: "day_1",
    itemType: "day",
    authorName: "Alex Rivera",
    authorAvatar: mockUser.avatarUrl!,
    content:
      "Day 1 looks great for traditional Tokyo. Let's grab breakfast near Senso-ji before exploring the temple grounds.",
    createdAt: "2026-03-28T08:30:00Z",
  },
]

// ── Lookup Helpers ───────────────────────────────────────────────────────────

export function getPlaceCardById(id: string): PlaceCard | undefined {
  return mockPlaceCards.find((p) => p.id === id)
}

export function getGuideById(id: string): TravelGuide | undefined {
  return mockGuides.find((g) => g.id === id)
}

export function getTripById(id: string): Trip | undefined {
  return mockTrips.find((t) => t.id === id)
}

// ── Simulation Functions ─────────────────────────────────────────────────────

/**
 * Simulates extracting a PlaceCard from a reel URL.
 * Returns a mock PlaceCard after a ~6s delay with progress callbacks.
 */
export async function simulateExtraction(
  url: string,
  onProgress?: (step: string, percent: number) => void
): Promise<PlaceCard> {
  const steps = [
    { label: "analyzing", percent: 20, delay: 1500 },
    { label: "extracting", percent: 50, delay: 2000 },
    { label: "building", percent: 80, delay: 1500 },
    { label: "done", percent: 100, delay: 1000 },
  ]

  for (const step of steps) {
    await new Promise((resolve) => setTimeout(resolve, step.delay))
    onProgress?.(step.label, step.percent)
  }

  const extractedPlace: PlaceCard = {
    id: genId("place"),
    guideId: "",
    name: "Extracted Place",
    category: "attraction",
    description: `A place extracted from ${url}. AI-generated description based on reel content analysis.`,
    priceLevel: "$$",
    rating: 4.2,
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    tags: ["extracted", "ai-generated"],
    confidenceScore: 72,
    verificationStatus: "unverified",
    sourceReelId: "",
    estimatedDuration: "1.5 hours",
    mapX: 50,
    mapY: 50,
  }

  return extractedPlace
}

/**
 * Simulates bulk extraction of PlaceCards from multiple reel URLs.
 * Processes each URL with a 2s delay and calls onProgress for each result.
 */
export async function simulateBulkExtraction(
  urls: string[],
  onProgress: (index: number, total: number, result: PlaceCard) => void
): Promise<PlaceCard[]> {
  const results: PlaceCard[] = []
  const categories = [
    "restaurant",
    "attraction",
    "landmark",
    "cafe",
    "bar",
  ] as const
  const prices = ["$", "$$", "$$$"] as const

  for (let i = 0; i < urls.length; i++) {
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const place: PlaceCard = {
      id: genId("place"),
      guideId: "",
      name: `Extracted Place ${i + 1}`,
      category: categories[i % categories.length],
      description: `AI-extracted place from reel ${i + 1}. Details generated from video content analysis.`,
      priceLevel: prices[i % prices.length],
      rating: 3.8 + (i % 5) * 0.2,
      imageUrl: `https://images.unsplash.com/photo-150000000000${i}?w=800&h=600&fit=crop`,
      tags: ["extracted", "bulk-import"],
      confidenceScore: 65 + (i % 4) * 8,
      verificationStatus: "unverified",
      sourceReelId: "",
      estimatedDuration: `${1 + (i % 3)} hours`,
      mapX: 30 + (i % 5) * 10,
      mapY: 30 + (i % 5) * 10,
    }

    results.push(place)
    onProgress(i, urls.length, place)
  }

  return results
}

/**
 * Generates a mock RoutePreview for a sequence of PlaceCards.
 * Creates distances and travel times between sequential stops.
 */
export function generateRoutePreview(placeCards: PlaceCard[]): RoutePreview {
  const stops = placeCards.map((p) => ({
    placeId: p.id,
    name: p.name,
    mapX: p.mapX,
    mapY: p.mapY,
  }))

  const transportModes: TransportMode[] = [
    "scooter",
    "taxi",
    "walk",
    "taxi",
    "walk",
  ]
  const segments: RoutePreview["segments"] = []

  let totalDistanceKm = 0
  let totalTimeMin = 0

  for (let i = 0; i < placeCards.length - 1; i++) {
    const dx = Math.abs(placeCards[i + 1].mapX - placeCards[i].mapX)
    const dy = Math.abs(placeCards[i + 1].mapY - placeCards[i].mapY)
    const distKm =
      Math.round((Math.sqrt(dx * dx + dy * dy) * 0.5 + 1) * 10) / 10
    const mode = transportModes[i % transportModes.length]
    const speedKmH = mode === "walk" ? 4 : mode === "scooter" ? 25 : 35
    const timeMin = Math.round((distKm / speedKmH) * 60)

    totalDistanceKm += distKm
    totalTimeMin += timeMin

    segments.push({
      from: placeCards[i].name,
      to: placeCards[i + 1].name,
      distance: `${distKm} km`,
      duration: `${timeMin} min`,
      mode,
    })
  }

  return {
    dayNumber: 1,
    stops,
    totalDistance: `${Math.round(totalDistanceKm * 10) / 10} km`,
    totalTravelTime: `${totalTimeMin} min`,
    segments,
  }
}

// ── Reels (exported for reference) ───────────────────────────────────────────

export const mockReels: Reel[] = [baliReel, tokyoReel, santoriniReel]
