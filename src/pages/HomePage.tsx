import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h1 className="text-2xl font-bold mb-3">
        Создание веб-приложений с помощью React
      </h1>
      <p className="text-slate-600 mb-6">
        Проект на Vite + React + TypeScript с Tailwind CSS и React Router.
        Выберите способ отправки запросов на сервер:
      </p>
      <div className="flex gap-4">
        <Link
          to="/fetch"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Пример с Fetch
        </Link>
        <Link
          to="/axios"
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          Пример с Axios
        </Link>
      </div>
    </div>
  )
}