"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { 
  ArrowLeft, 
  MapPin, 
  ChevronRight,
  Globe,
  Utensils,
  Star,
  Navigation,
  Award,
  Clock,
  CheckCircle,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

type Country = {
  name: string
  flag: string
  code: string
}

type Cuisine = {
  name: string
  icon: string
  description: string
}

type KFoodRecommendation = {
  name: string
  description: string
  similarity: number
  locations: {
    name: string
    address: string
    rating: number
    distance: string
  }[]
}

const countries: Country[] = [
  { name: "Italy", flag: "🇮🇹", code: "IT" },
  { name: "USA", flag: "🇺🇸", code: "US" },
  { name: "Japan", flag: "🇯🇵", code: "JP" },
  { name: "France", flag: "🇫🇷", code: "FR" },
  { name: "India", flag: "🇮🇳", code: "IN" },
  { name: "Mexico", flag: "🇲🇽", code: "MX" },
  { name: "China", flag: "🇨🇳", code: "CN" },
  { name: "Thailand", flag: "🇹🇭", code: "TH" }
]

const cuisineByCountry: Record<string, Cuisine[]> = {
  Italy: [
    { name: "Pasta", icon: "🍝", description: "면 요리를 좋아해요" },
    { name: "Pizza", icon: "🍕", description: "치즈와 토핑의 조화" },
    { name: "Risotto", icon: "🍚", description: "크리미한 쌀 요리" },
    { name: "Gelato", icon: "🍨", description: "달콤한 디저트" }
  ],
  USA: [
    { name: "Burger", icon: "🍔", description: "육즙 가득한 패티" },
    { name: "BBQ", icon: "🍖", description: "스모키한 바베큐" },
    { name: "Fried Chicken", icon: "🍗", description: "바삭한 튀김 요리" },
    { name: "Steak", icon: "🥩", description: "프리미엄 육류" }
  ],
  Japan: [
    { name: "Sushi", icon: "🍣", description: "신선한 생선 요리" },
    { name: "Ramen", icon: "🍜", description: "진한 국물 면요리" },
    { name: "Tempura", icon: "🍤", description: "가벼운 튀김" },
    { name: "Katsu", icon: "🍛", description: "돈까스 스타일" }
  ],
  France: [
    { name: "Baguette", icon: "🥖", description: "갓 구운 빵" },
    { name: "Croissant", icon: "🥐", description: "버터리한 페이스트리" },
    { name: "Steak", icon: "🥩", description: "프렌치 스테이크" },
    { name: "Cheese", icon: "🧀", description: "다양한 치즈" }
  ],
  India: [
    { name: "Curry", icon: "🍛", description: "향신료 가득" },
    { name: "Biryani", icon: "🍚", description: "향긋한 쌀 요리" },
    { name: "Tandoori", icon: "🍗", description: "탄두리 구이" },
    { name: "Naan", icon: "🫓", description: "인도식 빵" }
  ],
  Mexico: [
    { name: "Tacos", icon: "🌮", description: "멕시칸 타코" },
    { name: "Burrito", icon: "🌯", description: "든든한 부리토" },
    { name: "Quesadilla", icon: "🧀", description: "치즈 케사디야" },
    { name: "Guacamole", icon: "🥑", description: "아보카도 딥" }
  ],
  China: [
    { name: "Noodles", icon: "🍜", description: "중국식 면요리" },
    { name: "Dim Sum", icon: "🥟", description: "딤섬 만두" },
    { name: "Peking Duck", icon: "🦆", description: "베이징 덕" },
    { name: "Hot Pot", icon: "🍲", description: "훠궈 전골" }
  ],
  Thailand: [
    { name: "Pad Thai", icon: "🍜", description: "태국식 볶음면" },
    { name: "Tom Yum", icon: "🍲", description: "똠얌 수프" },
    { name: "Green Curry", icon: "🍛", description: "그린 커리" },
    { name: "Som Tam", icon: "🥗", description: "파파야 샐러드" }
  ]
}

const kfoodRecommendations: Record<string, KFoodRecommendation> = {
  "Pasta": {
    name: "잔치국수 & 비빔국수",
    description: "한국의 전통 면요리로 파스타를 좋아하는 분들께 완벽합니다",
    similarity: 92,
    locations: [
      { name: "명동교자", address: "서울 중구 명동10길 29", rating: 4.5, distance: "2.3km" },
      { name: "진주회관", address: "서울 중구 세종대로11길 26", rating: 4.7, distance: "3.1km" }
    ]
  },
  "Burger": {
    name: "떡갈비 & 불고기버거",
    description: "한국식 패티와 소스의 조화",
    similarity: 88,
    locations: [
      { name: "브루클린버거", address: "서울 용산구 이태원로 258", rating: 4.6, distance: "4.2km" },
      { name: "패티앤번", address: "서울 강남구 압구정로10길 26", rating: 4.8, distance: "8.7km" }
    ]
  },
  "Sushi": {
    name: "회덮밥 & 물회",
    description: "신선한 해산물의 한국식 해석",
    similarity: 95,
    locations: [
      { name: "노량진수산시장", address: "서울 동작구 노들로 674", rating: 4.3, distance: "5.8km" },
      { name: "속초항", address: "강원도 속초시 중앙로 147", rating: 4.9, distance: "158km" }
    ]
  },
  "Curry": {
    name: "김치찌개 & 된장찌개",
    description: "깊고 진한 맛의 한국식 스튜",
    similarity: 85,
    locations: [
      { name: "뚝배기집", address: "서울 종로구 종로12길 16", rating: 4.4, distance: "1.9km" },
      { name: "북촌손만두", address: "서울 종로구 삼청로 42-5", rating: 4.6, distance: "2.8km" }
    ]
  }
}

