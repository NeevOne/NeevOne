interface AdminPageProps {
  resource: string;
}

export default function AdminPage({ resource }: AdminPageProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold capitalize">Manage {resource}</h1>
      <p>This is the admin panel for managing {resource}.</p>
    </main>
  );
}
