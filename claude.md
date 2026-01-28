# Blog Application

Full-stack TypeScript blog built with Next.js 16, React 19, and Prisma. Uses the App Router with Server Components and Server Actions for data mutations.

## Tech Stack

- **Next.js** 16.1.6 (App Router)
- **React** 19.2.3
- **Tailwind CSS** 4
- **Prisma ORM** 6.19 with SQLite
- **TypeScript** 5 (strict mode)

## Project Structure

```
app/                    # Next.js App Router
  actions/              # Server Actions ("use server")
  posts/                # Post routes ([slug], new)
components/             # Reusable React components
lib/                    # Utilities and Prisma client
prisma/                 # Database schema and migrations
```

## Architecture Patterns

- **Server Components**: Default (no directive needed)
- **Client Components**: `"use client"` directive at file top (e.g., `components/post-form.tsx`)
- **Server Actions**: `"use server"` directive in `app/actions/`, handle form submissions and mutations
- **Prisma**: Singleton pattern in `lib/prisma.ts` to prevent multiple instances in development

## Coding Conventions

- Use `@/*` path alias for imports (e.g., `import { prisma } from "@/lib/prisma"`)
- Named exports: `export function ComponentName()`
- Tailwind utility classes inline
- Mobile-first responsive design (`sm:`, `md:` prefixes)

## Common Commands

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run lint             # Run ESLint
npx prisma studio        # Database GUI
npx prisma migrate dev   # Create migration
```

## Database Schema

Single `Post` model with fields:
- `id` (Int, autoincrement)
- `title`, `slug` (unique), `content`, `excerpt` (optional)
- `status` (default: "published")
- `createdAt`, `updatedAt`, `publishedAt`

## Key Files

- `lib/prisma.ts` - Database client singleton
- `lib/utils.ts` - Utilities (generateSlug, formatDate, cn)
- `app/actions/posts.ts` - Post CRUD operations (createPost, getPublishedPosts, getPostBySlug)
- `components/post-form.tsx` - Client component with useActionState for form handling
