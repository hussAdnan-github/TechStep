'use client'

import { useState } from 'react'
import { updateRequestStatus } from './actions'
import { useToast } from '@/components/ui/Toast'

export default function RequestActions({ id, status }: { id: string, status: string }) {
  const [isPending, setIsPending] = useState(false)
  const { showToast } = useToast()

  const handleUpdate = async (newStatus: 'approved' | 'rejected' | 'pending') => {
    setIsPending(true)
    const result = await updateRequestStatus(id, newStatus as any)
    if (result.success) {
      showToast(newStatus === 'approved' ? 'تم قبول الحل بنجاح!' : newStatus === 'rejected' ? 'تم رفض الحل' : 'تمت إعادة الطلب للانتظار', 'success')
    } else {
      showToast(result.error || 'حدث خطأ ما', 'error')
    }
    setIsPending(false)
  }

  if (status !== 'pending') {
    return (
      <div className="flex items-center gap-2">
        <button 
          onClick={() => handleUpdate('pending')} 
          disabled={isPending}
          className="btn-secondary text-sm px-4 py-2 disabled:opacity-50"
        >
          {isPending ? 'جاري التعديل...' : 'تعديل القرار (إعادة للانتظار)'}
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 flex-shrink-0">
      <button 
        onClick={() => {}} 
        className="p-2 rounded-xl bg-[#141f38] hover:bg-[#192540] transition-colors" 
        title="عرض الحل"
      >
        <span className="material-icons-round text-lg text-[#69daff]">visibility</span>
      </button>
      
      <button 
        onClick={() => handleUpdate('approved')}
        disabled={isPending}
        className="btn-primary text-sm px-4 py-2 flex items-center gap-1 disabled:opacity-50"
      >
        <span className="material-icons-round text-base">check</span>
        قبول
      </button>
      
      <button 
        onClick={() => handleUpdate('rejected')}
        disabled={isPending}
        className="bg-[#ff716c]/10 text-[#ff716c] font-medium text-sm px-4 py-2 rounded-xl hover:bg-[#ff716c]/20 transition-colors flex items-center gap-1 disabled:opacity-50"
      >
        <span className="material-icons-round text-base">close</span>
        رفض
      </button>
    </div>
  )
}
