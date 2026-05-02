import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/login")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="prose p-6 prose-invert">
      <h2>Login page</h2>
    </div>
  )
}
