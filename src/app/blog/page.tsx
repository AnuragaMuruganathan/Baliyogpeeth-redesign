import type { Metadata } from "next";
import { posts } from "@/data/blog";
import PageBanner from "@/components/PageBanner";
import BlogCard from "@/components/BlogCard";

export const metadata: Metadata = {
  title: { absolute: "Yoga Blog - Bali Yogpeeth" },
  description: "Guides on yoga practice, pranayama, Yoga Nidra and yoga teacher training in Bali from the teachers at Bali Yogpeeth.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <>
      <PageBanner title="Yoga Blog" image="/images/blog/yoga-in-bali.jpg" />

      <section className="section bg-stone-100">
        <div className="container-x">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <BlogCard post={post} excerpt />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
