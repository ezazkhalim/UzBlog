'use server'

import { createClient } from "../lib/server"
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

// --- AUTH FUNKSIYALARI ---

export async function signup(formData) {
  const supabase = await createClient()
  const email = formData.get('email')
  const password = formData.get('password')

  const { error } = await supabase.auth.signUp({ email, password })

  if (error) redirect('/login?error=' + error.message)
  redirect('/signin?message=Emailingizni tasdiqlang')
}

export async function login(formData) {
  const supabase = await createClient()

  const email = formData.get('email')
  const password = formData.get('password')

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    // Xato bo'lsa login sahifasiga qaytadi
    redirect('/login?error=' + encodeURIComponent(error.message))
  }

  // Muvaffaqiyatli bo'lsa dashboard'ga o'tkazadi
  redirect('/dashboard')
}
// --- BLOG FUNKSIYALARI ---

export async function createPost(formData) {
  const supabase = await createClient()

  // 3. Avval user login qilganini tekshiramiz (Xavfsizlik detali)
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Avval tizimga kiring")

  const title = formData.get('title')
  const content = formData.get('content')

  // 4. Bazaga yozish
  const { error } = await supabase.from('posts').insert([
    { title, content, author_id: user.id }
  ])

  if (error) return { error: error.message }

  // 5. MUHIM: Next.js ga "Sahifa o'zgardi, yangi postni ko'rsat" deymiz
  revalidatePath('/')
  redirect('/')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/signin')
}

export async function createBlog(formData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Avval tizimga kiring")

  const title = formData.get('title')
  const content = formData.get('content')

  const { error } = await supabase.from('blogs').insert([
    { title, content, user_id: user.id }
  ])

  if (error) throw new Error(error.message)

  revalidatePath('/dashboard')
}

export async function deleteBlog(blogId) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Avval tizimga kiring")

  const { error } = await supabase
    .from('blogs')
    .delete()
    .eq('id', blogId)
    .eq('user_id', user.id) // Security: only delete own blogs

  if (error) throw new Error(error.message)

  revalidatePath('/dashboard')
}