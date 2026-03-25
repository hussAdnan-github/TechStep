import { getAchievementsData } from "../actions";
import { notFound } from "next/navigation";

export const metadata = {
  title: "الأوسمة والإنجازات - TechStep",
};

const categoryColors: Record<string, string> = {
  'XP': 'from-[#69daff] to-[#00cffc]',
  'Milestone': 'from-[#fbbf24] to-[#f59e0b]',
  'Social': 'from-[#a68cff] to-[#7c4dff]',
};

const defaultColor = 'from-[#6d758c] to-[#40485d]';

export default async function AchievementsPage() {
  const data = await getAchievementsData();
  if (!data) return notFound();

  const { badges, stats } = data;
  const categories = ["الكل", ...Array.from(new Set(badges.map(b => b.category || "عام")))].filter(Boolean);

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4">
          <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">الأوسمة والإنجازات</h1>
          <p className="text-sm text-[#a3aac4] font-['Manrope']">استمر في التطوير لفتح أوسمة جديدة</p>
        </header>

        <div className="p-8 space-y-8">
          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#0f1930] rounded-2xl p-6 text-center col-span-1 border border-[#40485d]/20">
              <div className="font-['Space_Grotesk'] text-4xl font-bold gradient-text mb-1">{stats.earnedCount}</div>
              <div className="text-sm text-[#a3aac4] font-['Manrope']">وسام مكتسب</div>
            </div>
            <div className="bg-[#0f1930] rounded-2xl p-6 text-center col-span-1 border border-[#40485d]/20">
              <div className="font-['Space_Grotesk'] text-4xl font-bold text-[#a68cff] mb-1">{stats.xp.toLocaleString()}</div>
              <div className="text-sm text-[#a3aac4] font-['Manrope']">نقطة خبرة</div>
            </div>
            <div className="bg-[#0f1930] rounded-2xl p-6 text-center col-span-1 border border-[#40485d]/20">
              <div className="font-['Space_Grotesk'] text-4xl font-bold text-[#fbbf24] mb-1">
                {Math.round((stats.earnedCount / (stats.totalCount || 1)) * 100)}%
              </div>
              <div className="text-sm text-[#a3aac4] font-['Manrope']">نسبة الإنجاز</div>
            </div>
          </div>

          {/* Tabs (Note: Filtering currently client-side or all shown for now as it's a server component) */}
          <div className="flex items-center gap-1 bg-[#091328] p-1 rounded-xl w-fit">
            {categories.map((cat, i) => (
              <button key={cat as string} className={`px-4 py-2 rounded-lg text-sm font-['Inter'] transition-all ${i === 0 ? "bg-[#0f1930] text-[#69daff]" : "text-[#a3aac4] hover:text-[#dee5ff]"}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Badges Grid */}
          <div className="space-y-12">
            {categories.filter(c => c !== "الكل").map((category) => {
              const categoryBadges = badges.filter(b => (b.category || "عام") === category);
              if (categoryBadges.length === 0) return null;

              return (
                <div key={category as string}>
                  <h2 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-4">أوسمة {category}</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {categoryBadges.map((badge) => (
                      <div key={badge.id} className={`bg-[#0f1930] rounded-2xl p-5 border border-[#40485d]/10 transition-all hover:bg-[#141f38] group ${!badge.earned ? "opacity-60 grayscale-[0.5]" : "shadow-lg shadow-[#69daff]/5"}`}>
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${categoryColors[badge.category || ''] || defaultColor} flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${badge.earned ? "shadow-[0_0_16px_rgba(105,218,255,0.3)]" : "filter grayscale"}`}>
                          <span className="material-icons-round text-3xl text-white">{badge.icon || 'military_tech'}</span>
                        </div>
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-['Inter'] font-semibold text-[#dee5ff] text-sm">{badge.title}</h3>
                          {badge.earned ? (
                            <span className="material-icons-round text-sm text-[#4ade80]">check_circle</span>
                          ) : (
                            <span className="material-icons-round text-sm text-[#6d758c]">lock</span>
                          )}
                        </div>
                        <p className="text-xs text-[#a3aac4] font-['Manrope'] leading-relaxed line-clamp-2 h-8">{badge.description}</p>
                        {!badge.earned && (
                          <div className="mt-4 pt-3 border-t border-[#40485d]/10">
                            <p className="text-[10px] text-[#6d758c] font-['Manrope'] italic">مغلق - أكمل المتطلبات لفتح هذا الوسام</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Secret Badges CTA */}
          <div className="bg-gradient-to-l from-[#69daff]/10 to-[#7c4dff]/10 border border-[#69daff]/20 rounded-2xl p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#69daff]/5 blur-3xl rounded-full"></div>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#69daff] to-[#7c4dff] flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(105,218,255,0.3)]">
              <span className="material-icons-round text-2xl text-white">auto_awesome</span>
            </div>
            <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#dee5ff] mb-2">المسابقات الموسمية</h3>
            <p className="text-sm text-[#a3aac4] font-['Inter'] max-w-md mx-auto mb-6">
              ترقب الأوسمة الحصرية خلال الفعاليات والهاكاثونات القادمة. شارك بنشاط لتكون من النخبة!
            </p>
            <button className="btn-primary px-8">استكشف المسابقات</button>
          </div>
        </div>
      </main>
  );
}