import Link from "next/link";
import { getStudentDashboardData, getAvailableRoadmaps } from "./actions";
import EnrollButton from "./EnrollButton";

export const metadata = {
  title: "الرئيسية | TechStep",
};

export default async function StudentHomePage() {
  const data = await getStudentDashboardData();
  const availableRoadmaps = await getAvailableRoadmaps();

  if (!data) return <div>يرجى تسجيل الدخول...</div>;

  const { profile, activeRoadmap, progress, recentRequests } = data;
  const progressPct = progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;

  return (
    <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#141f38] border border-[#40485d]/30 flex items-center justify-center overflow-hidden">
              {(profile as any).avatar_url ? (
                <img src={(profile as any).avatar_url} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <span className="font-['Space_Grotesk'] text-xl font-bold gradient-text">{profile.name.charAt(0)}</span>
              )}
            </div>
            <div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">مرحباً {profile.name} 👋</h1>
              <p className="text-sm text-[#a3aac4] font-['Manrope']">لنبنِ شيئاً رائعاً اليوم.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-[#0f1930] px-4 py-2 rounded-xl border border-[#40485d]/30 flex items-center gap-2 hover:border-[#fbbf24]/50 transition-colors">
              <span className="material-icons-round text-sm text-[#fbbf24]">stars</span>
              <span className="font-['Space_Grotesk'] font-bold text-[#dee5ff]">{(profile.xp || 0).toLocaleString()} XP</span>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {activeRoadmap ? (
             <div className="bg-[#0f1930] rounded-2xl p-6 relative overflow-hidden border border-[#40485d]/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#69daff]/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="chip text-[#69daff] bg-[#69daff]/10 mb-4 inline-block font-['Manrope']">مسارك الحالي</div>
                  <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#dee5ff] mb-3">{activeRoadmap.title}</h2>
                  <p className="text-sm text-[#a3aac4] font-['Inter'] mb-6 leading-relaxed">
                    {activeRoadmap.description || "استمر في رحلتك التعليمية لإتقان المهارات المطلوبة."}
                  </p>
                  <Link href={`/student/roadmap?id=${activeRoadmap.id}`}>
                    <button className="btn-primary flex items-center gap-2">
                      متابعة التعلم
                      <span className="material-icons-round text-lg">arrow_back</span>
                    </button>
                  </Link>
                </div>

                 <div className="bg-[#141f38] p-5 rounded-xl border border-[#40485d]/30">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <div className="font-['Space_Grotesk'] text-3xl font-bold gradient-text">{progressPct}%</div>
                      <div className="text-xs text-[#a3aac4] font-['Manrope']">مكتمل من المسار</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-['Space_Grotesk'] font-bold text-[#dee5ff]">{progress.completed} / {progress.total}</div>
                      <div className="text-xs text-[#a3aac4] font-['Manrope']">عقدة مكتملة</div>
                    </div>
                  </div>
                  <div className="progress-track h-2 mb-2">
                    <div className="progress-bar h-2" style={{ width: `${progressPct}%` }}></div>
                  </div>
                  <div className="flex justify-between text-xs font-['Manrope'] text-[#6d758c]">
                    <span>البداية</span>
                    <span>الاحتراف</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
             <div className="bg-[#0f1930] rounded-2xl p-8 text-center border border-[#40485d]/20 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#69daff] via-[#a68cff] to-[#4ade80]"></div>
               <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff] mb-4">أنت لم تنضم لأي مسار بعد!</h2>
               <p className="text-sm text-[#a3aac4] font-['Inter'] mb-8 max-w-md mx-auto">
                 اختر مساراً من المسارات المتاحة أدناه للبدء في رحلتك التعليمية واكتساب الخبرة.
               </p>
               <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {availableRoadmaps.slice(0, 3).map((rm) => (
                   <div key={rm.id} className="bg-[#141f38] rounded-2xl p-6 border border-[#40485d]/20 text-right hover:border-[#69daff]/40 transition-all group">
                     <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${rm.color_gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                       <span className="material-icons-round text-white">{rm.icon}</span>
                     </div>
                     <h3 className="font-['Inter'] font-bold text-[#dee5ff] mb-2">{rm.title}</h3>
                     <p className="text-xs text-[#a3aac4] line-clamp-2 h-8">{rm.description}</p>
                     <EnrollButton roadmapId={rm.id} />
                   </div>
                 ))}
               </div>
            </div>
          )}

          {/* Details Row */}
          <div className="grid md:grid-cols-3 gap-6">
             <div className="card p-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">تحديات للمراجعة</h3>
                <span className="material-icons-round text-[#a68cff] bg-[#a68cff]/10 p-2 rounded-lg">code</span>
              </div>
              <div className="space-y-4">
                {recentRequests.length === 0 ? (
                  <p className="text-xs text-[#6d758c] font-['Manrope']">لا توجد طلبات سابقة.</p>
                ) : recentRequests.map((req) => (
                  <div key={req.id} className="flex justify-between items-center border-b border-[#40485d]/20 pb-4 last:border-0 last:pb-0">
                    <div>
                       <div className="text-sm font-['Inter'] text-[#dee5ff] mb-1">{req.steps?.title || "تحدي غير معروف"}</div>
                      <div className="text-xs text-[#6d758c] font-['Manrope']">
                        {new Date(req.submitted_at || Date.now()).toLocaleDateString("ar-SA")}
                      </div>
                    </div>
                    <span className={`chip text-xs ${
                      req.status === "pending" ? "text-[#fbbf24] bg-[#fbbf24]/10" : 
                      req.status === "approved" ? "text-[#4ade80] bg-[#4ade80]/10" : 
                      "text-[#ff716c] bg-[#ff716c]/10"
                    }`}>
                      {req.status === "pending" ? "قيد المراجعة" : req.status === "approved" ? "مكتمل" : "يحتاج تعديل"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

             <div className="card p-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">الأوسمة</h3>
                <Link href="/student/achievements">
                  <span className="text-xs text-[#69daff] cursor-pointer hover:underline font-['Inter']">كل الأوسمة</span>
                </Link>
              </div>
              <div className="flex justify-around items-center min-h-[80px]">
                {data.badges.length === 0 ? (
                  <p className="text-xs text-[#6d758c] font-['Manrope']">لا توجد أوسمة حالياً.</p>
                ) : data.badges.map((badge: any) => (
                  <div key={badge.id} className="text-center group cursor-pointer relative" title={badge.description}>
                    <div className={`w-14 h-14 rounded-full mx-auto mb-2 flex items-center justify-center transition-transform group-hover:-translate-y-1 ${
                      !badge.isEarned 
                        ? "bg-[#141f38] border border-[#40485d] opacity-40" 
                        : "bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] shadow-[0_0_12px_rgba(251,191,36,0.3)]"
                    }`}>
                      <span className={`material-icons-round ${!badge.isEarned ? "text-[#6d758c]" : "text-white"}`}>
                        {!badge.isEarned ? "lock" : (badge.icon || "stars")}
                      </span>
                    </div>
                    <div className={`text-[10px] font-['Manrope'] ${badge.isEarned ? "text-[#dee5ff]" : "text-[#6d758c]"}`}>
                      {badge.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

             <div className="card p-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">المتصدرون</h3>
                <span className="material-icons-round text-[#4ade80] bg-[#4ade80]/10 p-2 rounded-lg">leaderboard</span>
              </div>
              <div className="space-y-3">
                {data.leaderboard.length === 0 ? (
                  <p className="text-xs text-[#6d758c] font-['Manrope'] text-center py-4">لا يوجد متصدرون حالياً.</p>
                ) : data.leaderboard.map((user: any, idx: number) => {
                  const isCurrentUser = user.id === profile.id;
                  return (
                    <div key={user.id} className={`flex items-center justify-between p-2 rounded-lg ${isCurrentUser ? "bg-[#69daff]/10 border border-[#69daff]/20" : ""}`}>
                      <div className="flex items-center gap-3">
                        <span className={`font-['Space_Grotesk'] font-bold text-sm ${idx === 0 ? "text-[#fbbf24]" : idx === 1 ? "text-[#c5d2da]" : idx === 2 ? "text-[#d6a262]" : "text-[#a3aac4]"}`}>#{idx + 1}</span>
                        <span className={`text-sm font-['Inter'] ${isCurrentUser ? "text-[#69daff] font-semibold" : "text-[#dee5ff]"}`}>{user.name}</span>
                      </div>
                      <span className="text-xs font-['Space_Grotesk'] text-[#a3aac4]">{(user.xp || 0).toLocaleString()} XP</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}