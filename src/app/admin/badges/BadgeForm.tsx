'use client'

import { useState, useEffect } from 'react'
import { createBadge, updateBadge } from './actions'
import { useToast } from '@/components/ui/Toast'

export default function BadgeForm({ 
  initialData 
}: { 
  initialData?: any 
}) {
  const [isPending, setIsPending] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPending(true)

    const formData = new FormData(e.currentTarget)
    
    const res = initialData 
      ? await updateBadge(initialData.id, formData)
      : await createBadge(formData)
    
    setIsPending(false)
    if (res.error) {
      showToast(res.error, 'error')
    } else {
      showToast(initialData ? 'تم التعديل بنجاح' : 'تمت الإضافة بنجاح', 'success')
      if (!initialData) {
        (e.target as HTMLFormElement).reset()
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 mb-12">
      <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20">
        <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-5">
          {initialData ? 'تعديل وسام' : 'إضافة وسام جديد'}
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">عنوان الوسام *</label>
              <input name="title" required type="text" defaultValue={initialData?.title} placeholder="مثال: مبتدئ" className="input-field w-full" />
            </div>
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">الأيقونة (Material Icon) *</label>
              <input name="icon" required type="text" defaultValue={initialData?.icon || 'workspace_premium'} placeholder="مثال: emoji_events" className="input-field w-full" />
              <p className="text-[10px] text-[#6d758c] mt-1">ابحث عن الأيقونات في Google Material Icons</p>
            </div>
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">التصنيف</label>
              <select name="category" defaultValue={initialData?.category || 'XP'} className="input-field w-full">
                <option value="XP">نقاط الخبرة (XP)</option>
                <option value="Milestone">إنجاز (Milestone)</option>
                <option value="Social">تفاعل (Social)</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">وصف الوسام</label>
              <textarea name="description" rows={6} defaultValue={initialData?.description} placeholder="اكتب وصفاً لكيفية الحصول على هذا الوسام..." className="input-field w-full resize-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button 
          type="submit" 
          disabled={isPending}
          className="btn-primary min-w-[120px] disabled:opacity-50"
        >
          {isPending ? 'جاري الحفظ...' : (initialData ? 'تحديث الوسام' : 'حفظ الوسام')}
        </button>
      </div>
    </form>
  )
}
