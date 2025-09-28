"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { 
  ArrowLeft,
  Sparkles,
  Camera,
  Upload,
  Wand2,
  Palette,
  ShoppingBag,
  Star,
  Heart,
  ChevronRight,
  Download,
  Share2,
  MapPin,
  Navigation
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

type MakeupStyle = {
  name: string
  description: string
  icon: React.ReactNode
  gradient: string
}

type Product = {
  name: string
  brand: string
  category: string
  price: string
  rating: number
  image?: string
}

type BeautyShop = {
  name: string
  location: string
  distance: string
  specialty: string
  rating: number
}

const makeupStyles: MakeupStyle[] = [
  { 
    name: "Glass Skin", 
    description: "맑고 투명한 피부 표현", 
    icon: <Sparkles className="w-4 h-4" />,
    gradient: "from-cyan-400 to-blue-400"
  },
  { 
    name: "Gradient Lips", 
    description: "입술 안쪽부터 번지는 그라데이션", 
    icon: <Heart className="w-4 h-4" />,
    gradient: "from-pink-400 to-rose-400"
  },
  { 
    name: "Puppy Eyes", 
    description: "순하고 귀여운 눈매 연출", 
    icon: <Star className="w-4 h-4" />,
    gradient: "from-purple-400 to-pink-400"
  },
  { 
    name: "Peach Mood", 
    description: "복숭아빛 블러셔와 톤", 
    icon: <Palette className="w-4 h-4" />,
    gradient: "from-orange-300 to-pink-400"
  }
]

const recommendedProducts: Product[] = [
  {
    name: "Glow Cushion Foundation",
    brand: "CLIO",
    category: "베이스",
    price: "₩38,000",
    rating: 4.8
  },
  {
    name: "Velvet Lip Tint",
    brand: "rom&nd",
    category: "립",
    price: "₩12,000",
    rating: 4.7
  },
  {
    name: "Pro Eye Palette",
    brand: "3CE",
    category: "아이",
    price: "₩45,000",
    rating: 4.6
  },
  {
    name: "Water Glow Primer",
    brand: "Laneige",
    category: "프라이머",
    price: "₩35,000",
    rating: 4.9
  }
]

const beautyShops: BeautyShop[] = [
  {
    name: "Olive Young 명동점",
    location: "서울 중구 명동길 53",
    distance: "2.1km",
    specialty: "K-Beauty 종합",
    rating: 4.5
  },
  {
    name: "CHICOR 강남점",
    location: "서울 강남구 강남대로 432",
    distance: "8.3km",
    specialty: "프리미엄 뷰티",
    rating: 4.8
  },
  {
    name: "Aritaum 홍대점",
    location: "서울 마포구 양화로 152",
    distance: "5.6km",
    specialty: "아모레퍼시픽",
    rating: 4.3
  }
]

