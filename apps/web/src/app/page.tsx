import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-5xl font-bold mb-8">Welcome to NeevOne</h1>
      <p className="mb-8 text-xl">India&apos;s leading real estate platform</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {['search', 'buy', 'rent', 'sell', 'dashboard', 'services'].map((route) => (
          <Link key={route} href={`/${route}`} className="p-4 border rounded hover:bg-gray-100 transition-colors capitalize text-center">
            {route}
          </Link>
        ))}
      </div>
    </main>
  );
}
