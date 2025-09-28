"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { 
  ArrowLeft, MapPin, ChevronRight, Globe, Utensils, Star, Navigation,
  Award, Clock, CheckCircle, Sparkles, ChevronDown, Filter, Heart,
  AlertTriangle, Flame, Leaf, Fish, Egg, Milk, ShieldCheck, Info,
  Coffee, Wine, Calendar, Users, Wallet, Camera, Share2, BookOpen,
  MessageCircle, ThumbsUp, TrendingUp, MapPinned, CircleDollarSign,
  Timer, ChefHat, Zap, AlertCircle, CheckCircle2, XCircle, Volume2,
  Languages, QrCode, Phone, Mail, Instagram, Bot, Mic, PlusCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { Avatar } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

// Extended Types with comprehensive options
type UserProfile = {
  country: string
  countryCode: string
  flag: string
  language: string
  dietaryRestrictions: string[]
  allergies: string[]
  spiceLevel: number
  preferredCuisines: string[]
  mealBudget: string
  groupSize: number
  specialRequests: string[]
  avoidIngredients: string[]
  cookingPreference: string
  mealTime: string
  adventureLevel: number
  sustainabilityPreference: boolean
}

type Restaurant = {
  id: string
  name: string
  nameKo: string
  category: string
  address: string
  rating: number
  reviews: number
  priceRange: string
  distance: string
  walkingTime: string
  matchScore: number
  specialties: string[]
  dietaryOptions: string[]
  atmosphere: string[]
  bestTime: string
  waitTime: string
  reservation: boolean
  delivery: boolean
  images: string[]
  certifications: string[]
  sustainabilityScore: number
  localFavorite: boolean
  michelinStatus?: string
  popularDishes: {
    name: string
    nameKo: string
    price: string
    description: string
    spiceLevel: number
    allergens: string[]
    vegetarian: boolean
    vegan: boolean
    halal: boolean
  }[]
}

type KFoodDish = {
  id: string
  name: string
  nameKo: string
  category: string
  description: string
  matchScore: number
  similarTo: string
  spiceLevel: number
  mainIngredients: string[]
  allergens: string[]
  vegetarian: boolean
  vegan: boolean
  halal: boolean
  kosher: boolean
  glutenFree: boolean
  calories: string
  preparationTime: string
  difficulty: string
  flavorProfile: string[]
  texture: string[]
  servingStyle: string
  culturalSignificance: string
  bestSeason: string
  popularVariations: string[]
  nutritionScore: number
  instagrammable: boolean
  mustTry: boolean
  localTip: string
}

// Comprehensive mock data
const countries = [
  { name: "United States", code: "US", flag: "🇺🇸", language: "English" },
  { name: "China", code: "CN", flag: "🇨🇳", language: "中文" },
  { name: "Japan", code: "JP", flag: "🇯🇵", language: "日本語" },
  { name: "India", code: "IN", flag: "🇮🇳", language: "हिन्दी" },
  { name: "Italy", code: "IT", flag: "🇮🇹", language: "Italiano" },
  { name: "France", code: "FR", flag: "🇫🇷", language: "Français" },
  { name: "Germany", code: "DE", flag: "🇩🇪", language: "Deutsch" },
  { name: "Mexico", code: "MX", flag: "🇲🇽", language: "Español" },
  { name: "Brazil", code: "BR", flag: "🇧🇷", language: "Português" },
  { name: "Thailand", code: "TH", flag: "🇹🇭", language: "ภาษาไทย" },
  { name: "Indonesia", code: "ID", flag: "🇮🇩", language: "Bahasa Indonesia" },
  { name: "Saudi Arabia", code: "SA", flag: "🇸🇦", language: "العربية" },
  { name: "Israel", code: "IL", flag: "🇮🇱", language: "עברית" },
  { name: "Turkey", code: "TR", flag: "🇹🇷", language: "Türkçe" },
  { name: "Russia", code: "RU", flag: "🇷🇺", language: "Русский" },
  { name: "Vietnam", code: "VN", flag: "🇻🇳", language: "Tiếng Việt" }
]

const dietaryOptions = [
  { id: "vegetarian", label: "채식주의자", icon: Leaf, description: "육류 및 생선 제외" },
  { id: "vegan", label: "비건", icon: Leaf, description: "동물성 제품 제외" },
  { id: "halal", label: "할랄", icon: ShieldCheck, description: "이슬람 율법 준수" },
  { id: "kosher", label: "코셔", icon: ShieldCheck, description: "유대교 율법 준수" },
  { id: "pescatarian", label: "페스코", icon: Fish, description: "생선 가능, 육류 제외" },
  { id: "gluten-free", label: "글루텐 프리", icon: AlertTriangle, description: "글루텐 제외" },
  { id: "dairy-free", label: "유제품 프리", icon: Milk, description: "유제품 제외" },
  { id: "nut-free", label: "견과류 프리", icon: AlertCircle, description: "견과류 제외" },
  { id: "low-carb", label: "저탄수화물", icon: TrendingUp, description: "탄수화물 제한" },
  { id: "keto", label: "키토", icon: Zap, description: "키토제닉 다이어트" }
]

const allergyOptions = [
  "땅콩", "견과류", "우유", "계란", "밀", "콩", 
  "생선", "갑각류", "참깨", "겨자", "샐러리", "루핀콩"
]

const cuisinePreferences = [
  { 
    id: "italian", 
    name: "이탈리아", 
    flag: "🇮🇹",
    foods: [
      { id: "pizza", name: "피자", icon: "🍕" },
      { id: "pasta", name: "파스타", icon: "🍝" },
      { id: "risotto", name: "리조또", icon: "🍚" },
      { id: "tiramisu", name: "티라미수", icon: "🍰" },
      { id: "gelato", name: "젤라또", icon: "🍨" },
      { id: "lasagna", name: "라자냐", icon: "🥘" }
    ]
  },
  { 
    id: "chinese", 
    name: "중국", 
    flag: "🇨🇳",
    foods: [
      { id: "dimsum", name: "딥섬", icon: "🥟" },
      { id: "noodles", name: "짜장면", icon: "🍜" },
      { id: "friedrice", name: "볶음밥", icon: "🍲" },
      { id: "peking-duck", name: "베이징덕", icon: "🦆" },
      { id: "dumplings", name: "교자", icon: "🥟" },
      { id: "mapo-tofu", name: "마파두부", icon: "🌶️" }
    ]
  },
  { 
    id: "japanese", 
    name: "일본", 
    flag: "🇯🇵",
    foods: [
      { id: "sushi", name: "스시", icon: "🍣" },
      { id: "ramen", name: "라멘", icon: "🍜" },
      { id: "tempura", name: "텐푸라", icon: "🍤" },
      { id: "bento", name: "벤토", icon: "🍱" },
      { id: "udon", name: "우동", icon: "🍜" },
      { id: "tonkatsu", name: "돈까스", icon: "🍖" }
    ]
  },
  { 
    id: "indian", 
    name: "인도", 
    flag: "🇮🇳",
    foods: [
      { id: "curry", name: "커리", icon: "🍛" },
      { id: "naan", name: "난", icon: "🫓" },
      { id: "biryani", name: "비리야니", icon: "🍚" },
      { id: "samosa", name: "사모사", icon: "🥙" },
      { id: "tandoori", name: "탄두리", icon: "🍗" },
      { id: "lassi", name: "라시", icon: "🥛" }
    ]
  },
  { 
    id: "mexican", 
    name: "멕시코", 
    flag: "🇲🇽",
    foods: [
      { id: "taco", name: "타코", icon: "🌮" },
      { id: "burrito", name: "부리또", icon: "🌯" },
      { id: "nachos", name: "나쵸", icon: "🧀" },
      { id: "quesadilla", name: "케사디아", icon: "🥙" },
      { id: "guacamole", name: "과카몰레", icon: "🥑" },
      { id: "enchilada", name: "엔칠라다", icon: "🌶️" }
    ]
  },
  { 
    id: "thai", 
    name: "태국", 
    flag: "🇹🇭",
    foods: [
      { id: "pad-thai", name: "팟타이", icon: "🍜" },
      { id: "tom-yum", name: "똥얏", icon: "🍜" },
      { id: "green-curry", name: "그린커리", icon: "🍛" },
      { id: "som-tam", name: "쎨탐", icon: "🥗" },
      { id: "mango-sticky", name: "망고 스티키라이스", icon: "🥭" },
      { id: "spring-roll", name: "스프링롤", icon: "🍙" }
    ]
  },
  { 
    id: "french", 
    name: "프랑스", 
    flag: "🇫🇷",
    foods: [
      { id: "croissant", name: "크루아상", icon: "🥐" },
      { id: "baguette", name: "바게트", icon: "🥖" },
      { id: "coq-au-vin", name: "코끛뱅", icon: "🍗" },
      { id: "ratatouille", name: "라따뚜이", icon: "🍲" },
      { id: "macaron", name: "마카롱", icon: "🍪" },
      { id: "crepe", name: "크레이프", icon: "🥞" }
    ]
  },
  { 
    id: "mediterranean", 
    name: "지중해", 
    flag: "🇬🇷",
    foods: [
      { id: "gyros", name: "기로스", icon: "🆎" },
      { id: "moussaka", name: "무사카", icon: "🍝" },
      { id: "falafel", name: "팔라펠", icon: "🧆" },
      { id: "hummus", name: "후무스", icon: "🍲" },
      { id: "greek-salad", name: "그리스 샐러드", icon: "🥗" },
      { id: "baklava", name: "바클라바", icon: "🍯" }
    ]
  },
  { 
    id: "middle-eastern", 
    name: "중동", 
    flag: "🇱🇧",
    foods: [
      { id: "kebab", name: "케밥", icon: "🥙" },
      { id: "shawarma", name: "샤워마", icon: "🌯" },
      { id: "mezze", name: "메제", icon: "🍲" },
      { id: "pita", name: "피타", icon: "🫓" },
      { id: "tabbouleh", name: "타불레", icon: "🥗" },
      { id: "kunafa", name: "쿠나파", icon: "🍰" }
    ]
  },
  { 
    id: "american", 
    name: "미국", 
    flag: "🇺🇸",
    foods: [
      { id: "burger", name: "버거", icon: "🍔" },
      { id: "bbq", name: "BBQ", icon: "🍖" },
      { id: "fried-chicken", name: "프라이드치킨", icon: "🍗" },
      { id: "hot-dog", name: "핫도그", icon: "🌭" },
      { id: "apple-pie", name: "애플파이", icon: "🥧" },
      { id: "donut", name: "도넛", icon: "🍩" }
    ]
  }
]

