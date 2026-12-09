import { useEffect, useState } from 'react'
import axios from 'axios'
import type { Post } from '../types/post'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000,
})

export default function AxiosPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState('')

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true)
        const response = await api.get<Post[]>('/posts', {
          params: { _limit: 5 },
        })
        setPosts(response.data)
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(err.message)
        } else {
          setError('Неизвестная ошибка запроса')
        }
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const response = await api.post<Post>('/posts', {
        title,
        body: 'Новый пост через axios',
        userId: 1,
      })
      setPosts((prev) => [{ ...response.data, id: Date.now() }, ...prev])
      setTitle('')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.message)
      }
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Запросы через Axios</h1>

      <form onSubmit={handleCreatePost} className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Заголовок нового поста..."
          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg bg-white"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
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