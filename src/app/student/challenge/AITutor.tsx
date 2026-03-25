'use client'

import { useState, useRef, useEffect } from 'react'
import { askAITutor } from '../actions'

export default function AITutor({ stepId }: { stepId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [chat, setChat] = useState<{ role: 'user' | 'ai', content: string }[]>([])
  const [isPending, setIsPending] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat])

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!message.trim() || isPending) return

    const userMsg = message
    setMessage('')
    setChat(prev => [...prev, { role: 'user', content: userMsg }])
    setIsPending(true)

    const res = await askAITutor(stepId, userMsg)
    
    if (res.response) {
      setChat(prev => [...prev, { role: 'ai', content: res.response }])
    } else {
      setChat(prev => [...prev, { role: 'ai', content: 'عذراً، واجهت مشكلة في الاتصال بذكائي الاصطناعي. حاول مرة أخرى لاحقاً.' }])
    }
    setIsPending(false)
  }

  const quickHint = () => {
    setMessage('أعطني تلميحة سريعة لهذا التحدي')
    handleSend()
  }

  return (
    <div className="bg-gradient-to-br from-[#141f38] to-[#060e20] rounded-2xl border border-[#69daff]/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 bg-[#69daff]/5 border-b border-[#69daff]/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#69daff] flex items-center justify-center animate-glow">
            <span className="material-icons-round text-white text-lg">smart_toy</span>
          </div>
          <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff]">المعلم الذكي</h3>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse"></div>
          <span className="text-[10px] text-[#4ade80] font-['Space_Grotesk'] uppercase font-bold tracking-wider">Online</span>
        </div>
      </div>

      {/* Chat Area */}
      <div className="h-[300px] overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {chat.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-12 h-12 rounded-2xl bg-[#192540] flex items-center justify-center mb-3">
              <span className="material-icons-round text-[#69daff]">auto_awesome</span>
            </div>
            <p className="text-sm text-[#dee5ff] font-bold mb-1">أهلاً بك في TechStep AI!</p>
            <p className="text-xs text-[#a3aac4] font-['Manrope'] leading-relaxed">
              يمكنك سؤالي عن مفاهيم هذا التحدي أو الحصول على تلميحات ذكية. أنا هنا لأرشدك دون أن أعطيك الحل مباشرة.
            </p>
            <button 
              onClick={quickHint}
              className="mt-6 px-4 py-2 rounded-xl bg-[#69daff]/10 text-[#69daff] text-[10px] font-bold border border-[#69daff]/20 hover:bg-[#69daff]/20 transition-all"
            >
              أعطني تلميحة سريعة ✨
            </button>
          </div>
        ) : (
          chat.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-xs font-['Inter'] leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-[#69daff] text-[#004a5d] rounded-tr-none' 
                  : 'bg-[#192540] text-[#dee5ff] border border-[#40485d]/20 rounded-tl-none'
              }`}>
                {m.content}
              </div>
            </div>
          ))
        )}
        {isPending && (
          <div className="flex justify-start">
            <div className="bg-[#192540] p-3 rounded-2xl rounded-tl-none border border-[#40485d]/20">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-[#69daff] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-[#69daff] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-[#69daff] rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef}></div>
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-4 bg-[#091328]/50 border-t border-[#40485d]/10">
        <div className="relative">
          <input 
            type="text" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="اسألني عن شيء ما..." 
            className="w-full bg-[#141f38] border border-[#40485d]/30 rounded-xl px-4 py-2.5 text-xs text-[#dee5ff] placeholder:text-[#6d758c] focus:border-[#69daff]/50 focus:outline-none transition-colors"
          />
          <button 
            type="submit"
            disabled={!message.trim() || isPending}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-[#69daff] hover:text-[#00cffc] disabled:opacity-30 p-1 transition-colors"
          >
            <span className="material-icons-round">send</span>
          </button>
        </div>
      </form>
    </div>
  )
}
