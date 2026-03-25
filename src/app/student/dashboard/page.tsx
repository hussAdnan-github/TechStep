import Link from "next/link";

export const metadata = {
  title: "لوحة تحكم الطالب - TechStep",
};

export default function DashboardPage() {
  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4">
          <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">لوحة تحكم الطالب</h1>
          <p className="text-sm text-[#a3aac4] font-['Manrope']">نظرة عامة على تقدمك</p>
        </header>
        <div className="p-8 space-y-8">
          {/* Overview cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "school", label: "المسارات المُسجّلة", value: "3", color: "from-[#69daff] to-[#00cffc]" },
              { icon: "task_alt", label: "الخطوات المكتملة", value: "38", color: "from-[#a68cff] to-[#7c4dff]" },
              { icon: "emoji_events", label: "الأوسمة المكتسبة", value: "12", color: "from-[#fbbf24] to-[#f59e0b]" },
              { icon: "trending_up", label: "نقاط الخبرة", value: "2,450", color: "from-[#4ade80] to-[#22c55e]" },
            ].map((card) => (
              <div key={card.label} className="bg-[#0f1930] rounded-2xl p-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                  <span className="material-icons-round text-2xl text-white">{card.icon}</span>
                </div>
                <div className="font-['Space_Grotesk'] text-3xl font-bold text-[#dee5ff]">{card.value}</div>
                <div className="text-sm text-[#a3aac4] font-['Manrope'] mt-1">{card.label}</div>
              </div>
            ))}
          </div>

          {/* Active paths */}
          <div className="bg-[#0f1930] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff]">المسارات النشطة</h2>
              <Link href="/roadmap">
                <span className="text-sm text-[#69daff] font-['Inter'] hover:underline cursor-pointer">عرض الكل</span>
              </Link>
            </div>
            <div className="space-y-4">
              {[
                { name: "تطوير الويب الشامل", progress: 65, steps: "38/58", icon: "web", color: "from-[#69daff] to-[#00cffc]" },
                { name: "هندسة الشبكات", progress: 30, steps: "12/40", icon: "hub", color: "from-[#a68cff] to-[#7c4dff]" },
                { name: "أمن المعلومات", progress: 10, steps: "4/35", icon: "security", color: "from-[#ff716c] to-[#ef4444]" },
              ].map((path) => (
                <div key={path.name} className="bg-[#141f38] rounded-xl p-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="material-icons-round text-xl text-white">{path.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-['Inter'] font-semibold text-[#dee5ff]">{path.name}</div>
                      <div className="text-xs text-[#a3aac4] font-['Manrope'] mt-0.5">{path.steps} خطوة</div>
                    </div>
                    <div className="font-['Space_Grotesk'] text-xl font-bold text-[#69daff]">{path.progress}%</div>
                  </div>
                  <div className="progress-track h-2">
                    <div className="progress-bar h-2" style={{ width: `${path.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity + Next Steps */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-[#0f1930] rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff] mb-5">آخر النشاطات</h3>
              <div className="space-y-4">
                {[
                  { action: "أكملت تحدي JavaScript", time: "منذ ساعتين", icon: "check_circle", color: "text-[#4ade80]" },
                  { action: "حصلت على وسام 'محارب الكود'", time: "منذ 4 ساعات", icon: "military_tech", color: "text-[#fbbf24]" },
                  { action: "قرأت مقالة React Hooks", time: "أمس", icon: "article", color: "text-[#69daff]" },
                  { action: "أكملت درس CSS Grid", time: "أمس", icon: "check_circle", color: "text-[#4ade80]" },
                ].map((act, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className={`material-icons-round text-xl ${act.color}`}>{act.icon}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-[#dee5ff] font-['Inter']">{act.action}</div>
                      <div className="text-xs text-[#6d758c] font-['Manrope']">{act.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0f1930] rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#dee5ff] mb-5">الخطوات القادمة</h3>
              <div className="space-y-3">
                {[
                  { name: "تحدي: React State Management", xp: 200, type: "challenge" },
                  { name: "درس: APIs وFetch", xp: 150, type: "lesson" },
                  { name: "مشروع: تطبيق Todo List", xp: 300, type: "project" },
                ].map((step, i) => (
                  <Link href="/challenge" key={i}>
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#141f38] transition-colors cursor-pointer">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${step.type === "challenge" ? "bg-[#69daff]/10" : step.type === "lesson" ? "bg-[#a68cff]/10" : "bg-[#fbbf24]/10"}`}>
                        <span className={`material-icons-round text-lg ${step.type === "challenge" ? "text-[#69daff]" : step.type === "lesson" ? "text-[#a68cff]" : "text-[#fbbf24]"}`}>
                          {step.type === "challenge" ? "code" : step.type === "lesson" ? "menu_book" : "build"}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#dee5ff] font-['Inter'] truncate">{step.name}</div>
                        <div className="text-xs text-[#a3aac4] font-['Manrope']">+{step.xp} XP</div>
                      </div>
                      <span className="material-icons-round text-[#6d758c] text-lg">chevron_left</span>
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