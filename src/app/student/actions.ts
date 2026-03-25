'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getStudentDashboardData() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  // 1. Fetch User Profile (XP, etc.)
  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  // 2. Fetch Active Roadmap and Progress
  // We join user_progress with steps to get roadmap_id
  const { data: progressEntries } = await supabase
    .from('user_progress')
    .select('step_id, status, steps(roadmap_id)')
    .eq('user_id', user.id)
    .limit(1)

  let activeRoadmap = null
  let progressStats = { completed: 0, total: 0 }

  if (progressEntries && progressEntries.length > 0) {
    const roadmapId = (progressEntries[0].steps as any)?.roadmap_id
    
    if (roadmapId) {
      const { data: roadmap } = await supabase
        .from('roadmaps')
        .select('*')
        .eq('id', roadmapId)
        .single()
      
      activeRoadmap = roadmap

      // Get total steps in this roadmap
      const { count: totalSteps } = await supabase
        .from('steps')
        .select('*', { count: 'exact', head: true })
        .eq('roadmap_id', roadmapId)

      // Get completed steps by this user in this roadmap
      // We join again to filter by roadmap_id
      const { count: completedSteps } = await supabase
        .from('user_progress')
        .select('*, steps!inner(roadmap_id)', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .eq('steps.roadmap_id', roadmapId)

      progressStats = {
        completed: completedSteps || 0,
        total: totalSteps || 0
      }
    }
  }

  // 3. Fetch Recent Review Requests
  const { data: requests } = await supabase
    .from('review_requests')
    .select('*, steps(title)')
    .eq('user_id', user.id)
    .order('submitted_at', { ascending: false })
    .limit(3)

  // 4. Fetch Leaderboard (Top 5 by XP)
  const { data: leaderboard } = await supabase
    .from('users')
    .select('id, name, xp')
    .order('xp', { ascending: false })
    .limit(5)

  // 5. Fetch Badges
  const { data: allBadges } = await supabase
    .from('badges')
    .select('*')
    .order('created_at', { ascending: true })

  const { data: earnedBadges } = await supabase
    .from('user_badges')
    .select('badge_id')
    .eq('user_id', user.id)

  const earnedBadgeIds = new Set((earnedBadges || []).map(b => b.badge_id))

  return {
    profile: profile || { 
      id: user.id,
      name: user.user_metadata?.full_name || user.email?.split('@')[0], 
      xp: 0,
      avatar_url: user.user_metadata?.avatar_url || null,
      major: null,
      bio: null
    },
    activeRoadmap,
    progress: progressStats,
    recentRequests: requests || [],
    leaderboard: leaderboard || [],
    badges: (allBadges || []).map(b => ({
      ...b,
      isEarned: earnedBadgeIds.has(b.id)
    }))
  }
}

export async function getAvailableRoadmaps() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('roadmaps')
    .select('*')
    .eq('status', 'active')
  
  if (error) return []
  return data
}

export async function enrollInRoadmap(roadmapId: string) { 
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  // Check if already enrolled
  const { data: existing } = await supabase
    .from('user_progress')
    .select('*, steps!inner(roadmap_id)')
    .eq('user_id', user.id)
    .eq('steps.roadmap_id', roadmapId)
    .limit(1)

  if (existing && existing.length > 0) {
    return { success: true }
  }

  const { data: firstStep } = await supabase
    .from('steps')
    .select('id')
    .eq('roadmap_id', roadmapId)
    .order('order_index', { ascending: true })
    .limit(1)
    .single()

  if (firstStep) {
    const { error } = await supabase
      .from('user_progress')
      .insert({
        user_id: user.id,
        step_id: firstStep.id,
        status: 'started'
      })
    if (error) return { error: error.message }
  }

  return { success: true }
}

export async function getRoadmapData(roadmapId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // 1. Fetch Roadmap Details
  const { data: roadmap } = await supabase
    .from('roadmaps')
    .select('*')
    .eq('id', roadmapId)
    .single()

  if (!roadmap) return null

  // 2. Fetch All Steps for this Roadmap
  const { data: steps } = await supabase
    .from('steps')
    .select('*')
    .eq('roadmap_id', roadmapId)
    .order('order_index', { ascending: true })

  // 3. Fetch User Progress for these steps
  const { data: progress } = await supabase
    .from('user_progress')
    .select('*')
    .eq('user_id', user.id)

  const progressMap = new Map((progress || []).map(p => [p.step_id, p.status]))

  // 4. Transform steps into UI nodes with status
  let foundActive = false
  const nodes = (steps || []).map((step, idx) => {
    const status = progressMap.get(step.id)
    
    let uiStatus: 'completed' | 'active' | 'locked' = 'locked'
    if (status === 'completed') {
      uiStatus = 'completed'
    } else if (!foundActive) {
      uiStatus = 'active'
      foundActive = true
    }

    return {
      ...step,
      uiStatus
    }
  })

  return {
    roadmap,
    nodes,
    isEnrolled: progress && progress.length > 0
  }
}

