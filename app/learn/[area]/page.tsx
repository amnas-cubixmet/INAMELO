import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Brand } from '../../../components/Brand';
import Lab from '../../../components/Lab';
import { areas } from '../../../lib/activities.mjs';

export function generateStaticParams() { return areas.map(area => ({ area: area.id })); }

export default async function ActivityPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: id } = await params;
  const area = areas.find(entry => entry.id === id);
  if (!area) notFound();

  return <main className="shell">
    <Brand/>
    <Link className="back-link" href="/learn"><ArrowLeft size={17}/> All activities</Link>
    <div className="activity-header">
      <h1>{area.name}</h1>
      <p>{area.summary}</p>
    </div>
    <Lab area={area.id}/>
    <p className="preview-notice">Adult review preview · Preview progress is stored in this browser.</p>
  </main>;
}
