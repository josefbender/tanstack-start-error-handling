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
      throw new Error("Authentication Error")
    } else if (data.parameter === "not-found-error") {
      throw new Error("Not Found Error")
    } else if (data.parameter === "input-error") {
      throw new Error("Input Error")
    } else {
      return "hello"
    }
  })

export const Route = createFileRoute("/standard-errors")({
  component: RouteComponent,
  validateSearch: myServerFunctionSchema,
  loaderDeps: ({ search: { parameter } }) => ({ parameter }),
  loader: async ({ deps }) => {
    try {
      const response = await myServerFunctionFn({
        data: { parameter: deps.parameter },
      })
      console.log("No errors, result is:" + response)
    } catch (e) {
      if (e instanceof Error) {
        console.log("catched error with message:" + e.message)
        if (e.message === "Authentication error") {
          console.log("handling Authentication Error")
          throw redirect({ to: "/login" })
        } else if (e.message === "Not Found Error") {
          console.log("handling Not Found Error")
          throw notFound()
        } else if (e.message === "Input Error") {
          throw e
        }
      } else {
        console.log("catched unknown error:", e)
      }
    }
  },
})

function RouteComponent() {
  return (
    <div className="prose p-6 prose-invert">
      <h2>Standard Errors</h2>
      <Button asChild>
        <Link to="/standard-errors" search={{ parameter: "auth-error" }}>
          Call with auth-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/standard-errors" search={{ parameter: "not-found-error" }}>
          Call with not-found-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/standard-errors" search={{ parameter: "input-error" }}>
          Call with input-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/standard-errors" search={{ parameter: "random-value" }}>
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
