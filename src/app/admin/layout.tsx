import Sidebar from "@/components/Sidebar";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const role = user.user_metadata?.role || "student";
  const userName = user.user_metadata?.full_name || user.email?.split("@")[0] || "مدير";
  const avatarUrl = user.user_metadata?.avatar_url;

  // Enforce admin role
  if (role !== "admin") {
    redirect("/student");
  }

  return (
    <div className="flex min-h-screen bg-[#060e20]">
      <Sidebar 
        role="admin" 
        userName={userName} 
        userRole="مدير النظام" 
        avatarUrl={avatarUrl}
      />
      {children}
    </div>
  );
}
