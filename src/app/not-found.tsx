import Link from "next/link";
import { buttonClasses } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-surface pt-[var(--header-h)]">
      <div className="container-x py-24 text-center">
        <p className="text-8xl font-extrabold tracking-tighter text-ocean/20 sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-slate">The page you are looking for may have moved or no longer exists.</p>
        <Link href="/" className={buttonClasses("primary", "lg", "mt-10")}>Back to home</Link>
      </div>
    </section>
  );
}
