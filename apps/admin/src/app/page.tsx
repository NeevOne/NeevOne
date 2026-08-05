import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-5xl font-bold mb-8">NeevOne Admin Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {['users', 'properties', 'services', 'blogs', 'ads'].map((route) => (
          <Link key={route} href={\`/\${route}\`} className="p-4 border rounded hover:bg-gray-100 transition-colors capitalize text-center">
            Manage {route}
          </Link>
        ))}
      </div>
    </main>
  );
}
