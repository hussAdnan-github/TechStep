'use server'

import { createClient } from '@/utils/supabase/server'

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

  return {
    profile: profile || { 
      name: user.user_metadata?.full_name || user.email?.split('@')[0], 
      xp: 0,
      avatar_url: user.user_metadata?.avatar_url || null,
      major: null,
      bio: null
    },
    activeRoadmap,
    progress: progressStats,
    recentRequests: requests || []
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
    nodes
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

export async function submitChallenge(stepId: string, submissionUrl: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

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
      submission_url: submissionUrl,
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
