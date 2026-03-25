// import Link from "next/link";
// import { login } from "../auth/actions";

// export const metadata = {
//   title: "تسجيل الدخول - TechStep",
// };

// export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
//   return (
//     <div className="min-h-screen bg-[#060e20] flex flex-col justify-center py-12 px-6 lg:px-8 relative overflow-hidden">
//       {/* Background glows */}
//       <div className="absolute top-0 right-0 w-96 h-96 bg-[#69daff]/10 rounded-full blur-3xl pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
//       <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#7c4dff]/10 rounded-full blur-3xl pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

//       <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
//         <div className="text-center mb-8">
//           <Link href="/">
//             <h1 className="font-['Space_Grotesk'] text-4xl font-bold gradient-text inline-block">TechStep</h1>
//           </Link>
//           <h2 className="mt-6 text-xl font-['Space_Grotesk'] font-bold text-[#dee5ff]">
//             مرحباً بك مجدداً
//           </h2>
//           <p className="mt-2 text-sm text-[#a3aac4] font-['Inter']">
//             سجل دخولك لمتابعة رحلتك التعليمية
//           </p>
//         </div>

//         <div className="bg-[#0f1930] py-8 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-2xl border border-[#40485d]/20 sm:px-10">
//           <form className="space-y-6" action={login}>
//             {searchParams?.error && (
//               <div className="bg-[#ff716c]/10 border border-[#ff716c]/30 text-[#ff716c] px-4 py-3 rounded-xl text-sm font-['Manrope'] mb-4 flex items-center gap-2">
//                 <span className="material-icons-round text-base">error_outline</span>
//                 البريد الإلكتروني أو كلمة المرور غير صحيحة.
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4] mb-2">
//                 البريد الإلكتروني
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
//                   <span className="material-icons-round text-[#6d758c] text-lg">mail</span>
//                 </div>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   required
//                   className="input-field pr-10 text-left"
//                   dir="ltr"
//                   placeholder="name@example.com"
//                 />
//               </div>
//             </div>

//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4]">
//                   كلمة المرور
//                 </label>
//                 <div className="text-xs">
//                   <a href="#" className="font-medium text-[#69daff] hover:text-[#00cffc] transition-colors">
//                     نسيت كلمة المرور؟
//                   </a>
//                 </div>
//               </div>
//               <div className="relative">
//                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
//                   <span className="material-icons-round text-[#6d758c] text-lg">lock</span>
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   required
//                   className="input-field pr-10 text-left"
//                   dir="ltr"
//                   placeholder="••••••••"
//                 />
//               </div>
//             </div>

//             <div className="pt-2">
//               <button
//                 type="submit"
//                 className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-[#004a5d] bg-gradient-to-r from-[#69daff] to-[#00cffc] hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#69daff] font-['Space_Grotesk']"
//               >
//                 تسجيل الدخول
//               </button>
//             </div>
//           </form>

//           <div className="mt-6">
//             <div className="relative">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-[#40485d]/30" />
//               </div>
//               <div className="relative text-center text-sm">
//                 <span className="px-2 bg-[#0f1930] text-[#6d758c] font-['Manrope']">أو</span>
//               </div>
//             </div>

//             <div className="mt-6">
//               <p className="text-center text-sm text-[#a3aac4] font-['Inter']">
//                 ليس لديك حساب؟{' '}
//                 <Link href="/signup" className="font-semibold text-[#69daff] hover:text-[#00cffc] transition-colors">
//                   إنشاء حساب جديد
//                 </Link>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import Link from "next/link";
import { login } from "../auth/actions";

export const metadata = {
  title: "تسجيل الدخول - TechStep",
};

// في Next.js 15 الـ searchParams هي Promise
export default async function LoginPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ error?: string }> 
}) {
  const resolvedParams = await searchParams;
  const errorRaw = resolvedParams.error;

  // دالة لتحويل أخطاء Supabase إلى رسائل عربية واضحة
  const getArabicError = (error: string | undefined) => {
    if (!error) return null;
    if (error.includes("Invalid login credentials")) return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
    if (error.includes("Email not confirmed")) return "يرجى تأكيد بريدك الإلكتروني من الرابط المرسل إليك أولاً.";
    if (error.includes("rate limit")) return "محاولات كثيرة جداً، يرجى المحاولة بعد دقيقة.";
    return "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى.";
  };

  const errorMessage = getArabicError(errorRaw);

  return (
    <div className="min-h-screen bg-[#060e20] flex flex-col justify-center py-12 px-6 lg:px-8 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#69daff]/10 rounded-full blur-3xl pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#7c4dff]/10 rounded-full blur-3xl pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="font-['Space_Grotesk'] text-4xl font-bold gradient-text inline-block">TechStep</h1>
          </Link>
          <h2 className="mt-6 text-xl font-['Space_Grotesk'] font-bold text-[#dee5ff]">
            مرحباً بك مجدداً
          </h2>
        </div>

        <div className="bg-[#0f1930] py-8 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-2xl border border-[#40485d]/20 sm:px-10">
          <form className="space-y-6" action={login}>
            {errorMessage && (
              <div className="bg-[#ff716c]/10 border border-[#ff716c]/30 text-[#ff716c] px-4 py-3 rounded-xl text-sm font-['Manrope'] mb-4 flex items-center gap-2">
                <span className="material-icons-round text-base">error_outline</span>
                {errorMessage}
              </div>
            )}

            <div>
              <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4] mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="material-icons-round text-[#6d758c] text-lg">mail</span>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="input-field pr-10 text-left"
                  dir="ltr"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4]">
                  كلمة المرور
                </label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="material-icons-round text-[#6d758c] text-lg">lock</span>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="input-field pr-10 text-left"
                  dir="ltr"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-[#004a5d] bg-gradient-to-r from-[#69daff] to-[#00cffc] hover:opacity-90 transition-opacity font-['Space_Grotesk']"
              >
                تسجيل الدخول
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#40485d]/30" />
              </div>
              <div className="relative text-center text-sm">
                <span className="px-2 bg-[#0f1930] text-[#6d758c] font-['Manrope']">أو</span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-center text-sm text-[#a3aac4] font-['Inter']">
                ليس لديك حساب؟{' '}
                <Link href="/signup" className="font-semibold text-[#69daff] hover:text-[#00cffc] transition-colors">
                  إنشاء حساب جديد
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}