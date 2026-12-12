import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'INAMELO | Junior Foundation Lab',description:'Adult-only development preview of personalized foundational learning.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
