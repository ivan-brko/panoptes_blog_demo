"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { generateSlug } from "@/lib/utils";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const excerpt = formData.get("excerpt") as string | null;

  if (!title || !content) {
    throw new Error("Title and content are required");
  }

  let slug = generateSlug(title);

  // Ensure unique slug by appending a number if necessary
  const existingPost = await prisma.post.findUnique({ where: { slug } });
  if (existingPost) {
    const count = await prisma.post.count({
      where: { slug: { startsWith: slug } },
    });
    slug = `${slug}-${count + 1}`;
  }

  const post = await prisma.post.create({
    data: {
      title,
      slug,
      content,
      excerpt: excerpt || null,
      publishedAt: new Date(),
    },
  });

  redirect(`/posts/${post.slug}`);
}

export async function getPublishedPosts() {
  return prisma.post.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      publishedAt: true,
    },
  });
}

export async function getPostBySlug(slug: string) {
  return prisma.post.findUnique({
    where: { slug },
  });
}
