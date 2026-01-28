import { getPublishedPosts } from "@/app/actions/posts";
import { PostCard } from "@/components/post-card";
import Link from "next/link";

export default async function PostsPage() {
  const posts = await getPublishedPosts();

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">All Posts</h1>
        <Link
          href="/posts/new"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white p-12 text-center">
          <p className="text-gray-500">No posts yet.</p>
          <Link
            href="/posts/new"
            className="mt-4 inline-block text-blue-600 hover:text-blue-700"
          >
            Create your first post
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              title={post.title}
              slug={post.slug}
              excerpt={post.excerpt}
              publishedAt={post.publishedAt}
            />
          ))}
        </div>
      )}
    </div>
  );
}
