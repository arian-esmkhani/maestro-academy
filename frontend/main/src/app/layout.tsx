import type {Metadata} from 'next';
import './globals.css';
import { AppLayout } from '@/app/components/layout/app-layout';
import { Toaster } from '@/app/components/ui/toaster';
import { AuthLayoutWrapper } from '@/app/components/auth/auth-layout-wrapper';
import { Providers } from '@/app/components/providers';

export const metadata: Metadata = {
  title: 'Harmonia Hub',
  description: 'Your gateway to musical mastery.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased pb-16 md:pb-0">
        <Providers>
          <AuthLayoutWrapper>
            {children}
          </AuthLayoutWrapper>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
