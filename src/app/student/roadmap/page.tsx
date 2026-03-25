import Link from "next/link";
import { getRoadmapData } from "../actions";
import { notFound } from "next/navigation";
import EnrollButton from "../EnrollButton";

export const metadata = {
  title: "خارطة الطريق - TechStep",
};

interface PageProps {
  searchParams: Promise<{ id?: string }>;
}

export default async function RoadmapPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const roadmapId = params.id;

  if (!roadmapId) return notFound();

  const data = await getRoadmapData(roadmapId);
  if (!data) return notFound(); 

  const { roadmap, nodes, isEnrolled } = data;
  const completedCount = nodes.filter(n => n.uiStatus === 'completed').length;
  const progressPct = nodes.length > 0 ? Math.round((completedCount / nodes.length) * 100) : 0;

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">خارطة الطريق</h1>
            <p className="text-sm text-[#a3aac4] font-['Manrope']">{roadmap.title}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="chip">{roadmap.title}</div>
            <Link href="/student">
              <button className="btn-secondary text-sm">العودة للرئيسية</button>
            </Link>
          </div>
        </header>

        <div className="p-8">
          {/* Progress overview */}
          {isEnrolled ? (
            <div className="bg-[#0f1930] rounded-2xl p-6 mb-8 border border-[#40485d]/20 shadow-lg transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">تقدمك الكلي</h2>
                  <p className="text-sm text-[#a3aac4] font-['Manrope']">{completedCount} من {nodes.length} خطوات مكتملة</p>
                </div>
                <div className="text-left">
                  <div className="font-['Space_Grotesk'] text-3xl font-bold gradient-text">{progressPct}%</div>
                  <div className="text-xs text-[#a3aac4] font-['Manrope'] text-left">مكتمل</div>
                </div>
              </div>
              <div className="progress-track h-3 relative">
                <div className="progress-bar h-3 transition-all duration-700" style={{ width: `${progressPct}%` }}></div>
              </div>
            </div>
          ) : (
            <div className="bg-[#0f1930] rounded-2xl p-8 mb-8 border border-[#69daff]/30 shadow-lg text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#69daff] to-[#a68cff]"></div>
              <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#dee5ff] mb-2">أنت لم تنضم لهذا المسار بعد</h2>
              <p className="text-sm text-[#a3aac4] font-['Manrope'] mb-6 max-w-md mx-auto">سجل الآن لتبدأ رحلتك التعليمية وتفتح التحديات المتاحة في هذا المسار.</p>
              <div className="max-w-xs mx-auto">
                <EnrollButton roadmapId={roadmap.id} />
              </div>
            </div>
          )}

          {/* Roadmap Tree */}
          <div className="relative max-w-4xl mx-auto py-10">
            {/* Vertical line connector */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#69daff]/20 via-[#a68cff]/20 to-[#4ade80]/20 transform -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-16">
              {nodes.map((node, index) => (
                <div key={node.id} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} relative`}>
                  {/* Content card */}
                  <div className={`flex-1 w-full md:max-w-md ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                    <Link href={isEnrolled && node.uiStatus !== "locked" ? `/student/challenge?id=${node.id}` : "#"} className={!isEnrolled || node.uiStatus === "locked" ? "pointer-events-none" : ""}>
                      <div className={`p-6 rounded-2xl border transition-all duration-300 ${
                        node.uiStatus === "active" 
                          ? "bg-[#141f38] border-[#69daff]/50 shadow-[0_0_30px_rgba(105,218,255,0.15)] scale-[1.02] hover:border-[#69daff]" 
                          : node.uiStatus === "completed" 
                          ? "bg-[#0f1930] border-[#40485d]/20 hover:border-[#4ade80]/40" 
                          : "bg-[#0a1220] border-[#40485d]/10 opacity-50grayscale"
                      }`}>
                        <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                          <span className="text-xs font-['Space_Grotesk'] font-bold text-[#6d758c]">M{index + 1}</span>
                          {node.uiStatus === "active" && <span className="chip text-[#69daff] bg-[#69daff]/10 text-xs animate-pulse">متاح الآن</span>}
                          {node.uiStatus === "completed" && <span className="chip text-[#4ade80] bg-[#4ade80]/10 text-xs">تم الإنجاز</span>}
                          {node.uiStatus === "locked" && <span className="chip text-[#6d758c] bg-[#6d758c]/10 text-xs text-right">مغلق</span>}
                        </div>
                        <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#dee5ff] mb-2">{node.title}</h3>
                        <p className="text-sm text-[#a3aac4] font-['Manrope'] mb-4 line-clamp-2 h-10">{node.description}</p>
                        <div className={`flex items-center gap-2 text-xs font-['Inter'] ${node.uiStatus === "locked" || !isEnrolled ? "text-[#40485d]" : "text-[#69daff]"}`}>
                          <span className="material-icons-round text-sm">stars</span>
                          <span>{node.xp_reward} XP مكافأة</span>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Node icon circle */}
                  <div className="relative z-10">
                    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-500 shadow-2xl ${
                      node.uiStatus === "completed" 
                        ? "bg-[#4ade80] text-white rotate-12" 
                        : node.uiStatus === "active" 
                        ? "bg-gradient-to-br from-[#69daff] to-[#00cffc] text-[#004a5d] scale-110 shadow-[0_0_40px_rgba(105,218,255,0.4)]" 
                        : "bg-[#192540] text-[#40485d] border border-[#40485d]/20"
                    }`}>
                      {node.uiStatus === "completed" ? (
                        <span className="material-icons-round text-3xl">done_all</span>
                      ) : node.uiStatus === "active" ? (
                        <span className="material-icons-round text-3xl animate-bounce">rocket_launch</span>
                      ) : (
                        <span className="material-icons-round text-3xl">lock</span>
                      )}
                    </div>
                  </div>

                  {/* Spacer for offset layout */}
                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
  );
}