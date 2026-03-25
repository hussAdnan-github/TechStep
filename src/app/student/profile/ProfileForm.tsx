'use client'

import { useState } from 'react'
import { updateProfile } from '../actions'
import { useToast } from '@/components/ui/Toast'

interface ProfileFormProps {
  initialData: {
    name: string
    major: string
    bio: string
    email: string
  }
}

export default function ProfileForm({ initialData }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    name: initialData.name,
    major: initialData.major,
    bio: initialData.bio
  })
  const [isPending, setIsPending] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsPending(true)

    const result = await updateProfile(formData)

    if (result.success) {
      showToast('تم تحديث الملف الشخصي بنجاح!', 'success')
    } else {
      showToast(result.error || 'حدث خطأ أثناء التحديث', 'error')
    }
    setIsPending(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20 shadow-lg">
        <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-6">المعلومات الشخصية</h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">الاسم بالكامل</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="input-field" 
              required
            />
          </div>
          <div>
            <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">البريد الإلكتروني (لا يمكن تغييره)</label>
            <input 
              type="email" 
              value={initialData.email} 
              className="input-field opacity-50 cursor-not-allowed" 
              disabled 
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">التخصص</label>
            <input 
              type="text" 
              value={formData.major} 
              onChange={(e) => setFormData({...formData, major: e.target.value})}
              className="input-field" 
              placeholder="مثال: هندسة برمجيات"
            />
          </div>
        </div>
        
        <div className="mt-4">
          <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">نبذة عني</label>
          <textarea
            rows={3}
            className="input-field resize-none"
            value={formData.bio}
            onChange={(e) => setFormData({...formData, bio: e.target.value})}
            placeholder="أخبرنا قليلاً عن نفسك..."
          />
        </div>

        <div className="flex justify-end mt-6">
          <button 
            type="submit" 
            disabled={isPending}
            className="btn-primary min-w-[140px] disabled:opacity-50 group relative overflow-hidden"
          >
            <span className={isPending ? 'opacity-0' : ''}>حفظ التغييرات</span>
            {isPending && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              </div>
            )}
          </button>
        </div>
      </div>
    </form>
  )
}
