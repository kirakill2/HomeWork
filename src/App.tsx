import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import FetchPage from './pages/FetchPage'
import AxiosPage from './pages/AxiosPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="fetch" element={<FetchPage />} />
          <Route path="axios" element={<AxiosPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}