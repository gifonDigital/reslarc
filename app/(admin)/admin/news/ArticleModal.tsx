"use client"

import { X } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { Article } from "@/types/article"

interface ArticleModalProps {
  article: Article | null
  isOpen: boolean
  onClose: () => void
  onDeleted?: (id: string) => void // lets parent remove item from list instantly
}

export default function ArticleModal({
  article,
  isOpen,
  onClose,
  onDeleted,
}: ArticleModalProps) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen || !article) return null

  function handleEdit() {
    router.push(`/admin/news/${article!.slug}/edit`)
  }

  async function handleDelete() {
    const confirmed = confirm(
      `Delete "${article!.title}"? This cannot be undone.`,
    )
    if (!confirmed) return

    setDeleting(true)
    setError(null)

    try {
      const res = await fetch(`/api/news/${article!._id}`, { method: "DELETE" })
      if (!res.ok) throw new Error(`Server error: ${res.status}`)

      onDeleted?.(article!._id) // notify parent to remove from list
      onClose()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-sm">
      <div className="h-full w-full max-w-2xl bg-white p-10 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-reslarc-gold">
            Publication Review
          </span>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {article.title}
        </h1>

        <div className="flex gap-4 mb-8">
          <div className="px-3 py-1 bg-gray-100 text-xs font-semibold">
            {article.category}
          </div>
          <div className="text-xs text-gray-500 py-1">{article.date}</div>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="text-xs font-bold uppercase text-gray-400 mb-2">
              Excerpt
            </h3>
            <p className="text-gray-600 italic border-l-2 border-gray-200 pl-4">
              {article.excerpt ?? "No excerpt provided."}
            </p>
          </section>
          <section>
            <h3 className="text-xs font-bold uppercase text-gray-400 mb-2">
              Full Content
            </h3>
            <div
              className="prose prose-sm max-w-none text-gray-800"
              dangerouslySetInnerHTML={{ __html: article.content ?? "" }}
            />
          </section>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-500">Failed to delete: {error}</p>
        )}

        <div className="mt-12 pt-6 border-t flex gap-4">
          <button
            onClick={handleEdit}
            className="flex-1 bg-black text-white py-3 text-sm font-bold uppercase tracking-tighter hover:bg-gray-800 transition-colors"
          >
            Edit Publication
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex-1 border border-red-200 text-red-600 py-3 text-sm font-bold uppercase tracking-tighter hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  )
}
