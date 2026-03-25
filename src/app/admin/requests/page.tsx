import RequestActions from "./RequestActions";
import { getReviewRequests } from "./actions";

export const metadata = {
  title: "مراجعة طلبات الطلاب - TechStep",
};

export default async function AdminRequestsPage() {
  const requests = await getReviewRequests();
  
  const counts = {
    all: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  return (
    <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">مراجعة طلبات الطلاب</h1>
            <p className="text-sm text-[#a3aac4] font-['Manrope']">{counts.pending} طلب بانتظار المراجعة</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-secondary text-sm">تصفية</button>
          </div>
        </header>

        <div className="p-8 space-y-6">
          {/* Filter tabs */}
          <div className="flex items-center gap-1 bg-[#091328] p-1 rounded-xl w-fit overflow-x-auto">
            {[
              { label: "الكل", count: counts.all, filter: "all" }, 
              { label: "بانتظار المراجعة", count: counts.pending, filter: "pending" }, 
              { label: "موافق عليها", count: counts.approved, filter: "approved" }, 
              { label: "مرفوضة", count: counts.rejected, filter: "rejected" }
            ].map((tab, i) => (
              <button key={tab.label} className={`px-4 py-2 rounded-lg text-sm font-['Inter'] transition-all flex items-center min-w-max gap-2 ${i === 0 ? "bg-[#0f1930] text-[#69daff]" : "text-[#a3aac4] hover:text-[#dee5ff]"}`}>
                {tab.label}
                <span className={`text-xs font-['Space_Grotesk'] font-bold px-2 py-0.5 rounded-full ${i === 0 ? "bg-[#69daff]/20 text-[#69daff]" : "bg-[#192540] text-[#6d758c]"}`}>{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Requests list */}
          <div className="space-y-3">
            {requests.length === 0 ? (
              <div className="p-12 text-center text-[#a3aac4] font-['Manrope']">لا يوجد أي طلبات مراجعة حالياً.</div>
            ) : requests.map((req) => {
              // Extract relations safely since we don't have types strictly defined yet
              const stepTitle = (req as any).steps?.title || "تحدي غير معروف";
              const roadmapTitle = (req as any).steps?.roadmaps?.title || "مسار غير محدد";

              return (
                <div key={req.id} className="bg-[#0f1930] rounded-2xl p-5 hover:bg-[#141f38] transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#69daff] to-[#00cffc] flex items-center justify-center flex-shrink-0">
                        <span className="font-['Space_Grotesk'] font-bold text-[#004a5d] px-2 py-1 text-xs">{(req.user_id || 'ط').substring(0, 3)}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-['Inter'] font-semibold text-[#dee5ff]">طالب ({req.user_id.substring(0, 5)}...)</h3>
                          <span className={`chip text-xs ${req.status === "pending" ? "text-[#fbbf24] bg-[#fbbf24]/10" : req.status === "approved" ? "text-[#4ade80] bg-[#4ade80]/10" : "text-[#ff716c] bg-[#ff716c]/10"}`}>
                            {req.status === "pending" ? "بانتظار المراجعة" : req.status === "approved" ? "موافق عليه" : "مرفوض"}
                          </span>
                        </div>
                        <p className="text-sm text-[#a3aac4] font-['Manrope']">
                          <span className="text-[#69daff]">{stepTitle}</span>
                          <span className="mx-2 text-[#40485d]">•</span>
                          {roadmapTitle}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-[#6d758c] font-['Manrope']">
                          <span className="flex items-center gap-1">
                            <span className="material-icons-round text-sm">schedule</span>
                            {new Date(req.submitted_at || Date.now()).toLocaleDateString("ar-SA")}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="material-icons-round text-sm">link</span>
                            <a href={req.submission_url || "#"} target="_blank" rel="noreferrer" className="text-[#69daff] hover:underline">عرض الرابط</a>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <RequestActions id={req.id} status={req.status} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#a3aac4] font-['Manrope']">عرض الكل</p>
            <div className="flex gap-2">
              <button className="btn-secondary text-sm px-4 py-2" disabled>السابق</button>
              <button className="btn-primary text-sm px-4 py-2" disabled>التالي</button>
            </div>
          </div>
        </div>
      </main>
  );
}