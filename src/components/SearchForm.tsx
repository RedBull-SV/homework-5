import { useState, type FormEvent } from 'react'
import Icon from './Icon'

interface SearchFormProps {
  onSearch: (query: string) => void
  hasQuery: boolean
}

export default function SearchForm({ onSearch, hasQuery }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (!query) {
      setError('Введите название товара')
      return
    }
    if ([...query].length < 2) {
      setError('Введите минимум 2 символа')
      return
    }
    setError('')
    onSearch(query)
  }

  function clearSearch() {
    setValue('')
    setError('')
    onSearch('')
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative max-w-xl">
      <div className="flex items-center rounded-2xl bg-white p-1.5 pl-3 shadow-sm focus-within:ring-2 focus-within:ring-violet-500 sm:pl-4">
        <Icon name="search" className="mr-2 size-5 shrink-0 text-slate-500" />
        <input
          aria-label="Название товара"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          value={value}
          onChange={event => setValue(event.target.value)}
          placeholder="Поиск по названию"
          className="min-w-0 flex-1 text-sm outline-none placeholder:text-slate-500 sm:text-base"
        />
        {(value || hasQuery) && (
          <button type="button" aria-label="Сбросить поиск" onClick={clearSearch}
            className="p-1 text-slate-500 hover:text-violet-700 sm:p-2">
            <Icon name="clear" />
          </button>
        )}
        <button type="submit" className="ml-1 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-violet-800 sm:px-7 sm:text-base">
          Найти
        </button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm font-medium text-red-800">{error}</p>}
    </form>
  )
}
