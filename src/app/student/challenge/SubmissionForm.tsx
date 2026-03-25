'use client'

import { useState } from 'react'
import { submitChallenge } from '../actions'
import { useToast } from '@/components/ui/Toast'
import CodeEditor from './CodeEditor'

interface SubmissionFormProps {
  stepId: string
  initialStatus?: string
  stepType?: string
}

export default function SubmissionForm({ stepId, initialStatus, stepType }: SubmissionFormProps) {
  const [url, setUrl] = useState('')
  const [code, setCode] = useState('')
  const [submissionMode, setSubmissionMode] = useState<'url' | 'code'>(stepType === 'code' ? 'code' : 'url')
  const [isPending, setIsPending] = useState(false)
  const [status, setStatus] = useState(initialStatus)
  const { showToast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submissionMode === 'url' && !url) return
    if (submissionMode === 'code' && !code) return
    
    setIsPending(true)
    const result = await submitChallenge(stepId, submissionMode === 'url' ? url : undefined, submissionMode === 'code' ? code : undefined)

    if (result.success) {
      showToast('تم إرسال الحل بنجاح! سيتم مراجعته قريباً.', 'success')
      setStatus('submitted')
      setUrl('')
      setCode('')
    } else {
      showToast(result.error || 'حدث خطأ أثناء الإرسال', 'error')
    }
    setIsPending(false)
  }

  if (status === 'submitted') {
    return (
      <div className="bg-[#4ade80]/10 border border-[#4ade80]/20 rounded-xl p-6 text-center">
        <span className="material-icons-round text-4xl text-[#4ade80] mb-2 block">mark_email_read</span>
        <h4 className="font-bold text-[#dee5ff]">تم رفع الحل بنجاح!</h4>
        <p className="text-sm text-[#a3aac4] mt-1">طلبك قيد المراجعة من قبل المدربين.</p>
        <button 
          onClick={() => setStatus('started')}
          className="mt-4 text-[#69daff] text-xs font-bold hover:underline"
        >
          تعديل الحل المرسل
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Tab Switcher */}
      <div className="flex p-1 bg-[#141f38] rounded-xl border border-[#40485d]/20 w-fit">
        <button 
          type="button"
          onClick={() => setSubmissionMode('url')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${submissionMode === 'url' ? 'bg-[#0f1930] text-[#69daff] shadow-lg' : 'text-[#6d758c]'}`}
        >
          <span className="material-icons-round text-sm">link</span>
          رابط خارجي
        </button>
        <button 
          type="button"
          onClick={() => setSubmissionMode('code')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${submissionMode === 'code' ? 'bg-[#0f1930] text-[#69daff] shadow-lg' : 'text-[#6d758c]'}`}
        >
          <span className="material-icons-round text-sm">code</span>
          كود مباشر
        </button>
      </div>

      {submissionMode === 'url' ? (
        <div className="animate-in fade-in slide-in-from-top-2">
          <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">رابط الحل (GitHub / CodePen / Drive)</label>
          <div className="relative group">
            <span className="material-icons-round absolute right-4 top-1/2 -translate-y-1/2 text-[#40485d] group-focus-within:text-[#69daff] transition-colors">link</span>
            <input 
              type="url" 
              placeholder="https://..." 
              className="input-field pr-12"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required={submissionMode === 'url'}
            />
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-top-2">
          <label className="block text-xs font-['Manrope'] text-[#a3aac4] mb-2">اكتب الحل البرمجي بالأسفل</label>
          <CodeEditor value={code} onChange={setCode} />
        </div>
      )}
      
      <button 
        type="submit"
        disabled={isPending || (submissionMode === 'url' ? !url : !code)}
        className="w-full btn-primary py-4 disabled:opacity-50 flex items-center justify-center gap-2 group"
      >
        <span>{isPending ? 'جاري الإرسال...' : 'إرسال الحل للمراجعة'}</span>
        {!isPending && <span className="material-icons-round text-sm group-hover:translate-x-[-4px] transition-transform">send</span>}
      </button>
    </form>
  )
}

