import {
  IconExclamationCircleFilled,
  IconHome,
  IconRefresh,
} from "@tabler/icons-react"
import type { ErrorRouteComponent } from "@tanstack/react-router"
import { Link } from "@tanstack/react-router"
import { Button } from "./ui/button"

export const ErrorLoadingPostList: ErrorRouteComponent = ({ error, reset }) => (
  <div className="flex min-h-[60vh] items-center justify-center p-6">
    <div className="w-full max-w-md space-y-6 text-center">
      <div className="space-y-2">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
          <IconExclamationCircleFilled className="size-16 text-red-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Oops!
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Something went wrong while loading the posts. Please try again.
        </p>
      </div>

      {error.message && (
        <details className="text-left">
          <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300">
            View error details
          </summary>
          <pre className="mt-2 overflow-auto rounded-lg bg-gray-100 p-4 text-xs text-red-600 dark:bg-gray-800 dark:text-red-400">
            {error.message}
          </pre>
        </details>
      )}

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button onClick={reset}>
          <IconRefresh />
          Try Again
        </Button>
        <br />
        <br />
        <Link to="/posts" params={{ page: 1 }} className="flex-1 sm:flex-none">
          <Button variant="outline" className="w-full">
            <IconHome />
            Open First Page
          </Button>
          <br />
          <br />
        </Link>
      </div>
    </div>
  </div>
)
