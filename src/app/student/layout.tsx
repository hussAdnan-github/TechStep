import Sidebar from "@/components/Sidebar";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const role = user.user_metadata?.role || "student";
  const userName = user.user_metadata?.full_name || user.email?.split("@")[0] || "طالب";
  const avatarUrl = user.user_metadata?.avatar_url;

  // Prevent admin from accessing student view (optional, but good practice)
  if (role === "admin") {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen bg-[#060e20]">
      <Sidebar 
        role="student" 
        userName={userName} 
        userRole="طالب - TechStep" 
        avatarUrl={avatarUrl}
      />
      {children}
    </div>
  );
}
