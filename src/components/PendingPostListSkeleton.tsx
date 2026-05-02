import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Skeleton } from "./ui/skeleton"

type PendingPostListSkeletonProps = {
  count: number
}

export const PendingPostListSkeleton = ({
  count,
}: PendingPostListSkeletonProps) => {
  return (
    <div className="mx-auto max-w-3xl p-6">
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} className="transition-colors hover:bg-accent/50">
          <CardHeader>
            <CardTitle>
              <Skeleton className="h-4 w-[250px]" />
            </CardTitle>
            <CardDescription>
              <Skeleton className="h-3 w-[200px]" />
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
