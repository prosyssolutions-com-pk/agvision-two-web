import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';




export const metadata: Metadata = {
  title: 'AgVision Two | AI Quality Grading & Export BI',
  description: 'Multi-tenant agricultural quality control and dual-currency reporting for packhouses.',
icons: {
    icon: "/images/agvision_logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
