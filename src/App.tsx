import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product } from './types'
import type { ProductsResponse, RequestStatus } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  function toggleFavorite(id: number) {
    setFavoriteIds(ids => ids.includes(id)
      ? ids.filter(favoriteId => favoriteId !== id)
      : [...ids, id])
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)

        const data: ProductsResponse = await response.json()
        setProducts(data.products)
        setStatus('success')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [])

  const pageProps = { products, status, favoriteIds, onToggleFavorite: toggleFavorite }

  return (
    <>
      <Navigation count={favoriteIds.length} />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <Routes>
          <Route path="/" element={<CatalogPage {...pageProps} />} />
          <Route path="/favorites" element={<FavoritesPage {...pageProps} />} />
          <Route path="/products/:id" element={<ProductPage {...pageProps} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
