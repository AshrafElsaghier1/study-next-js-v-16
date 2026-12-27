// const Slug = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
//   const { slug } = await params;

//     return (
//     <main>
//       <h1 className="text-2xl font-bold uppercase">Slug</h1>
//     </main>
//   );
// };

// export default Slug;

// app/blog/[...slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Post = { title: string; body: string };

const posts: Record<string, Post> = {
  "nextjs/routing": {
    title: "Next.js Routing",
    body: "Catch-all routes explained.",
  },
  "react/server-components": {
    title: "Server Components",
    body: "What runs on the server.",
  },
};

type Props = { params: Promise<{ slug: string[] }> };

async function getPost(slug: string[]) {
  return posts[slug.join("/")];
}

// اختياري: بيبني الصفحات دي وقت الـbuild
export async function generateStaticParams() {
  return Object.keys(posts).map((key) => ({ slug: key.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post?.title ?? "Not found" };
}

export default async function Slug({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  return (
    <main className="mx-auto max-w-2xl py-10">
      <h1 className="text-2xl font-bold uppercase">{post.title}</h1>
      <p className="mt-4">{post.body}</p>
      <p className="mt-6 text-sm text-gray-500">/blog/{slug.join("/")}</p>
    </main>
  );
}