export async function getChallengeData(stepId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // 1. Fetch Step Details
  const { data: step } = await supabase
    .from('steps')
    .select('*, roadmaps(title)')
    .eq('id', stepId)
    .single()

  if (!step) return null

  // 2. Fetch User Progress for this step
  const { data: progress } = await supabase
    .from('user_progress')
    .select('*')
    .eq('user_id', user.id)
    .eq('step_id', stepId)
    .single()

  // 3. Fetch Overall Progress in this roadmap
  const roadmapId = step.roadmap_id
  const { count: totalSteps } = await supabase
    .from('steps')
    .select('*', { count: 'exact', head: true })
    .eq('roadmap_id', roadmapId)

  const { count: completedSteps } = await supabase
    .from('user_progress')
    .select('*, steps!inner(roadmap_id)', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('status', 'completed')
    .eq('steps.roadmap_id', roadmapId)

  return {
    step: {
      ...step,
      roadmap_title: (step.roadmaps as any)?.title
    },
    progress,
    stats: {
      current: (completedSteps || 0) + 1,
      total: totalSteps || 0,
      xp: (progress as any)?.score || 0 
    }
  }
}

export async function submitChallenge(stepId: string, submissionUrl?: string, submissionCode?: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  // Use submissionUrl or format submissionCode as a virtual URL if schema not updated
  const finalSubmission = submissionUrl || (submissionCode ? `code://${submissionCode}` : '')
  if (!finalSubmission) return { error: 'يرجى تقديم حل (رابط أو كود)' }


  // 1. Check if already submitted
  const { data: existing } = await supabase
    .from('review_requests')
    .select('*')
    .eq('user_id', user.id)
    .eq('step_id', stepId)
    .eq('status', 'pending')
    .single()

  if (existing) {
    return { error: 'لديك طلب مراجعة قيد التنفيذ لهذا التحدي بالفعل.' }
  }

  // 2. Create review request
  const { error: reqError } = await supabase
    .from('review_requests')
    .insert({
      user_id: user.id,
      step_id: stepId,
      submission_url: finalSubmission,
      status: 'pending'
    })

  if (reqError) return { error: reqError.message }

  // 3. Update user_progress status to 'submitted'
  const { error: progError } = await supabase
    .from('user_progress')
    .upsert({
      user_id: user.id,
      step_id: stepId,
      status: 'submitted'
    }, { onConflict: 'user_id,step_id' })

  if (progError) return { error: progError.message }

  return { success: true }
}

export async function getProfileData() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // 1. Fetch User Profile
  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  // 2. Fetch User Badges
  const { data: userBadges } = await supabase
    .from('user_badges')
    .select('*, badges(*)')
    .eq('user_id', user.id)

  // 3. Fetch Stats
  const { count: completedSteps } = await supabase
    .from('user_progress')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('status', 'completed')

  return {
    profile: profile || { 
      name: user.user_metadata?.full_name || user.email?.split('@')[0], 
      xp: 0,
      avatar_url: user.user_metadata?.avatar_url || null,
      major: null,
      bio: null
    },
    email: user.email,
    badges: (userBadges || []).map(ub => (ub.badges as any)),
    stats: {
      xp: profile?.xp || 0,
      badgesCount: userBadges?.length || 0,
      completedSteps: completedSteps || 0,
      daysActive: 1 // Placeholder for now
    }
  }
}

export async function updateProfile(formData: { name: string, major: string, bio: string }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('users')
    .upsert({
      id: user.id,
      name: formData.name,
      major: formData.major,
      bio: formData.bio
    })

  if (error) return { error: error.message }
  return { success: true }
}

export async function getStepQuestions(stepId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('step_questions')
    .select('*, users(name, avatar_url)')
    .eq('step_id', stepId)
    .order('created_at', { ascending: false })

  if (error) return []
  return data.map(q => ({
    ...q,
    user_name: (q.users as any)?.name,
    user_avatar: (q.users as any)?.avatar_url
  }))
}

