import Link from 'next/link';
import { programmePath } from '../../../lib/curriculum/programme.mjs';
import { Brand } from '../../../components/Brand';
import { TutorPreview } from '../../../components/TutorPreview';

export default function TutorDashboard() {
  return <main className="shell">
    <Brand/>
    <div className="activity-header">
      <h1>Tutor preview</h1>
      <p>Plan and assign practice for the fictional learner, Anu.</p>
    </div>
    <div className="actions"><Link className="primary" href={programmePath}>Open the 10-day programme and progress report</Link></div>
    <p><Link href="/tutor/programme">Open the protected tutor and family workspace</Link></p>
    <TutorPreview/>
  </main>;
}
