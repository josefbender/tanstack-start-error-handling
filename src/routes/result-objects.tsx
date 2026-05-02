import { Button } from "@/components/ui/button"
import {
  createFileRoute,
  Link,
  notFound,
  redirect,
} from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"

const myServerFunctionSchema = z.object({
  parameter: z.string().default("default"),
})
const myServerFunctionFn = createServerFn()
  .inputValidator(myServerFunctionSchema)
  .handler(({ data }) => {
    if (data.parameter === "auth-error") {
      return { authenticationError: true }
    } else if (data.parameter === "not-found-error") {
      return { notFoundError: true }
    } else if (data.parameter === "input-error") {
      return { inputError: true }
    } else {
      return { result: "hello" }
    }
  })

export const Route = createFileRoute("/result-objects")({
  component: RouteComponent,
  validateSearch: myServerFunctionSchema,
  loaderDeps: ({ search: { parameter } }) => ({ parameter }),
  loader: async ({ deps }) => {
    const response = await myServerFunctionFn({
      data: { parameter: deps.parameter },
    })
    if (response.authenticationError) {
      console.log("Handling authentication error")
      throw redirect({ to: "/login" })
    } else if (response.notFoundError) {
      console.log("Handling not-found error")
      throw notFound()
    } else if (response.inputError) {
      console.log("Handling input error")
      throw new Error("Input error")
    } else {
      console.log("Result is :" + response.result)
    }
  },
})

function RouteComponent() {
  return (
    <div className="prose p-6 prose-invert">
      <h2>Result Objects</h2>
      <Button asChild>
        <Link to="/result-objects" search={{ parameter: "auth-error" }}>
          Call with auth-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/result-objects" search={{ parameter: "not-found-error" }}>
          Call with not-found-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/result-objects" search={{ parameter: "input-error" }}>
          Call with input-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/result-objects" search={{ parameter: "random-value" }}>
          Call with random-value
        </Link>
      </Button>
      <br />
      <br />
      <br />
      <br />
      <Button asChild variant={"secondary"}>
        <Link to="..">..</Link>
      </Button>
      <br />
      <br />
    </div>
  )
}