export default function KBeautyPage() {
  const [step, setStep] = useState<'upload' | 'style' | 'processing' | 'result' | 'products'>('upload')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedStyle, setSelectedStyle] = useState<MakeupStyle | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
        setStep('style')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleStyleSelect = (style: MakeupStyle) => {
    setSelectedStyle(style)
    setStep('processing')
    
    // Simulate processing
    setTimeout(() => {
      setProcessedImage(selectedImage) // In real app, this would be the AI-processed image
      setStep('result')
    }, 3000)
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-rose-50/20 to-white">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-rose-100"
      >
        <div className="flex items-center justify-between p-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-r from-rose-400 to-pink-400">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">K-BEAUTY</span>
          </div>
          <div className="w-20" />
        </div>
      </motion.header>

      <AnimatePresence mode="wait">
        {/* Step 1: Upload Image */}
        {step === 'upload' && (
          <motion.div
            key="upload"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white border-0">
                <Camera className="w-3 h-3 mr-1" />
                Step 1 of 3
              </Badge>
              <h1 className="text-2xl font-bold mb-2">셀카를 업로드하세요</h1>
              <p className="text-sm text-gray-600">AI가 한국 메이크업을 적용해드려요</p>
            </div>

            <div className="max-w-md mx-auto">
              {/* Upload Area */}
              <Card 
                className="border-2 border-dashed border-rose-200 hover:border-rose-300 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 mx-auto mb-4 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">내 셀카 업로드하기</h3>
                  <p className="text-xs text-gray-500">JPG, PNG (최대 5MB)</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              </Card>

              {/* K-POP Makeup Buttons */}
              <div className="mt-6 space-y-3">
                <a 
                  href="https://kpop2-virid.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600">
                    <Sparkles className="w-4 h-4 mr-2" />
                    K-POP 메이크업 받으러가기
                  </Button>
                </a>
                
                <Button 
                  variant="outline" 
                  className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
                  onClick={() => setStep('products')}
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  K 메이크업 제품 둘러보기
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Style */}
        {step === 'style' && selectedImage && (
          <motion.div
            key="style"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white border-0">
                <Palette className="w-3 h-3 mr-1" />
                Step 2 of 3
              </Badge>
              <h1 className="text-2xl font-bold mb-2">메이크업 스타일 선택</h1>
              <p className="text-sm text-gray-600">원하는 K-Beauty 스타일을 선택하세요</p>
            </div>

            {/* Selected Image Preview */}
            <Card className="mb-6 mx-auto max-w-[200px]">
              <div className="aspect-square bg-gradient-to-br from-rose-100 to-pink-100 rounded-lg flex items-center justify-center">
                <span className="text-6xl">👤</span>
              </div>
            </Card>

            {/* Style Options */}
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
              {makeupStyles.map((style) => (
                <motion.div
                  key={style.name}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-rose-300"
                    onClick={() => handleStyleSelect(style)}
                  >
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl bg-gradient-to-r ${style.gradient} shadow-md`}>
                          {style.icon}
                        </div>
                        <div>
                          <div className="font-semibold">{style.name}</div>
                          <div className="text-xs text-gray-500">{style.description}</div>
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
                onClick={() => setStep('upload')}
                className="text-sm"
              >
                ← 이미지 다시 선택
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Processing */}
        {step === 'processing' && (
          <motion.div
            key="processing"
            {...fadeInUp}
            className="p-4 flex items-center justify-center min-h-[400px]"
          >
            <Card className="p-8 text-center max-w-sm">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 mx-auto mb-4 flex items-center justify-center"
              >
                <Wand2 className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-lg font-semibold mb-2">AI 메이크업 적용 중...</h2>
              <p className="text-sm text-gray-600 mb-4">
                {selectedStyle?.name} 스타일을 적용하고 있어요
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  className="bg-gradient-to-r from-rose-400 to-pink-500 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3 }}
                />
              </div>
            </Card>
          </motion.div>
        )}

        {/* Step 4: Results */}
        {step === 'result' && processedImage && selectedStyle && (
          <motion.div
            key="result"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-6">
              <Badge className="mb-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                Complete
              </Badge>
              <h1 className="text-2xl font-bold mb-2">메이크오버 완성!</h1>
              <p className="text-sm text-gray-600">{selectedStyle.name} 스타일이 적용되었어요</p>
            </div>

            {/* Before/After Comparison */}
            <Card className="mb-6">
              <div className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-2 text-center">Before</p>
                    <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-5xl">👤</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-2 text-center">After</p>
                    <div className="aspect-square bg-gradient-to-br from-rose-100 to-pink-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                      <span className="text-5xl">💄</span>
                      <div className="absolute inset-0 shimmer" />
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    저장
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Share2 className="w-4 h-4 mr-2" />
                    공유
                  </Button>
                </div>
              </div>
            </Card>

            {/* Tabs for Recommendations */}
            <Tabs defaultValue="products" className="mb-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="products">제품 추천</TabsTrigger>
                <TabsTrigger value="shops">뷰티샵</TabsTrigger>
              </TabsList>

              <TabsContent value="products" className="mt-4">
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {recommendedProducts.map((product, index) => (
                      <motion.div
                        key={product.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card>
                          <div className="p-3 flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant="secondary" className="text-[10px]">
                                  {product.category}
                                </Badge>
                                <div className="flex items-center gap-1">
                                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                  <span className="text-xs">{product.rating}</span>
                                </div>
                              </div>
                              <h4 className="font-medium text-sm">{product.name}</h4>
                              <p className="text-xs text-gray-500">{product.brand}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-rose-600">{product.price}</p>
                              <Button size="sm" className="mt-1 h-7 text-xs">
                                <ShoppingBag className="w-3 h-3 mr-1" />
                                구매
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="shops" className="mt-4">
                <div className="space-y-3">
                  {beautyShops.map((shop, index) => (
                    <motion.div
                      key={shop.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card>
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-sm">{shop.name}</h4>
                              <p className="text-xs text-gray-500">{shop.specialty}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                              <span className="text-xs">{shop.rating}</span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{shop.location}</p>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-[10px]">
                              {shop.distance}
                            </Badge>
                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              길찾기
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setStep('style')
                  setProcessedImage(null)
                }}
                className="flex-1"
              >
                다른 스타일 시도
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
                <Heart className="w-4 h-4 mr-2" />
                메이크업 예약
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step: Products Showcase */}
        {step === 'products' && (
          <motion.div
            key="products"
            {...fadeInUp}
            transition={{ duration: 0.5 }}
            className="p-4"
          >
            <div className="text-center mb-6">
              <Badge className="mb-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white border-0">
                <ShoppingBag className="w-3 h-3 mr-1" />
                K-Beauty Products
              </Badge>
              <h1 className="text-2xl font-bold mb-2">올리브영 K-뷰티 제품</h1>
              <p className="text-sm text-gray-600">K-POP 메이크업에 사용된 제품들을 만나보세요</p>
            </div>

            {/* AI Makeup Recommendation */}
            <Card className="mb-6 bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
              <div className="p-4">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-pink-500" />
                  AI 추천 K-POP 메이크업 제품
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  당신의 얼굴형과 피부톤에 맞는 K-POP 스타일 메이크업 제품
                </p>
              </div>
            </Card>

            {/* Product Categories */}
            <Tabs defaultValue="base" className="mb-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="base">베이스</TabsTrigger>
                <TabsTrigger value="lip">립</TabsTrigger>
                <TabsTrigger value="eye">아이</TabsTrigger>
                <TabsTrigger value="cheek">치크</TabsTrigger>
              </TabsList>

              <TabsContent value="base" className="mt-4">
                <ScrollArea className="h-[400px]">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "Kill Cover Cushion", brand: "CLIO", price: "₩38,000", type: "쿠션" },
                      { name: "Red Cushion", brand: "TIRTIR", price: "₩28,000", type: "쿠션" },
                      { name: "Double Lasting Foundation", brand: "Etude", price: "₩22,000", type: "파운데이션" },
                      { name: "Magic Cushion", brand: "Missha", price: "₩18,000", type: "쿠션" }
                    ].map((product, idx) => (
                      <Card key={idx} className="overflow-hidden">
                        <div className="aspect-square bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center">
                          <Palette className="w-12 h-12 text-pink-400" />
                        </div>
                        <div className="p-3">
                          <Badge variant="outline" className="text-[10px] mb-1">{product.type}</Badge>
                          <h4 className="font-medium text-sm line-clamp-1">{product.name}</h4>
                          <p className="text-xs text-gray-500">{product.brand}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-sm text-pink-600">{product.price}</span>
                            <Button size="sm" className="h-7 text-xs">구매</Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="lip" className="mt-4">
                <ScrollArea className="h-[400px]">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "Juicy Lasting Tint", brand: "rom&nd", price: "₩12,000", type: "틴트" },
                      { name: "Velvet Lip Tint", brand: "Peripera", price: "₩9,000", type: "틴트" },
                      { name: "Color Balm Intense", brand: "Laneige", price: "₩25,000", type: "립밤" },
                      { name: "Lip Mousse", brand: "3CE", price: "₩18,000", type: "립무스" }
                    ].map((product, idx) => (
                      <Card key={idx} className="overflow-hidden">
                        <div className="aspect-square bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center">
                          <Heart className="w-12 h-12 text-pink-400" />
                        </div>
                        <div className="p-3">
                          <Badge variant="outline" className="text-[10px] mb-1">{product.type}</Badge>
                          <h4 className="font-medium text-sm line-clamp-1">{product.name}</h4>
                          <p className="text-xs text-gray-500">{product.brand}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-sm text-pink-600">{product.price}</span>
                            <Button size="sm" className="h-7 text-xs">구매</Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="eye" className="mt-4">
                <ScrollArea className="h-[400px]">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "Pro Eye Palette", brand: "CLIO", price: "₩42,000", type: "아이섀도" },
                      { name: "Better Than Eyes", brand: "rom&nd", price: "₩24,000", type: "아이섀도" },
                      { name: "Eye Lighting", brand: "TONYMOLY", price: "₩8,000", type: "아이라이너" },
                      { name: "Slim Eyebrow", brand: "Innisfree", price: "₩6,000", type: "아이브로우" }
                    ].map((product, idx) => (
                      <Card key={idx} className="overflow-hidden">
                        <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                          <Star className="w-12 h-12 text-purple-400" />
                        </div>
                        <div className="p-3">
                          <Badge variant="outline" className="text-[10px] mb-1">{product.type}</Badge>
                          <h4 className="font-medium text-sm line-clamp-1">{product.name}</h4>
                          <p className="text-xs text-gray-500">{product.brand}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-sm text-pink-600">{product.price}</span>
                            <Button size="sm" className="h-7 text-xs">구매</Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="cheek" className="mt-4">
                <ScrollArea className="h-[400px]">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "Soft Cheek", brand: "Etude", price: "₩8,000", type: "블러셔" },
                      { name: "Pro Multi Blush", brand: "CLIO", price: "₩16,000", type: "블러셔" },
                      { name: "Highlighter Beam", brand: "Missha", price: "₩12,000", type: "하이라이터" },
                      { name: "Cotton Cheek", brand: "Holika Holika", price: "₩7,000", type: "블러셔" }
                    ].map((product, idx) => (
                      <Card key={idx} className="overflow-hidden">
                        <div className="aspect-square bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center">
                          <Sparkles className="w-12 h-12 text-pink-400" />
                        </div>
                        <div className="p-3">
                          <Badge variant="outline" className="text-[10px] mb-1">{product.type}</Badge>
                          <h4 className="font-medium text-sm line-clamp-1">{product.name}</h4>
                          <p className="text-xs text-gray-500">{product.brand}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-sm text-pink-600">{product.price}</span>
                            <Button size="sm" className="h-7 text-xs">구매</Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>

            {/* Nearest Store */}
            <Card className="bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
              <div className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  가까운 올리브영 매장
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">올리브영 명동중앙점</p>
                      <p className="text-xs text-gray-500">서울 중구 명동8나길 8-11</p>
                    </div>
                    <Badge variant="secondary">230m</Badge>
                  </div>
                  <Button variant="outline" className="w-full" size="sm">
                    <Navigation className="w-4 h-4 mr-2" />
                    매장 길찾기
                  </Button>
                </div>
              </div>
            </Card>

            {/* Back Button */}
            <div className="mt-6 flex gap-2">
              <Button
                variant="outline"
                onClick={() => setStep('upload')}
                className="flex-1"
              >
                처음으로
              </Button>
              <a 
                href="https://www.oliveyoung.co.kr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white">
                  올리브영 온라인몰
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}