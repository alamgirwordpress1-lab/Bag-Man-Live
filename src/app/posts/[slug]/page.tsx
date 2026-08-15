import { getPostBySlug, getAllPosts } from "@/lib/wordpress";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Metadata } from "next";

export async function generateStaticParams() {
  try {
    const posts = await getAllPosts();

    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error("Failed to fetch posts for generateStaticParams:", error);
    return [];
  }
}
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title.rendered,

    description: post.excerpt.rendered.replace(/<[^>]+>/g, ""),
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0];

  return (
    <article className="max-w-3xl mx-auto p-6">
      <h1
        className="text-4xl font-bold mb-4"
        dangerouslySetInnerHTML={{
          __html: post.title.rendered,
        }}
      />

      {featuredImage && (
        <Image
          src={featuredImage.source_url}
          alt={featuredImage.alt_text || post.title.rendered}
          width={1200}
          height={630}
          className="rounded-lg mb-6"
        />
      )}

      <div
        className="prose prose-lg"
        dangerouslySetInnerHTML={{
          __html: post.content.rendered,
        }}
      />
    </article>
  );
}
