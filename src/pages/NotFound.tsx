import { Button } from '@/components/Button'
import { Mark } from '@/components/Logo'
import { ROUTES } from '@/lib/content'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      <Mark className="size-16" />
      <h1 className="mt-6 text-4xl font-medium tracking-tight">This page isn't here.</h1>
      <p className="mt-3 text-muted">The link may be old. The free check still works.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button to={ROUTES.login}>Get started</Button><Button to={ROUTES.home} variant="ghost">Home</Button></div>
    </section>
  )
}
