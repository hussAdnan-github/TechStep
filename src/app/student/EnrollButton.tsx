'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { enrollInRoadmap } from './actions'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'

export default function EnrollButton({ roadmapId }: { roadmapId: string }) {
  const router = useRouter()
  const [isPending, setIsPending] = useState(false)

  const handleEnroll = async () => {
    setIsPending(true)
    const res = await enrollInRoadmap(roadmapId)
    setIsPending(false)
    if (!res.error) {
      router.push(`/student/roadmap?id=${roadmapId}`)
    }
  }

  return (
    <Button 
      onClick={handleEnroll} 
      isLoading={isPending}
      loadingText="جاري الانضمام..."
      className="w-full mt-4"
    >
      <Plus className="w-4 h-4" />
      ابدأ المسار الآن
    </Button>
  )
}
