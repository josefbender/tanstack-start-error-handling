import { Button } from "@/components/ui/button"
import { createFileRoute, Link } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="prose p-6 prose-invert">
      <h2>Error Handling Patterns</h2>
      <Button asChild>
        <Link to="/standard-errors">Standard Errors</Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/custom-errors">Custom Errors</Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/result-objects">Result Objects</Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/inline-error-handling">Inline Error Handling</Link>
      </Button>
    </div>
  )
}