export default function KFoodPage() {
  const [step, setStep] = useState<'country' | 'cuisine' | 'result'>('country')
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)
  const [selectedCuisine, setSelectedCuisine] = useState<Cuisine | null>(null)
  const [showStampTour, setShowStampTour] = useState(false)

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country)
    setStep('cuisine')
  }

  const handleCuisineSelect = (cuisine: Cuisine) => {
    setSelectedCuisine(cuisine)
    setStep('result')
  }

  const recommendation = selectedCuisine 
    ? (kfoodRecommendations[selectedCuisine.name] || kfoodRecommendations["Pasta"])
    : null

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-pink-100"
      >
        <div className="flex items-center justify-between p-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-r from-pink-400 to-rose-400">
              <Utensils className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">K-FOOD</span>
          </div>
          <div className="w-20" />
        </div>
      </motion.header>

      <AnimatePresence mode="wait">
        {/* Step 1: Country Selection */}
        {step === 'country' && (
          <motion.div
            key="country"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white border-0">
                <Globe className="w-3 h-3 mr-1" />
                Step 1 of 3
              </Badge>
              <h1 className="text-2xl font-bold mb-2">어느 나라에서 오셨나요?</h1>
              <p className="text-sm text-gray-600">당신의 음식 취향을 이해하기 위한 첫 단계</p>
            </div>

            <motion.div 
              className="grid grid-cols-2 gap-3 max-w-md mx-auto"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.05
                  }
                }
              }}
            >
              {countries.map((country) => (
                <motion.div
                  key={country.code}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card 
                    className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-pink-300"
                    onClick={() => handleCountrySelect(country)}
                  >
                    <div className="p-4 text-center">
                      <div className="text-3xl mb-2">{country.flag}</div>
                      <div className="font-medium text-sm">{country.name}</div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Step 2: Cuisine Selection */}
        {step === 'cuisine' && selectedCountry && (
          <motion.div
            key="cuisine"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white border-0">
                <Utensils className="w-3 h-3 mr-1" />
                Step 2 of 3
              </Badge>
              <h1 className="text-2xl font-bold mb-2">
                {selectedCountry.flag} {selectedCountry.name}의 어떤 음식을 좋아하세요?
              </h1>
              <p className="text-sm text-gray-600">선호하는 음식을 선택하면 비슷한 K-Food를 추천해드려요</p>
            </div>

            <motion.div 
              className="space-y-3 max-w-md mx-auto"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
            >
              {cuisineByCountry[selectedCountry.name]?.map((cuisine) => (
                <motion.div
                  key={cuisine.name}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-pink-300"
                    onClick={() => handleCuisineSelect(cuisine)}
                  >
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">{cuisine.icon}</div>
                        <div>
                          <div className="font-semibold">{cuisine.name}</div>
                          <div className="text-xs text-gray-500">{cuisine.description}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-6 text-center">
              <Button
                variant="ghost"
                onClick={() => setStep('country')}
                className="text-sm"
              >
                ← 국가 다시 선택
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Results */}
        {step === 'result' && selectedCountry && selectedCuisine && recommendation && (
          <motion.div
            key="result"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-6">
              <Badge className="mb-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Recommendation
              </Badge>
              <h1 className="text-2xl font-bold mb-2">당신을 위한 K-FOOD 추천</h1>
              <p className="text-sm text-gray-600">
                {selectedCountry.flag} {selectedCuisine.name} → 🇰🇷 {recommendation.name}
              </p>
            </div>

            {/* Match Score */}
            <Card className="mb-4 bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">취향 매칭률</span>
                  <span className="text-2xl font-bold text-pink-600">{recommendation.similarity}%</span>
                </div>
                <div className="w-full bg-white rounded-full h-2">
                  <motion.div 
                    className="bg-gradient-to-r from-pink-400 to-rose-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${recommendation.similarity}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="recommendation" className="mb-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="recommendation">추천</TabsTrigger>
                <TabsTrigger value="map">지도</TabsTrigger>
                <TabsTrigger value="stamp">스탬프</TabsTrigger>
              </TabsList>

              <TabsContent value="recommendation" className="space-y-3 mt-4">
                <Card>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2">{recommendation.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{recommendation.description}</p>
                    
                    <div className="space-y-3">
                      {recommendation.locations.map((location, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-sm">{location.name}</div>
                            <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                              <MapPin className="w-3 h-3" />
                              {location.address}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                              {location.rating}
                            </div>
                            <div className="text-xs text-gray-500">{location.distance}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="map" className="mt-4">
                <Card className="p-4">
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Navigation className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">지도 기능은 API 연동 후 활성화됩니다</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="stamp" className="mt-4">
                <Card className="p-4">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-pink-500" />
                    K-FOOD 스탬프 투어
                  </h3>
                  
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <div
                        key={num}
                        className={`aspect-square rounded-lg border-2 border-dashed ${
                          num <= 2 ? 'border-pink-500 bg-pink-50' : 'border-gray-300'
                        } flex items-center justify-center`}
                      >
                        {num <= 2 ? (
                          <CheckCircle className="w-8 h-8 text-pink-500" />
                        ) : (
                          <span className="text-2xl font-bold text-gray-300">{num}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">진행률</span>
                      <span className="text-sm text-pink-600 font-bold">2/6</span>
                    </div>
                    <div className="w-full bg-white rounded-full h-2">
                      <div className="bg-gradient-to-r from-pink-400 to-rose-500 h-2 rounded-full" style={{ width: '33%' }} />
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setStep('cuisine')}
                className="flex-1"
              >
                다시 선택
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
                <Navigation className="w-4 h-4 mr-2" />
                경로 안내
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}