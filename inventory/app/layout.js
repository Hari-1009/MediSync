import './globals.css';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { AuthProvider } from '../contexts/AuthContext';

export const metadata = {
  title: 'MediSync - Pharmacy Inventory SaaS Portal',
  description: 'Enterprise inventory management SaaS portal with PostgreSQL live sync, stock movement logs, expiry tracking, and reports.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-['Plus_Jakarta_Sans',sans-serif] bg-slate-50 text-slate-900 antialiased">
        <AuthProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <Header />
              <main className="flex-1 p-4 sm:p-8">{children}</main>
            </div>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
