"use client"

import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { 
  Utensils, 
  Music, 
  Sparkles, 
  MapPin, 
  Heart,
  ChevronRight,
  Globe,
  Star
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function IndexPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const sections = [
    { 
      title: "K-FOOD", 
      href: "/kfood", 
      desc: "취향 기반 맛집/지도/스탬프 투어",
      icon: Utensils,
      gradient: "from-pink-400 to-rose-400",
      bgPattern: "bg-gradient-to-br from-pink-50 via-white to-rose-50",
      tagline: "Taste of Korea",
      features: ["맞춤 추천", "맛집 지도", "스탬프 투어"],
      external: false
    },
    { 
      title: "K-POP", 
      href: "https://idforidol-fixed.vercel.app/", 
      desc: "최애 페르소나 → 향수 추천",
      icon: Music,
      gradient: "from-purple-400 to-pink-400",
      bgPattern: "bg-gradient-to-br from-purple-50 via-white to-pink-50",
      tagline: "Scent of Idol",
      features: ["아이돌 분석", "향수 매칭", "개인화 추천"],
      external: true
    },
    { 
      title: "K-BEAUTY", 
      href: "/kbeauty", 
      desc: "내 얼굴 기반 코리아 메이크오버",
      icon: Sparkles,
      gradient: "from-rose-400 to-pink-400",
      bgPattern: "bg-gradient-to-br from-rose-50 via-white to-pink-50",
      tagline: "Glow Up Korea",
      features: ["AI 메이크업", "제품 추천", "뷰티샵 연계"],
      external: false
    },
    { 
      title: "K-HERITAGE", 
      href: "/kheritage", 
      desc: "AI 다국어 해설 맞춤 투어",
      icon: MapPin,
      gradient: "from-amber-400 to-pink-400",
      bgPattern: "bg-gradient-to-br from-amber-50 via-white to-pink-50",
      tagline: "Story of Korea",
      features: ["맞춤 투어", "AI 해설", "다국어 지원"],
      external: false
    },
    { 
      title: "K-WELLNESS", 
      href: "/kwellness", 
      desc: "내 웰니스 정의로 큐레이션",
      icon: Heart,
      gradient: "from-teal-400 to-pink-400",
      bgPattern: "bg-gradient-to-br from-teal-50 via-white to-pink-50",
      tagline: "Heal in Korea",
      features: ["웰니스 정의", "맞춤 큐레이션", "힐링 스팟"],
      external: false
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100
      }
    }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-50/30 to-white">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden"
      >
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative px-4 py-12">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-8"
          >
            <Badge className="mb-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white border-0 px-4 py-1.5 text-xs font-medium">
              <Star className="w-3 h-3 mr-1" />
              2026 Grand Experience
            </Badge>
            
            <h1 className="text-4xl font-black mb-3 tracking-tight">
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                KOREA
              </span>
              <br />
              <span className="text-2xl font-bold text-gray-800">
                GRAND SALE
              </span>
            </h1>
            
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
              AI가 만드는 나만의 한국 여행
              <br />
              <span className="text-xs text-gray-500">
                Personalized K-Culture Experience
              </span>
            </p>
          </motion.div>

          {/* Floating Elements */}
          <div className="absolute top-20 left-4 animate-pulse">
            <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
          </div>
          <div className="absolute top-32 right-6 animate-pulse" style={{ animationDelay: '1s' }}>
            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
          </div>
          <div className="absolute bottom-20 left-8 animate-pulse" style={{ animationDelay: '2s' }}>
            <div className="w-2 h-2 bg-rose-400 rounded-full"></div>
          </div>
        </div>
      </motion.section>

      {/* Services Grid */}
      <motion.section 
        className="px-4 pb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-3">
          <AnimatePresence>
            {sections.map((section, index) => {
              const CardContent = (
                <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  {/* Background Pattern */}
                  <div className={`absolute inset-0 ${section.bgPattern} opacity-50`}></div>
                    
                    {/* Gradient Overlay on Hover */}
                    <motion.div 
                      className={`absolute inset-0 bg-gradient-to-r ${section.gradient} opacity-0`}
                      animate={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />

                    <div className="relative p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          {/* Icon and Title */}
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2.5 rounded-xl bg-gradient-to-r ${section.gradient} shadow-md`}>
                              <section.icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h2 className="text-lg font-bold text-gray-900">
                                {section.title}
                              </h2>
                              <p className="text-[10px] text-gray-500 font-medium">
                                {section.tagline}
                              </p>
                            </div>
                          </div>

                          {/* Description */}
                          <p className="text-xs text-gray-600 mb-3 pl-[52px]">
                            {section.desc}
                          </p>

                          {/* Features */}
                          <div className="flex flex-wrap gap-1.5 pl-[52px]">
                            {section.features.map((feature, i) => (
                              <Badge 
                                key={i} 
                                variant="secondary" 
                                className="text-[10px] px-2 py-0.5 bg-white/80 text-gray-600 border-pink-200"
                              >
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Arrow Icon */}
                        <motion.div
                          animate={{ x: hoveredIndex === index ? 5 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="w-5 h-5 text-gray-400 mt-4" />
                        </motion.div>
                      </div>

                      {/* Shimmer Effect on Hover */}
                      {hoveredIndex === index && (
                        <motion.div
                          className="absolute inset-0 shimmer"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        />
                      )}
                    </div>
                </Card>
              )
              
              return (
                <motion.div
                  key={section.href}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  {section.external ? (
                    <a href={section.href} target="_blank" rel="noopener noreferrer">
                      {CardContent}
                    </a>
                  ) : (
                    <Link href={section.href}>
                      {CardContent}
                    </Link>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Bottom CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="px-4 py-8 border-t border-pink-100"
      >
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Globe className="w-3 h-3" />
            <span>Available in 12 Languages</span>
          </div>
          <p className="text-[10px] text-gray-400">
            AI-Powered Personalization for Global Travelers
          </p>
        </div>
      </motion.section>
    </div>
  )
}