// Mock Korean dishes database
const kFoodDatabase: KFoodDish[] = [
  {
    id: "1",
    name: "Bibimbap",
    nameKo: "비빔밥",
    category: "Rice Bowl",
    description: "Colorful mixed rice bowl with vegetables, meat, egg, and gochujang",
    matchScore: 95,
    similarTo: "Buddha Bowl, Poke Bowl",
    spiceLevel: 2,
    mainIngredients: ["Rice", "Vegetables", "Beef", "Egg", "Gochujang"],
    allergens: ["Eggs", "Soy"],
    vegetarian: false,
    vegan: false,
    halal: false,
    kosher: false,
    glutenFree: false,
    calories: "490 kcal",
    preparationTime: "30 min",
    difficulty: "Easy",
    flavorProfile: ["Savory", "Spicy", "Umami", "Fresh"],
    texture: ["Crispy", "Soft", "Chewy"],
    servingStyle: "Hot stone bowl (Dolsot) or regular bowl",
    culturalSignificance: "Traditional Korean comfort food representing harmony",
    bestSeason: "All year",
    popularVariations: ["Dolsot Bibimbap", "Jeonju Bibimbap", "Vegetable Bibimbap"],
    nutritionScore: 85,
    instagrammable: true,
    mustTry: true,
    localTip: "Mix thoroughly before eating for best flavor combination"
  },
  {
    id: "2",
    name: "Temple Food Set",
    nameKo: "사찰음식",
    category: "Buddhist Cuisine",
    description: "Plant-based Korean Buddhist temple cuisine with seasonal vegetables",
    matchScore: 98,
    similarTo: "Shojin Ryori, Macrobiotic cuisine",
    spiceLevel: 0,
    mainIngredients: ["Seasonal vegetables", "Mushrooms", "Tofu", "Rice", "Herbs"],
    allergens: ["Soy"],
    vegetarian: true,
    vegan: true,
    halal: true,
    kosher: true,
    glutenFree: true,
    calories: "350 kcal",
    preparationTime: "45 min",
    difficulty: "Medium",
    flavorProfile: ["Clean", "Natural", "Subtle", "Earthy"],
    texture: ["Tender", "Crisp", "Smooth"],
    servingStyle: "Multiple small dishes (banchan style)",
    culturalSignificance: "1700-year tradition of Korean Buddhist monks",
    bestSeason: "Spring and Fall",
    popularVariations: ["Seasonal temple food", "Mountain temple cuisine"],
    nutritionScore: 95,
    instagrammable: true,
    mustTry: true,
    localTip: "Experience includes meditation and tea ceremony at some temples"
  },
  {
    id: "3",
    name: "Korean BBQ",
    nameKo: "한국 바비큐",
    category: "Grilled Meat",
    description: "Premium grilled meat with lettuce wraps and various banchan",
    matchScore: 88,
    similarTo: "Brazilian Churrasco, Japanese Yakiniku",
    spiceLevel: 1,
    mainIngredients: ["Beef", "Pork", "Lettuce", "Garlic", "Ssamjang"],
    allergens: ["Soy"],
    vegetarian: false,
    vegan: false,
    halal: false,
    kosher: false,
    glutenFree: true,
    calories: "650 kcal",
    preparationTime: "20 min",
    difficulty: "Easy",
    flavorProfile: ["Smoky", "Savory", "Rich", "Garlic"],
    texture: ["Juicy", "Tender", "Crispy edges"],
    servingStyle: "DIY table grilling",
    culturalSignificance: "Social dining experience central to Korean culture",
    bestSeason: "All year",
    popularVariations: ["Samgyeopsal", "Galbi", "Bulgogi"],
    nutritionScore: 70,
    instagrammable: true,
    mustTry: true,
    localTip: "Wrap meat with lettuce, garlic, and ssamjang for authentic experience"
  },
  {
    id: "4",
    name: "Kimchi Jjigae",
    nameKo: "김치찌개",
    category: "Stew",
    description: "Spicy fermented cabbage stew with tofu and pork",
    matchScore: 82,
    similarTo: "Tom Yum, Sauerkraut soup",
    spiceLevel: 4,
    mainIngredients: ["Kimchi", "Tofu", "Pork", "Scallions", "Garlic"],
    allergens: ["Soy"],
    vegetarian: false,
    vegan: false,
    halal: false,
    kosher: false,
    glutenFree: true,
    calories: "380 kcal",
    preparationTime: "25 min",
    difficulty: "Easy",
    flavorProfile: ["Spicy", "Sour", "Umami", "Fermented"],
    texture: ["Bubbling hot", "Soft", "Tender"],
    servingStyle: "Bubbling hot pot with rice",
    culturalSignificance: "Ultimate Korean comfort food for cold days",
    bestSeason: "Winter",
    popularVariations: ["Tuna kimchi jjigae", "Mushroom kimchi jjigae"],
    nutritionScore: 80,
    instagrammable: false,
    mustTry: true,
    localTip: "Best enjoyed with freshly cooked white rice"
  },
  {
    id: "5",
    name: "Japchae",
    nameKo: "잡채",
    category: "Noodles",
    description: "Sweet potato glass noodles with colorful vegetables",
    matchScore: 92,
    similarTo: "Pad Thai, Lo Mein",
    spiceLevel: 0,
    mainIngredients: ["Sweet potato noodles", "Vegetables", "Beef", "Soy sauce", "Sesame oil"],
    allergens: ["Soy", "Sesame"],
    vegetarian: false,
    vegan: false,
    halal: false,
    kosher: false,
    glutenFree: true,
    calories: "420 kcal",
    preparationTime: "35 min",
    difficulty: "Medium",
    flavorProfile: ["Sweet", "Savory", "Sesame"],
    texture: ["Chewy", "Silky", "Crisp"],
    servingStyle: "Room temperature or warm",
    culturalSignificance: "Royal court dish, now popular party food",
    bestSeason: "All year",
    popularVariations: ["Vegetable japchae", "Seafood japchae"],
    nutritionScore: 75,
    instagrammable: true,
    mustTry: true,
    localTip: "Often served at celebrations and special occasions"
  }
]

