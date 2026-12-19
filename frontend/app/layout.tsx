import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'EcoBygg — Build smarter. Waste less.', description: 'Få överblick över material, återbruk och miljödokumentation. Från första leverans till färdigt byggprojekt.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="sv"><body>{children}</body></html>; }
