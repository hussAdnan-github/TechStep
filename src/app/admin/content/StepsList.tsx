'use client'

import { useState } from 'react'
import Link from 'next/link'
import { deleteStep } from './actions'
import { useToast } from '@/components/ui/Toast'

type Step = {
  id: string
  title: string
  type: string
  xp_reward: number
  roadmap_id: string
  roadmaps: { title: string } | null
}

export default function StepsList({ steps }: { steps: any[] }) {
  const [isPending, setIsPending] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const { showToast } = useToast()

  const handleDelete = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذه الخطوة؟')) {
      setIsPending(true)
      const res = await deleteStep(id)
      setIsPending(false)
      if (res.success) {
        showToast('تم حذف الخطوة بنجاح', 'success')
      } else {
        showToast(res.error || 'حدث خطأ', 'error')
      }
    }
  }

  const filteredSteps = steps.filter(step => 
    step.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    step.roadmaps?.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 mt-12 border-t border-[#40485d]/20 pt-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#dee5ff]">المحتوى المضاف مسبقاً</h2>
          <p className="text-sm text-[#a3aac4] font-['Manrope']">إدارة الدروس والتحديات في جميع المسارات</p>
        </div>
        
        <div className="relative w-full md:w-64">
          <span className="material-icons-round absolute right-3 top-1/2 -translate-y-1/2 text-[#6d758c] text-lg">search</span>
          <input 
            type="text" 
            placeholder="ابحث عن درس أو مسار..." 
            className="input-field pr-10 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-[#0f1930] rounded-2xl overflow-hidden border border-[#40485d]/10">
        <div className="grid grid-cols-6 gap-4 px-6 py-4 border-b border-[#40485d]/20 bg-[#141f38]/50">
          {["العنوان", "المسار", "النوع", "XP", "إجراءات"].map((h, i) => (
            <div key={h} className={`text-xs font-['Manrope'] text-[#a3aac4] font-semibold uppercase tracking-wide ${i === 0 ? "col-span-2" : ""}`}>{h}</div>
          ))}
        </div>

        {filteredSteps.length === 0 ? (
          <div className="p-12 text-center text-[#a3aac4] font-['Manrope']">
            {searchTerm ? 'لا توجد نتائج تطابق بحثك.' : 'لا يوجد محتوى مضاف حالياً.'}
          </div>
        ) : filteredSteps.map((step) => (
          <div key={step.id} className="grid grid-cols-6 gap-4 items-center px-6 py-4 border-b border-[#40485d]/10 hover:bg-[#141f38] transition-colors">
            {/* Title */}
            <div className="col-span-2">
              <div className="text-sm font-['Inter'] font-medium text-[#dee5ff]">{step.title}</div>
            </div>
            
            {/* Roadmap */}
            <div>
              <div className="text-xs text-[#69daff] font-['Manrope'] bg-[#69daff]/10 px-2 py-1 rounded-lg inline-block">
                {step.roadmaps?.title || 'غير مربوط'}
              </div>
            </div>

            {/* Type */}
            <div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                step.type === 'challenge' ? 'text-[#ff716c] bg-[#ff716c]/10' : 'text-[#4ade80] bg-[#4ade80]/10'
              }`}>
                {step.type === 'challenge' ? 'تحدي' : 'درس'}
              </span>
            </div>

            {/* XP */}
            <div className="text-sm font-['Space_Grotesk'] text-[#fbbf24] font-bold">
              {step.xp_reward} <span className="text-[10px] opacity-60">XP</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Link href={`/admin/content?id=${step.id}`}>
                <button 
                  className="p-2 rounded-xl hover:bg-[#192540] transition-colors text-[#69daff]"
                  title="تعديل"
                >
                  <span className="material-icons-round text-lg">edit</span>
                </button>
              </Link>
              <button 
                onClick={() => handleDelete(step.id)}
                disabled={isPending}
                className="p-2 rounded-xl hover:bg-[#192540] transition-colors text-[#ff716c] disabled:opacity-50"
                title="حذف"
              >
                <span className="material-icons-round text-lg">delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
