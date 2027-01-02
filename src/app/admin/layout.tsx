export const metadata = {
    title: 'Admin | Crunchee Munchies',
    description: 'Admin Dashboard',
  };
  
  export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
      <main className="min-h-screen bg-[#f5e3c5] dark:bg-background text-ink">
        <div className="max-w-7xl mx-auto px-2 py-6">
          {children}
        </div>
      </main>
    );
  }
  