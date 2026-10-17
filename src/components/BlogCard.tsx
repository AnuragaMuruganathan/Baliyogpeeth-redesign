import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/blog";

export const BLOG_FALLBACK_IMAGE = "/images/bg/bg-bali.jpg";

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogCard({ post, excerpt = false }: { post: BlogPost; excerpt?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:shadow-lg"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-stone-200">
        <Image
          src={post.image ?? BLOG_FALLBACK_IMAGE}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-1 flex-col gap-2 p-4">
        <time dateTime={post.date} className="text-xs font-bold uppercase tracking-wide text-stone-500">
          {formatDate(post.date)}
        </time>
        <span className="flex items-start justify-between gap-3">
          <span className="font-secondary text-lg font-medium leading-snug text-stone-700 group-hover:text-primary-500">{post.title}</span>
          <ArrowRight className="mt-1 size-5 shrink-0 text-primary-500" aria-hidden />
        </span>
        {excerpt && <span className="line-clamp-3 text-[0.95rem] leading-relaxed text-stone-600">{post.excerpt}</span>}
      </span>
    </Link>
  );
}
