import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

const envPath = path.join(process.cwd(), '.env.local')
const envContent = fs.readFileSync(envPath, 'utf8')

const getEnvVar = (name) => {
  const match = envContent.match(new RegExp(`${name}=(.*)`))
  return match ? match[1].trim() : null
}

const supabaseUrl = getEnvVar('NEXT_PUBLIC_SUPABASE_URL')
const supabaseKey = getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY')

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

const roadmaps = [
  {
    title: 'تطوير الويب المتكامل (Full-Stack)',
    description: 'تعلم بناء مواقع ويب متكاملة من الصفر باستخدام React للتطوير الأمامي و Node.js للتطوير الخلفي.',
    icon: 'web',
    color_gradient: 'from-[#6366f1] to-[#a855f7]',
    status: 'active'
  },
  {
    title: 'هندسة الذكاء الاصطناعي (AI)',
    description: 'رحلة في عالم تعلم الآلة، معالجة اللغات الطبيعية، وبناء نماذج ذكاء اصطناعي قوية.',
    icon: 'psychology',
    color_gradient: 'from-[#10b981] to-[#3b82f6]',
    status: 'active'
  },
  {
    title: 'تصميم واجهة وتجربة المستخدم (UI/UX)',
    description: 'تعلم كيف تصمم واجهات جذابة وسهلة الاستخدام تركز على احتياجات المستخدم.',
    icon: 'palette',
    color_gradient: 'from-[#f43f5e] to-[#fb923c]',
    status: 'active'
  },
  {
    title: 'أمن المعلومات (Cyber Security)',
    description: 'احمِ بياناتك وتطبيقاتك من خلال تعلم تقنيات الاختراق الأخلاقي والحماية السيبرانية.',
    icon: 'security',
    color_gradient: 'from-[#ef4444] to-[#991b1b]',
    status: 'active'
  },
  {
    title: 'تطوير تطبيقات الجوال (Flutter)',
    description: 'بناء تطبيقات قوية وسريعة تعمل على Android و iOS باستخدام كود برمجي واحد.',
    icon: 'smartphone',
    color_gradient: 'from-[#0ea5e9] to-[#2563eb]',
    status: 'active'
  }
]

async function seed() {
  console.log('Authenticating as admin (hussbelf@gmail.com)...')

  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: 'admin@gmail.com',
    password: '123123'
  })

  if (authError) {
    console.error('Admin authentication failed:', authError.message)
    process.exit(1)
  }

  console.log('Authenticated successfully as:', authData.user.email)

  console.log('Starting roadmap seeding...')

  const { data, error } = await supabase
    .from('roadmaps')
    .insert(roadmaps)
    .select()

  if (error) {
    console.error('Error seeding roadmaps:', error.message)
    process.exit(1)
  }

  console.log(`Successfully added ${data.length} roadmaps to the database.`)
}

seed()
