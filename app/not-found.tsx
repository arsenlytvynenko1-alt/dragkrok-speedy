import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="sv">
      <body className="min-h-screen flex items-center justify-center bg-ink text-white p-6">
        <div className="text-center max-w-md">
          <div className="h-archivo text-[200px] gradient-text leading-none">404</div>
          <h1 className="h-archivo text-3xl mt-2 mb-3">SIDAN FINNS INTE</h1>
          <p className="text-white/60 mb-8">Vi hittade inte sidan du letade efter.</p>
          <Link
            href="/sv"
            className="inline-block bg-speedy hover:bg-speedy-dark text-white font-bold uppercase tracking-wider rounded-full px-6 py-3"
          >
            Till startsidan
          </Link>
        </div>
      </body>
    </html>
  );
}
