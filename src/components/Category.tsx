import Icon from './Icon'

const colors = {
  beauty: 'rounded-lg bg-pink-50 text-pink-700',
  fragrances: 'rounded-lg bg-violet-50 text-violet-700',
  furniture: 'rounded-lg bg-amber-50 text-amber-800',
  groceries: 'rounded-lg bg-emerald-50 text-emerald-800',
  tag: 'rounded-lg bg-slate-100 text-slate-700',
}

export default function Category({ name }: { name: string }) {
  const icon = name === 'beauty' || name === 'fragrances' || name === 'furniture' || name === 'groceries'
    ? name : 'tag'

  return (
    <span className={colors[icon]}>
      <span className="flex items-center gap-1.5 px-2.5 py-1 text-[13px] font-medium capitalize">
        <Icon name={icon} className="size-4" />
        {name}
      </span>
    </span>
  )
}
