import { getRoadmaps } from "../roadmaps/actions";
import { getSteps, getStep } from "./actions";
import ContentForm from "./ContentForm";
import StepsList from "./StepsList";

export const metadata = {
  title: "إضافة وتعديل المحتوى - TechStep",
};

export default async function AdminContentPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ roadmapId?: string, id?: string }> 
}) {
  const roadmaps = await getRoadmaps();
  const steps = await getSteps();
  const resolvedParams = await searchParams;
  
  let initialData = null;
  if (resolvedParams.id) {
    initialData = await getStep(resolvedParams.id);
  }

  return (
    <main className="flex-1 overflow-y-auto">
      <header className="sticky top-0 z-10 bg-[#060e20]/80 backdrop-blur-md border-b border-[#40485d]/20 px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#dee5ff]">
            {initialData ? 'تعديل خطوة تعليمية' : 'إضافة خطوة تعليمية'}
          </h1>
          <p className="text-sm text-[#a3aac4] font-['Manrope']">قم بتعبئة تفاصيل الوحدة التعليمية أو التحدي، واربطه بالمسار المناسب.</p>
        </div>
      </header>

      <div className="p-8">
        <ContentForm 
          roadmaps={roadmaps} 
          defaultRoadmapId={resolvedParams.roadmapId} 
          initialData={initialData}
        />
        <StepsList steps={steps} />
      </div>
    </main>
  );
}