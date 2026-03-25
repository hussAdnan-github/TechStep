"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/auth/actions";

interface NavItem {
  icon: string;
  label: string;
  href: string;
}

interface SidebarProps {
  role?: "student" | "admin";
  userName?: string;
  userRole?: string;
  avatarUrl?: string;
}

const studentNav: NavItem[] = [
  { icon: "home", label: "الرئيسية", href: "/student" },
  { icon: "map", label: "المسارات", href: "/student/roadmap" },
  { icon: "person", label: "الملف الشخصي", href: "/student/profile" },
  { icon: "military_tech", label: "الأوسمة", href: "/student/achievements" },
];

const adminNav: NavItem[] = [
  { icon: "dashboard", label: "لوحة القيادة", href: "/admin" },
  { icon: "alt_route", label: "إدارة المسارات", href: "/admin/roadmaps" },
  { icon: "terminal", label: "إدارة المحتوى", href: "/admin/content" },
  { icon: "description", label: "طلبات الطلاب", href: "/admin/requests" },
  { icon: "workspace_premium", label: "إدارة الأوسمة", href: "/admin/badges" },
  { icon: "settings", label: "الإعدادات", href: "/admin/settings" },
];

export default function Sidebar({ 
  role = "student", 
  userName = "أحمد محمد", 
  userRole = "طالب هندسة برمجيات",
  avatarUrl
}: SidebarProps) {
  const pathname = usePathname();
  const navItems = role === "admin" ? adminNav : studentNav;

  return (
    <aside className="w-64 h-screen bg-[#091328] flex flex-col py-6 px-4 sticky top-0 flex-shrink-0">
      {/* Logo */}
      <Link href="/">
        <div className="mb-8 px-2 cursor-pointer">
          <h1 className="font-['Space_Grotesk'] text-2xl font-bold gradient-text">TechStep</h1>
        </div>
      </Link>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={`nav-item ${isActive ? "active" : ""}`}>
                <span className="material-icons-round text-[20px]">{item.icon}</span>
                <span className="font-['Inter'] text-sm font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User profile */}
      <div className="border-t border-[#40485d]/30 pt-4 mt-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#69daff] to-[#00cffc] flex items-center justify-center flex-shrink-0 overflow-hidden">
            {avatarUrl ? (
              <img src={avatarUrl} alt={userName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-[#004a5d] font-bold text-sm font-['Space_Grotesk']">
                {userName.charAt(0)}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#dee5ff] truncate font-['Inter']">{userName}</div>
            <div className="text-xs text-[#a3aac4] truncate font-['Manrope']">{userRole}</div>
          </div>
        </div>
        <div className="mt-3 space-y-1">
          <button className="nav-item w-full text-sm">
            <span className="material-icons-round text-[20px]">settings</span>
            <span>الإعدادات</span>
          </button>
          <form action={logout}>
            <button type="submit" className="nav-item w-full text-sm text-red-400">
              <span className="material-icons-round text-[20px]">logout</span>
              <span>تسجيل الخروج</span>
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
