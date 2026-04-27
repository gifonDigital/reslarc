"use client"

import { useState, useEffect } from "react"
import ArticleModal from "./ArticleModal"
import type { Article } from "@/types/article"

export default function AdminNewsList() {
  const [news, setNews] = useState<Article[]>([])
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/news")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`)
        return res.json()
      })
      .then((data) => setNews(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="p-8">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-2xl font-bold uppercase">Newsroom Management</h1>
          <p className="text-sm text-gray-500">
            Manage all RESLARC public announcements
          </p>
        </div>
        <a
          href="/admin/news/new"
          className="bg-black text-white px-6 py-2 text-sm font-bold uppercase"
        >
          + New Post
        </a>
      </div>

      <div className="bg-white border border-gray-200">
        {loading ? (
          <p className="p-6 text-sm text-gray-400">Loading articles...</p>
        ) : error ? (
          <p className="p-6 text-sm text-red-500">Error: {error}</p>
        ) : news.length === 0 ? (
          <p className="p-6 text-sm text-gray-400">No articles found.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-gray-400 border-b">
                <th className="p-4 font-bold">Date</th>
                <th className="p-4 font-bold">Title</th>
                <th className="p-4 font-bold">Category</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {news.map((item) => (
                <tr
                  key={item._id}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 text-gray-500">{item.date}</td>
                  <td className="p-4 font-medium">{item.title}</td>
                  <td className="p-4 text-gray-500">{item.category}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedArticle(item)}
                      className="text-reslarc-gold font-bold hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ArticleModal
        isOpen={!!selectedArticle}
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onDeleted={(id) => setNews((prev) => prev.filter((a) => a._id !== id))}
      />
    </div>
  )
}
