import { getProfileData } from "../actions";
import { notFound } from "next/navigation";
import ProfileForm from "./ProfileForm";
import Image from "next/image";

export const metadata = {
  title: "الملف الشخصي - TechStep",
};

export default async function ProfilePage() {
  const data = await getProfileData();
  if (!data) return notFound();

  const { profile, email, badges, stats } = data;

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4">
          <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">الملف الشخصي</h1>
          <p className="text-sm text-[#a3aac4] font-['Manrope']">إدارة معلوماتك الشخصية وإنجازاتك</p>
        </header>

        <div className="p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Profile Hero */}
            <div className="bg-[#0f1930] rounded-2xl p-8 border border-[#40485d]/20 shadow-xl overflow-hidden relative">
              {/* Background ambient light */}
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#69daff]/10 rounded-full blur-[100px]"></div>
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#69daff] via-[#4ade80] to-[#a68cff] p-1 shadow-2xl transition-transform duration-500 group-hover:rotate-6">
                    <div className="w-full h-full rounded-[20px] bg-[#0f1930] flex items-center justify-center overflow-hidden">
                      {(profile as any).avatar_url ? (
                        <Image src={(profile as any).avatar_url} alt={profile.name} width={128} height={128} className="object-cover" />
                      ) : (
                        <span className="font-['Space_Grotesk'] text-5xl font-bold gradient-text">{profile.name.charAt(0)}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 text-center md:text-right">
                  <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#dee5ff] mb-1">{profile.name}</h2>
                  <p className="text-[#69daff] font-['Space_Grotesk'] font-bold text-lg">{(profile as any).major || "مستكشف المسارات"}</p>
                  <p className="text-[#a3aac4] font-['Manrope'] text-sm mt-3 max-w-md md:ml-0 md:mr-auto">
                    {(profile as any).bio || "لم يقم هذا المستخدم بإضافة نبذة شخصية بعد."}
                  </p>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-[#40485d]/20">
                {[
                  { label: "نقاط الخبرة", value: stats.xp.toLocaleString(), icon: "stars", color: "text-[#fbbf24]" },
                  { label: "الأوسمة", value: stats.badgesCount, icon: "military_tech", color: "text-[#69daff]" },
                  { label: "الخطوات المكتملة", value: stats.completedSteps, icon: "verified", color: "text-[#4ade80]" },
                  { label: "أيام النشاط", value: stats.daysActive, icon: "event_available", color: "text-[#ff6b6b]" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4 rounded-xl bg-[#141f38]/50 border border-[#40485d]/10 hover:border-[#69daff]/30 transition-all duration-300">
                    <span className={`material-icons-round text-xl ${stat.color} mb-1 block`}>{stat.icon}</span>
                    <div className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">{stat.value}</div>
                    <div className="text-xs text-[#a3aac4] font-['Manrope'] mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges Section */}
            {badges.length > 0 && (
              <div className="bg-[#0f1930] rounded-2xl p-6 border border-[#40485d]/20 shadow-lg">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#dee5ff] mb-6">أوسمتي المستحقة</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {badges.map((badge, idx) => (
                    <div key={idx} className="flex flex-col items-center group">
                      <div className="w-16 h-16 rounded-2xl bg-[#141f38] border border-[#40485d]/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300 group-hover:border-[#fbbf24]/50 shadow-lg relative">
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-[#fbbf24]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="material-icons-round text-3xl text-[#fbbf24]">{badge?.icon || 'workspace_premium'}</span>
                      </div>
                      <span className="text-[10px] text-center font-['Manrope'] text-[#dee5ff] font-bold truncate w-full">{badge?.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Edit Form */}
            <ProfileForm 
              initialData={{
                name: profile.name,
                major: (profile as any).major || '',
                bio: (profile as any).bio || '',
                email: email || '',
                avatar_url: (profile as any).avatar_url || ''
              }} 
            />
          </div>
        </div>
      </main>
  );
}