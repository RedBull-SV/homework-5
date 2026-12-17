import type { FavoriteProps, Product } from '../types'
import ProductCard from './ProductCard'

interface ProductListProps extends FavoriteProps {
  products: Product[]
}

export default function ProductList({ products, favoriteIds, onToggleFavorite }: ProductListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
