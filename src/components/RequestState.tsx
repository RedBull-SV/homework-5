import type { RequestStatus } from '../types'

interface RequestStateProps {
  status: Exclude<RequestStatus, 'success'>
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'error') {
    return <p role="alert" className="py-16 text-center font-medium text-red-800">Не удалось загрузить товары</p>
  }

  return (
    <p role="status" className="flex items-center justify-center gap-3 py-16 font-medium">
      <span className="size-5 rounded-full border-2 border-violet-200 border-t-brand motion-safe:animate-spin" />
      Загрузка товаров…
    </p>
  )
}
