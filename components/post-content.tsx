import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface PostContentProps {
  title: string;
  content: string;
  publishedAt: Date | null;
}

export function PostContent({ title, content, publishedAt }: PostContentProps) {
  return (
    <article className="mx-auto max-w-2xl">
      <Link
        href="/posts"
        className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors mb-8"
      >
        <svg
          className="mr-2 h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to all posts
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          {title}
        </h1>
        {publishedAt && (
          <time className="mt-4 block text-gray-500">
            {formatDate(publishedAt)}
          </time>
        )}
      </header>

      <div className="prose prose-gray max-w-none">
        {content.split("\n").map((paragraph, index) => (
          <p key={index} className="mb-4 text-gray-700 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
