import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { productTitle } from '../translations'
import Category from './Category'
import Icon from './Icon'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  const action = isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'
  const title = productTitle(product.title)

  return (
    <article className="group relative flex min-w-0 flex-col rounded-2xl border border-line bg-white p-5 shadow-xs transition hover:border-violet-300 hover:shadow-md sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <Category name={product.category} />
        <button
          type="button"
          title={action}
          aria-label={`${action} — ${title}`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className="relative z-10 -my-1 -mr-1 rounded-full p-2 text-slate-400 transition hover:bg-violet-50 hover:text-brand aria-pressed:text-brand"
        >
          <Icon name="heart" className={isFavorite ? 'size-[22px] fill-current' : 'size-[22px]'} />
        </button>
      </div>
      <h3 className="mt-4 mb-7 text-lg leading-snug font-semibold wrap-anywhere">{title}</h3>
      <div className="mt-auto flex items-center justify-between gap-2">
        <p className="text-2xl font-bold tracking-tight">{product.price}</p>
        <Link to={`/products/${product.id}`} aria-label={`Подробнее о товаре ${title}`}
          className="flex items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0 after:rounded-2xl">
          Подробнее
          <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}
