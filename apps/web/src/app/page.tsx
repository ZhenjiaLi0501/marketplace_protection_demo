import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="rounded-2xl bg-white p-10 shadow-md text-center">
        <h1 className="text-3xl font-bold text-slate-800">
          Marketplace Brand Protection
        </h1>
        <p className="mt-3 text-slate-500">
          Internal enforcement dashboard prototype
        </p>

        <Link
          href="/dashboard"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 transition"
        >
          Enter Dashboard
        </Link>
      </div>
    </main>
  );
}
