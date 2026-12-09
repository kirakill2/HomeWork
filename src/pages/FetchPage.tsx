import { useEffect, useState } from 'react'
import type { Post } from '../types/post'

export default function FetchPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=5'
        )
        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`)
        }
        const data: Post[] = await response.json()
        setPosts(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Неизвестная ошибка')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const handleAddPost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          body: 'Новый пост через fetch',
          userId: 1,
        }),
      })
      if (!response.ok) {
        throw new Error('Не удалось создать пост')
      }
      const createdPost: Post = await response.json()
      setPosts((prev) => [{ ...createdPost, id: Date.now() }, ...prev])
      setTitle('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка отправки')
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Запросы через Fetch API</h1>

      <form onSubmit={handleAddPost} className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Заголовок нового поста..."
          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg bg-white"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Отправить (POST)
        </button>
      </form>

      {loading && <p className="text-slate-500">Загрузка...</p>}
      {error && <p className="text-red-600 font-medium">{error}</p>}

      <ul className="space-y-3">
        {posts.map((post) => (
          <li
            key={post.id}
            className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm"
          >
            <h2 className="font-semibold text-lg">{post.title}</h2>
            <p className="text-slate-600 text-sm mt-1">{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}