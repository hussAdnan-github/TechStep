import Link from "next/link";
import { getRoadmaps } from "./actions";
import { AddRoadmapModal, RoadmapActions } from "./components";

export const metadata = {
  title: "إدارة المسارات - TechStep",
};

export default async function AdminRoadmapsPage() {
  const roadmaps = await getRoadmaps();

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">إدارة المسارات</h1>
            <p className="text-sm text-[#a3aac4] font-['Manrope']">إنشاء وتعديل مسارات التعلم</p>
          </div>
          <AddRoadmapModal />
        </header>

        <div className="p-8 space-y-6">
          {/* Search and filter */}
          <div className="flex gap-4">
            <div className="relative flex-1">
              <span className="material-icons-round absolute right-3 top-1/2 -translate-y-1/2 text-[#6d758c] text-lg">search</span>
              <input type="text" placeholder="ابحث عن مسار..." className="input-field pr-10" />
            </div>
            <select className="input-field w-40">
              <option>الكل</option>
              <option>نشط</option>
              <option>مسودة</option>
            </select>
          </div>

          {/* Roadmaps Table */}
          <div className="bg-[#0f1930] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-5 gap-4 px-6 py-4 border-b border-[#40485d]/20">
              {["المسار", "الحالة", "تاريخ الإنشاء", "إجراءات"].map((h) => (
                <div key={h} className={`text-xs font-['Manrope'] text-[#a3aac4] font-semibold uppercase tracking-wide ${h === "المسار" ? "col-span-2" : ""}`}>{h}</div>
              ))}
            </div>
            {roadmaps.length === 0 ? (
              <div className="p-8 text-center text-[#a3aac4] font-['Manrope']">لا يوجد مسارات حالياً، قم بإنشاء أول مسار.</div>
            ) : roadmaps.map((rm) => (
              <div key={rm.id} className="grid grid-cols-5 gap-4 items-center px-6 py-5 border-b border-[#40485d]/10 hover:bg-[#141f38] transition-colors">
                {/* Name */}
                <div className="flex items-center gap-3 col-span-2">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${rm.color_gradient} flex items-center justify-center flex-shrink-0`}>
                    <span className="material-icons-round text-lg text-white">{rm.icon}</span>
                  </div>
                  <div>
                    <div className="text-sm font-['Inter'] font-medium text-[#dee5ff] mb-1">{rm.title}</div>
                    <div className="text-xs text-[#a3aac4] truncate max-w-[200px]">{rm.description}</div>
                  </div>
                </div>
                {/* Status */}
                <div>
                  <span className={`chip text-xs ${rm.status === "active" ? "text-[#4ade80] bg-[#4ade80]/10" : "text-[#fbbf24] bg-[#fbbf24]/10"}`}>
                    {rm.status === "active" ? "نشط" : "مسودة"}
                  </span>
                </div>
                {/* Date */}
                <div className="text-xs text-[#6d758c] font-['Manrope']">
                  {new Date(rm.created_at || Date.now()).toLocaleDateString("ar-SA")}
                </div>
                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Link href={`/admin/content?roadmapId=${rm.id}`}>
                    <button className="p-2 rounded-xl hover:bg-[#192540] transition-colors" title="إدارة الدروس">
                      <span className="material-icons-round text-lg text-[#69daff]">edit</span>
                    </button>
                  </Link>
                  <RoadmapActions id={rm.id} currentStatus={rm.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
  );
}