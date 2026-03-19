import AuthProvider from '@/components/layout/AuthProvider';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-2">
              <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 5h14M3 10h8M3 15h5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="15" cy="13" r="4" stroke="white" strokeWidth="1.5"/>
                  <path d="M13.5 13l1 1 2-2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">TrackA</span>
            </div>
            <p className="text-slate-400 text-sm">Your focused task manager</p>
          </div>
          {children}
        </div>
      </div>
    </AuthProvider>
  );
}
