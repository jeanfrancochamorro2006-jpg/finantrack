import type { Metadata, Viewport } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'FinanTrack — Gestión Financiera Personal',
    template: '%s | FinanTrack',
  },
  description:
    'Controla tus ingresos, gastos, ahorros y metas financieras con FinanTrack. Tu dinero, tu control.',
  keywords: ['finanzas personales', 'ahorro', 'presupuesto', 'metas financieras'],
  authors: [{ name: 'FinanTrack' }],
  robots: 'noindex, nofollow',
};

export const viewport: Viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} h-full`}>
      <body className="min-h-full antialiased">
        {children}
      </body>
    </html>
  );
}
