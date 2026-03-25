// 'use server'

// import { revalidatePath } from 'next/cache'
// import { redirect } from 'next/navigation'
// import { createClient } from '@/utils/supabase/server'

// export async function login(formData: FormData) {
//   const supabase = await createClient()

//   const data = {
//     email: formData.get('email') as string,
//     password: formData.get('password') as string,
//   }

//   const { error } = await supabase.auth.signInWithPassword(data)

//   if (error) {
//     console.error('Login error:', error.message)
//     redirect('/login?error=true')
//   }

//   // Get user role to determine redirect
//   const { data: { user } } = await supabase.auth.getUser()
//   const role = user?.user_metadata?.role || 'student'

//   revalidatePath('/', 'layout')
  
//   if (role === 'admin') {
//     redirect('/admin')
//   } else {
//     redirect('/student')
//   }
// }

// export async function signup(formData: FormData) {
//   const supabase = await createClient()

//   const data = {
//     email: formData.get('email') as string,
//     password: formData.get('password') as string,
//     options: {
//       data: {
//         full_name: formData.get('full_name') as string,
//         role: formData.get('role') as string || 'student',
//       }
//     }
//   }

//   const { error } = await supabase.auth.signUp(data)

//   if (error) {
//     console.error('Signup error:', error.message)
//     redirect('/signup?error=true')
//   }

//   revalidatePath('/', 'layout')
  
//   if (data.options.data.role === 'admin') {
//     redirect('/admin')
//   } else {
//     redirect('/student')
//   }
// }

// export async function logout() {
//   const supabase = await createClient()
//   await supabase.auth.signOut()
  
//   revalidatePath('/', 'layout')
//   redirect('/login')
// }


'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    // نرسل نص الخطأ الفعلي في الرابط
    return redirect(`/login?error=${encodeURIComponent(error.message)}`)
  }

  // الحصول على دور المستخدم للتوجيه الصحيح
  const { data: { user } } = await supabase.auth.getUser()
  const role = user?.user_metadata?.role || 'student'

  revalidatePath('/', 'layout')
  
  if (role === 'admin') {
    redirect('/admin')
  } else {
    redirect('/student')
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    options: {
      data: {
        full_name: formData.get('full_name') as string,
        role: formData.get('role') as string || 'student',
      }
    }
  }

  const { error } = await supabase.auth.signUp(data)

  if (error) {
    return redirect(`/signup?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  
  // إذا نجح التسجيل وكان خيار Confirm Email مفعلاً، سيحتاج العميل لتأكيد بريده
  // لكننا سنوجهه حسب الدور إذا سجل دخول تلقائياً
  if (data.options.data.role === 'admin') {
    redirect('/admin')
  } else {
    redirect('/student')
  }
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  
  revalidatePath('/', 'layout')
  redirect('/login')
}