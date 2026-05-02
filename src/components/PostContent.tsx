import type { Post } from "@/lib/types"
import { Link } from "@tanstack/react-router"
import ReactMarkdown from "react-markdown"
import { Button } from "./ui/button"

type PostContentProps = {
  post: Post
}

export const PostContent = ({ post }: PostContentProps) => {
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
          <h2 className="mb-2 text-3xl font-bold">{post.title}</h2>
          <p className="text-sm text-muted-foreground">
            By {post.author_email} &middot;{" "}
            {new Date(post.created_at).toLocaleDateString()}
          </p>
        </header>

        <div className="prose prose-invert">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>
    </div>
  )
}
