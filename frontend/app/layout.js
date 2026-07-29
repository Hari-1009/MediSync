import './globals.css';
import QueryProvider from '../contexts/QueryProvider';
import { AuthProvider } from '../contexts/AuthContext';

export const metadata = {
  title: 'MediSync - AI-Powered Smart Medicine & Alternative Finder',
  description: 'Smart medicine availability, instant search, generic alternative recommendations, and nearby pharmacy locator.',
  keywords: ['medicine', 'pharmacy', 'generic alternatives', 'healthcare', 'prescriptions'],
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
      <body className="font-['Plus_Jakarta_Sans',sans-serif] bg-slate-50 text-slate-900 min-h-screen flex flex-col antialiased">
        <QueryProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
