import Link from "next/link";
import { getChallengeData } from "../actions";
import { notFound } from "next/navigation";
import SubmissionForm from "./SubmissionForm";
import QuestionsSection from "./QuestionsSection";

export const metadata = {
  title: "تفاصيل التحدي - TechStep",
};

interface PageProps {
  searchParams: Promise<{ id?: string }>;
}

export default async function ChallengePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const challengeId = params.id;

  if (!challengeId) return notFound();

  const data = await getChallengeData(challengeId);
  if (!data) return notFound();

  const { step, progress, stats } = data;
  const roadmapProgressPct = stats.total > 0 ? Math.round(((stats.current - 1) / stats.total) * 100) : 0;

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center gap-4">
          <Link href={`/student/roadmap?id=${step.roadmap_id}`}>
            <button className="p-2 rounded-xl hover:bg-[#0f1930] transition-colors">
              <span className="material-icons-round text-[#a3aac4]">arrow_forward</span>
            </button>
          </Link>
          <div>
            <h1 className="font-['Space_Grotesk'] text-xl font-bold text-[#dee5ff]">تفاصيل التحدي</h1>
            <p className="text-sm text-[#a3aac4] font-['Manrope']">{step.roadmap_title}</p>
          </div>
        </header>

        <div className="p-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Challenge Header */}
                <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20 shadow-lg">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#69daff] to-[#00cffc] flex items-center justify-center flex-shrink-0 animate-glow">
                      <span className="material-icons-round text-3xl text-[#004a5d]">code</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="chip text-[#69daff] bg-[#69daff]/10">{step.type === 'video' ? 'درس مرئي' : 'تحدي برمجي'}</span>
                        <span className="chip text-[#fbbf24] bg-[#fbbf24]/10">مستوى متوسط</span>
                      </div>
                      <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">{step.title}</h2>
                      <p className="text-[#a3aac4] font-['Inter'] text-sm mt-1">الخطوة {step.order_index} من مسار {step.roadmap_title}</p>
                    </div>
                  </div>

                  {/* XP and time */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                      { icon: "star", label: "مكافأة XP", value: `+${step.xp_reward} XP`, color: "text-[#fbbf24]" },
                      { icon: "timer", label: "الوقت المتوقع", value: "45 دقيقة", color: "text-[#69daff]" },
                      { icon: "trending_up", label: "المستوى", value: "برمجي", color: "text-[#4ade80]" },
                    ].map((info) => (
                      <div key={info.label} className="bg-[#141f38] rounded-xl p-4 text-center border border-[#40485d]/10">
                        <span className={`material-icons-round text-xl ${info.color} block mb-1`}>{info.icon}</span>
                        <div className={`font-['Space_Grotesk'] font-bold text-sm ${info.color}`}>{info.value}</div>
                        <div className="text-xs text-[#6d758c] font-['Manrope'] mt-0.5">{info.label}</div>
                      </div>
                    ))}
                  </div>

                  <p className="text-[#a3aac4] font-['Inter'] text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Requirements / Tasks */}
                <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20">
                  <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-4">متطلبات التحدي</h3>
                  <div className="space-y-3">
                    {[
                      "فهم معمق للمفاهيم الأساسية المطروحة",
                      "تنفيذ عملي نظيف وعال الجودة",
                      "الالتزام بأفضل الممارسات البرمجية",
                      "توثيق الكود بشكل واضح وسهل القراءة",
                      "تقديم الحل عبر رابط مباشر للمشروع أو الكود",
                    ].map((req, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-lg bg-[#69daff]/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-[#69daff] font-['Space_Grotesk']">{i + 1}</span>
                        </div>
                        <span className="text-sm text-[#dee5ff] font-['Inter']">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submission Form */}
                <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20 shadow-xl">
                  <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-4">رفع الحل</h3>
                  <SubmissionForm stepId={challengeId} initialStatus={progress?.status} />
                </div>

                {/* Questions Section */}
                <QuestionsSection stepId={challengeId} />
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Roadmap Progress */}
                <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20">
                  <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff] mb-4">تقدمك في المسار</h3>
                  <div className="text-center mb-6">
                    <div className="w-32 h-32 mx-auto rounded-full bg-[#141f38] flex flex-col items-center justify-center border-4 border-[#69daff] shadow-[0_0_30px_rgba(105,218,255,0.2)]">
                      <span className="font-['Space_Grotesk'] text-3xl font-bold gradient-text">{roadmapProgressPct}%</span>
                    </div>
                  </div>
                  <div className="space-y-4 text-sm font-['Manrope']">
                    <div className="flex justify-between">
                      <span className="text-[#a3aac4]">المستوى الحالي</span>
                      <span className="text-[#dee5ff] font-['Space_Grotesk'] font-bold">{stats.current} / {stats.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#a3aac4]">إجمالي XP</span>
                      <span className="text-[#fbbf24] font-['Space_Grotesk'] font-bold">{stats.xp} XP</span>
                    </div>
                  </div>
                </div>

                {/* Information Card */}
                <div className="bg-gradient-to-br from-[#141f38] to-[#060e20] rounded-2xl p-6 border border-[#69daff]/20">
                  <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#69daff] mb-3">هل تحتاج لمساعدة؟</h3>
                  <p className="text-sm text-[#a3aac4] font-['Manrope'] leading-relaxed mb-4">
                    يمكنك دائماً العودة للمصادر التعليمية أو طرح سؤالك في مجتمع طلاب TechStep للحصول على الدعم.
                  </p>
                  <button className="w-full py-3 rounded-xl bg-[#69daff]/10 text-[#69daff] font-['Space_Grotesk'] font-bold text-sm border border-[#69daff]/20 hover:bg-[#69daff]/20 transition-all">
                    منتدى المناقشة
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}