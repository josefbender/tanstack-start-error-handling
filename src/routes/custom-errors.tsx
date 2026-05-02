import { Button } from "@/components/ui/button"
import { CustomError } from "@/custom-error"
import {
  createFileRoute,
  Link,
  notFound,
  redirect,
} from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"

export class AuthError extends CustomError<{}> {
  constructor() {
    super("User is logged out", {})
  }
}

type ResourseNotFoundErrorProperties = {
  resourseName: string
  resourseId: string
}
export class ResourseNotFoundError extends CustomError<ResourseNotFoundErrorProperties> {
  constructor(properties: ResourseNotFoundErrorProperties) {
    super(
      `No ${properties.resourseName} found with id: ${properties.resourseId}`,
      properties
    )
  }
}

type InputErrorProperties = { inputValue: string }
export class InputError extends CustomError<InputErrorProperties> {
  constructor(properties: InputErrorProperties) {
    super(`Unexpected input value: '${properties.inputValue}'`, properties)
  }
}

const myServerFunctionSchema = z.object({
  parameter: z.string().default("default"),
})
const myServerFunctionFn = createServerFn()
  .inputValidator(myServerFunctionSchema)
  .handler(({ data }) => {
    if (data.parameter === "auth-error") {
      throw new AuthError()
    } else if (data.parameter === "not-found-error") {
      throw new ResourseNotFoundError({
        resourseName: "Post",
        resourseId: "some-post-id",
      })
    } else if (data.parameter === "input-error") {
      throw new InputError({ inputValue: "user-input" })
    } else {
      return "hello"
    }
  })

export const Route = createFileRoute("/custom-errors")({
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
        if (e instanceof AuthError) {
          console.log("Handling AuthError")
          throw redirect({ to: "/login" })
        } else if (e instanceof ResourseNotFoundError) {
          console.log("Handling ResourseNotFoundError")
          throw notFound()
        } else if (e instanceof InputError) {
          console.log(
            "Handling InputError, with input",
            e.properties.inputValue
          )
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
      <h2>Custom Errors</h2>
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
