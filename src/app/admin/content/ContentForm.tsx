'use client'

import { useState } from 'react'
import { createStep } from './actions'
import { useToast } from '@/components/ui/Toast'

type Roadmap = {
  id: string
  title: string
}

export default function ContentForm({ roadmaps, defaultRoadmapId }: { roadmaps: Roadmap[], defaultRoadmapId?: string }) {
  const [isPending, setIsPending] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget // Capture current target
    setIsPending(true)
    
    const formData = new FormData(form)
    const res = await createStep(formData)
    
    setIsPending(false)
    if (res.error) {
      showToast(res.error, 'error')
    } else {
      showToast('تم حفظ الخطوة بنجاح!', 'success')
      form.reset() // Use captured reference
    }
  }

  return (
    <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-6">
      <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
        {/* Basic Info */}
        <div className="bg-[#0f1930] rounded-2xl p-6">
          <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-5">المعلومات الأساسية</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">عنوان الخطوة *</label>
              <input name="title" required type="text" placeholder="مثال: مقدمة في React Context API" className="input-field w-full" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">المسار *</label>
                <select name="roadmap_id" required defaultValue={defaultRoadmapId} className="input-field w-full">
                  {roadmaps.map(rm => (
                    <option key={rm.id} value={rm.id}>{rm.title}</option>
                  ))}
                  {roadmaps.length === 0 && <option value="" disabled>لا يوجد مسارات (قم بإنشاء مسار أولاً)</option>}
                </select>
              </div>
              <div>
                <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">نوع الخطوة *</label>
                <select name="type" className="input-field w-full">
                  <option value="lesson">درس (Lesson)</option>
                  <option value="challenge">تحدي نظري/عملي (Challenge)</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">مكافأة XP (الخبرة)</label>
                <input name="xp_reward" type="number" defaultValue="200" placeholder="200" className="input-field w-full" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">وصف الخطوة *</label>
              <textarea name="description" rows={4} placeholder="اكتب وصفاً تفصيلياً للخطوة التعليمية..." className="input-field w-full resize-none" />
            </div>
          </div>
        </div>

        {/* Resources Layout (Mock UI to replicate original design) */}
        <div className="bg-[#0f1930] rounded-2xl p-6 opacity-60 pointer-events-none">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">المصادر (قريباً - JSON Serialized)</h2>
          </div>
          <div className="space-y-3">
            {[
              { type: "مقالة", placeholder: "رابط المقالة..." },
            ].map((res, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#141f38] flex items-center justify-center flex-shrink-0">
                  <span className="material-icons-round text-lg text-[#69daff]">article</span>
                </div>
                <input disabled type="text" placeholder={res.placeholder} className="input-field flex-1" />
              </div>
            ))}
          </div>
        </div>
        
        {/* Magic submit button placed inside the form flex */}
        <button type="submit" id="submitBtn" className="hidden"></button>
      </form>

      {/* Sidebar settings */}
      <div className="space-y-6">
        {/* Publish status */}
        <div className="bg-[#0f1930] rounded-2xl p-6">
          <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff] mb-4">إجراءات الحفظ</h3>
          <div className="space-y-2">
            <button 
              onClick={() => document.getElementById('submitBtn')?.click()} 
              disabled={isPending || roadmaps.length === 0}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <span className="material-icons-round text-lg">{isPending ? 'sync' : 'publish'}</span>
              {isPending ? 'جاري الحفظ...' : 'حفظ الخطوة'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
