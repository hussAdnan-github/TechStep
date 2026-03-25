'use client'

import { useState } from 'react'
import Link from 'next/link'
import { deleteBadge } from './actions'
import { useToast } from '@/components/ui/Toast'

export default function BadgeList({ 
  badges 
}: { 
  badges: any[] 
}) {
  const [isPending, setIsPending] = useState(false)
  const { showToast } = useToast()

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الوسام؟')) return
    
    setIsPending(true)
    const res = await deleteBadge(id)
    setIsPending(false)
    
    if (res.error) {
      showToast(res.error, 'error')
    } else {
      showToast('تم الحذف بنجاح', 'success')
    }
  }

  return (
    <div className="bg-[#0f1930] rounded-2xl border border-[#40485d]/20 overflow-hidden">
      <div className="px-6 py-4 border-b border-[#40485d]/20 bg-[#141f38]/50">
        <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">الأوسمة الحالية</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-[#141f38] text-[#a3aac4] text-xs font-['Manrope'] uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-semibold">الوسام</th>
              <th className="px-6 py-4 font-semibold">التصنيف</th>
              <th className="px-6 py-4 font-semibold">الوصف</th>
              <th className="px-6 py-4 font-semibold">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#40485d]/20">
            {badges.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-[#6d758c] font-['Manrope']">
                  لا توجد أوسمة حالياً. أضف أول وسام الآن!
                </td>
              </tr>
            ) : badges.map((badge) => (
              <tr key={badge.id} className="hover:bg-[#141f38]/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] flex items-center justify-center">
                      <span className="material-icons-round text-white text-xl">{badge.icon || 'star'}</span>
                    </div>
                    <div>
                      <div className="text-sm font-['Inter'] font-bold text-[#dee5ff]">{badge.title}</div>
                      <div className="text-[10px] text-[#6d758c] font-['Manrope']">{new Date(badge.created_at).toLocaleDateString("ar-SA")}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="chip text-[10px] text-[#69daff] bg-[#69daff]/10">
                    {badge.category}
                  </span>
                </td>
                <td className="px-6 py-4 max-w-[300px]">
                  <p className="text-xs text-[#a3aac4] font-['Manrope'] line-clamp-2">{badge.description}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/badges?id=${badge.id}`}>
                      <button className="p-2 rounded-xl hover:bg-[#192540] transition-colors text-[#69daff]" title="تعديل">
                        <span className="material-icons-round text-lg">edit</span>
                      </button>
                    </Link>
                    <button 
                      onClick={() => handleDelete(badge.id)}
                      disabled={isPending}
                      className="p-2 rounded-xl hover:bg-[#192540] transition-colors text-[#ff716c] disabled:opacity-50"
                      title="حذف"
                    >
                      <span className="material-icons-round text-lg">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
