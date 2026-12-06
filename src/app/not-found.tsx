import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <h1 className="text-3xl font-semibold">That page does not exist.</h1>
      <p className="mt-3 text-muted">Go back to the gallery and pick a design from the list.</p>
      <Link href="/" className="mt-6 w-fit rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink">
        Back to the gallery
      </Link>
    </main>
  );
}
