import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, posts } from "@/data/blog";
import PageBanner from "@/components/PageBanner";
import BlogCard, { BLOG_FALLBACK_IMAGE, formatDate } from "@/components/BlogCard";
import Faq from "@/components/Faq";
import VideoFacade from "@/components/VideoFacade";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  const image = post.image ?? BLOG_FALLBACK_IMAGE;
  return {
    title: { absolute: `${post.title} - Bali Yogpeeth` },
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, images: [image] },
  };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const image = post.image ?? BLOG_FALLBACK_IMAGE;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image,
    mainEntityOfPage: `/blog/${post.slug}`,
    publisher: { "@type": "Organization", name: "Bali Yogpeeth" },
  };

  return (
    <>
      {/* Featured images have the title baked in, so they are shown uncropped in the article, not as the banner. */}
      <PageBanner title={post.title} parent={{ label: "Blog", href: "/blog" }} />

      <article className="section bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-[68ch]">
            {post.image && (
              <div className="relative mb-6 aspect-video overflow-hidden rounded-xl bg-stone-200">
                <Image src={post.image} alt={post.title} fill priority sizes="(min-width: 768px) 68ch, 100vw" className="object-cover" />
              </div>
            )}
            <p className="mb-8 text-sm font-bold uppercase tracking-wide text-stone-500">
              Published <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>

            {post.blocks.map((block, i) => {
              if (block.type === "html") {
                // Whitelisted at migration time (see src/data/blog.ts header).
                return <div key={i} className="article" dangerouslySetInnerHTML={{ __html: block.html }} />;
              }
              if (block.type === "faq") {
                return (
                  <div key={i} className="mt-10">
                    <h2 className="mb-4 text-2xl font-semibold text-stone-800">Frequently Asked Questions</h2>
                    <Faq items={block.items} />
                  </div>
                );
              }
              return (
                <div key={i} className="mt-10 overflow-hidden rounded-xl">
                  <VideoFacade id={block.id} title={post.title} poster={image} />
                </div>
              );
            })}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
              <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 font-bold text-primary-600 hover:text-primary-800">
                <ArrowLeft className="size-5" aria-hidden /> All articles
              </Link>
              <Link href="/book" className="btn btn-primary">Apply for teacher training</Link>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="section bg-stone-100">
          <div className="container-x">
            <h2 className="mb-6 text-center text-2xl font-semibold text-primary-500">More from the blog</h2>
            <ul className="grid gap-5 md:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
