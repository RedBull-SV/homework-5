const paths = {
  logo: 'm2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  heart: 'M12 21C10 19 2 14 2 8.5 2 3 8 1 12 6c4-5 10-3 10 2.5C22 14 14 19 12 21Z',
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15.2 15.2 21 21',
  clear: 'm6 6 12 12M6 18 18 6',
  sort: 'M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4',
  down: 'm6 9 6 6 6-6',
  beauty: 'M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6m-3-3h6m-3 12v4m-2-2h4',
  fragrances: 'M9 3h6v4H9zM12 7v3M5 14q0-4 4-4h6q4 0 4 4v4q0 3-3 3H8q-3 0-3-3zM10 15h4',
  furniture: 'M5 10V7q0-3 3-3h8q3 0 3 3v3M5 19v2m14-2v2M7 15v-2a2.5 2.5 0 0 0-5 0v3q0 3 3 3h14q3 0 3-3v-3a2.5 2.5 0 0 0-5 0v2Z',
  groceries: 'M12 8c-7-4-11 2-8 9 2 5 4 5 8 3 4 2 6 2 8-3 3-7-1-13-8-9ZM12 8Q12 4 9 3m4 2q0-3 5-3-1 4-5 3Z',
  tag: 'M3 3h9l9 9-9 9-9-9ZM8 8h.1',
}

interface IconProps {
  name: keyof typeof paths
  className?: string
}

export default function Icon({ name, className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={paths[name]} />
    </svg>
  )
}
