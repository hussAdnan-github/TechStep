'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getReviewRequests() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('review_requests')
    // Assuming steps has relation to roadmaps: steps(title, roadmaps(title))
    .select('*, steps(title, roadmaps(title))')
    .order('submitted_at', { ascending: false })

  if (error) {
    console.error('Error fetching review requests:', error)
    return []
  }
  
  return data
}

export async function updateRequestStatus(id: string, newStatus: 'approved' | 'rejected') {
  const supabase = await createClient()
  
  // 1. Get the request details first
  const { data: req, error: fetchError } = await supabase
    .from('review_requests')
    .select('*, steps(xp_reward)')
    .eq('id', id)
    .single()

  if (fetchError || !req) {
    return { error: 'Request not found' }
  }

  // 2. Update status in review_requests
  const { error: updateError } = await supabase
    .from('review_requests')
    .update({ status: newStatus })
    .eq('id', id)

  if (updateError) {
    return { error: updateError.message }
  }

  // 3. Handle approval side effects
  if (newStatus === 'approved') {
    // Update user_progress to completed
    await supabase
      .from('user_progress')
      .update({ status: 'completed', completed_at: new Date().toISOString() })
      .match({ user_id: req.user_id, step_id: req.step_id })

    // Award XP to user
    const xpReward = (req.steps as any)?.xp_reward || 0
    if (xpReward > 0) {
      const { data: userData } = await supabase
        .from('users')
        .select('xp')
        .eq('id', req.user_id)
        .single()
      
      if (userData) {
        await supabase
          .from('users')
          .update({ xp: (userData.xp || 0) + xpReward })
          .eq('id', req.user_id)
      }
    }

    // Check for "First Challenge" badge
    const { count: completedCount } = await supabase
      .from('user_progress')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', req.user_id)
      .eq('status', 'completed')

    if (completedCount === 1) {
      // Find the "First Challenge" badge ID (assuming we have one or create it)
      const { data: badge } = await supabase
        .from('badges')
        .select('id')
        .eq('title', 'البداية القوية')
        .single()
      
      if (badge) {
        // Award badge if not already earned
        await supabase
          .from('user_badges')
      }
    }
  }

  revalidatePath('/admin/requests')
  revalidatePath('/admin')
  revalidatePath('/student')
  return { success: true }
}
