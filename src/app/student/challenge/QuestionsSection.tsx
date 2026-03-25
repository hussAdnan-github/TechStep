'use client'

import { useState, useEffect } from 'react'
import { getStepQuestions, postStepQuestion } from '../actions'
import { useToast } from '@/components/ui/Toast'
import Image from 'next/image'

interface Question {
  id: string
  content: string
  created_at: string
  user_name: string
  user_avatar: string | null
}

export default function QuestionsSection({ stepId }: { stepId: string }) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [newQuestion, setNewQuestion] = useState('')
  const [isPending, setIsPending] = useState(false)
  const { showToast } = useToast()

  const loadQuestions = async () => {
    const data = await getStepQuestions(stepId)
    setQuestions(data as any)
  }

  useEffect(() => {
    loadQuestions()
  }, [stepId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newQuestion.trim()) return

    setIsPending(true)
    const result = await postStepQuestion(stepId, newQuestion)

    if (result.success) {
      showToast('تم نشر سؤالك بنجاح!', 'success')
      setNewQuestion('')
      loadQuestions()
    } else {
      showToast(result.error || 'حدث خطأ أثناء النشر', 'error')
    }
    setIsPending(false)
  }

  return (
    <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20 shadow-lg">
      <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-6 flex items-center gap-2">
        <span className="material-icons-round text-[#69daff]">forum</span>
        الأسئلة والمناقشات
      </h3>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="relative">
          <textarea
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="لديك سؤال؟ اطرحه هنا..."
            className="input-field min-h-[100px] py-4 pr-4 resize-none"
            required
          />
          <button
            type="submit"
            disabled={isPending || !newQuestion.trim()}
            className="absolute bottom-3 left-3 btn-primary py-2 px-6 text-sm disabled:opacity-50"
          >
            {isPending ? 'جاري النشر...' : 'نشر'}
          </button>
        </div>
      </form>

      <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {questions.length === 0 ? (
          <div className="text-center py-8">
            <span className="material-icons-round text-4xl text-[#40485d] mb-2 block">chat_bubble_outline</span>
            <p className="text-[#a3aac4] text-sm font-['Manrope']">لا توجد أسئلة بعد. كن أول من يسأل!</p>
          </div>
        ) : (
          questions.map((q) => (
            <div key={q.id} className="flex gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-[#141f38] flex-shrink-0 flex items-center justify-center overflow-hidden border border-[#40485d]/10">
                {q.user_avatar ? (
                  <Image src={q.user_avatar} alt={q.user_name} width={40} height={40} className="object-cover" />
                ) : (
                  <span className="text-sm font-bold text-[#69daff]">{q.user_name.charAt(0)}</span>
                )}
              </div>
              <div className="flex-1 bg-[#141f38]/50 rounded-2xl p-4 border border-[#40485d]/10 group-hover:border-[#69daff]/20 transition-all">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-[#dee5ff] font-['Space_Grotesk']">{q.user_name}</span>
                  <span className="text-[10px] text-[#6d758c] font-['Manrope']">
                    {new Date(q.created_at).toLocaleDateString('ar-SA')}
                  </span>
                </div>
                <p className="text-sm text-[#a3aac4] font-['Inter'] leading-relaxed">
                  {q.content}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
