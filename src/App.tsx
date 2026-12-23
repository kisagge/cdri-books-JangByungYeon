import { Navigate, Route, Routes } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import { FavoritesPage } from '@/pages/FavoritesPage'
import { SearchPage } from '@/pages/SearchPage'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<SearchPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
