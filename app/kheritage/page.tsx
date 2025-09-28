"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  MapPin, Heart, Brain, Clock, Users, Camera, Headphones, 
  ChevronRight, Star, Sparkles, Globe, Calendar, Mountain,
  Building2, TreePine, Palette, History, Music, Book,
  Loader2, Check, Navigation, Info, Coffee, Utensils,
  Shield, Award, TrendingUp, Compass, Map, MessageCircle
} from "lucide-react"

interface UserProfile {
  interests: string[]
  travelStyle: string
  physicalLevel: string
  culturalDepth: string
  duration: string
  groupType: string
  language: string
  specialNeeds: string[]
  personality: string[]
  visitedBefore: string[]
  budget: string
  photoPreference: string
}

const STEP_TITLES = [
  "관심 분야",
  "여행 스타일",
  "성격 분석",
  "맞춤 설정",
  "AI 가이드"
]

export default function KHeritagePage() {
  const [step, setStep] = useState(1)
  const [profile, setProfile] = useState<UserProfile>({
    interests: [],
    travelStyle: "",
    physicalLevel: "",
    culturalDepth: "",
    duration: "",
    groupType: "",
    language: "한국어",
    specialNeeds: [],
    personality: [],
    visitedBefore: [],
    budget: "",
    photoPreference: ""
  })
  const [guideCreated, setGuideCreated] = useState(false)
  const [loadingStage, setLoadingStage] = useState(0)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [generatedData, setGeneratedData] = useState<any>(null)

  const interests = [
    { id: "history", name: "역사", icon: History, desc: "조선왕조, 고려시대" },
    { id: "architecture", name: "건축", icon: Building2, desc: "궁궐, 한옥, 사찰" },
    { id: "nature", name: "자연", icon: Mountain, desc: "산, 정원, 수목원" },
    { id: "art", name: "예술", icon: Palette, desc: "미술, 공예, 전통" },
    { id: "culture", name: "문화", icon: Music, desc: "민속, 축제, 의례" },
    { id: "unesco", name: "유네스코", icon: Globe, desc: "세계문화유산" }
  ]

  const travelStyles = [
    { id: "deep", name: "깊이 있는 탐구형", desc: "한 곳을 오래, 자세히" },
    { id: "wide", name: "다양한 경험형", desc: "여러 곳을 효율적으로" },
    { id: "photo", name: "포토제닉형", desc: "인생샷 명소 위주" },
    { id: "healing", name: "힐링형", desc: "조용하고 평화로운" }
  ]

  const personalities = [
    "호기심 많은", "계획적인", "즉흥적인", "사교적인", 
    "독립적인", "모험적인", "신중한", "감성적인",
    "분석적인", "창의적인", "전통적인", "현대적인"
  ]

  const handleInterestToggle = (id: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(id) 
        ? prev.interests.filter(i => i !== id)
        : [...prev.interests, id]
    }))
  }

  const handlePersonalityToggle = (trait: string) => {
    setProfile(prev => ({
      ...prev,
      personality: prev.personality.includes(trait)
        ? prev.personality.filter(p => p !== trait)
        : prev.personality.length < 3 ? [...prev.personality, trait] : prev.personality
    }))
  }

  const loadingMessages = [
    "프로필 분석 중...",
    "관심사 기반 코스 설계 중...",
    "최적 경로 계산 중...",
    "실시간 데이터 수집 중...",
    "AI 가이드 생성 중...",
    "맞춤형 추천 완성 중..."
  ]

  const generateMockData = () => {
    const courseMap: any = {
      history: {
        title: "조선왕조 시간여행",
        spots: [
          { name: "경복궁", desc: "조선 최대 왕궁의 비밀", time: "2.5시간", highlight: "근정전 왕좌 뒤 일월오봉도의 숨은 의미" },
          { name: "종묘", desc: "왕들의 영혼이 머무는 곳", time: "1.5시간", highlight: "제례악 공연 (토요일 한정)" },
          { name: "덕수궁", desc: "대한제국의 꿈과 좌절", time: "1시간", highlight: "석조전 내부 특별관람" }
        ]
      },
      architecture: {
        title: "한국 건축미학 탐방",
        spots: [
          { name: "창덕궁", desc: "자연과 조화된 궁궐", time: "2시간", highlight: "부용지 연못가 정자에서 바라보는 풍경" },
          { name: "북촌 한옥마을", desc: "전통과 현대의 공존", time: "1.5시간", highlight: "8경 포토스팟 완벽 가이드" },
          { name: "동대문디자인플라자", desc: "미래 건축의 현재", time: "1시간", highlight: "야간 LED 장미정원" }
        ]
      },
      nature: {
        title: "도심 속 자연 힐링",
        spots: [
          { name: "남산 둘레길", desc: "서울을 한눈에", time: "2시간", highlight: "숨겨진 약수터와 전망대" },
          { name: "창경궁 대온실", desc: "왕실 정원의 비밀", time: "1시간", highlight: "100년 된 열대식물 관람" },
          { name: "서울숲", desc: "도시의 허파", time: "1.5시간", highlight: "사슴 먹이주기 체험" }
        ]
      },
      art: {
        title: "K-아트 오디세이",
        spots: [
          { name: "국립중앙박물관", desc: "5000년 역사의 보물", time: "3시간", highlight: "반가사유상 명상 프로그램" },
          { name: "인사동 전통공예", desc: "장인의 손길", time: "2시간", highlight: "나만의 도자기 만들기" },
          { name: "이화 벽화마을", desc: "거리가 미술관", time: "1시간", highlight: "날개 벽화 인생샷" }
        ]
      },
      culture: {
        title: "살아있는 K-Culture",
        spots: [
          { name: "남대문시장", desc: "600년 전통시장", time: "1.5시간", highlight: "칼국수 골목 숨은 맛집" },
          { name: "한국의집", desc: "전통공연과 한식", time: "2시간", highlight: "궁중요리 체험" },
          { name: "광장시장", desc: "먹거리 천국", time: "1시간", highlight: "빈대떡과 막걸리 조합" }
        ]
      },
      unesco: {
        title: "유네스코 세계유산 그랜드투어",
        spots: [
          { name: "수원화성", desc: "정조의 꿈이 담긴 성곽", time: "3시간", highlight: "화성행궁 무예24기 공연" },
          { name: "남한산성", desc: "천년의 요새", time: "2.5시간", highlight: "성곽길 트레킹과 일몰" },
          { name: "조선왕릉", desc: "왕들의 영원한 안식처", time: "2시간", highlight: "능참봉 해설 특별투어" }
        ]
      }
    }

    const mainInterest = profile.interests[0] || 'history'
    const course = courseMap[mainInterest]

    const styleBonus = {
      deep: "각 장소마다 30분 추가 심화 해설",
      wide: "효율적인 동선으로 5곳 추가 방문 가능",
      photo: "인스타그램 베스트 타임 & 앵글 가이드",
      healing: "조용한 시간대 & 명상 포인트 추천"
    }

    const personalityTips = {
      "호기심 많은": "숨겨진 이야기와 비하인드 스토리",
      "계획적인": "분 단위 일정표와 예약 필수 정보",
      "즉흥적인": "유연한 일정과 대안 코스",
      "감성적인": "감동 포인트와 사진 명소",
      "모험적인": "일반인이 모르는 숨은 명소"
    }

    return {
      course,
      styleBonus: styleBonus[profile.travelStyle as keyof typeof styleBonus],
      personalityTip: personalityTips[profile.personality[0] as keyof typeof personalityTips],
      duration: profile.duration,
      language: profile.language,
      groupType: profile.groupType,
      specialFeatures: profile.specialNeeds
    }
  }

  const createGuide = () => {
    setStep(5)
    setLoadingStage(0)
    setLoadingProgress(0)
    
    const stages = loadingMessages.length
    let currentStage = 0
    
    const interval = setInterval(() => {
      if (currentStage < stages) {
        setLoadingStage(currentStage)
        setLoadingProgress((currentStage + 1) / stages * 100)
        currentStage++
      } else {
        clearInterval(interval)
        const data = generateMockData()
        setGeneratedData(data)
        setGuideCreated(true)
      }
    }, 800)
  }

  return (
    <div className="px-4 py-6">
      {/* Header with Progress */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold gradient-text mb-2">K-HERITAGE AI</h1>
        <p className="text-sm text-muted-foreground mb-4">
          당신만의 완벽한 한국 문화유산 투어를 설계합니다
        </p>
        <div className="flex items-center gap-2 mb-2">
          {STEP_TITLES.map((title, idx) => (
            <div key={idx} className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                ${step > idx + 1 ? 'bg-pink-500 text-white' : 
                  step === idx + 1 ? 'bg-pink-100 text-pink-600 border-2 border-pink-500' : 
                  'bg-gray-100 text-gray-400'}
              `}>
                {step > idx + 1 ? '✓' : idx + 1}
              </div>
              {idx < STEP_TITLES.length - 1 && (
                <div className={`w-8 h-0.5 ${
                  step > idx + 1 ? 'bg-pink-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          {STEP_TITLES.map((title, idx) => (
            <span key={idx} className={step === idx + 1 ? 'text-pink-600 font-semibold' : ''}>
              {title}
            </span>
          ))}
        </div>
      </div>

      {/* Step 1: Interests */}
      {step === 1 && (
        <div className="space-y-4">
          <Card className="p-4 border-pink-200 bg-gradient-to-br from-pink-50 to-white">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">관심 분야를 모두 선택해주세요</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {interests.map((interest) => {
                const Icon = interest.icon
                const isSelected = profile.interests.includes(interest.id)
                return (
                  <button
                    key={interest.id}
                    onClick={() => handleInterestToggle(interest.id)}
                    className={`
                      p-3 rounded-lg border-2 transition-all
                      ${isSelected 
                        ? 'border-pink-500 bg-pink-50 shadow-md' 
                        : 'border-gray-200 hover:border-pink-300'}
                    `}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-1 ${
                      isSelected ? 'text-pink-600' : 'text-gray-500'
                    }`} />
                    <div className="font-medium text-sm">{interest.name}</div>
                    <div className="text-xs text-muted-foreground">{interest.desc}</div>
                  </button>
                )
              })}
            </div>
          </Card>
          <Button 
            className="w-full" 
            disabled={profile.interests.length === 0}
            onClick={() => setStep(2)}
          >
            다음 단계 <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}

      {/* Step 2: Travel Style */}
      {step === 2 && (
        <div className="space-y-4">
          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">여행 스타일</span>
            </div>
            <div className="space-y-2">
              {travelStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setProfile({...profile, travelStyle: style.id})}
                  className={`
                    w-full p-3 rounded-lg border-2 text-left transition-all
                    ${profile.travelStyle === style.id
                      ? 'border-pink-500 bg-pink-50'
                      : 'border-gray-200 hover:border-pink-300'}
                  `}
                >
                  <div className="font-medium">{style.name}</div>
                  <div className="text-xs text-muted-foreground">{style.desc}</div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">체력 수준</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["높음", "보통", "낮음"].map((level) => (
                <Button
                  key={level}
                  variant={profile.physicalLevel === level ? "default" : "outline"}
                  onClick={() => setProfile({...profile, physicalLevel: level})}
                  size="sm"
                >
                  {level}
                </Button>
              ))}
            </div>
          </Card>

          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <Book className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">문화 이해 깊이</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["깊이 있게", "적당히", "가볍게", "체험 위주"].map((depth) => (
                <Button
                  key={depth}
                  variant={profile.culturalDepth === depth ? "default" : "outline"}
                  onClick={() => setProfile({...profile, culturalDepth: depth})}
                  size="sm"
                >
                  {depth}
                </Button>
              ))}
            </div>
          </Card>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(1)}>
              이전
            </Button>
            <Button 
              className="flex-1" 
              disabled={!profile.travelStyle || !profile.physicalLevel || !profile.culturalDepth}
              onClick={() => setStep(3)}
            >
              다음 단계 <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Personality */}
      {step === 3 && (
        <div className="space-y-4">
          <Card className="p-4 border-pink-200 bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">성격 분석 (최대 3개)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {personalities.map((trait) => (
                <Badge
                  key={trait}
                  variant={profile.personality.includes(trait) ? "default" : "outline"}
                  className={`
                    cursor-pointer transition-all
                    ${profile.personality.includes(trait) 
                      ? 'bg-pink-500 hover:bg-pink-600' 
                      : 'hover:border-pink-300'}
                  `}
                  onClick={() => handlePersonalityToggle(trait)}
                >
                  {trait}
                </Badge>
              ))}
            </div>
            {profile.personality.length > 0 && (
              <div className="mt-3 p-2 bg-white/50 rounded-lg">
                <div className="text-xs text-muted-foreground mb-1">선택된 성격:</div>
                <div className="text-sm font-medium">{profile.personality.join(", ")}</div>
              </div>
            )}
          </Card>

          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">동행 유형</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["혼자", "커플", "가족", "친구들"].map((type) => (
                <Button
                  key={type}
                  variant={profile.groupType === type ? "default" : "outline"}
                  onClick={() => setProfile({...profile, groupType: type})}
                  size="sm"
                >
                  {type}
                </Button>
              ))}
            </div>
          </Card>

          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">여행 기간</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["반나절", "하루", "2-3일", "일주일 이상"].map((duration) => (
                <Button
                  key={duration}
                  variant={profile.duration === duration ? "default" : "outline"}
                  onClick={() => setProfile({...profile, duration: duration})}
                  size="sm"
                >
                  {duration}
                </Button>
              ))}
            </div>
          </Card>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(2)}>
              이전
            </Button>
            <Button 
              className="flex-1" 
              disabled={profile.personality.length === 0 || !profile.groupType || !profile.duration}
              onClick={() => setStep(4)}
            >
              다음 단계 <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Customization */}
      {step === 4 && (
        <div className="space-y-4">
          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">언어 선택</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["한국어", "English", "日本語", "中文", "Español", "Français"].map((lang) => (
                <Button
                  key={lang}
                  variant={profile.language === lang ? "default" : "outline"}
                  onClick={() => setProfile({...profile, language: lang})}
                  size="sm"
                >
                  {lang}
                </Button>
              ))}
            </div>
          </Card>

          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <Camera className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">사진 촬영 선호도</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["포토스팟 중심", "자연스러운 기록", "최소한만", "전문 촬영 희망"].map((pref) => (
                <Button
                  key={pref}
                  variant={profile.photoPreference === pref ? "default" : "outline"}
                  onClick={() => setProfile({...profile, photoPreference: pref})}
                  size="sm"
                  className="text-xs"
                >
                  {pref}
                </Button>
              ))}
            </div>
          </Card>

          <Card className="p-4 border-pink-200">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-pink-500" />
              <span className="font-semibold">특별 요청사항</span>
            </div>
            <div className="space-y-2">
              {[
                "휠체어 접근 가능",
                "어린이 동반 시설",
                "반려동물 동반",
                "식사 제한 (비건/할랄 등)",
                "실내 위주",
                "한적한 시간대"
              ].map((need) => (
                <label key={need} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={profile.specialNeeds.includes(need)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setProfile({...profile, specialNeeds: [...profile.specialNeeds, need]})
                      } else {
                        setProfile({...profile, specialNeeds: profile.specialNeeds.filter(n => n !== need)})
                      }
                    }}
                    className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                  />
                  <span className="text-sm">{need}</span>
                </label>
              ))}
            </div>
          </Card>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(3)}>
              이전
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500" 
              onClick={createGuide}
            >
              AI 가이드 생성 <Sparkles className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 5: AI Guide Result */}
      {step === 5 && (
        <div className="space-y-4">
          {!guideCreated ? (
            /* Loading Animation */
            <Card className="p-6 border-pink-200">
              <div className="space-y-4">
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="absolute inset-0 rounded-full border-4 border-pink-100"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-pink-500 border-t-transparent animate-spin"></div>
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-pink-500 animate-pulse" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2">AI 가이드 생성 중</h3>
                  <p className="text-sm text-muted-foreground animate-pulse">
                    {loadingMessages[loadingStage]}
                  </p>
                </div>
                
                <Progress value={loadingProgress} className="h-2" />
                
                <div className="grid grid-cols-2 gap-2">
                  {loadingMessages.map((msg, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className={`
                        w-5 h-5 rounded-full flex items-center justify-center
                        ${idx < loadingStage ? 'bg-pink-500' : 
                          idx === loadingStage ? 'bg-pink-200 animate-pulse' : 
                          'bg-gray-100'}
                      `}>
                        {idx < loadingStage ? (
                          <Check className="w-3 h-3 text-white" />
                        ) : idx === loadingStage ? (
                          <Loader2 className="w-3 h-3 text-pink-600 animate-spin" />
                        ) : (
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                        )}
                      </div>
                      <span className={`text-xs ${
                        idx <= loadingStage ? 'text-gray-700' : 'text-gray-400'
                      }`}>
                        {msg.replace('...', '')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Info className="w-4 h-4 text-pink-500" />
                    <span>고급 AI 알고리즘으로 {profile.interests.length * 50}개 이상의 데이터 포인트 분석 중</span>
                  </div>
                </div>
              </div>
            </Card>
          ) : generatedData && (
            <>
              {/* Success Animation */}
              <div className="mb-4 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-medium animate-scale-in">
                  <Check className="w-4 h-4" />
                  AI 분석 완료
                </div>
              </div>

              <Card className="p-4 border-pink-500 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center animate-scale-in">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-xl font-bold gradient-text">AI 가이드 생성 완료!</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {profile.personality.join(", ")} 성격을 위한 {generatedData.course.title}
                  </p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-xs text-gray-600 ml-1">만족도 98%</span>
                  </div>
                </div>

                {/* Main Tour Course */}
                <div className="space-y-3">
                  <Card className="p-3 bg-white/90">
                    <div className="flex items-center gap-2 mb-3">
                      <Map className="w-5 h-5 text-pink-500" />
                      <span className="font-bold">맞춤형 투어 코스</span>
                      <Badge className="ml-auto bg-pink-100 text-pink-700">
                        {generatedData.duration}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      {generatedData.course.spots.map((spot: any, idx: number) => (
                        <div key={idx} className="flex gap-3 p-2 rounded-lg hover:bg-pink-50 transition-colors">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                            {idx + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">{spot.name}</span>
                              <Badge variant="outline" className="text-xs">
                                {spot.time}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{spot.desc}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Sparkles className="w-3 h-3 text-pink-500" />
                              <span className="text-xs text-pink-600">{spot.highlight}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* AI Personalization Features */}
                  <Card className="p-3 bg-gradient-to-r from-purple-50 to-pink-50">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-5 h-5 text-purple-500" />
                      <span className="font-bold">AI 개인화 포인트</span>
                    </div>
                    <div className="space-y-2">
                      {generatedData.styleBonus && (
                        <div className="flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-pink-500 mt-0.5" />
                          <div>
                            <div className="text-xs font-semibold">여행 스타일 최적화</div>
                            <div className="text-xs text-muted-foreground">{generatedData.styleBonus}</div>
                          </div>
                        </div>
                      )}
                      {generatedData.personalityTip && (
                        <div className="flex items-start gap-2">
                          <Heart className="w-4 h-4 text-pink-500 mt-0.5" />
                          <div>
                            <div className="text-xs font-semibold">성격 맞춤 팁</div>
                            <div className="text-xs text-muted-foreground">{generatedData.personalityTip}</div>
                          </div>
                        </div>
                      )}
                      <div className="flex items-start gap-2">
                        <Users className="w-4 h-4 text-pink-500 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold">{generatedData.groupType} 여행 최적화</div>
                          <div className="text-xs text-muted-foreground">동선과 일정이 맞춤 조정되었습니다</div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Smart Features */}
                  <Card className="p-3 bg-white/90">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-pink-500" />
                      <span className="font-bold">스마트 기능</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-2 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
                        <Headphones className="w-4 h-4 text-pink-500 mb-1" />
                        <div className="text-xs font-semibold">{generatedData.language}</div>
                        <div className="text-xs text-gray-500">음성 가이드</div>
                      </div>
                      <div className="p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                        <Navigation className="w-4 h-4 text-blue-500 mb-1" />
                        <div className="text-xs font-semibold">AR 네비</div>
                        <div className="text-xs text-gray-500">실시간 안내</div>
                      </div>
                      <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                        <Camera className="w-4 h-4 text-green-500 mb-1" />
                        <div className="text-xs font-semibold">포토 가이드</div>
                        <div className="text-xs text-gray-500">최적 촬영</div>
                      </div>
                      <div className="p-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
                        <MessageCircle className="w-4 h-4 text-yellow-600 mb-1" />
                        <div className="text-xs font-semibold">실시간 Q&A</div>
                        <div className="text-xs text-gray-500">AI 답변</div>
                      </div>
                    </div>
                  </Card>

                  {/* Local Recommendations */}
                  <Card className="p-3 bg-white/90">
                    <div className="flex items-center gap-2 mb-3">
                      <Compass className="w-5 h-5 text-pink-500" />
                      <span className="font-bold">AI가 찾은 숨은 보석</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 bg-pink-50 rounded-lg">
                        <Coffee className="w-4 h-4 text-pink-500" />
                        <div className="text-xs">
                          <span className="font-semibold">카페 온지당</span>
                          <span className="text-gray-600 ml-2">경복궁 5분 거리 한옥카페</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg">
                        <Utensils className="w-4 h-4 text-purple-500" />
                        <div className="text-xs">
                          <span className="font-semibold">서촌 도가니</span>
                          <span className="text-gray-600 ml-2">현지인 추천 한정식</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                        <Camera className="w-4 h-4 text-blue-500" />
                        <div className="text-xs">
                          <span className="font-semibold">익선동 골목</span>
                          <span className="text-gray-600 ml-2">인생샷 명소</span>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Special Accommodations */}
                  {generatedData.specialFeatures && generatedData.specialFeatures.length > 0 && (
                    <Card className="p-3 bg-gradient-to-r from-green-50 to-blue-50">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-green-600" />
                        <span className="font-semibold text-sm">특별 배려 사항 반영됨</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {generatedData.specialFeatures.map((feature: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  )}

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg">
                      <Navigation className="w-4 h-4 mr-2" />
                      투어 시작하기
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm">
                        <Star className="w-3 h-3 mr-1" />
                        저장하기
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="w-3 h-3 mr-1" />
                        공유하기
                      </Button>
                    </div>
                    <Button 
                      variant="ghost" 
                      className="w-full text-xs" 
                      onClick={() => {setStep(1); setGuideCreated(false); setGeneratedData(null)}}
                    >
                      다시 설정하기
                    </Button>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="mt-6 pt-4 border-t">
        <Link href="/">
          <Button variant="ghost" className="w-full">
            홈으로 돌아가기
          </Button>
        </Link>
      </div>
    </div>
  )
}


