"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { 
  ArrowLeft,
  Music,
  Sparkles,
  Heart,
  Star,
  ChevronRight,
  Camera,
  Palette,
  Users,
  TrendingUp
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

type Idol = {
  name: string
  group: string
  image: string
  color: string
}

type Persona = {
  trait: string
  description: string
  icon: React.ReactNode
}

type Fragrance = {
  name: string
  brand: string
  notes: {
    top: string[]
    middle: string[]
    base: string[]
  }
  description: string
  match: number
  price: string
  image?: string
}

const popularIdols: Idol[] = [
  { name: "정국", group: "BTS", image: "👤", color: "from-purple-400 to-pink-400" },
  { name: "리사", group: "BLACKPINK", image: "👤", color: "from-pink-400 to-rose-400" },
  { name: "방찬", group: "Stray Kids", image: "👤", color: "from-blue-400 to-purple-400" },
  { name: "카리나", group: "aespa", image: "👤", color: "from-violet-400 to-pink-400" },
  { name: "원영", group: "IVE", image: "👤", color: "from-yellow-400 to-pink-400" },
  { name: "윈터", group: "aespa", image: "👤", color: "from-cyan-400 to-blue-400" },
]

const personas: Persona[] = [
  { trait: "청량", description: "맑고 상쾌한", icon: <Sparkles className="w-4 h-4" /> },
  { trait: "시크", description: "도시적이고 세련된", icon: <Star className="w-4 h-4" /> },
  { trait: "따뜻함", description: "포근하고 편안한", icon: <Heart className="w-4 h-4" /> },
  { trait: "파워풀", description: "강렬하고 카리스마", icon: <TrendingUp className="w-4 h-4" /> },
]

const fragranceRecommendations: Record<string, Fragrance[]> = {
  "청량": [
    {
      name: "Light Blue",
      brand: "Dolce & Gabbana",
      notes: {
        top: ["시칠리안 레몬", "애플", "세다"],
        middle: ["자스민", "대나무", "화이트 로즈"],
        base: ["세다", "머스크", "앰버"]
      },
      description: "지중해의 상쾌함을 담은 향수",
      match: 95,
      price: "₩120,000"
    },
    {
      name: "Un Jardin Sur Le Toit",
      brand: "Hermès",
      notes: {
        top: ["그라스", "로즈"],
        middle: ["그린 노트", "베지터블"],
        base: ["우디 노트"]
      },
      description: "옥상 정원의 신선함",
      match: 88,
      price: "₩180,000"
    }
  ],
  "시크": [
    {
      name: "Black Opium",
      brand: "Yves Saint Laurent",
      notes: {
        top: ["핑크 페퍼", "오렌지 블로섬"],
        middle: ["커피", "자스민"],
        base: ["바닐라", "파출리", "시더"]
      },
      description: "도시의 밤을 담은 관능적인 향",
      match: 92,
      price: "₩150,000"
    },
    {
      name: "Coco Mademoiselle",
      brand: "Chanel",
      notes: {
        top: ["오렌지", "베르가못"],
        middle: ["로즈", "자스민"],
        base: ["파출리", "베티버"]
      },
      description: "현대적이고 세련된 여성의 향",
      match: 90,
      price: "₩220,000"
    }
  ],
  "따뜻함": [
    {
      name: "By The Fireplace",
      brand: "Maison Margiela",
      notes: {
        top: ["클로브", "핑크 페퍼", "오렌지"],
        middle: ["밤", "과이악 우드"],
        base: ["바닐라", "페루 발삼", "캐시미어"]
      },
      description: "벽난로 앞의 포근한 순간",
      match: 94,
      price: "₩200,000"
    }
  ],
  "파워풀": [
    {
      name: "Alien",
      brand: "Mugler",
      notes: {
        top: ["자스민"],
        middle: ["캐시미어 우드"],
        base: ["앰버"]
      },
      description: "신비롭고 강렬한 여성의 향",
      match: 91,
      price: "₩160,000"
    }
  ]
}

