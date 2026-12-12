import Link from 'next/link';

export function Brand() {
  return <header className="site-header">
    <Link href="/" className="brand" aria-label="INAMELO home">
      <span className="mark" aria-hidden="true">in<span>.</span></span>
      <span><b>INAMELO</b><small>Learning & Development</small></span>
    </Link>
    <nav aria-label="Main navigation">
      <Link href="/learn">Learning Lab</Link>
      <Link href="/tutor/dashboard">Tutor preview</Link>
    </nav>
  </header>;
}
