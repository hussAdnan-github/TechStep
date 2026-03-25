'use server'

import { createClient } from '@/utils/supabase/server'

export async function getDashboardStats() {
  const supabase = await createClient()

  // Execute queries in parallel using Promise.all
  const [
    { count: studentsCount },
    { count: roadmapsCount },
    { count: completedCount },
    { count: pendingRequests },
    { count: stepsCount }
  ] = await Promise.all([
    supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'student'),
    supabase.from('roadmaps').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    supabase.from('user_progress').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
    supabase.from('review_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('steps').select('*', { count: 'exact', head: true })
  ])

  return {
    students: studentsCount || 0,
    activeRoadmaps: roadmapsCount || 0,
    completedChallenges: completedCount || 0,
    pendingRequests: pendingRequests || 0,
    totalSteps: stepsCount || 0
  }
}

export async function getRecentReviewRequests() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('review_requests')
    // We fetch user and step names assuming foreign keys are set up correctly
    .select('*, steps(title)')
    .order('submitted_at', { ascending: false })
    .limit(4)

  if (error) {
    console.error('Error fetching recent requests:', error)
    return []
  }
  return data
}
