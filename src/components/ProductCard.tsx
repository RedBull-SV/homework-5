import type { Product } from '../types'
import Category from './Category'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col items-start rounded-2xl border border-line bg-white p-5 shadow-xs">
      <Category name={product.category} />
      <h3 className="mt-4 mb-6 text-lg leading-snug font-semibold wrap-anywhere">{product.title}</h3>
      <p className="mt-auto text-2xl font-bold">{product.price}</p>
    </article>
  )
}
