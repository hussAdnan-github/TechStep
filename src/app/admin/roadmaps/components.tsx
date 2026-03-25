'use client'

import { useState } from 'react'
import { createRoadmap, updateRoadmapStatus, deleteRoadmap } from './actions'
import { useToast } from '@/components/ui/Toast'

export function AddRoadmapModal() {
  const [isOpen, setIsOpen] = useState(false)
  const { showToast } = useToast()

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="btn-primary flex items-center gap-2">
        <span className="material-icons-round text-lg">add</span>
        مسار جديد
      </button>
    )
  }

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="btn-primary flex items-center gap-2">
        <span className="material-icons-round text-lg">add</span>
        مسار جديد
      </button>

      <div className="fixed top-80 inset-0 z-50 bg-[#060e20]/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-[#0f1930] rounded-2xl w-full max-w-md border border-[#40485d]/30 shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
          <div className="p-6 border-b border-[#40485d]/20 flex justify-between items-center">
            <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#dee5ff]">إضافة مسار جديد</h2>
            <button onClick={() => setIsOpen(false)} className="text-[#a3aac4] hover:text-[#ff716c]">
              <span className="material-icons-round">close</span>
            </button>
          </div>
          
          <form action={async (formData) => {
            const result = await createRoadmap(formData)
            if (result.success) {
              showToast('تم إنشاء المسار بنجاح!', 'success')
              setIsOpen(false)
            } else {
              showToast(result.error || 'حدث خطأ', 'error')
            }
          }} className="p-6 space-y-4">
            
            <div>
              <label className="block text-sm text-[#a3aac4] mb-2 font-['Manrope']">عنوان المسار</label>
              <input name="title" required className="input-field w-full" placeholder="مثال: هندسة البرمجيات..." />
            </div>

            <div>
              <label className="block text-sm text-[#a3aac4] mb-2 font-['Manrope']">الوصف</label>
              <textarea name="description" className="input-field w-full h-24 resize-none" placeholder="نبذة عن المسار..."></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#a3aac4] mb-2 font-['Manrope']">أيقونة (Material)</label>
                <input name="icon" defaultValue="route" className="input-field w-full" />
              </div>
              <div>
                <label className="block text-sm text-[#a3aac4] mb-2 font-['Manrope']">التدرج اللوني (Tailwind)</label>
                <input name="color_gradient" defaultValue="from-[#69daff] to-[#00cffc]" className="input-field w-full" dir="ltr" />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#a3aac4] mb-2 font-['Manrope']">الحالة</label>
              <select name="status" className="input-field w-full">
                <option value="draft">مسودة</option>
                <option value="active">نشط</option>
              </select>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <button type="button" onClick={() => setIsOpen(false)} className="btn-secondary px-6 py-2">إلغاء</button>
              <button type="submit" className="btn-primary px-6 py-2">حفظ المسار</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export function RoadmapActions({ id, currentStatus }: { id: string, currentStatus: string }) {
  const [isPending, setIsPending] = useState(false)
  const { showToast } = useToast()

  const handleToggleStatus = async () => {
    setIsPending(true)
    const newStatus = currentStatus === 'active' ? 'draft' : 'active'
    const result = await updateRoadmapStatus(id, newStatus)
    if (result.success) {
      showToast(newStatus === 'active' ? 'تم تفعيل المسار' : 'تم تحويل المسار لمسودة', 'success')
    } else {
      showToast(result.error || 'حدث خطأ', 'error')
    }
    setIsPending(false)
  }

  const handleDelete = async () => {
    if (confirm('هل أنت متأكد من حذف هذا المسار نهائياً؟')) {
      setIsPending(true)
      const result = await deleteRoadmap(id)
      if (result.success) {
        showToast('تم حذف المسار بنجاح', 'success')
      } else {
        showToast(result.error || 'حدث خطأ', 'error')
      }
      setIsPending(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button 
        onClick={handleDelete}
        disabled={isPending}
        className="p-2 rounded-xl hover:bg-[#192540] transition-colors disabled:opacity-50" 
        title="حذف"
      >
        <span className="material-icons-round text-lg text-[#ff716c]">delete</span>
      </button>

      <button 
        onClick={handleToggleStatus}
        disabled={isPending}
        className="p-2 rounded-xl hover:bg-[#192540] transition-colors disabled:opacity-50" 
        title={currentStatus === 'active' ? 'إيقاف النشاط' : 'تفعيل'}
      >
        <span className="material-icons-round text-lg text-[#a3aac4]">
          {currentStatus === 'active' ? 'pause_circle' : 'play_circle'}
        </span>
      </button>
    </div>
  )
}
