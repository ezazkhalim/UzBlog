'use client'

import { createClient } from "../../lib/client"
import { useRouter } from "next/navigation"

export default function SignOutButton() {
  const router = useRouter()
  
  const handleSignOut = async () => {
    const supabase = createClient()
    
    // 1. Supabase orqali cookieni o'chiramiz
    await supabase.auth.signOut()
    
    // 2. Server componentlarni yangilaymiz (keshni tozalash uchun)
    router.refresh()
    
    // 3. Login sahifasiga yo'naltiramiz
    router.push('/signin')
  }

  return (
    <button 
      onClick={handleSignOut}
      className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition"
    >
      Tizimdan chiqish
    </button>
  )
}