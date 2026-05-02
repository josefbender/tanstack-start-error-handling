import { Link } from "@tanstack/react-router"
import { Button } from "./ui/button"
import { Skeleton } from "./ui/skeleton"

export const PendingPostContentSkeleton = () => {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="mb-4">
        <Link to="/mistake-1/posts">
          <Button variant="ghost" size="sm">
            &larr; Back to posts
          </Button>
          <br />
          <br />
        </Link>
      </div>

      <article>
        <header className="mb-6">
          <h2 className="mb-2 text-3xl font-bold">
            <Skeleton className="h-6 w-[250px]" />
          </h2>
          <p className="text-sm text-muted-foreground">
            <Skeleton className="h-4 w-[200px]" />
          </p>
        </header>

        <div className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
      </article>
    </div>
  )
}
