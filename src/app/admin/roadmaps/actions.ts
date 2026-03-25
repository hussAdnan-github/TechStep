'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getRoadmaps() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('roadmaps')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching roadmaps:', error)
    return []
  }
  return data
}

export async function createRoadmap(formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const icon = formData.get('icon') as string
  const color_gradient = formData.get('color_gradient') as string
  const status = formData.get('status') as string

  const { error } = await supabase
    .from('roadmaps')
    .insert({
      title,
      description,
      icon: icon || 'alt_route',
      color_gradient: color_gradient || 'from-[#69daff] to-[#00cffc]',
      status: status || 'draft'
    })

  if (error) {
    console.error('Error creating roadmap:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/roadmaps')
  return { success: true }
}

export async function updateRoadmapStatus(id: string, newStatus: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('roadmaps')
    .update({ status: newStatus })
    .eq('id', id)

  if (error) {
    console.error('Error updating roadmap:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/roadmaps')
  return { success: true }
}

export async function deleteRoadmap(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('roadmaps')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting roadmap:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/roadmaps')
  return { success: true }
}
