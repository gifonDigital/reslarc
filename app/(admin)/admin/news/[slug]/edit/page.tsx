"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor"

export default function EditArticlePage() {
  const params = useParams()
  const slug = params
    ? Array.isArray(params.slug)
      ? params.slug[0]
      : params.slug
    : null // ✅ fixes the const error
  const router = useRouter()

  const [articleId, setArticleId] = useState<string | null>(null) // ✅ store the _id
  const [form, setForm] = useState({
    title: "",
    category: "",
    excerpt: "",
    content: "",
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Fetch the article on load

  useEffect(() => {
    if (!slug) return
    fetch("/api/news")
      .then((res) => res.json())
      .then((articles) => {
        const article = articles.find((a: any) => a.slug === slug)
        if (!article) return router.push("/admin/news")
        setArticleId(article._id) // ✅ capture the MongoDB _id
        setForm({
          title: article.title,
          category: article.category,
          excerpt: article.excerpt,
          content: article.content,
        })
      })
      .catch(() => setError("Failed to load article"))
      .finally(() => setLoading(false))
  }, [slug])

  async function handleSave() {
    if (!articleId) return
    setSaving(true)
    setError(null)

    try {
      const res = await fetch(`/api/news/${articleId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      router.push("/admin/news")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="p-8 text-sm text-gray-400">Loading...</p>

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold uppercase mb-8">Edit Publication</h1>

      <div className="space-y-6">
        {[
          { label: "Title", key: "title" },
          { label: "Category", key: "category" },
          { label: "Excerpt", key: "excerpt" },
        ].map(({ label, key }) => (
          <div key={key}>
            <label className="text-xs font-bold uppercase text-gray-400 block mb-1">
              {label}
            </label>
            <input
              value={form[key as keyof typeof form]}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, [key]: e.target.value }))
              }
              className="w-full border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:border-black"
            />
          </div>
        ))}

        <div>
          <label className="text-xs font-bold uppercase text-gray-400 block mb-1">
            Content (HTML)
          </label>
          <div
            className="w-full border border-gray-200 text-sm focus:outline-none overflow-hidden focus:border-black mb-4">

                      {/* <SimpleEditor
                        onChange={(html) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                        initialContent={form.content}
                        /> */}
                      <SimpleEditor
                        onChange={(html) => setForm((prev) => ({ ...prev, content: html }))}
                        initialContent={form.content}
                        />
                        </div>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

      <div className="mt-8 flex gap-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-black text-white px-8 py-3 text-sm font-bold uppercase disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
        <button
          onClick={() => router.push("/admin/news")}
          className="border border-gray-200 px-8 py-3 text-sm font-bold uppercase hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
