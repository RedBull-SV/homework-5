import type { ProductsPageProps } from '../types'
import CatalogLink from '../components/CatalogLink'
import Icon from '../components/Icon'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: ProductsPageProps) {
  if (status !== 'success') return <RequestState status={status} />

  const favorites = products.filter(product => favoriteIds.includes(product.id))
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Избранное</h1>
      {favorites.length > 0 ? (
        <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      ) : (
        <div className="banner rounded-3xl px-4 py-16 text-center">
          <Icon name="heart" className="mx-auto size-10 text-brand" />
          <p className="my-5 text-xl font-semibold">В избранном пока ничего нет</p>
          <CatalogLink />
        </div>
      )}
    </>
  )
}