// Mock restaurant database
const restaurantDatabase: Restaurant[] = [
  {
    id: "r1",
    name: "Balwoo Gongyang",
    nameKo: "발우공양",
    category: "Temple Food",
    address: "71 Gyeonghui-gung 1-gil, Jongno-gu, Seoul",
    rating: 4.9,
    reviews: 1847,
    priceRange: "$$$",
    distance: "2.3 km",
    walkingTime: "28 min",
    matchScore: 98,
    specialties: ["Temple food", "Vegan cuisine", "Seasonal menu"],
    dietaryOptions: ["Vegan", "Vegetarian", "Gluten-free", "Buddhist"],
    atmosphere: ["Zen", "Quiet", "Minimalist", "Cultural"],
    bestTime: "Lunch 12:00-14:00",
    waitTime: "Reservation required",
    reservation: true,
    delivery: false,
    images: ["temple1.jpg", "temple2.jpg", "temple3.jpg"],
    certifications: ["Michelin 1 Star", "Green Restaurant", "Vegan Certified"],
    sustainabilityScore: 95,
    localFavorite: true,
    michelinStatus: "1 Star",
    popularDishes: [
      {
        name: "Seasonal Temple Set",
        nameKo: "계절 사찰 정식",
        price: "₩65,000",
        description: "7-course seasonal vegetables prepared in temple tradition",
        spiceLevel: 0,
        allergens: ["Soy"],
        vegetarian: true,
        vegan: true,
        halal: true
      },
      {
        name: "Mushroom Jeongol",
        nameKo: "버섯 전골",
        price: "₩45,000",
        description: "Mountain mushroom hot pot with medicinal herbs",
        spiceLevel: 0,
        allergens: ["Soy"],
        vegetarian: true,
        vegan: true,
        halal: true
      }
    ]
  },
  {
    id: "r2",
    name: "Gogung Myeongdong",
    nameKo: "고궁 명동",
    category: "Traditional Korean",
    address: "12 Myeongdong 8na-gil, Jung-gu, Seoul",
    rating: 4.7,
    reviews: 3421,
    priceRange: "$$",
    distance: "0.8 km",
    walkingTime: "10 min",
    matchScore: 92,
    specialties: ["Bibimbap", "Traditional Korean", "Royal cuisine"],
    dietaryOptions: ["Vegetarian options", "Halal options", "Gluten-free options"],
    atmosphere: ["Traditional", "Tourist-friendly", "Busy", "Cultural"],
    bestTime: "Early lunch 11:30",
    waitTime: "15-30 min",
    reservation: true,
    delivery: true,
    images: ["gogung1.jpg", "gogung2.jpg", "gogung3.jpg"],
    certifications: ["Halal Friendly", "Tourist Award 2025"],
    sustainabilityScore: 70,
    localFavorite: false,
    popularDishes: [
      {
        name: "Jeonju Bibimbap",
        nameKo: "전주 비빔밥",
        price: "₩15,000",
        description: "Authentic Jeonju-style mixed rice with 30 ingredients",
        spiceLevel: 2,
        allergens: ["Eggs", "Soy"],
        vegetarian: false,
        vegan: false,
        halal: false
      },
      {
        name: "Vegetable Bibimbap",
        nameKo: "야채 비빔밥",
        price: "₩13,000",
        description: "Colorful vegetable bibimbap without meat",
        spiceLevel: 2,
        allergens: ["Eggs", "Soy"],
        vegetarian: true,
        vegan: false,
        halal: true
      }
    ]
  },
  {
    id: "r3",
    name: "Maple Tree House",
    nameKo: "단풍나무집",
    category: "Korean BBQ",
    address: "1-1 Seolleung-ro 86-gil, Gangnam-gu, Seoul",
    rating: 4.8,
    reviews: 5673,
    priceRange: "$$$",
    distance: "4.2 km",
    walkingTime: "8 min by subway",
    matchScore: 85,
    specialties: ["Premium Hanwoo beef", "Aged meat", "Private rooms"],
    dietaryOptions: ["Gluten-free options"],
    atmosphere: ["Upscale", "Modern", "Date night", "Business"],
    bestTime: "Dinner 19:00",
    waitTime: "30-60 min",
    reservation: true,
    delivery: false,
    images: ["maple1.jpg", "maple2.jpg", "maple3.jpg"],
    certifications: ["Hanwoo Certified", "Premium Restaurant"],
    sustainabilityScore: 60,
    localFavorite: true,
    popularDishes: [
      {
        name: "Hanwoo Ribeye",
        nameKo: "한우 등심",
        price: "₩68,000/150g",
        description: "Premium Korean beef ribeye, dry-aged 30 days",
        spiceLevel: 0,
        allergens: [],
        vegetarian: false,
        vegan: false,
        halal: false
      }
    ]
  },
  {
    id: "r4",
    name: "Osegyehyang",
    nameKo: "오세계향",
    category: "Vegetarian Korean",
    address: "14-5 Insadong 12-gil, Jongno-gu, Seoul",
    rating: 4.6,
    reviews: 892,
    priceRange: "$$",
    distance: "1.5 km",
    walkingTime: "18 min",
    matchScore: 94,
    specialties: ["Vegetarian Korean", "Mock meat", "Traditional tea"],
    dietaryOptions: ["Vegan", "Vegetarian", "Buddhist", "Gluten-free options"],
    atmosphere: ["Peaceful", "Traditional house", "Garden view"],
    bestTime: "Lunch 12:30",
    waitTime: "10-20 min",
    reservation: true,
    delivery: true,
    images: ["osegye1.jpg", "osegye2.jpg"],
    certifications: ["Vegetarian Society Approved", "Green Restaurant"],
    sustainabilityScore: 88,
    localFavorite: true,
    popularDishes: [
      {
        name: "Mushroom Bulgogi",
        nameKo: "버섯 불고기",
        price: "₩18,000",
        description: "Marinated king oyster mushrooms grilled tableside",
        spiceLevel: 1,
        allergens: ["Soy", "Sesame"],
        vegetarian: true,
        vegan: true,
        halal: true
      }
    ]
  },
  {
    id: "r5",
    name: "Gwangjang Market Food Alley",
    nameKo: "광장시장 먹자골목",
    category: "Street Food",
    address: "88 Changgyeonggung-ro, Jongno-gu, Seoul",
    rating: 4.5,
    reviews: 12847,
    priceRange: "$",
    distance: "2.0 km",
    walkingTime: "24 min",
    matchScore: 78,
    specialties: ["Bindaetteok", "Mayak kimbap", "Traditional street food"],
    dietaryOptions: ["Some vegetarian", "Limited options"],
    atmosphere: ["Bustling", "Authentic", "Local", "Crowded"],
    bestTime: "Late afternoon 16:00",
    waitTime: "No wait - immediate",
    reservation: false,
    delivery: false,
    images: ["market1.jpg", "market2.jpg", "market3.jpg"],
    certifications: ["Heritage Market", "Seoul Tourism Award"],
    sustainabilityScore: 50,
    localFavorite: true,
    popularDishes: [
      {
        name: "Bindaetteok",
        nameKo: "빈대떡",
        price: "₩5,000",
        description: "Crispy mung bean pancake with vegetables",
        spiceLevel: 0,
        allergens: [],
        vegetarian: true,
        vegan: true,
        halal: true
      }
    ]
  }
]

