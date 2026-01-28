import { PostForm } from "@/components/post-form";

export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Create New Post</h1>
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <PostForm />
      </div>
    </div>
  );
}
