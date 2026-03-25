'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getBadges() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('badges')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching badges:', error)
    return []
  }
  return data
}

export async function getBadge(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('badges')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) {
    console.error('Error fetching badge:', error)
    return null
  }
  return data
}

export async function deleteBadge(id: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('badges')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting badge:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/badges')
  revalidatePath('/student')
  return { success: true }
}

export async function createBadge(formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const icon = formData.get('icon') as string
  const category = formData.get('category') as string

  if (!title) {
    return { error: 'العنوان مطلوب' }
  }

  const { error } = await supabase
    .from('badges')
    .insert({
      title,
      description,
      icon,
      category
    })

  if (error) {
    console.error('Error creating badge:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/badges')
  revalidatePath('/student')
  return { success: true }
}

export async function updateBadge(id: string, formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const icon = formData.get('icon') as string
  const category = formData.get('category') as string

  if (!title) {
    return { error: 'العنوان مطلوب' }
  }

  const { error } = await supabase
    .from('badges')
    .update({
      title,
      description,
      icon,
      category
    })
    .eq('id', id)

  if (error) {
    console.error('Error updating badge:', error)
    return { error: error.message }
  }

  revalidatePath('/admin/badges')
  revalidatePath('/student')
  return { success: true }
}
