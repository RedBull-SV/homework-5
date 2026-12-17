import { useParams } from 'react-router-dom'
import type { ProductsPageProps } from '../types'
import { productTitle } from '../translations'
import CatalogLink from '../components/CatalogLink'
import Category from '../components/Category'
import Icon from '../components/Icon'
import RequestState from '../components/RequestState'

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductsPageProps) {
  const { id } = useParams()
  if (status !== 'success') return <RequestState status={status} />

  const product = products.find(item => String(item.id) === id)
  if (!product) {
    return (
      <section className="rounded-3xl border border-line bg-white px-4 py-16 text-center">
        <h1 className="mb-5 text-3xl font-bold">Товар не найден</h1>
        <CatalogLink />
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)
  return (
    <div className="mx-auto max-w-3xl">
      <CatalogLink />
      <article className="mt-5 flex flex-col items-start rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-10">
        <Category name={product.category} />
        <h1 className="my-6 text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl">{productTitle(product.title)}</h1>
        <div className="flex w-full flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
          <p className="text-3xl font-bold">{product.price}</p>
          <button type="button" aria-pressed={isFavorite} onClick={() => onToggleFavorite(product.id)}
            className="flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-violet-800 aria-pressed:bg-violet-50 aria-pressed:text-violet-800">
            <Icon name="heart" className={isFavorite ? 'size-5 fill-current' : 'size-5'} />
            {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
          </button>
        </div>
      </article>
    </div>
  )
}
