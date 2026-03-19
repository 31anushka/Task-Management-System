import AuthProvider from '@/components/layout/AuthProvider';
import Navbar from '@/components/layout/Navbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto max-w-6xl px-4 py-8">
          {children}
        </main>
      </div>
    </AuthProvider>
  );
}
