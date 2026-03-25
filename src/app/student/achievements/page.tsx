
export const metadata = {
  title: "الأوسمة والإنجازات - TechStep",
};

const badges = [
  { id: 1, icon: "code", label: "محارب الكود", desc: "إتمام 50 تحدي برمجي", category: "مسارات", earned: true, color: "from-[#69daff] to-[#00cffc]" },
  { id: 2, icon: "hub", label: "خبير غيت", desc: "إتقان عمليات الدمج والتعارض", category: "مسارات", earned: true, color: "from-[#a68cff] to-[#7c4dff]" },
  { id: 3, icon: "storage", label: "سيد البيانات", desc: "إتمام مسار قواعد البيانات", category: "مسارات", earned: false, lockNote: "يتطلب إكمال جميع دروس SQL وNoSQL بتقدير ممتاز.", color: "from-[#69daff] to-[#a68cff]" },
  { id: 4, icon: "security", label: "حارس الأنظمة", desc: "إتمام مسار الأمن السيبراني", category: "مسارات", earned: false, lockNote: "أكمل 10 مختبرات عملية في حماية الشبكات لفتح هذا الوسام.", color: "from-[#ff716c] to-[#ef4444]" },
  { id: 5, icon: "palette", label: "نينجا الواجهات", desc: "بناء 10 مشاريع UI كاملة", category: "تحديات", earned: true, color: "from-[#fbbf24] to-[#f59e0b]" },
  { id: 6, icon: "speed", label: "المبرمج السريع", desc: "حل 5 تحديات في أقل من 5 دقائق", category: "تحديات", earned: true, color: "from-[#4ade80] to-[#22c55e]" },
  { id: 7, icon: "smart_toy", label: "مطوّر الذكاء", desc: "دمج نموذج AI في تطبيق ويب", category: "تحديات", earned: false, lockNote: "قم بإنهاء مشروع «المساعد الشخصي» لفتح هذا الإنجاز.", color: "from-[#a68cff] to-[#7c4dff]" },
  { id: 8, icon: "cloud_upload", label: "مهندس السحاب", desc: "رفع 5 تطبيقات على السحابة", category: "تحديات", earned: false, lockNote: "ارفع مشروعك القادم على AWS أو Vercel.", color: "from-[#69daff] to-[#00cffc]" },
  { id: 9, icon: "people", label: "الزميل المعاون", desc: "مساعدة 20 طالب في المنتدى", category: "تفاعل", earned: true, color: "from-[#fbbf24] to-[#f59e0b]" },
  { id: 10, icon: "edit_note", label: "المدوّن التقني", desc: "كتابة 5 مقالات تقنية", category: "تفاعل", earned: false, lockNote: "شارك معرفتك! اكتب مقالات في مجتمعنا التقني.", color: "from-[#4ade80] to-[#22c55e]" },
];

const categories = ["الكل", "مسارات", "تحديات", "تفاعل"];

export default function AchievementsPage() {
  const earnedCount = badges.filter((b) => b.earned).length;

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4">
          <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">الأوسمة والإنجازات</h1>
          <p className="text-sm text-[#a3aac4] font-['Manrope']">استمر في التطوير لفتح أوسمة جديدة</p>
        </header>

        <div className="p-8 space-y-8">
          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#0f1930] rounded-2xl p-6 text-center col-span-1">
              <div className="font-['Space_Grotesk'] text-4xl font-bold gradient-text mb-1">{earnedCount}</div>
              <div className="text-sm text-[#a3aac4] font-['Manrope']">وسام مكتسب</div>
            </div>
            <div className="bg-[#0f1930] rounded-2xl p-6 text-center col-span-1">
              <div className="font-['Space_Grotesk'] text-4xl font-bold text-[#a68cff] mb-1">2,450</div>
              <div className="text-sm text-[#a3aac4] font-['Manrope']">نقطة خبرة</div>
            </div>
            <div className="bg-[#0f1930] rounded-2xl p-6 text-center col-span-1">
              <div className="font-['Space_Grotesk'] text-4xl font-bold text-[#fbbf24] mb-1">Top 5%</div>
              <div className="text-sm text-[#a3aac4] font-['Manrope']">من المتعلمين</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-[#091328] p-1 rounded-xl w-fit">
            {categories.map((cat, i) => (
              <button key={cat} className={`px-4 py-2 rounded-lg text-sm font-['Inter'] transition-all ${i === 0 ? "bg-[#0f1930] text-[#69daff]" : "text-[#a3aac4] hover:text-[#dee5ff]"}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Badges Grid - Roads */}
          {["مسارات", "تحديات", "تفاعل"].map((category) => (
            <div key={category}>
              <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-4">أوسمة {category}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {badges.filter((b) => b.category === category).map((badge) => (
                  <div key={badge.id} className={`bg-[#0f1930] rounded-2xl p-5 transition-all hover:bg-[#141f38] ${!badge.earned ? "opacity-60" : ""}`}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center mb-4 ${badge.earned ? "shadow-[0_0_16px_rgba(105,218,255,0.3)]" : "filter grayscale"}`}>
                      <span className="material-icons-round text-2xl text-white">{badge.icon}</span>
                    </div>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-['Inter'] font-semibold text-[#dee5ff] text-sm">{badge.label}</h3>
                      {badge.earned ? (
                        <span className="material-icons-round text-sm text-[#69daff]">check_circle</span>
                      ) : (
                        <span className="material-icons-round text-sm text-[#6d758c]">lock</span>
                      )}
                    </div>
                    <p className="text-xs text-[#a3aac4] font-['Manrope'] leading-relaxed">{badge.desc}</p>
                    {!badge.earned && badge.lockNote && (
                      <p className="text-xs text-[#6d758c] font-['Manrope'] mt-2 leading-relaxed">{badge.lockNote}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Secret Badges CTA */}
          <div className="bg-gradient-to-l from-[#69daff]/10 to-[#7c4dff]/10 border border-[#69daff]/20 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#69daff] to-[#7c4dff] flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(105,218,255,0.3)]">
              <span className="material-icons-round text-2xl text-white">lock</span>
            </div>
            <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#dee5ff] mb-2">هل أنت مستعد للتحدي القادم؟</h3>
            <p className="text-sm text-[#a3aac4] font-['Inter'] max-w-md mx-auto mb-6">
              هناك العشرات من الأوسمة السرية والموسمية التي تظهر فقط خلال الفعاليات الكبرى. شارك الآن في «هاكاثون الخليج» لفتح أوسمة حصرية!
            </p>
            <button className="btn-primary">شارك في الهاكاثون</button>
          </div>
        </div>
      </main>
  );
}