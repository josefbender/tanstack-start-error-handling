import { notFound } from "@tanstack/react-router"
import type { Post } from "./types"

const posts: Post[] = [
  {
    id: "getting-started-with-tanstack-router",
    title: "Getting Started with TanStack Router",
    author_email: "user-1@example.com",
    created_at: "2024-02-15T10:30:00Z",
    content:
      "TanStack Router is a fully type-safe router for React applications. It provides incredible developer experience with features like nested layouts, search params validation, and automatic code-splitting. In this post, we'll explore how to set up your first routes and leverage the power of type-safe navigation.",
  },
  {
    id: "react-server-components-deep-dive",
    title: "React Server Components: A Deep Dive",
    author_email: "user-2@example.com",
    created_at: "2025-03-01T14:20:00Z",
    content:
      "Server Components represent a paradigm shift in how we build React applications. They allow us to render components on the server, reducing bundle size and improving performance. This article explores the mental model behind Server Components, how they differ from traditional client components, and when to use each approach.",
  },
  {
    id: "optimizing-data-fetching-with-tanstack-query",
    title: "Optimizing Data Fetching with TanStack Query",
    author_email: "user-3@example.com",
    created_at: "2024-03-08T09:15:00Z",
    content:
      "TanStack Query (formerly React Query) revolutionizes data fetching in React. With features like automatic caching, background refetching, and optimistic updates, it eliminates the need for complex state management. Learn how to implement efficient data fetching patterns and improve your app's user experience.",
  },
  {
    id: "building-type-safe-forms-with-tanstack-form",
    title: "Building Type-Safe Forms with TanStack Form",
    author_email: "user-4@example.com",
    created_at: "2024-03-12T16:45:00Z",
    content:
      "TanStack Form brings type-safety and powerful validation to React forms. Unlike traditional form libraries, it provides framework-agnostic form state management with first-class TypeScript support. Discover how to build complex forms with field-level validation, async validation, and seamless integration with your existing React applications.",
  },
  {
    id: "understanding-react-concurrent-features",
    title: "Understanding React Concurrent Features",
    author_email: "user-5@example.com",
    created_at: "2023-03-18T11:30:00Z",
    content:
      "React's concurrent features allow your app to remain responsive during heavy rendering. Learn about Suspense, transitions, and how to leverage these powerful tools to build faster, more responsive applications. We'll explore real-world use cases and performance optimization strategies.",
  },
  {
    id: "mastering-css-in-js-with-emotion",
    title: "Mastering CSS-in-JS with Emotion",
    author_email: "user-6@example.com",
    created_at: "2024-03-22T14:15:00Z",
    content:
      "Emotion provides powerful and flexible CSS-in-JS capabilities. Discover how to create dynamic, performant styles with excellent TypeScript support. This guide covers composition patterns, theming, and best practices for maintaining scalable styles in large applications.",
  },
  {
    id: "advanced-typescript-patterns-for-react",
    title: "Advanced TypeScript Patterns for React",
    author_email: "user-7@example.com",
    created_at: "2021-04-02T09:00:00Z",
    content:
      "Take your React TypeScript skills to the next level with advanced patterns. Learn about discriminated unions, generic components, conditional types, and how to create type-safe APIs that catch errors at compile time. Perfect for teams building robust, maintainable applications.",
  },
  {
    id: "building-accessible-react-applications",
    title: "Building Accessible React Applications",
    author_email: "user-8@example.com",
    created_at: "2023-04-10T13:45:00Z",
    content:
      "Accessibility isn't optional—it's essential. Learn how to build React applications that work for everyone, including users with disabilities. This comprehensive guide covers ARIA attributes, keyboard navigation, screen reader support, and automated accessibility testing.",
  },
  {
    id: "react-performance-optimization-techniques",
    title: "React Performance Optimization Techniques",
    author_email: "user-9@example.com",
    created_at: "2026-04-15T10:20:00Z",
    content:
      "Slow React apps frustrate users. Discover proven techniques to optimize performance: memoization strategies, virtualization, code splitting, and bundle size reduction. We'll also explore performance profiling tools and how to identify bottlenecks in your application.",
  },
  {
    id: "state-management-in-2024",
    title: "State Management in 2024: A Complete Guide",
    author_email: "user-10@example.com",
    created_at: "2024-04-20T15:30:00Z",
    content:
      "The React state management landscape has evolved dramatically. Compare different approaches: Context API, Zustand, Jotai, Redux Toolkit, and more. Learn when to use each solution and how to choose the right tool for your specific use case.",
  },
  {
    id: "testing-react-applications-with-vitest",
    title: "Testing React Applications with Vitest",
    author_email: "user-11@example.com",
    created_at: "2026-04-25T08:15:00Z",
    content:
      "Vitest brings blazing-fast testing to React applications. Learn how to write effective unit tests, integration tests, and component tests. This guide covers mocking, test utilities, coverage reports, and best practices for maintaining a robust test suite.",
  },
  {
    id: "micro-frontend-architecture-with-module-federation",
    title: "Micro-Frontend Architecture with Module Federation",
    author_email: "user-13@example.com",
    created_at: "2022-05-08T14:30:00Z",
    content:
      "Module Federation enables true micro-frontend architectures. Learn how to split large applications into independently deployable pieces while maintaining seamless user experience. This guide covers setup, sharing dependencies, and deployment strategies.",
  },
  {
    id: "react-hooks-best-practices",
    title: "React Hooks: Best Practices and Common Pitfalls",
    author_email: "user-14@example.com",
    created_at: "2025-05-15T09:45:00Z",
    content:
      "Hooks transformed React development, but they come with subtle gotchas. Learn the rules of hooks, common mistakes to avoid, and patterns for creating custom hooks. We'll cover useEffect dependencies, useCallback optimization, and more.",
  },
  {
    id: "building-real-time-apps-with-websockets",
    title: "Building Real-Time Apps with WebSockets",
    author_email: "user-15@example.com",
    created_at: "2026-05-22T16:00:00Z",
    content:
      "Real-time features are increasingly expected in modern web apps. Learn how to implement WebSocket connections in React, handle reconnection logic, and manage real-time state updates. Perfect for chat apps, collaborative tools, and live dashboards.",
  },
  {
    id: "progressive-web-apps-with-react",
    title: "Progressive Web Apps with React",
    author_email: "user-16@example.com",
    created_at: "2024-05-28T11:15:00Z",
    content:
      "PWAs combine the best of web and native apps. Discover how to add offline support, push notifications, and home screen installation to your React applications. This comprehensive guide covers service workers, caching strategies, and app manifests.",
  },
  {
    id: "graphql-and-react-a-perfect-match",
    title: "GraphQL and React: A Perfect Match",
    author_email: "user-17@example.com",
    created_at: "2020-06-03T13:30:00Z",
    content:
      "GraphQL revolutionizes how React apps fetch data. Learn to build efficient, type-safe data layers with GraphQL, Apollo Client, and code generation. We'll cover queries, mutations, subscriptions, and optimal caching strategies.",
  },
  {
    id: "react-native-for-web-developers",
    title: "React Native for Web Developers",
    author_email: "user-18@example.com",
    created_at: "2025-06-10T10:00:00Z",
    content:
      "Leverage your React skills to build native mobile apps. This guide helps web developers transition to React Native, covering key differences, platform-specific APIs, and strategies for sharing code between web and mobile platforms.",
  },
  {
    id: "animation-in-react-with-framer-motion",
    title: "Animation in React with Framer Motion",
    author_email: "user-19@example.com",
    created_at: "2026-06-17T15:45:00Z",
    content:
      "Framer Motion makes complex animations simple and declarative. Learn to create smooth, performant animations and gestures. This tutorial covers layout animations, variants, and orchestrating complex animation sequences.",
  },
  {
    id: "error-boundaries-and-error-handling",
    title: "Error Boundaries and Error Handling in React",
    author_email: "user-20@example.com",
    created_at: "2025-06-24T09:30:00Z",
    content:
      "Robust error handling prevents your app from crashing. Learn how to implement error boundaries, handle async errors, and create graceful fallback UIs. We'll also cover error logging, monitoring, and recovery strategies.",
  },
  {
    id: "monorepo-management-with-turborepo",
    title: "Monorepo Management with Turborepo",
    author_email: "user-21@example.com",
    created_at: "2024-07-01T12:15:00Z",
    content:
      "Turborepo supercharges monorepo workflows with intelligent caching and parallel execution. Learn how to structure a monorepo, share packages, and optimize build times. Perfect for teams managing multiple related projects.",
  },
  {
    id: "react-18-features-you-should-know",
    title: "React 18 Features You Should Know",
    author_email: "user-22@example.com",
    created_at: "2024-07-08T14:00:00Z",
    content:
      "React 18 introduced game-changing features. Explore automatic batching, startTransition, useDeferredValue, and streaming SSR. This guide shows how these features improve performance and user experience in real applications.",
  },
  {
    id: "building-design-systems-in-react",
    title: "Building Design Systems in React",
    author_email: "user-23@example.com",
    created_at: "2024-07-15T10:45:00Z",
    content:
      "Design systems ensure consistency across products. Learn how to build reusable component libraries, establish design tokens, and create comprehensive documentation. We'll cover Storybook, component API design, and versioning strategies.",
  },
  {
    id: "security-best-practices-for-react-apps",
    title: "Security Best Practices for React Apps",
    author_email: "user-24@example.com",
    created_at: "2024-07-22T16:20:00Z",
    content:
      "Security should be a priority from day one. Learn to prevent XSS attacks, secure authentication, protect sensitive data, and implement Content Security Policy. This guide covers common vulnerabilities and how to avoid them in React applications.",
  },
]

const DB_DELAY = 500 // Simulate network/database latency

const simulateDelay = () => new Promise((res) => setTimeout(res, DB_DELAY))

export async function getAllPostsWithPagination(page: number) {
  await simulateDelay()
  if (page < 1) {
    throw new Error("Invalid page number")
  }
  const pageSize = 5
  const totalPosts = posts.length
  const totalPages = Math.ceil(totalPosts / pageSize)
  const paginatedPosts = posts.slice((page - 1) * pageSize, page * pageSize)
  return {
    posts: paginatedPosts,
    pagination: {
      page,
      pageSize,
      totalPages,
      totalPosts,
    },
  }
}

export async function getPostById(id: string) {
  await simulateDelay()
  console.log("Getting post")
  const post = posts.find((p) => p.id === id)
  if (!post) {
    throw notFound()
  }
  return post
}
