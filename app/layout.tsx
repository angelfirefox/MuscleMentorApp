import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Navigation } from '@/components/navigation';

const inter = Inter({ subsets: ['latin'], preload: false });

export const metadata: Metadata = {
  title: 'Anatomy Trainer - Personal Fitness App',
  description: 'Interactive anatomy explorer and workout planner for personal fitness training',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen bg-background">
          {children}
        </main>
        <footer className="border-t py-6 mt-12">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>
              <strong>Health Disclaimer:</strong> This app is for educational purposes only. 
              Consult with a qualified healthcare professional before starting any exercise program. 
              Always use proper form and listen to your body to prevent injury.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}