'use client'

import { useState } from 'react'
import { enrollInRoadmap } from './actions'

export default function EnrollButton({ roadmapId }: { roadmapId: string }) {
  const [isPending, setIsPending] = useState(false)

  const handleEnroll = async () => {
    setIsPending(true)
    const res = await enrollInRoadmap(roadmapId)
    setIsPending(false)
    if (!res.error) {
      window.location.reload()
    }
  }

  return (
    <button 
      onClick={handleEnroll} 
      disabled={isPending}
      className="btn-primary w-full mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
    >
      <span className="material-icons-round text-lg">{isPending ? 'sync' : 'add'}</span>
      {isPending ? 'جاري الانضمام...' : 'ابدأ المسار الآن'}
    </button>
  )
}
