import Link from 'next/link';
import { programmePath } from '../../lib/curriculum/programme.mjs';
import Image from 'next/image';
import { Brand } from '../../components/Brand';
import { World } from '../../components/World';

export default function Learn() {
  return <main className="shell">
    <Brand/>
    <section className="hero lab-hero">
      <div className="hero-copy">
        <p className="eyebrow">Ages 6–9</p>
        <h1>Junior Foundation<br/> Learning Lab</h1>
        <p>Explore letters, build words and practise speaking at your own rhythm.</p>
      </div>
      <Image className="hero-art" src="/art/learning-lab.webp" width={1050} height={700} sizes="(max-width: 760px) 100vw, 48vw" alt="" preload/>
    </section>
    <p className="preview-notice">Adult review preview · Draft learning content.</p>
    <div className="actions"><Link className="primary" href={programmePath}>Open the 10-day programme</Link></div>
    <World/>
  </main>;
}
