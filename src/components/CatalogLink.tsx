import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function CatalogLink() {
  return (
    <Link to="/" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
      <Icon name="arrow" className="size-5 rotate-180" />
      В каталог
    </Link>
  )
}
