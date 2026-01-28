import Link from "next/link";

export function Navigation() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-gray-900">
          Blog
        </Link>
        <ul className="flex items-center gap-6">
          <li>
            <Link
              href="/posts"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              All Posts
            </Link>
          </li>
          <li>
            <Link
              href="/posts/new"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              New Post
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
