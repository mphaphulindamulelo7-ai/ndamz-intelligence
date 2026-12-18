import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Ndamz Intelligence', description: 'South African social and business intelligence workspace' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
