'use client'

import { useState, useEffect } from 'react'
import { createStep, updateStep } from './actions'
import { useToast } from '@/components/ui/Toast'

type Roadmap = {
  id: string
  title: string
}

export default function ContentForm({ 
  roadmaps, 
  defaultRoadmapId,
  initialData
}: { 
  roadmaps: Roadmap[], 
  defaultRoadmapId?: string,
  initialData?: any 
}) {
  const [isPending, setIsPending] = useState(false)
  const [requirements, setRequirements] = useState<string[]>(initialData?.requirements || [''])
  const { showToast } = useToast()

  // Reset requirements if initialData changes
  useEffect(() => {
    if (initialData?.requirements) {
      setRequirements(initialData.requirements)
    } else {
      setRequirements([''])
    }
  }, [initialData])

  const addRequirement = () => setRequirements([...requirements, ''])
  const removeRequirement = (index: number) => setRequirements(requirements.filter((_, i) => i !== index))
  const updateRequirement = (index: number, value: string) => {
    const newReqs = [...requirements]
    newReqs[index] = value
    setRequirements(newReqs)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setIsPending(true)
    
    const formData = new FormData(form)
    // Filter out empty requirements
    const filteredRequirements = requirements.filter(r => r.trim() !== '')
    formData.append('requirements', JSON.stringify(filteredRequirements))
    
    const res = initialData 
      ? await updateStep(initialData.id, formData)
      : await createStep(formData)
    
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
              <input name="title" required type="text" defaultValue={initialData?.title} placeholder="مثال: مقدمة في React Context API" className="input-field w-full" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">المسار *</label>
                <select name="roadmap_id" required defaultValue={initialData?.roadmap_id || defaultRoadmapId} className="input-field w-full">
                  {roadmaps.map(rm => (
                    <option key={rm.id} value={rm.id}>{rm.title}</option>
                  ))}
                  {roadmaps.length === 0 && <option value="" disabled>لا يوجد مسارات (قم بإنشاء مسار أولاً)</option>}
                </select>
              </div>
              <div>
                <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">نوع الخطوة *</label>
                <select name="type" defaultValue={initialData?.type || 'lesson'} className="input-field w-full">
                  <option value="lesson">درس (Lesson)</option>
                  <option value="challenge">تحدي نظري/عملي (Challenge)</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">مكافأة XP (الخبرة)</label>
                <input name="xp_reward" type="number" defaultValue={initialData?.xp_reward || "200"} placeholder="200" className="input-field w-full" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">وصف الخطوة *</label>
              <textarea name="description" rows={4} defaultValue={initialData?.description} placeholder="اكتب وصفاً تفصيلياً للخطوة التعليمية..." className="input-field w-full resize-none" />
            </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-[#0f1930] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">متطلبات التحدي</h2>
            <button 
              type="button"
              onClick={addRequirement}
              className="text-xs text-[#69daff] hover:text-[#00cffc] font-bold flex items-center gap-1"
            >
              <span className="material-icons-round text-sm">add</span>
              إضافة متطلب
            </button>
          </div>
          <div className="space-y-3">
            {requirements.map((req, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#141f38] flex items-center justify-center flex-shrink-0 text-xs font-bold text-[#6d758c]">
                  {i + 1}
                </div>
                <input 
                  type="text" 
                  value={req}
                  onChange={(e) => updateRequirement(i, e.target.value)}
                  placeholder="مثال: فهم أساسيات JavaScript" 
                  className="input-field flex-1" 
                />
                <button 
                  type="button"
                  onClick={() => removeRequirement(i)}
                  className="p-2 text-[#ef4444] hover:bg-[#ef4444]/10 rounded-lg transition-colors"
                >
                  <span className="material-icons-round text-lg">delete</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Metadata (Optional) */}
        <div className="bg-[#0f1930] rounded-2xl p-6">
          <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-5">بيانات إضافية (Metadata)</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">رابط الفيديو (اختياري)</label>
              <input name="video_url" type="url" defaultValue={initialData?.metadata?.video_url} placeholder="https://youtube.com/..." className="input-field w-full" />
            </div>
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