export default function KPopPage() {
  const [step, setStep] = useState<'idol' | 'persona' | 'result'>('idol')
  const [selectedIdol, setSelectedIdol] = useState<Idol | null>(null)
  const [customIdol, setCustomIdol] = useState("")
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null)
  const [analyzingImage, setAnalyzingImage] = useState(false)

  const handleIdolSelect = (idol: Idol) => {
    setSelectedIdol(idol)
    setAnalyzingImage(true)
    setTimeout(() => {
      setAnalyzingImage(false)
      setStep('persona')
    }, 1500)
  }

  const handlePersonaSelect = (persona: Persona) => {
    setSelectedPersona(persona)
    setStep('result')
  }

  const recommendations = selectedPersona 
    ? (fragranceRecommendations[selectedPersona.trait] || fragranceRecommendations["청량"])
    : []

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/20 to-white">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-purple-100"
      >
        <div className="flex items-center justify-between p-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-400 to-pink-400">
              <Music className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">K-POP</span>
          </div>
          <div className="w-20" />
        </div>
      </motion.header>

      <AnimatePresence mode="wait">
        {/* Step 1: Idol Selection */}
        {step === 'idol' && (
          <motion.div
            key="idol"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                <Users className="w-3 h-3 mr-1" />
                Step 1 of 3
              </Badge>
              <h1 className="text-2xl font-bold mb-2">최애 아이돌을 선택하세요</h1>
              <p className="text-sm text-gray-600">아이돌의 이미지를 분석하여 어울리는 향수를 찾아드려요</p>
            </div>

            {/* Popular Idols Grid */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold mb-3 text-gray-700">인기 아이돌</h3>
              <motion.div 
                className="grid grid-cols-3 gap-3"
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
                {popularIdols.map((idol) => (
                  <motion.div
                    key={`${idol.group}-${idol.name}`}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { opacity: 1, scale: 1 }
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card 
                      className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300"
                      onClick={() => handleIdolSelect(idol)}
                    >
                      <div className="p-3 text-center">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${idol.color} mx-auto mb-2 flex items-center justify-center text-white text-xl`}>
                          {idol.name[0]}
                        </div>
                        <div className="font-medium text-xs">{idol.name}</div>
                        <div className="text-[10px] text-gray-500">{idol.group}</div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Custom Input */}
            <Card className="p-4 border-dashed border-2 border-purple-200">
              <div className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-purple-400" />
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="다른 아이돌 이름 입력..."
                    className="w-full text-sm outline-none"
                    value={customIdol}
                    onChange={(e) => setCustomIdol(e.target.value)}
                  />
                </div>
                {customIdol && (
                  <Button 
                    size="sm"
                    onClick={() => handleIdolSelect({ 
                      name: customIdol, 
                      group: "Custom", 
                      image: "👤", 
                      color: "from-gray-400 to-gray-500" 
                    })}
                  >
                    선택
                  </Button>
                )}
              </div>
            </Card>

            {/* Analyzing Animation */}
            {analyzingImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
              >
                <Card className="p-6 text-center">
                  <div className="animate-pulse mb-4">
                    <Palette className="w-12 h-12 text-purple-500 mx-auto" />
                  </div>
                  <p className="text-sm font-medium">이미지 분석 중...</p>
                  <p className="text-xs text-gray-500 mt-1">페르소나를 추출하고 있어요</p>
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Step 2: Persona Selection */}
        {step === 'persona' && selectedIdol && (
          <motion.div
            key="persona"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                <Palette className="w-3 h-3 mr-1" />
                Step 2 of 3
              </Badge>
              <h1 className="text-2xl font-bold mb-2">
                {selectedIdol.name}의 이미지는?
              </h1>
              <p className="text-sm text-gray-600">아이돌의 페르소나를 선택해주세요</p>
            </div>

            {/* Selected Idol Display */}
            <Card className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <div className="p-4 flex items-center gap-4">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${selectedIdol.color} flex items-center justify-center text-white text-2xl`}>
                  {selectedIdol.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{selectedIdol.name}</div>
                  <div className="text-sm text-gray-600">{selectedIdol.group}</div>
                </div>
              </div>
            </Card>

            {/* Persona Options */}
            <motion.div 
              className="space-y-3"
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
              {personas.map((persona) => (
                <motion.div
                  key={persona.trait}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300"
                    onClick={() => handlePersonaSelect(persona)}
                  >
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
                          {persona.icon}
                        </div>
                        <div>
                          <div className="font-semibold">{persona.trait}</div>
                          <div className="text-xs text-gray-500">{persona.description}</div>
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
                onClick={() => setStep('idol')}
                className="text-sm"
              >
                ← 아이돌 다시 선택
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Results */}
        {step === 'result' && selectedIdol && selectedPersona && (
          <motion.div
            key="result"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-6">
              <Badge className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                Fragrance Match
              </Badge>
              <h1 className="text-2xl font-bold mb-2">당신의 향수 추천</h1>
              <p className="text-sm text-gray-600">
                {selectedIdol.name}의 {selectedPersona.trait} 이미지와 어울리는 향수
              </p>
            </div>

            {/* Recommendations */}
            <ScrollArea className="h-[400px]">
              <div className="space-y-4">
                {recommendations.map((fragrance, index) => (
                  <motion.div
                    key={fragrance.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden">
                      <div className="p-4">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">{fragrance.name}</h3>
                            <p className="text-xs text-gray-500">{fragrance.brand}</p>
                          </div>
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                            {fragrance.match}% Match
                          </Badge>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-600 mb-4">{fragrance.description}</p>

                        {/* Notes */}
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-gray-700">Top:</span>
                            <div className="flex flex-wrap gap-1">
                              {fragrance.notes.top.map((note) => (
                                <Badge key={note} variant="outline" className="text-[10px] px-1.5 py-0">
                                  {note}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-gray-700">Middle:</span>
                            <div className="flex flex-wrap gap-1">
                              {fragrance.notes.middle.map((note) => (
                                <Badge key={note} variant="outline" className="text-[10px] px-1.5 py-0">
                                  {note}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-gray-700">Base:</span>
                            <div className="flex flex-wrap gap-1">
                              {fragrance.notes.base.map((note) => (
                                <Badge key={note} variant="outline" className="text-[10px] px-1.5 py-0">
                                  {note}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Price and Action */}
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-purple-600">{fragrance.price}</span>
                          <Button size="sm" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                            구매처 보기
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4">
              <Button
                variant="outline"
                onClick={() => setStep('persona')}
                className="flex-1"
              >
                다시 선택
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                <Heart className="w-4 h-4 mr-2" />
                저장하기
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}