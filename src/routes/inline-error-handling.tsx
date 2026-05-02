import { Button } from "@/components/ui/button"
import {
  createFileRoute,
  Link,
  notFound,
  redirect,
} from "@tanstack/react-router"
import { createServerFn, useServerFn } from "@tanstack/react-start"
import { z } from "zod"

const myServerFunctionSchema = z.object({
  parameter: z.string().default("default"),
})
const myServerFunctionFn = createServerFn()
  .inputValidator(myServerFunctionSchema)
  .handler(({ data }) => {
    if (data.parameter === "auth-error") {
      throw redirect({ to: "/login" })
    } else if (data.parameter === "not-found-error") {
      throw notFound()
    } else if (data.parameter === "input-error") {
      throw Error("Input error message...")
    } else {
      return "hello"
    }
  })

export const Route = createFileRoute("/inline-error-handling")({
  component: RouteComponent,
  validateSearch: myServerFunctionSchema,
  loaderDeps: ({ search: { parameter } }) => ({ parameter }),
  loader: async ({ deps }) => {
    const result = await myServerFunctionFn({
      data: { parameter: deps.parameter },
    })
    console.log("Result is :" + result)
  },
})

function RouteComponent() {
  // myFunction() handles redirect and notFound correctly
  const myFunction = useServerFn(myServerFunctionFn)

  return (
    <div className="prose p-6 prose-invert">
      <h2>Inline Error Handling</h2>
      <Button asChild>
        <Link to="/inline-error-handling" search={{ parameter: "auth-error" }}>
          Call with auth-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link
          to="/inline-error-handling"
          search={{ parameter: "not-found-error" }}
        >
          Call with not-found-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link to="/inline-error-handling" search={{ parameter: "input-error" }}>
          Call with input-error
        </Link>
      </Button>
      <br />
      <br />
      <Button asChild>
        <Link
          to="/inline-error-handling"
          search={{ parameter: "random-value" }}
        >
          Call with random-value
        </Link>
      </Button>
      <br />
      <br />
      <Button onClick={() => myFunction({ data: { parameter: "auth-error" } })}>
        Call On Click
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
