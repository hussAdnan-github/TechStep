'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getChallenges() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('steps')
    .select('*, roadmaps(title)')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching challenges:', error)
    return []
  }
  return data.map(step => ({
    ...step,
    roadmap_title: (step.roadmaps as any)?.title
  }))
}

export async function createChallenge(data: {
  title: string
  description: string
  type: string
  xp_reward: number
  order_index: number
  roadmap_id: string
  requirements: string[]
  metadata: any
}) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('steps')
    .insert({
      title: data.title,
      description: data.description,
      type: data.type,
      xp_reward: data.xp_reward,
      order_index: data.order_index,
      roadmap_id: data.roadmap_id,
      requirements: data.requirements,
      metadata: data.metadata
    })

  if (error) {
    console.error('Error creating challenge:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/challenges')
  revalidatePath('/student/challenge')
  return { success: true }
}

export async function updateChallenge(id: string, data: {
  title?: string
  description?: string
  type?: string
  xp_reward?: number
  order_index?: number
  roadmap_id?: string
  requirements?: string[]
  metadata?: any
}) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('steps')
    .update(data)
    .eq('id', id)

  if (error) {
    console.error('Error updating challenge:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/challenges')
  revalidatePath('/student/challenge')
  return { success: true }
}

export async function deleteChallenge(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('steps')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting challenge:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/challenges')
  revalidatePath('/student/challenge')
  return { success: true }
}
