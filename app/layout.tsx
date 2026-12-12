import type { Metadata } from 'next';
import '@fontsource-variable/inter/wght.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/noto-sans-malayalam/malayalam-400.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'INAMELO | Junior Foundation Learning Lab',
  description: 'Adult review preview of personalized foundational English learning.',
  robots: { index: false, follow: false },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
