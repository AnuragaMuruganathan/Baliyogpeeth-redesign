import Link from "next/link";
import PageBanner from "@/components/PageBanner";

export default function NotFound() {
  return (
    <>
      <PageBanner title="Page not found" />
      <section className="section text-center">
        <p className="mb-5 text-lg">The page you are looking for has moved or no longer exists.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/#courses" className="btn btn-outline">View courses</Link>
        </div>
      </section>
    </>
  );
}
