import { Brand } from '../../../components/Brand';
import { TutorPreview } from '../../../components/TutorPreview';

export default function TutorDashboard() {
  return <main className="shell">
    <Brand/>
    <div className="activity-header">
      <h1>Tutor preview</h1>
      <p>Plan and assign practice for the fictional learner, Anu.</p>
    </div>
    <TutorPreview/>
  </main>;
}
