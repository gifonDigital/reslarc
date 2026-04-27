"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor"

export default function CreateNewsPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    excerpt: "",
    image: "",
    content: "", // This will hold the HTML from Tiptap
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Basic validation to ensure the editor isn't empty
    if (!formData.content || formData.content === "<p></p>") {
      alert("Please provide some content for the publication.")
      return
    }

    setIsSubmitting(true)

    const res = await fetch("/api/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (res.ok) {
      router.push("/admin/news")
      router.refresh()
    } else {
      alert("Failed to publish article.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white border border-border shadow-sm">
      <h1 className="text-2xl font-bold tracking-tight uppercase text-foreground mb-8 border-b pb-4">
        Draft Publication
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">
              Title
            </label>
            <input
              required
              type="text"
              className="w-full p-3 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">
              Category
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Expansion, Partnership"
              className="w-full p-3 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            />
          </div>
{/* 
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">
              Image
            </label>
            <input
              required
              type="file"
              accept="image/*"
              placeholder="e.g., Expansion, Partnership"
              className="w-full p-3 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
            />
          </div> */}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">
            Excerpt (Short Summary)
          </label>
          <textarea
            required
            rows={3}
            className="w-full p-3 border border-border focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            value={formData.excerpt}
            onChange={(e) =>
              setFormData({ ...formData, excerpt: e.target.value })
            }
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">
            Full Content
          </label>
          <SimpleEditor
            onChange={(html) => setFormData({ ...formData, content: html })}
            initialContent={formData.content}
          />
          <div
          // className="border border-border bg-white min-h-75 w-full overflow-hidden"
          >
            {/* Pass a callback function to the editor. 
               Ensure your SimpleEditor component accepts an 'onChange' prop.
            */}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-black text-white py-3 text-sm font-semibold uppercase tracking-wider hover:bg-reslarc-gold transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "Publishing..." : "Publish Article"}
        </button>
      </form>
    </div>
  )
}
