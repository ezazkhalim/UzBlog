'use client'

import { createClient } from "../../lib/client"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function CreateBlogForm({ userId }) {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!title || !content) return

    setLoading(true)
    const supabase = createClient()

    // 1. Bazaga yozish
    const { error } = await supabase
      .from('blogs')
      .insert({ title, content, user_id: userId }) // userId ni propdan olamiz

    if (error) {
      alert('Xatolik: ' + error.message)
    } else {
      // 2. Formani tozalash va sahifani yangilash
      setTitle('')
      setContent('')
      router.refresh() // <--- Bu ro'yxatni yangilab beradi
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleCreate} className="bg-white p-4 rounded shadow mb-6 border">
      <h3 className="text-lg font-bold mb-3">Yangi maqola yozish</h3>
      <div className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Mavzu (Title)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <textarea
          placeholder="Mazmun (Content)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-2 rounded w-full h-24"
          required
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Saqlanmoqda...' : 'Saqlash'}
        </button>
      </div>
    </form>
  )
}