export default function KFoodPage() {
  const [stage, setStage] = useState<'intro' | 'country' | 'dietary' | 'spice' | 'cuisine' | 'budget' | 'processing' | 'results'>('intro')
  const [profile, setProfile] = useState<UserProfile>({
    country: '',
    countryCode: '',
    flag: '',
    language: '',
    dietaryRestrictions: [],
    allergies: [],
    spiceLevel: 3,
    preferredCuisines: [],
    mealBudget: 'moderate',
    groupSize: 2,
    specialRequests: [],
    avoidIngredients: [],
    cookingPreference: 'mixed',
    mealTime: 'lunch',
    adventureLevel: 3,
    sustainabilityPreference: false
  })
  const [progress, setProgress] = useState(0)
  const [recommendations, setRecommendations] = useState<KFoodDish[]>([])
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [selectedDish, setSelectedDish] = useState<KFoodDish | null>(null)
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [activeTab, setActiveTab] = useState("dishes")
  const [selectedCuisineCountry, setSelectedCuisineCountry] = useState<string | null>(null)
  const [selectedCuisineFoods, setSelectedCuisineFoods] = useState<string[]>([])

  // Simulate AI processing
  useEffect(() => {
    if (stage === 'processing') {
      setIsProcessing(true)
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            setTimeout(() => {
              generateRecommendations()
              setStage('results')
              setIsProcessing(false)
            }, 500)
            return 100
          }
          return prev + 10
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [stage])

  const generateRecommendations = () => {
    // Filter and score dishes based on profile
    const scoredDishes = kFoodDatabase.map(dish => {
      let score = 50
      
      // Dietary restrictions matching
      if (profile.dietaryRestrictions.includes('vegetarian') && dish.vegetarian) score += 20
      if (profile.dietaryRestrictions.includes('vegan') && dish.vegan) score += 25
      if (profile.dietaryRestrictions.includes('halal') && dish.halal) score += 20
      if (profile.dietaryRestrictions.includes('kosher') && dish.kosher) score += 20
      if (profile.dietaryRestrictions.includes('gluten-free') && dish.glutenFree) score += 15
      
      // Spice level matching
      const spiceDiff = Math.abs(dish.spiceLevel - profile.spiceLevel)
      score -= spiceDiff * 10
      
      // Adventure level bonus
      if (dish.mustTry) score += profile.adventureLevel * 5
      
      // Sustainability bonus
      if (profile.sustainabilityPreference && dish.nutritionScore > 80) score += 10
      
      return { ...dish, matchScore: Math.min(100, Math.max(0, score)) }
    }).sort((a, b) => b.matchScore - a.matchScore)
    
    setRecommendations(scoredDishes)
    
    // Filter and score restaurants
    const scoredRestaurants = restaurantDatabase.map(restaurant => {
      let score = 50
      
      // Match dietary options
      const dietaryMatch = profile.dietaryRestrictions.filter(restriction => 
        restaurant.dietaryOptions.some(option => 
          option.toLowerCase().includes(restriction.toLowerCase())
        )
      ).length
      score += dietaryMatch * 15
      
      // Budget matching
      if (profile.mealBudget === 'budget' && restaurant.priceRange === '$') score += 20
      if (profile.mealBudget === 'moderate' && restaurant.priceRange === '$$') score += 20
      if (profile.mealBudget === 'premium' && restaurant.priceRange === '$$$') score += 20
      
      // Sustainability bonus
      if (profile.sustainabilityPreference) score += restaurant.sustainabilityScore / 5
      
      // Local favorite bonus
      if (restaurant.localFavorite && profile.adventureLevel > 3) score += 10
      
      return { ...restaurant, matchScore: Math.min(100, Math.max(0, score)) }
    }).sort((a, b) => b.matchScore - a.matchScore)
    
    setRestaurants(scoredRestaurants)
  }

  const renderStage = () => {
    switch(stage) {
      case 'intro':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-h-[600px] flex flex-col justify-center px-4"
          >
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="inline-flex p-4 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 mb-4"
              >
                <Utensils className="w-8 h-8 text-white" />
              </motion.div>
              <h1 className="text-3xl font-bold mb-3">K-FOOD 맞춤 여행</h1>
              <p className="text-gray-600 text-sm mb-1">AI가 추천하는 나만의 한국 음식 여행</p>
              <p className="text-xs text-gray-500">당신의 취향과 식이 제한을 완벽 반영</p>
            </div>

            <div className="space-y-3 mb-8">
              <Card className="border-pink-200 bg-pink-50/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Bot className="w-5 h-5 text-pink-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1">스마트 매칭 알고리즘</p>
                      <p className="text-xs text-gray-600">500개 이상의 한국 요리를 당신의 취향에 맞춰 분석합니다</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-200 bg-purple-50/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-purple-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1">식이 안전 최우선</p>
                      <p className="text-xs text-gray-600">알레르기 경고, 할랄/코셔 옵션 등 제공</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-200 bg-blue-50/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <MapPinned className="w-5 h-5 text-blue-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1">실제 레스토랑 예약</p>
                      <p className="text-xs text-gray-600">검증된 한국 레스토랑과 직접 연결</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Button 
              onClick={() => setStage('country')}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
              size="lg"
            >
              K-FOOD 여행 시작하기
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-center text-xs text-gray-500 mt-4">
              <Globe className="w-3 h-3 inline mr-1" />
              16개 언어 지원 • 5분 설정
            </p>
          </motion.div>
        )

      case 'country':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-6"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">어느 나라에서 오셨나요?</h2>
              <p className="text-sm text-gray-600">귀하의 음식 문화에 맞춰 추천을 맞춤 설정합니다</p>
              <div className="flex gap-2 mt-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i === 1 ? 'bg-pink-500' : 'bg-gray-200'}`} />
                ))}
              </div>
            </div>

            <div className="mb-4">
              <Label className="text-xs text-gray-500 mb-2 block">빠른 선택</Label>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {countries.slice(0, 8).map(country => (
                  <Button
                    key={country.code}
                    variant={profile.country === country.name ? "default" : "outline"}
                    className="p-3 h-auto flex flex-col gap-1"
                    onClick={() => {
                      setProfile({ ...profile, 
                        country: country.name, 
                        countryCode: country.code, 
                        flag: country.flag,
                        language: country.language 
                      })
                    }}
                  >
                    <span className="text-2xl">{country.flag}</span>
                    <span className="text-[10px]">{country.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <Separator className="my-4" />

            <div>
              <Label className="text-xs text-gray-500 mb-2 block">모든 국가</Label>
              <ScrollArea className="h-[280px]">
                <div className="space-y-1">
                  {countries.map(country => (
                    <Button
                      key={country.code}
                      variant={profile.country === country.name ? "default" : "ghost"}
                      className="w-full justify-start p-3"
                      onClick={() => {
                        setProfile({ ...profile, 
                          country: country.name, 
                          countryCode: country.code, 
                          flag: country.flag,
                          language: country.language 
                        })
                      }}
                    >
                      <span className="mr-3 text-xl">{country.flag}</span>
                      <span className="flex-1 text-left">{country.name}</span>
                      <span className="text-xs text-gray-500">{country.language}</span>
                      {profile.country === country.name && <CheckCircle2 className="w-4 h-4 ml-2" />}
                    </Button>
                  ))}
                </div>
              </ScrollArea>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" onClick={() => setStage('intro')} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                이전
              </Button>
              <Button 
                onClick={() => setStage('dietary')} 
                disabled={!profile.country}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500"
              >
                계속
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        )

      case 'dietary':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-6"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">식이 취향</h2>
              <p className="text-sm text-gray-600">해당하는 항목을 모두 선택해주세요</p>
              <div className="flex gap-2 mt-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i <= 2 ? 'bg-pink-500' : 'bg-gray-200'}`} />
                ))}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <Label className="text-sm font-medium">식이 제한</Label>
              <div className="grid grid-cols-2 gap-2">
                {dietaryOptions.map(option => {
                  const Icon = option.icon
                  const isSelected = profile.dietaryRestrictions.includes(option.id)
                  return (
                    <Button
                      key={option.id}
                      variant={isSelected ? "default" : "outline"}
                      className={`p-3 h-auto justify-start ${isSelected ? 'bg-pink-500 hover:bg-pink-600' : ''}`}
                      onClick={() => {
                        setProfile({
                          ...profile,
                          dietaryRestrictions: isSelected
                            ? profile.dietaryRestrictions.filter(d => d !== option.id)
                            : [...profile.dietaryRestrictions, option.id]
                        })
                      }}
                    >
                      <div className="flex items-start gap-2 w-full">
                        <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 text-left">
                          <p className="text-xs font-medium">{option.label}</p>
                          <p className="text-[10px] opacity-80">{option.description}</p>
                        </div>
                        {isSelected && <CheckCircle2 className="w-3 h-3 flex-shrink-0" />}
                      </div>
                    </Button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <Label className="text-sm font-medium">알레르기</Label>
              <div className="flex flex-wrap gap-2">
                {allergyOptions.map(allergy => {
                  const isSelected = profile.allergies.includes(allergy)
                  return (
                    <Badge
                      key={allergy}
                      variant={isSelected ? "default" : "outline"}
                      className={`cursor-pointer px-3 py-1.5 ${isSelected ? 'bg-red-500 hover:bg-red-600 text-white border-red-500' : 'hover:bg-gray-50'}`}
                      onClick={() => {
                        setProfile({
                          ...profile,
                          allergies: isSelected
                            ? profile.allergies.filter(a => a !== allergy)
                            : [...profile.allergies, allergy]
                        })
                      }}
                    >
                      {isSelected && <AlertCircle className="w-3 h-3 mr-1" />}
                      {allergy}
                    </Badge>
                  )
                })}
              </div>
              {profile.allergies.length > 0 && (
                <p className="text-xs text-red-600 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  모든 추천을 안전하게 제공하겠습니다
                </p>
              )}
            </div>

            <Card className="border-orange-200 bg-orange-50/50 mb-6">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-orange-600 mt-0.5" />
                  <p className="text-xs text-orange-800">
                    한국 요리는 많은 발효 재료를 사용합니다. 귀하의 필요에 맞는 대체품을 찾아드리겠습니다.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStage('country')} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                이전
              </Button>
              <Button 
                onClick={() => setStage('spice')}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500"
              >
                계속
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        )

      case 'spice':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-6"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">매운맛 능력</h2>
              <p className="text-sm text-gray-600">얼마나 매운 음식을 드실 수 있나요?</p>
              <div className="flex gap-2 mt-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i <= 3 ? 'bg-pink-500' : 'bg-gray-200'}`} />
                ))}
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">순함</span>
                <span className="text-sm text-gray-600">매우 맵게</span>
              </div>
              
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={profile.spiceLevel}
                  onChange={(e) => setProfile({ ...profile, spiceLevel: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #fbbf24 0%, #ef4444 ${profile.spiceLevel * 20}%, #e5e7eb ${profile.spiceLevel * 20}%, #e5e7eb 100%)`
                  }}
                />
                <div className="flex justify-between mt-3">
                  {[0, 1, 2, 3, 4, 5].map(level => (
                    <button
                      key={level}
                      onClick={() => setProfile({ ...profile, spiceLevel: level })}
                      className={`flex flex-col items-center p-2 rounded-lg transition-all ${
                        profile.spiceLevel === level ? 'bg-pink-100 scale-110' : ''
                      }`}
                    >
                      <Flame className={`w-5 h-5 ${
                        level === 0 ? 'text-gray-300' :
                        level <= 2 ? 'text-yellow-500' :
                        level <= 4 ? 'text-orange-500' :
                        'text-red-500'
                      }`} />
                      <span className="text-[10px] mt-1">
                        {level === 0 ? '안맵게' :
                         level === 1 ? '약간' :
                         level === 2 ? '보통' :
                         level === 3 ? '맵게' :
                         level === 4 ? '매우 맵게' :
                         '극도로'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <Card className={`border-2 ${
                profile.spiceLevel === 0 ? 'border-gray-200 bg-gray-50' :
                profile.spiceLevel <= 2 ? 'border-yellow-200 bg-yellow-50' :
                profile.spiceLevel <= 4 ? 'border-orange-200 bg-orange-50' :
                'border-red-200 bg-red-50'
              }`}>
                <CardContent className="p-4">
                  <p className="text-sm font-medium mb-2">
                    {profile.spiceLevel === 0 ? '🥛 안 맵게' :
                     profile.spiceLevel === 1 ? '🌶️ 약간 맵게' :
                     profile.spiceLevel === 2 ? '🌶️🌶️ 보통 맵게' :
                     profile.spiceLevel === 3 ? '🌶️🌶️🌶️ 한국 기준' :
                     profile.spiceLevel === 4 ? '🌶️🌶️🌶️🌶️ 맵게 사랑' :
                     '🔥🔥🔥 불닭 도전'}
                  </p>
                  <p className="text-xs text-gray-600">
                    {profile.spiceLevel === 0 ? "잡채, 갈비탕, 다양한 전 등 맵지 않은 한국 요리를 추천합니다." :
                     profile.spiceLevel === 1 ? "순한 김치, 고추장 적게 넣은 비빔밥, 불고기에 적합합니다." :
                     profile.spiceLevel === 2 ? "대부분의 한국 요리를 적당한 맵기 조절로 즐길 수 있습니다." :
                     profile.spiceLevel === 3 ? "좋아요! 정통 한국의 맵기를 즐길 수 있습니다." :
                     profile.spiceLevel === 4 ? "김치찌개, 불닭, 매운 떡볶이를 즐길 준비가 되었습니다!" :
                     "최고 레벨! 캡사이신 라면 같은 가장 매운 한국 도전을 해보세요."}
                  </p>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <Label className="text-sm font-medium">대표적인 한국 요리 매운맛 단계</Label>
                <div className="space-y-2">
                  {[
                    { name: "비빔밥", level: 2, desc: "고추장을 공들인 비빔 밥" },
                    { name: "김치", level: 3, desc: "고추가루로 발효시킨 배추" },
                    { name: "불닭", level: 5, desc: "불 타는 닭 도전" },
                    { name: "갈비탕", level: 0, desc: "맑은 갈비 국물" }
                  ].map(dish => (
                    <div key={dish.name} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
                      <div className="flex gap-0.5">
                        {[...Array(6)].map((_, i) => (
                          <Flame key={i} className={`w-3 h-3 ${
                            i <= dish.level ? 'text-orange-500' : 'text-gray-300'
                          }`} />
                        ))}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium">{dish.name}</p>
                        <p className="text-[10px] text-gray-500">{dish.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStage('dietary')} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                이전
              </Button>
              <Button 
                onClick={() => setStage('cuisine')}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500"
              >
                계속
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        )

      case 'cuisine':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-6"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">좋아하는 요리</h2>
              <p className="text-sm text-gray-600">
                {selectedCuisineCountry 
                  ? `${cuisinePreferences.find(c => c.id === selectedCuisineCountry)?.name}의 좋아하는 음식을 선택하세요`
                  : "즐겨 먹는 요리의 국가를 선택해주세요"}
              </p>
              <div className="flex gap-2 mt-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i <= 4 ? 'bg-pink-500' : 'bg-gray-200'}`} />
                ))}
              </div>
            </div>

            {!selectedCuisineCountry ? (
              // 국가 선택 화면
              <>
                <Label className="text-sm font-medium mb-3 block">선호하는 요리 국가를 선택하세요</Label>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {cuisinePreferences.map(cuisine => (
                    <Button
                      key={cuisine.id}
                      variant="outline"
                      className="p-4 h-auto hover:border-pink-400 hover:bg-pink-50 transition-all"
                      onClick={() => setSelectedCuisineCountry(cuisine.id)}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-3xl">{cuisine.flag}</span>
                        <span className="text-sm font-medium">{cuisine.name}</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              // 음식 선택 화면
              <>
                <div className="mb-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedCuisineCountry(null)}
                    className="mb-3"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    다른 국가 선택
                  </Button>
                  
                  <Card className="border-pink-200 bg-pink-50/50 p-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {cuisinePreferences.find(c => c.id === selectedCuisineCountry)?.flag}
                      </span>
                      <div>
                        <p className="text-sm font-medium">
                          {cuisinePreferences.find(c => c.id === selectedCuisineCountry)?.name} 요리
                        </p>
                        <p className="text-xs text-gray-600">좋아하는 음식을 모두 선택해주세요</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-6">
                  {cuisinePreferences
                    .find(c => c.id === selectedCuisineCountry)
                    ?.foods.map(food => {
                      const isSelected = selectedCuisineFoods.includes(food.id)
                      return (
                        <Button
                          key={food.id}
                          variant={isSelected ? "default" : "outline"}
                          className={`p-3 h-auto transition-all ${
                            isSelected 
                              ? 'bg-pink-500 hover:bg-pink-600 border-pink-500' 
                              : 'hover:border-pink-400 hover:bg-pink-50'
                          }`}
                          onClick={() => {
                            setSelectedCuisineFoods(prev =>
                              isSelected
                                ? prev.filter(f => f !== food.id)
                                : [...prev, food.id]
                            )
                          }}
                        >
                          <div className="flex flex-col items-center gap-1.5">
                            <span className="text-2xl">{food.icon}</span>
                            <span className="text-[10px] font-medium">{food.name}</span>
                            {isSelected && (
                              <CheckCircle className="w-3 h-3 text-white" />
                            )}
                          </div>
                        </Button>
                      )
                    })}
                </div>

                {selectedCuisineFoods.length > 0 && (
                  <Card className="border-green-200 bg-green-50/50 mb-4">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <p className="text-xs font-medium text-green-800">
                          {selectedCuisineFoods.length}개 음식 선택됨
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}

            {/* Adventure Level and Sustainability Preferences */}
            <div className="space-y-4 mb-6">
              <div>
                <Label className="text-sm font-medium mb-3">얼마나 모험적이신가요?</Label>
                
                {/* Adventure Level Visual Cards */}
                <div className="grid grid-cols-5 gap-1.5 mb-3">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      onClick={() => setProfile({ ...profile, adventureLevel: level })}
                      className={`relative p-2 rounded-lg transition-all transform ${
                        profile.adventureLevel === level 
                          ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white scale-105 shadow-lg' 
                          : profile.adventureLevel >= level 
                          ? 'bg-pink-100 text-pink-700'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-lg font-bold">{level}</span>
                        <div className="w-8 h-1 rounded-full bg-white/30" />
                      </div>
                    </button>
                  ))}
                </div>

                {/* Adventure Level Description */}
                <Card className={`border-2 transition-all ${
                  profile.adventureLevel <= 2 ? 'border-blue-200 bg-blue-50' :
                  profile.adventureLevel === 3 ? 'border-purple-200 bg-purple-50' :
                  'border-pink-200 bg-pink-50'
                }`}>
                  <CardContent className="p-3">
                    <div className="flex items-start gap-2">
                      <Sparkles className={`w-4 h-4 mt-0.5 ${
                        profile.adventureLevel <= 2 ? 'text-blue-500' :
                        profile.adventureLevel === 3 ? 'text-purple-500' :
                        'text-pink-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-xs font-medium mb-1">
                          {profile.adventureLevel === 1 ? '🌱 초보 탐험가' :
                           profile.adventureLevel === 2 ? '🌿 안전한 모험가' :
                           profile.adventureLevel === 3 ? '🌺 균형잡힌 미식가' :
                           profile.adventureLevel === 4 ? '🔥 대담한 도전자' :
                           '🚀 무한 탐험가'}
                        </p>
                        <p className="text-[10px] text-gray-600">
                          {profile.adventureLevel === 1 ? "익숙하고 인기 있는 요리 위주로 추천해드립니다" :
                           profile.adventureLevel === 2 ? "대중적이면서도 살짝 새로운 맛을 경험해보세요" :
                           profile.adventureLevel === 3 ? "익숙함과 새로움이 조화를 이루는 추천" :
                           profile.adventureLevel === 4 ? "현지인이 사랑하는 특별한 요리들을 만나보세요" :
                           "희귀하고 독특한 한국의 진짜 맛을 경험하세요"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2">지속가능성 선호도</Label>
                <div className="flex gap-2">
                  <Button
                    variant={profile.sustainabilityPreference ? "default" : "outline"}
                    className={`flex-1 ${profile.sustainabilityPreference ? 'bg-green-500 hover:bg-green-600' : ''}`}
                    onClick={() => setProfile({ ...profile, sustainabilityPreference: true })}
                  >
                    <Leaf className="w-4 h-4 mr-2" />
                    친환경 우선
                  </Button>
                  <Button
                    variant={!profile.sustainabilityPreference ? "default" : "outline"}
                    className={`flex-1 ${!profile.sustainabilityPreference ? 'bg-gray-500' : ''}`}
                    onClick={() => setProfile({ ...profile, sustainabilityPreference: false })}
                  >
                    상관없음
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => {
                  if (selectedCuisineCountry && !selectedCuisineFoods.length) {
                    setSelectedCuisineCountry(null)
                  } else {
                    setStage('spice')
                  }
                }} 
                className="flex-1"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                이전
              </Button>
              <Button 
                onClick={() => setStage('budget')}
                disabled={!selectedCuisineCountry || selectedCuisineFoods.length === 0}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                계속
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        )

      case 'budget':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-6"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">마지막 세부사항</h2>
              <p className="text-sm text-gray-600">거의 다 되었습니다! 몇 가지만 더</p>
              <div className="flex gap-2 mt-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full bg-pink-500`} />
                ))}
              </div>
            </div>

            <div className="space-y-6 mb-6">
              <div>
                <Label className="text-sm font-medium mb-3">인당 식사 예산</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'budget', label: '가성비', price: '₩5-15k', icon: Wallet, desc: '길거리 음식 & 캐주얼' },
                    { id: 'moderate', label: '보통', price: '₩15-40k', icon: CircleDollarSign, desc: '일반 레스토랑' },
                    { id: 'premium', label: '프리미엄', price: '₩40k+', icon: Star, desc: '파인다이닝' }
                  ].map(option => {
                    const Icon = option.icon
                    return (
                      <Button
                        key={option.id}
                        variant={profile.mealBudget === option.id ? "default" : "outline"}
                        className={`p-3 h-auto flex flex-col ${profile.mealBudget === option.id ? 'bg-pink-500' : ''}`}
                        onClick={() => setProfile({ ...profile, mealBudget: option.id })}
                      >
                        <Icon className="w-5 h-5 mb-2" />
                        <span className="text-xs font-medium">{option.label}</span>
                        <span className="text-[10px] opacity-80">{option.price}</span>
                        <span className="text-[9px] opacity-70">{option.desc}</span>
                      </Button>
                    )
                  })}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3">그룹 인원</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, '5+'].map(size => (
                    <Button
                      key={size}
                      variant={profile.groupSize === (typeof size === 'number' ? size : 5) ? "default" : "outline"}
                      className={`flex-1 ${profile.groupSize === (typeof size === 'number' ? size : 5) ? 'bg-pink-500' : ''}`}
                      onClick={() => setProfile({ ...profile, groupSize: typeof size === 'number' ? size : 5 })}
                    >
                      <Users className="w-4 h-4 mr-1" />
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3">선호하는 식사 시간</Label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'breakfast', label: '아침', time: '오전 7-10시', icon: Coffee },
                    { id: 'lunch', label: '점심', time: '오후 12-2시', icon: Clock },
                    { id: 'dinner', label: '저녁', time: '오후 6-9시', icon: Wine },
                    { id: 'late', label: '야식', time: '오후 9시+', icon: Timer }
                  ].map(option => {
                    const Icon = option.icon
                    return (
                      <Button
                        key={option.id}
                        variant={profile.mealTime === option.id ? "default" : "outline"}
                        className={`p-2 h-auto flex flex-col ${profile.mealTime === option.id ? 'bg-pink-500' : ''}`}
                        onClick={() => setProfile({ ...profile, mealTime: option.id })}
                      >
                        <Icon className="w-4 h-4 mb-1" />
                        <span className="text-[10px] font-medium">{option.label}</span>
                        <span className="text-[9px] opacity-70">{option.time}</span>
                      </Button>
                    )
                  })}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3">조리 선호도</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cooked', label: '완전 조리', icon: ChefHat, desc: '바로 먹을 수 있는' },
                    { id: 'diy', label: 'DIY 구이', icon: Flame, desc: '테이블에서 조리' },
                    { id: 'mixed', label: '둘 다 좋아', icon: CheckCircle2, desc: '상관없음' }
                  ].map(option => {
                    const Icon = option.icon
                    return (
                      <Button
                        key={option.id}
                        variant={profile.cookingPreference === option.id ? "default" : "outline"}
                        className={`p-3 h-auto flex flex-col ${profile.cookingPreference === option.id ? 'bg-pink-500' : ''}`}
                        onClick={() => setProfile({ ...profile, cookingPreference: option.id })}
                      >
                        <Icon className="w-4 h-4 mb-1" />
                        <span className="text-[10px] font-medium">{option.label}</span>
                        <span className="text-[9px] opacity-70">{option.desc}</span>
                      </Button>
                    )
                  })}
                </div>
              </div>
            </div>

            <Card className="border-pink-200 bg-pink-50/50 mb-6">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-pink-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-pink-900 mb-1">프로필 완성!</p>
                    <p className="text-[10px] text-pink-700">
                      {profile.flag} {profile.country}에서 오신 분 • 
                      {profile.dietaryRestrictions.length > 0 && ` 식이제한 ${profile.dietaryRestrictions.length}개 •`}
                      {profile.allergies.length > 0 && ` 알레르기 ${profile.allergies.length}개 •`}
                      {` 매운맛 레벨 ${profile.spiceLevel}/5`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStage('cuisine')} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                이전
              </Button>
              <Button 
                onClick={() => {
                  setStage('processing')
                  setProgress(0)
                }}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500"
              >
                나의 K-FOOD 매치 받기
                <Sparkles className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        )

      case 'processing':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-[600px] flex flex-col justify-center px-4"
          >
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="inline-flex p-4 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 mb-4"
              >
                <Bot className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold mb-2">AI 분석 중...</h2>
              <p className="text-sm text-gray-600">맞춤형 K-FOOD 여행을 만들고 있습니다</p>
            </div>

            <div className="space-y-4 mb-8">
              <Progress value={progress} className="h-2" />
              
              <div className="space-y-2">
                {[
                  { step: '식이 요구사항 분석 중', complete: progress > 20 },
                  { step: '맛 프로필 매칭 중', complete: progress > 40 },
                  { step: '완벽한 한국 요리 찾는 중', complete: progress > 60 },
                  { step: '최고의 레스토랑 검색 중', complete: progress > 80 },
                  { step: '개인화 추천 완성 중', complete: progress === 100 }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-gray-50"
                  >
                    {item.complete ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : progress > index * 20 ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <Clock className="w-5 h-5 text-pink-500" />
                      </motion.div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                    )}
                    <span className={`text-sm ${item.complete ? 'text-gray-700' : 'text-gray-500'}`}>
                      {item.step}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <Card className="border-pink-200 bg-gradient-to-r from-pink-50 to-rose-50">
              <CardContent className="p-4">
                <p className="text-xs text-gray-600">
                  <span className="font-medium">재미있는 사실:</span> 한국 요리는 500개가 넘는 전통 요리가 있으며,
                  각각 세대를 거쳐 전해진 독특한 조리법을 가지고 있습니다.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )

      case 'results':
        return (
          <div className="min-h-screen bg-gradient-to-b from-white to-pink-50/30">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b">
              <div className="px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      뒤로
                    </Link>
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="text-center">
                  <h1 className="text-lg font-bold">나의 K-Food 매치</h1>
                  <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                    {profile.flag} {profile.country} 맞춤
                    {profile.dietaryRestrictions.length > 0 && (
                      <>
                        <span>•</span>
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                          식이제한 {profile.dietaryRestrictions.length}개
                        </Badge>
                      </>
                    )}
                  </p>
                </div>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-gray-100">
                  <TabsTrigger value="dishes" className="text-xs">
                    <Utensils className="w-3 h-3 mr-1" />
                    요리
                  </TabsTrigger>
                  <TabsTrigger value="restaurants" className="text-xs">
                    <MapPin className="w-3 h-3 mr-1" />
                    레스토랑
                  </TabsTrigger>
                  <TabsTrigger value="plan" className="text-xs">
                    <Calendar className="w-3 h-3 mr-1" />
                    투어 플랜
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'dishes' && (
                <motion.div
                  key="dishes"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4 space-y-4"
                >
                  <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-green-900 mb-1">
                            완벽한 매치 발견!
                          </p>
                          <p className="text-xs text-green-700">
                            {recommendations.length}개 요리가 당신의 취향과 일치합니다
                            {profile.allergies.length > 0 && ` • 모든 ${profile.allergies.join(', ')} 프리 옵션`}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {recommendations.map((dish, index) => (
                    <motion.div
                      key={dish.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className="overflow-hidden cursor-pointer hover:shadow-lg transition-all"
                        onClick={() => setSelectedDish(dish)}
                      >
                        {/* Badge Header Section */}
                        {(dish.mustTry || dish.instagrammable) && (
                          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-2 border-b">
                            <div className="flex gap-2">
                              {dish.mustTry && (
                                <Badge className="bg-pink-500 text-white border-0">
                                  <Award className="w-3 h-3 mr-1" />
                                  필수
                                </Badge>
                              )}
                              {dish.instagrammable && (
                                <Badge className="bg-purple-500 text-white border-0">
                                  <Camera className="w-3 h-3 mr-1" />
                                  포토
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                        
                        <div>
                          {/* Main Content */}
                          <div className="p-4 pb-2">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h3 className="font-bold text-lg">{dish.name}</h3>
                                <p className="text-sm text-gray-500">{dish.nameKo}</p>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-pink-500">
                                  {dish.matchScore}%
                                </div>
                                <p className="text-[10px] text-gray-500">매치</p>
                              </div>
                            </div>
                            
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                              <div 
                                className="bg-gradient-to-r from-pink-400 to-pink-600 h-2 rounded-full"
                                style={{ width: `${dish.matchScore}%` }}
                              />
                            </div>

                            <p className="text-xs text-gray-600 mb-3">{dish.description}</p>
                            
                            <div className="flex items-center gap-3 text-[10px] text-gray-500 mb-3">
                              <span className="flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                비슷한 음식: {dish.similarTo}
                              </span>
                              <span className="flex items-center gap-1">
                                <Timer className="w-3 h-3" />
                                {dish.preparationTime}
                              </span>
                            </div>

                            {/* Spice Level */}
                            <div className="flex items-center gap-2 mb-3">
                              <span className="text-xs text-gray-600">매운맛:</span>
                              <div className="flex gap-0.5">
                                {[...Array(6)].map((_, i) => (
                                  <Flame key={i} className={`w-3 h-3 ${
                                    i < dish.spiceLevel ? 'text-orange-500' : 'text-gray-300'
                                  }`} />
                                ))}
                              </div>
                              {dish.spiceLevel === profile.spiceLevel && (
                                <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-green-500 text-green-600">
                                  완벽 일치!
                                </Badge>
                              )}
                            </div>

                            {/* Dietary Badges */}
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {dish.vegetarian && (
                                <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700">
                                  <Leaf className="w-3 h-3 mr-0.5" />
                                  채식
                                </Badge>
                              )}
                              {dish.vegan && (
                                <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700">
                                  <Leaf className="w-3 h-3 mr-0.5" />
                                  비건
                                </Badge>
                              )}
                              {dish.halal && (
                                <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700">
                                  <ShieldCheck className="w-3 h-3 mr-0.5" />
                                  할랄
                                </Badge>
                              )}
                              {dish.glutenFree && (
                                <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-yellow-100 text-yellow-700">
                                  <AlertTriangle className="w-3 h-3 mr-0.5" />
                                  글루텐프리
                                </Badge>
                              )}
                            </div>

                            {/* Flavor Profile */}
                            <div className="border-t pt-3">
                              <p className="text-[10px] text-gray-500 mb-2">맛 프로필:</p>
                              <div className="flex flex-wrap gap-1">
                                {dish.flavorProfile.map(flavor => (
                                  <Badge key={flavor} variant="outline" className="text-[10px] px-1.5 py-0">
                                    {flavor}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Local Tip */}
                            {dish.localTip && (
                              <Card className="mt-3 border-amber-200 bg-amber-50/50">
                                <CardContent className="p-2">
                                  <p className="text-[10px] text-amber-800">
                                    <Info className="w-3 h-3 inline mr-1" />
                                    {dish.localTip}
                                  </p>
                                </CardContent>
                              </Card>
                            )}
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'restaurants' && (
                <motion.div
                  key="restaurants"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4 space-y-4"
                >
                  <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-sky-50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-blue-900 mb-1">
                            최고의 레스토랑 매치
                          </p>
                          <p className="text-xs text-blue-700">
                            주변 {restaurants.length}개 레스토랑 • 호환성 순 정렬
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {restaurants.map((restaurant, index) => (
                    <motion.div
                      key={restaurant.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className="overflow-hidden cursor-pointer hover:shadow-lg transition-all"
                        onClick={() => setSelectedRestaurant(restaurant)}
                      >
                        <div className="p-4">
                          {/* Header */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-lg">{restaurant.name}</h3>
                                {restaurant.michelinStatus && (
                                  <Badge className="bg-red-500 text-white text-[10px] px-1.5 py-0">
                                    <Star className="w-3 h-3 mr-0.5" />
                                    {restaurant.michelinStatus}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-500">{restaurant.nameKo}</p>
                              <p className="text-xs text-gray-600 mt-1">{restaurant.category}</p>
                            </div>
                            
                            <div className="text-right">
                              <div className="text-2xl font-bold text-pink-500">
                                {restaurant.matchScore}%
                              </div>
                              <p className="text-[10px] text-gray-500">매치</p>
                            </div>
                          </div>

                          {/* Match Score Bar */}
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                            <div 
                              className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                              style={{ width: `${restaurant.matchScore}%` }}
                            />
                          </div>

                          {/* Location & Info */}
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="flex items-center gap-2 text-xs">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              <span>{restaurant.distance} • {restaurant.walkingTime}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <Star className="w-3 h-3 text-yellow-500" />
                              <span>{restaurant.rating} ({restaurant.reviews} reviews)</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <CircleDollarSign className="w-3 h-3 text-gray-400" />
                              <span>{restaurant.priceRange} • {restaurant.priceRange === '$' ? '가성비' : restaurant.priceRange === '$$' ? '보통' : '프리미엄'}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <Clock className="w-3 h-3 text-gray-400" />
                              <span>{restaurant.waitTime}</span>
                            </div>
                          </div>

                          {/* Dietary Options */}
                          <div className="flex flex-wrap gap-1 mb-3">
                            {restaurant.dietaryOptions.map(option => {
                              const matches = profile.dietaryRestrictions.some(r => 
                                option.toLowerCase().includes(r.toLowerCase())
                              )
                              return (
                                <Badge 
                                  key={option} 
                                  variant={matches ? "default" : "secondary"}
                                  className={`text-[10px] px-1.5 py-0 ${
                                    matches ? 'bg-green-500 text-white' : ''
                                  }`}
                                >
                                  {matches && <CheckCircle2 className="w-3 h-3 mr-0.5" />}
                                  {option}
                                </Badge>
                              )
                            })}
                          </div>

                          {/* Features */}
                          <div className="flex items-center gap-3 text-[10px] text-gray-500 mb-3">
                            {restaurant.reservation && (
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                예약가능
                              </span>
                            )}
                            {restaurant.delivery && (
                              <span className="flex items-center gap-1">
                                <Navigation className="w-3 h-3" />
                                배달가능
                              </span>
                            )}
                            {restaurant.localFavorite && (
                              <span className="flex items-center gap-1 text-pink-500">
                                <Heart className="w-3 h-3" />
                                현지인 인기
                              </span>
                            )}
                          </div>

                          {/* Certifications */}
                          {restaurant.certifications.length > 0 && (
                            <div className="border-t pt-3">
                              <div className="flex flex-wrap gap-1">
                                {restaurant.certifications.map(cert => (
                                  <Badge 
                                    key={cert} 
                                    variant="outline" 
                                    className="text-[10px] px-1.5 py-0 border-amber-400 text-amber-700"
                                  >
                                    <Award className="w-3 h-3 mr-0.5" />
                                    {cert}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Popular Dishes Preview */}
                          {restaurant.popularDishes.length > 0 && (
                            <Card className="mt-3 border-gray-200 bg-gray-50/50">
                              <CardContent className="p-2">
                                <p className="text-[10px] font-medium text-gray-700 mb-1">
                                  추천 요리:
                                </p>
                                <div className="space-y-1">
                                  {restaurant.popularDishes.slice(0, 2).map(dish => (
                                    <div key={dish.name} className="flex items-center justify-between">
                                      <p className="text-[10px] text-gray-600">{dish.name}</p>
                                      <p className="text-[10px] text-gray-500">{dish.price}</p>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          )}

                          {/* Action Buttons */}
                          <div className="flex gap-2 mt-3">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1 text-xs"
                              onClick={(e) => {
                                e.stopPropagation()
                                // Handle view map
                              }}
                            >
                              <MapPin className="w-3 h-3 mr-1" />
                              지도
                            </Button>
                            <Button 
                              size="sm" 
                              className="flex-1 text-xs bg-pink-500 hover:bg-pink-600"
                              onClick={(e) => {
                                e.stopPropagation()
                                // Handle booking
                              }}
                            >
                              <Calendar className="w-3 h-3 mr-1" />
                              예약하기
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'plan' && (
                <motion.div
                  key="plan"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4 space-y-4"
                >
                  <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-purple-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-purple-900 mb-1">
                            나의 K-Food 투어 플랜
                          </p>
                          <p className="text-xs text-purple-700">
                            3일 미식 여행 • 스탬프 수집 준비완료
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Day Plans */}
                  {[1, 2, 3].map(day => (
                    <Card key={day} className="overflow-hidden">
                      <CardHeader className="bg-gradient-to-r from-pink-50 to-rose-50 pb-3">
                        <CardTitle className="text-base flex items-center justify-between">
                          <span>{day}일차</span>
                          <Badge className="bg-pink-500 text-white text-[10px]">
                            {day === 1 ? '전통' : day === 2 ? '모던 퓨전' : '길거리 음식'}
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 space-y-3">
                        {/* Morning */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-16 text-xs text-gray-500">9:00 AM</div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">아침식사</p>
                            <p className="text-xs text-gray-600">
                              {day === 1 ? '전통 죽 & 반찬' :
                               day === 2 ? '한국식 브런치 카페' :
                               '시장 아침 투어'}
                            </p>
                          </div>
                        </div>

                        {/* Lunch */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-16 text-xs text-gray-500">12:30 PM</div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">점심 특선</p>
                            <p className="text-xs text-gray-600">
                              {day === 1 ? '사찰음식 체험' :
                               day === 2 ? 'K-BBQ 프리미엄 세트' :
                               '푸드마켓 탐방'}
                            </p>
                            <Badge className="mt-1 text-[10px] px-1.5 py-0" variant="outline">
                              <Award className="w-3 h-3 mr-0.5" />
                              스탬프 포인트
                            </Badge>
                          </div>
                        </div>

                        {/* Dinner */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-16 text-xs text-gray-500">7:00 PM</div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">저녁식사</p>
                            <p className="text-xs text-gray-600">
                              {day === 1 ? '궁중 요리 코스' :
                               day === 2 ? '트렌디 퓨전 레스토랑' :
                               '야시장 & 길거리 음식'}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Stamp Collection */}
                  <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-sm font-medium">K-Food 스탬프 랄리</p>
                          <p className="text-xs text-gray-600">10개 스탬프 수집시 리워드</p>
                        </div>
                        <QrCode className="w-8 h-8 text-amber-600" />
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        {[...Array(10)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`aspect-square rounded-lg border-2 ${
                              i < 3 ? 'border-amber-400 bg-amber-100' : 'border-gray-300 bg-gray-50'
                            } flex items-center justify-center`}
                          >
                            {i < 3 ? (
                              <Award className="w-4 h-4 text-amber-600" />
                            ) : (
                              <span className="text-xs text-gray-400">{i + 1}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Bottom Actions */}
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1">
                      <Share2 className="w-4 h-4 mr-2" />
                      플랜 공유
                    </Button>
                    <Button className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      투어 시작
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="fixed bottom-4 right-4 flex flex-col gap-2"
            >
              <Button
                size="sm"
                className="rounded-full w-12 h-12 p-0 bg-white shadow-lg border"
                variant="outline"
              >
                <MessageCircle className="w-5 h-5" />
              </Button>
              <Button
                size="sm"
                className="rounded-full w-12 h-12 p-0 bg-pink-500 hover:bg-pink-600 shadow-lg"
              >
                <Bot className="w-5 h-5 text-white" />
              </Button>
            </motion.div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-pink-50/30">
      <AnimatePresence mode="wait">
        {renderStage()}
      </AnimatePresence>
    </div>
  )
}