export async function postStepQuestion(stepId: string, content: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('step_questions')
    .insert({
      step_id: stepId,
      user_id: user.id,
      content
    })

  if (error) return { error: error.message }
  return { success: true }
}

export async function updateAvatar(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const file = formData.get('avatar') as File
  if (!file) return { error: 'No file provided' }

  const fileExt = file.name.split('.').pop()
  const filePath = `${user.id}/avatar.${fileExt}`

  // 1. Upload to storage (upsert to overwrite old avatar)
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(filePath, file, { 
      upsert: true,
      contentType: file.type 
    })

  if (uploadError) {
    console.error('Upload error:', uploadError)
    return { error: uploadError.message }
  }

  // 2. Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath)

  // 3. Update users table
  const { error: dbError } = await supabase
    .from('users')
    .update({ avatar_url: publicUrl })
    .eq('id', user.id)

  if (dbError) {
    console.error('DB error:', dbError)
    return { error: dbError.message }
  }

  // 4. Update auth metadata to keep it in sync for total session consistency
  await supabase.auth.updateUser({
    data: { avatar_url: publicUrl }
  })

  revalidatePath('/student')
  revalidatePath('/student/profile')
  return { success: true, url: publicUrl }
}

export async function getAchievementsData() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // 1. Fetch ALL badges
  const { data: allBadges, error: badgesError } = await supabase
    .from('badges')
    .select('*')
    .order('created_at', { ascending: true })

  if (badgesError) {
    console.error('Error fetching badges:', badgesError)
    return null
  }

  // 2. Fetch user's earned badges
  const { data: userBadges } = await supabase
    .from('user_badges')
    .select('badge_id')
    .eq('user_id', user.id)

  const earnedBadgeIds = new Set((userBadges || []).map(ub => ub.badge_id))

  // 3. Fetch user stats (XP)
  const { data: profile } = await supabase
    .from('users')
    .select('xp')
    .eq('id', user.id)
    .single()

  return {
    badges: (allBadges || []).map(badge => ({
      ...badge,
      earned: earnedBadgeIds.has(badge.id)
    })),
    stats: {
      xp: profile?.xp || 0,
      earnedCount: earnedBadgeIds.size,
      totalCount: allBadges?.length || 0
    }
  }
}

export async function askAITutor(stepId: string, userMessage: string) {
  const supabase = await createClient()
  const { data: step } = await supabase
    .from('steps')
    .select('*')
    .eq('id', stepId)
    .single()

  if (!step) return { error: 'Challenge not found' }

  // Simulate AI Response based on challenge context
  // In a real production app, you would call OpenAI/Gemini API here.
  
  const prompt = `أنت معلم تقني ذكي لمنصة TechStep. 
  التحدي الحالي: ${step.title}
  الوصف: ${step.description}
  المتطلبات: ${JSON.stringify(step.requirements)}
  سؤال الطالب: ${userMessage}
  
  القواعد:
  1. لا تعطي الحل المباشر أو الكود كاملاً أبداً.
  2. اشرح المفاهيم بلغة عربية مبسطة وودودة.
  3. أعطِ تلميحات (Hints) تقود الطالب للحل.
  4. إذا كان السؤال غير متعلق بالتحدي، اعتذر بلطف ووجهه للتحدي.`

  // Since we are simulating, we'll provide a high-quality response based on common patterns
  // For the demonstration, we'll return a helpful contextual message.
  
  const isAskingForSolution = userMessage.includes('حل') || userMessage.includes('كود') || userMessage.includes('عطني')
  
  let response = ""
  if (isAskingForSolution) {
    response = `بصفتي معلمك الذكي، لا يمكنني إعطاؤك الحل مباشرة لأن الهدف هو أن تتعلم! ولكن يمكنني مساعدتك في البدء. 
    بالنسبة لتحدي "${step.title}"، حاول التركيز على المتطلب الأول: "${(step.requirements as string[])?.[0] || 'فهم المبدأ الأساسي'}" . 
    هل جربت التفكير في كيفية ربط العناصر معاً؟`
  } else {
    response = `سؤال رائع! في سياق هذا التحدي، فكرة "${userMessage}" تتعلق بـ ${step.title}. 
    تذكر أن الهدف هنا هو ${(step.description || '').substring(0, 100)}... 
    أنصحك بمراجعة المصادر والتركيز على كيفية تنفيذ المتطلبات بدقة. أنا هنا إذا احتجت لتوضيح أي خطوة!`
  }

  return { response }
}

