import { getBadges, getBadge } from "./actions";
import BadgeForm from "./BadgeForm";
import BadgeList from "./BadgeList";

export const metadata = {
  title: "إدارة الأوسمة - TechStep",
};

export default async function AdminBadgesPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ id?: string }> 
}) {
  const badges = await getBadges();
  const resolvedParams = await searchParams;
  
  let initialData = null;
  if (resolvedParams.id) {
    initialData = await getBadge(resolvedParams.id);
  }

  return (
    <main className="flex-1 overflow-y-auto">
      <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">
            {initialData ? 'تعديل وسام' : 'إدارة الأوسمة'}
          </h1>
          <p className="text-sm text-[#a3aac4] font-['Manrope']">قم بإضافة وتعديل الأوسمة المتاحة للطلاب على المنصة.</p>
        </div>
      </header>

      <div className="p-8">
        <BadgeForm initialData={initialData} />
        <BadgeList badges={badges} />
      </div>
    </main>
  );
}
