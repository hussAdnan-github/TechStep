'use client'

import { useState, useRef } from 'react'
import { updateProfile, updateAvatar } from '../actions'
import { useToast } from '@/components/ui/Toast'

interface ProfileFormProps {
  initialData: {
    name: string
    major: string
    bio: string
    email: string
    avatar_url: string
  }
}

export default function ProfileForm({ initialData }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    name: initialData.name,
    major: initialData.major,
    bio: initialData.bio
  })
  const [avatarUrl, setAvatarUrl ] = useState(initialData.avatar_url)
  const [isPending, setIsPending] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { showToast } = useToast()

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append('avatar', file)

    const result = await updateAvatar(formData)
    
    if (result.success && result.url) {
      setAvatarUrl(result.url)
      showToast('تم تحديث الصورة الشخصية!', 'success')
    } else {
      showToast(result.error || 'فشل رفع الصورة', 'error')
    }
    setIsUploading(false)
  }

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
    <div className="space-y-6">
      {/* Avatar Section */}
      <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20 shadow-lg">
        <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-6">الصورة الشخصية</h3>
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className="w-24 h-24 rounded-2xl bg-[#141f38] border-2 border-dashed border-[#40485d] flex items-center justify-center overflow-hidden relative">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="material-icons-round text-3xl text-[#40485d]">person</span>
              )}
              {isUploading && (
                <div className="absolute inset-0 bg-[#060e20]/60 flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-[#69daff]/30 border-t-[#69daff] rounded-full animate-spin"></div>
                </div>
              )}
            </div>
          </div>
          <div className="flex-1">
            <p className="text-sm text-[#dee5ff] font-bold mb-1 font-['Inter']">صورتك الشخصية</p>
            <p className="text-xs text-[#a3aac4] mb-4 font-['Manrope']">تساعدك الصورة على أن يعرفك زملائك والمدربون.</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleAvatarChange} 
              accept="image/*" 
              className="hidden" 
            />
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="px-4 py-2 bg-[#192540] hover:bg-[#202d4d] text-[#69daff] text-xs font-bold rounded-xl border border-[#69daff]/20 transition-all flex items-center gap-2"
            >
              <span className="material-icons-round text-sm">upload_file</span>
              {isUploading ? 'جاري الرفع...' : 'تغيير الصورة'}
            </button>
          </div>
        </div>
      </div>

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
    </div>
  )
}
