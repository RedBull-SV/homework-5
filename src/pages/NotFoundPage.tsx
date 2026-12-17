import CatalogLink from '../components/CatalogLink'

export default function NotFoundPage() {
  return (
    <section className="banner rounded-3xl px-4 py-16 text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="my-5 text-3xl font-bold">Маршрут не найден</h1>
      <CatalogLink />
    </section>
  )
}
