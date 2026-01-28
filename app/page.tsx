import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
        Welcome to the Blog
      </h1>
      <p className="mt-4 text-lg text-gray-600 max-w-md">
        Share your thoughts and ideas with the world.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/posts"
          className="rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          View All Posts
        </Link>
        <Link
          href="/posts/new"
          className="rounded-md border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Create a Post
        </Link>
      </div>
    </div>
  );
}
