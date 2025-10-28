// app/layout.tsx
import './globals.css';
import React, { ReactNode } from 'react';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Instagram Clone',
  description: 'Next.js Instagram Clone',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ maxWidth: '768px', margin: '0 auto', padding: '24px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
