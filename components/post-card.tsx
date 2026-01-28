import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface PostCardProps {
  title: string;
  slug: string;
  excerpt: string | null;
  publishedAt: Date | null;
}

export function PostCard({ title, slug, excerpt, publishedAt }: PostCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/posts/${slug}`} className="block">
        <h2 className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors">
          {title}
        </h2>
        {publishedAt && (
          <time className="mt-2 block text-sm text-gray-500">
            {formatDate(publishedAt)}
          </time>
        )}
        {excerpt && (
          <p className="mt-3 text-gray-600 line-clamp-2">{excerpt}</p>
        )}
      </Link>
    </article>
  );
}
