import { Brand } from '../../../components/Brand';
import { ProgrammeWorkspace } from '../../../components/ProgrammeWorkspace';

export const metadata = { title: 'Protected programme workspace | INAMELO', robots: { index: false } };

export default function ProgrammeWorkspacePage() {
  return <main className="shell">
    <Brand/>
    <div className="activity-header">
      <h1>Programme workspace</h1>
      <p>Use your individual access code to open assigned lessons or a family learning summary.</p>
    </div>
    <ProgrammeWorkspace/>
  </main>;
}
