import { IconError404, IconHome } from "@tabler/icons-react"
import type { NotFoundRouteComponent } from "@tanstack/react-router"
import { Link } from "@tanstack/react-router"
import { Button } from "./ui/button"

export const PostNotFound: NotFoundRouteComponent = () => (
  <div className="flex min-h-[60vh] items-center justify-center p-6">
    <div className="w-full max-w-md space-y-6 text-center">
      <div className="space-y-2">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
          <IconError404 className="size-16 text-red-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Post Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          The requested post could not be found
        </p>
      </div>

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/" className="flex-1 sm:flex-none">
          <Button variant="outline" className="w-full">
            <IconHome />
            Back to Homepage
          </Button>
          <br />
          <br />
        </Link>
      </div>
    </div>
  </div>
)
