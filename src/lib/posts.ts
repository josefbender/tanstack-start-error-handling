import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"
import { getAllPostsWithPagination, getPostById } from "./db"

export const getAllPostsWithPaginationFn = createServerFn()
  .inputValidator(z.object({ page: z.number().int().min(1) }))
  .handler(({ data }) => getAllPostsWithPagination(data.page))

export const getPostByIdFn = createServerFn()
  .inputValidator(z.object({ id: z.string() }))
  .handler(({ data }) => getPostById(data.id))
