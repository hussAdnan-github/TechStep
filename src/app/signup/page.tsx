// import Link from "next/link";
// import { signup } from "../auth/actions";

// export const metadata = {
//   title: "إنشاء حساب - TechStep",
// };

// export default function SignupPage({ searchParams }: { searchParams: { error?: string } }) {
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
//             ابدأ رحلتك المهنية
//           </h2>
//           <p className="mt-2 text-sm text-[#a3aac4] font-['Inter']">
//             انضم إلى آلاف الطلاب الذين يبنون مستقبلهم التقني
//           </p>
//         </div>

//         <div className="bg-[#0f1930] py-8 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-2xl border border-[#40485d]/20 sm:px-10">
//           <form className="space-y-4" action={signup}>
//             {searchParams?.error && (
//               <div className="bg-[#ff716c]/10 border border-[#ff716c]/30 text-[#ff716c] px-4 py-3 rounded-xl text-sm font-['Manrope'] mb-4 flex items-center gap-2">
//                 <span className="material-icons-round text-base">error_outline</span>
//                 حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة مرة أخرى.
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4] mb-2">
//                 الاسم الكامل
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
//                   <span className="material-icons-round text-[#6d758c] text-lg">person</span>
//                 </div>
//                 <input
//                   id="full_name"
//                   name="full_name"
//                   type="text"
//                   required
//                   className="input-field pr-10"
//                   placeholder="أحمد محمد"
//                 />
//               </div>
//             </div>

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
//               <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4] mb-2">
//                 كلمة المرور
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
//                   <span className="material-icons-round text-[#6d758c] text-lg">lock</span>
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   required
//                   minLength={6}
//                   className="input-field pr-10 text-left"
//                   dir="ltr"
//                   placeholder="••••••••"
//                 />
//               </div>
//               <p className="mt-2 text-xs text-[#6d758c] font-['Manrope']">يجب أن تتكون من 6 أحرف على الأقل.</p>
//             </div>
            
//             <input type="hidden" name="role" value="student" />

//             <div className="pt-4">
//               <button
//                 type="submit"
//                 className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-[#004a5d] bg-gradient-to-r from-[#69daff] to-[#00cffc] hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#69daff] font-['Space_Grotesk']"
//               >
//                 إنشاء حساب طالب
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
//                 لديك حساب بالفعل؟{' '}
//                 <Link href="/login" className="font-semibold text-[#69daff] hover:text-[#00cffc] transition-colors">
//                   تسجيل الدخول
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
import { signup } from "../auth/actions";

export const metadata = {
  title: "إنشاء حساب - TechStep",
};

// في Next.js 15، يجب أن يكون المكون async والـ searchParams هي Promise
export default async function SignupPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ error?: string }> 
}) {
  // فك بيانات الـ Promise للحصول على الخطأ من الرابط
  const resolvedParams = await searchParams;
  const errorRaw = resolvedParams.error;

  // دالة لتحويل أخطاء Supabase عند التسجيل إلى رسائل عربية
  const getArabicError = (error: string | undefined) => {
    if (!error) return null;
    
    const err = error.toLowerCase();
    if (err.includes("user already registered")) return "هذا البريد الإلكتروني مسجل بالفعل، حاول تسجيل الدخول.";
    if (err.includes("password should be at least")) return "كلمة المرور ضعيفة جداً، يجب أن تكون 6 أحرف على الأقل.";
    if (err.includes("valid email")) return "يرجى إدخال بريد إلكتروني صالح.";
    if (err.includes("rate limit")) return "محاولات كثيرة جداً، يرجى الانتظار دقيقة قبل المحاولة مرة أخرى.";
    
    return "حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة مرة أخرى.";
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
            ابدأ رحلتك المهنية
          </h2>
          <p className="mt-2 text-sm text-[#a3aac4] font-['Inter']">
            انضم إلى آلاف الطلاب الذين يبنون مستقبلهم التقني
          </p>
        </div>

        <div className="bg-[#0f1930] py-8 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-2xl border border-[#40485d]/20 sm:px-10">
          <form className="space-y-4" action={signup}>
            
            {/* عرض رسالة الخطأ المترجمة */}
            {errorMessage && (
              <div className="bg-[#ff716c]/10 border border-[#ff716c]/30 text-[#ff716c] px-4 py-3 rounded-xl text-sm font-['Manrope'] mb-4 flex items-center gap-2">
                <span className="material-icons-round text-base">error_outline</span>
                {errorMessage}
              </div>
            )}

            <div>
              <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4] mb-2">
                الاسم الكامل
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="material-icons-round text-[#6d758c] text-lg">person</span>
                </div>
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  required
                  className="input-field pr-10"
                  placeholder="أحمد محمد"
                />
              </div>
            </div>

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
              <label className="block text-sm font-['Manrope'] font-medium text-[#a3aac4] mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="material-icons-round text-[#6d758c] text-lg">lock</span>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  className="input-field pr-10 text-left"
                  dir="ltr"
                  placeholder="••••••••"
                />
              </div>
              <p className="mt-2 text-xs text-[#6d758c] font-['Manrope']">يجب أن تتكون من 6 أحرف على الأقل.</p>
            </div>
            
            {/* القيمة الافتراضية للدور */}
            <input type="hidden" name="role" value="student" />

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-[#004a5d] bg-gradient-to-r from-[#69daff] to-[#00cffc] hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#69daff] font-['Space_Grotesk']"
              >
                إنشاء حساب طالب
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
                لديك حساب بالفعل؟{' '}
                <Link href="/login" className="font-semibold text-[#69daff] hover:text-[#00cffc] transition-colors">
                  تسجيل الدخول
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}