import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Brand } from '../components/Brand';

export default function Home() {
  return <main className="shell">
    <Brand/>
    <section className="hero home-hero">
      <div className="hero-copy">
        <p className="eyebrow">Junior Foundation</p>
        <h1>Learning at your<br/> own rhythm.</h1>
        <p className="malayalam" lang="ml">പഠനം സ്വന്തം താളത്തിൽ.</p>
        <p>Explore letters, sounds, stories and everyday English through short, hands-on activities.</p>
        <Link className="primary" href="/learn">Open the learning lab <ArrowUpRight size={19}/></Link>
      </div>
      <Image className="hero-art" src="/art/learning-lab.webp" width={1050} height={700} sizes="(max-width: 760px) 100vw, 50vw" alt="A teal otter with a pencil sits among books beside a mango and a letter A block." preload/>
    </section>
    <p className="preview-notice">Adult review preview · Draft learning content · Use fictional learner data only.</p>
  </main>;
}
