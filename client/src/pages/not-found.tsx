export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-gray-900 sm:px-10 sm:py-24">
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-gray-600">
        There's nothing at this address.{" "}
        <a
          href="/"
          className="underline decoration-gray-300 underline-offset-4 transition-colors hover:decoration-gray-900"
        >
          Go to jonlurie.com
        </a>
      </p>
    </main>
  );
}
