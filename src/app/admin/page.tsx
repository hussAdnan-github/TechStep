import Link from "next/link";
import { getDashboardStats, getRecentReviewRequests } from "./actions";

export const metadata = {
  title: "لوحة الإحصائيات - الإدارة | TechStep",
};

export default async function AdminPage() {
  const stats = await getDashboardStats();
  const recentRequests = await getRecentReviewRequests();

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">لوحة القيادة</h1>
            <p className="text-sm text-[#a3aac4] font-['Manrope']">نظرة عامة على أداء المنصة</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="chip cursor-pointer hover:bg-[#192540]">آخر 30 يوم</button>
            <button className="btn-primary text-sm">تصدير التقرير</button>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Hero Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { icon: "group", label: "إجمالي الطلاب", value: stats.students.toLocaleString(), color: "from-[#69daff] to-[#00cffc]" },
              { icon: "route", label: "مسارات نشطة", value: stats.activeRoadmaps.toLocaleString(), color: "from-[#a68cff] to-[#7c4dff]" },
              { icon: "menu_book", label: "إجمالي الدروس", value: stats.totalSteps.toLocaleString(), color: "from-[#ff716c] to-[#ff4d4d]" },
              { icon: "task_alt", label: "تحديات مكتملة", value: stats.completedChallenges.toLocaleString(), color: "from-[#4ade80] to-[#22c55e]" },
              { icon: "pending_actions", label: "طلبات المراجعة", value: stats.pendingRequests.toLocaleString(), color: "from-[#fbbf24] to-[#f59e0b]" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0f1930] rounded-2xl p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                  <span className="material-icons-round text-xl text-white">{stat.icon}</span>
                </div>
                <div className="font-['Space_Grotesk'] text-3xl font-bold text-[#dee5ff]">{stat.value}</div>
                <div className="text-xs text-[#a3aac4] font-['Manrope'] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Enrollment trend */}
            <div className="lg:col-span-2 bg-[#0f1930] rounded-2xl p-6">
              <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-6">التسجيلات الأسبوعية</h2>
              {/* Bar chart visualization */}
              <div className="flex items-end gap-3 h-48">
                {[45, 72, 58, 90, 83, 110, 95].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full rounded-t-lg transition-all hover:opacity-80"
                      style={{ height: `${(val / 110) * 100}%`, background: i === 5 ? "linear-gradient(180deg, #69daff, #00cffc)" : "#192540" }}
                    ></div>
                    <span className="text-xs text-[#6d758c] font-['Manrope']">{["أح", "إث", "ثل", "أر", "خم", "جم", "سب"][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Path Distribution */}
            <div className="bg-[#0f1930] rounded-2xl p-6">
              <h2 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff] mb-6">توزيع الطلاب على المسارات (تجريبي)</h2>
              <div className="space-y-4">
                {[
                  { name: "تطوير الويب", count: 2100, pct: 43, color: "bg-gradient-to-l from-[#69daff] to-[#00cffc]" },
                  { name: "هندسة الشبكات", count: 1200, pct: 25, color: "bg-gradient-to-l from-[#a68cff] to-[#7c4dff]" },
                  { name: "أمن المعلومات", count: 850, pct: 18, color: "bg-gradient-to-l from-[#fbbf24] to-[#f59e0b]" },
                  { name: "مسارات أخرى", count: 682, pct: 14, color: "bg-gradient-to-l from-[#4ade80] to-[#22c55e]" },
                ].map((path) => (
                  <div key={path.name}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-['Inter'] text-[#dee5ff]">{path.name}</span>
                      <span className="font-['Manrope'] text-[#a3aac4]">{path.count.toLocaleString()} طالب</span>
                    </div>
                    <div className="progress-track h-2">
                      <div className={`${path.color} h-2 rounded-full`} style={{ width: `${path.pct}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent activity + Quick actions */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-[#0f1930] rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff] mb-5">أحدث طلبات المراجعة</h3>
              <div className="space-y-4">
                {recentRequests.length === 0 ? (
                  <p className="text-sm font-['Inter'] text-[#a3aac4]">لا توجد طلبات مراجعة حالياً.</p>
                ) : recentRequests.map((req) => (
                  <div key={req.id} className="flex items-center gap-3">
                    <span className={`material-icons-round text-xl ${req.status === 'pending' ? 'text-[#fbbf24]' : req.status === 'approved' ? 'text-[#4ade80]' : 'text-[#ff716c]'}`}>
                      {req.status === 'pending' ? 'pending_actions' : req.status === 'approved' ? 'check_circle' : 'cancel'}
                    </span>
                    <div className="flex-1">
                      <div className="text-sm text-[#dee5ff] font-['Inter']">
                        {/* @ts-ignore - Supabase join type is complex */}
                        سلم طالب ({req.user_id?.substring(0,5)}...) تحدي: {req.steps?.title || 'غير معروف'}
                      </div>
                      <div className="text-xs text-[#6d758c] font-['Manrope'] mt-1">
                        {new Date(req.submitted_at || Date.now()).toLocaleDateString('ar-SA')} - {req.status === 'pending' ? 'بانتظار المراجعة' : req.status === 'approved' ? 'مقبول' : 'مرفوض'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0f1930] rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff] mb-5">إجراءات سريعة</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "إضافة درس جديد", icon: "add_circle", href: "/admin/content" },
                  { label: "مراجعة الطلبات", icon: "fact_check", href: "/admin/requests" },
                  { label: "إدارة المسارات", icon: "alt_route", href: "/admin/roadmaps" },
                  { label: "عرض التقارير", icon: "bar_chart", href: "/admin" },
                ].map((action) => (
                  <Link key={action.label} href={action.href}>
                    <div className="bg-[#141f38] rounded-xl p-4 hover:bg-[#192540] transition-all cursor-pointer group">
                      <span className="material-icons-round text-2xl text-[#69daff] mb-2 block group-hover:scale-110 transition-transform">{action.icon}</span>
                      <span className="text-sm text-[#dee5ff] font-['Inter']">{action.label}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}