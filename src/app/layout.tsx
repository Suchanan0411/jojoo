import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/components/navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'StockPro System',
    description: 'Inventory Management',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Navbar />
                <main style={{ minHeight: 'calc(100vh - 60px)', paddingBottom: '2rem' }}>
                    {children}
                </main>
            </body>
        </html>
    );
}