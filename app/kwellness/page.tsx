"use client"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function KWellnessPage() {
  const [definition, setDefinition] = useState("")

  return (
    <div className="px-4 py-6">
      <h1 className="mb-3 text-xl font-bold">K-WELLNESS 큐레이션</h1>
      <p className="mb-2 text-sm text-muted-foreground">
        나에게 웰니스란 무엇인가요? 한 줄로 적어주세요. 그 정의를 저격한 코스/장소/프로그램을 추천합니다.
      </p>
      <textarea
        value={definition}
        onChange={(e) => setDefinition(e.target.value)}
        rows={4}
        placeholder="예) 자연 속에서 조용히 호흡을 가다듬고 마음을 비우는 시간"
        className="w-full rounded-md border px-3 py-2 text-sm"
      />
      <div className="mt-3 flex gap-2">
        <Link href="/"><Button variant="ghost">홈</Button></Link>
        <Button disabled={!definition}>추천 받기</Button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        추후 숙소/스파/명상·요가·한방 케어 API 연계. 키는 @env.txt에 정의.
      </p>
    </div>
  )
}


