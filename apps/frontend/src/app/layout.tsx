import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import { ToastProvider } from '@/components/ui/Toast';
import { getIsRegistrationOpen } from '@/features/auth/registration';

import './globals.css';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});
const aujournuit = localFont({
  src: './fonts/Aujournuit-VariableVF.woff2',
  variable: '--font-aujournuit',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'Solid Realm',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isRegistrationOpen = await getIsRegistrationOpen();

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${aujournuit.variable} antialiased`}
      >
        <ToastProvider>
          <AuthProvider>
            <Navbar isRegistrationOpen={isRegistrationOpen} />
            {children}
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
