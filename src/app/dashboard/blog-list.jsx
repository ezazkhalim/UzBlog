'use client'

import { createClient } from "../../lib/client"
import { useRouter } from "next/navigation"

export default function BlogList({ blogs }) {
  const router = useRouter()
  const supabase = createClient()

  const handleDelete = async (id) => {
    const isConfirmed = confirm("Rostdan ham o'chirmoqchimisiz?")
    if (!isConfirmed) return

    const { error } = await supabase
      .from('blogs')
      .delete()
      .eq('id', id)

    if (error) {
      alert(error.message)
    } else {
      router.refresh() // O'chgandan keyin ro'yxatni yangilaydi
    }
  }

  if (!blogs || blogs.length === 0) {
    return <p className="text-gray-500 text-center py-4">Hozircha maqolalar yo&apos;q.</p>
  }

  return (
    <div className="grid gap-4">
      {blogs.map((blog) => (
        <div key={blog.id} className="bg-white p-5 rounded shadow border flex justify-between items-start">
          <div>
            <h4 className="font-bold text-xl text-gray-800">{blog.title}</h4>
            <p className="text-gray-600 mt-2">{blog.content}</p>
            <span className="text-xs text-gray-400 mt-4 block">
              {new Date(blog.created_at).toLocaleString()}
            </span>
          </div>
          <button 
            onClick={() => handleDelete(blog.id)}
            className="text-red-500 hover:text-red-700 text-sm font-semibold border border-red-200 px-3 py-1 rounded"
          >
            O&apos;chirish
          </button>
        </div>
      ))}
    </div>
  )
}