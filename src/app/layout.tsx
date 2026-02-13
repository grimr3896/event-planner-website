import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Events Planners KE | Premium Event Planning in Nairobi',
  description: 'Craft extraordinary events that create lasting memories with Nairobi’s premium event planners.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#0a0e27] text-[#e0e0e0]">
        {children}
      </body>
    </html>
  );
}
