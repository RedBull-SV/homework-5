import { categoryName } from '../translations'
import Icon from './Icon'

export default function Category({ name }: { name: string }) {
  const icon = name === 'beauty' || name === 'fragrances' || name === 'furniture' || name === 'groceries'
    ? name : 'tag'

  return (
    <span
      data-category={name}
      className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-[13px] font-medium text-slate-700 capitalize
        data-[category=beauty]:bg-pink-50 data-[category=beauty]:text-pink-700
        data-[category=fragrances]:bg-violet-50 data-[category=fragrances]:text-violet-700
        data-[category=furniture]:bg-amber-50 data-[category=furniture]:text-amber-800
        data-[category=groceries]:bg-emerald-50 data-[category=groceries]:text-emerald-800"
    >
      <Icon name={icon} className="size-4" />
      {categoryName(name)}
    </span>
  )
}
