#!/bin/bash

# Ensure directories exist
mkdir -p apps/web/src/app/{search,buy,rent,sell,dashboard,services,policies}

# Create placeholder pages
for page in search buy rent sell dashboard services policies; do
  cat << INNER_EOF > apps/web/src/app/$page/page.tsx
export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold capitalize">$page Page</h1>
      <p>This is the placeholder for the NeevOne $page module.</p>
    </main>
  );
}
INNER_EOF
done

# Update Home page
cat << 'INNER_EOF' > apps/web/src/app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-5xl font-bold mb-8">Welcome to NeevOne</h1>
      <p className="mb-8 text-xl">India's leading real estate platform</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {['search', 'buy', 'rent', 'sell', 'dashboard', 'services'].map((route) => (
          <Link key={route} href={\`/\${route}\`} className="p-4 border rounded hover:bg-gray-100 transition-colors capitalize text-center">
            {route}
          </Link>
        ))}
      </div>
    </main>
  );
}
INNER_EOF
