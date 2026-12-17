import { useState } from 'react'
import type { ProductsPageProps } from '../types'
import { productTitle } from '../translations'
import Icon from '../components/Icon'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'

function normalize(text: string) {
  return text.toLowerCase().replaceAll('ё', 'е')
}

export default function CatalogPage({ products, status, ...favorites }: ProductsPageProps) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('default')
  const searchTerm = normalize(query)
  const matches = products.filter(({ title }) =>
    normalize(title).includes(searchTerm) || normalize(productTitle(title)).includes(searchTerm)
  )
  if (sort === 'asc') matches.sort((a, b) => a.price - b.price)
  if (sort === 'desc') matches.sort((a, b) => b.price - a.price)

  return (
    <>
      <section className="banner relative isolate overflow-hidden rounded-3xl px-4 py-7 sm:p-9">
        <div aria-hidden="true" className="layers absolute top-1/2 right-[16%] -z-10 hidden lg:block">
          <div /><div /><div />
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[32%] lg:block">
          <Icon name="beauty" className="absolute top-[19%] left-[12%] size-9 fill-white stroke-white" />
          <Icon name="beauty" className="absolute right-[13%] bottom-[23%] size-6 fill-white stroke-white" />
        </div>
        <h1 className="mb-5 text-3xl font-bold tracking-tight sm:text-[42px] sm:leading-tight">Каталог товаров</h1>
        <SearchForm onSearch={setQuery} hasQuery={Boolean(query)} />
      </section>

      {status !== 'success' ? <RequestState status={status} /> : (
        <section>
          <div className="mt-7 mb-4 flex flex-wrap items-center justify-between gap-2 sm:mt-9 sm:mb-5">
            <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight sm:text-2xl">
              {query ? 'Результаты поиска' : 'Все товары'}
              <span className="rounded-lg bg-violet-100 px-2.5 py-1 text-sm font-semibold text-violet-800">{matches.length}</span>
            </h2>
            <label className="relative flex items-center gap-2 py-2 text-sm font-medium text-slate-600 hover:text-brand">
              <Icon name="sort" className="size-4" />
              <select aria-label="Сортировка" value={sort} onChange={event => setSort(event.target.value)}
                className="cursor-pointer appearance-none pr-6">
                <option value="default">По умолчанию</option>
                <option value="asc">Сначала дешевле</option>
                <option value="desc">Сначала дороже</option>
              </select>
              <Icon name="down" className="pointer-events-none absolute right-0 size-4" />
            </label>
          </div>
          {matches.length > 0
            ? <ProductList products={matches} {...favorites} />
            : <p role="status" className="py-16 text-center text-lg">Ничего не найдено</p>}
        </section>
      )}
    </>
  )
}
