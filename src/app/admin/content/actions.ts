'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getSteps() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('steps')
    .select('*, roadmaps(title)')
    .order('roadmap_id')
    .order('order_index')
  
  if (error) {
    console.error('Error fetching steps:', error)
    return []
  }
  return data
}

export async function getStep(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('steps')
    .select('*, roadmaps(title)')
    .eq('id', id)
    .single()
  
  if (error) {
    console.error('Error fetching step:', error)
    return null
  }
  return data
}

export async function deleteStep(id: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('steps')
    .delete()
    .eq('id', id)
  
  if (error) {
    console.error('Error deleting step:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/roadmaps')
  revalidatePath('/admin/content')
  return { success: true }
}

export async function createStep(formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const roadmap_id = formData.get('roadmap_id') as string
  const xp_reward = parseInt(formData.get('xp_reward') as string || '0')
  const type = formData.get('type') as string || 'lesson'
  const description = formData.get('description') as string
  const requirementsRaw = formData.get('requirements') as string
  const video_url = formData.get('video_url') as string

  const requirements = requirementsRaw ? JSON.parse(requirementsRaw) : []
  const metadata = { video_url }
  
  if (!title || !roadmap_id) {
    return { error: 'Missing required fields' }
  }

  // Calculate order_index
  const { data: stepsData, error: countError } = await supabase
    .from('steps')
    .select('order_index')
    .eq('roadmap_id', roadmap_id)
    .order('order_index', { ascending: false })
    .limit(1)
    
  const order_index = stepsData && stepsData.length > 0 ? stepsData[0].order_index + 1 : 1

  const { error } = await supabase
    .from('steps')
    .insert({
      title,
      roadmap_id,
      xp_reward,
      type,
      description,
      order_index,
      requirements,
      metadata
    })

  if (error) {
    console.error('Error creating step:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/roadmaps')
  revalidatePath('/admin/content')
  return { success: true }
}

export async function updateStep(id: string, formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const roadmap_id = formData.get('roadmap_id') as string
  const xp_reward = parseInt(formData.get('xp_reward') as string || '0')
  const type = formData.get('type') as string || 'lesson'
  const description = formData.get('description') as string
  const requirementsRaw = formData.get('requirements') as string
  const video_url = formData.get('video_url') as string

  const requirements = requirementsRaw ? JSON.parse(requirementsRaw) : []
  const metadata = { video_url }
  
  if (!title || !roadmap_id) {
    return { error: 'Missing required fields' }
  }

  const { error } = await supabase
    .from('steps')
    .update({
      title,
      roadmap_id,
      xp_reward,
      type,
      description,
      requirements,
      metadata
    })
    .eq('id', id)

  if (error) {
    console.error('Error updating step:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/roadmaps')
  revalidatePath('/admin/content')
  return { success: true }
}
