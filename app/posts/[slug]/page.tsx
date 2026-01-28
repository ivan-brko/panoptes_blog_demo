import { notFound } from "next/navigation";
import { getPostBySlug } from "@/app/actions/posts";
import { PostContent } from "@/components/post-content";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <PostContent
      title={post.title}
      content={post.content}
      publishedAt={post.publishedAt}
    />
  );
}
