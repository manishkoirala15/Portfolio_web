import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="font-heading text-4xl font-semibold text-[#0f172a] dark:text-[#e8edf5]">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-[#64748b] dark:text-[#93a1b8]">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="btn-primary mt-6 inline-flex items-center px-5 py-2.5 text-sm font-medium"
      >
        Back to Home
      </Link>
    </div>
  );
}
