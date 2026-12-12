import { Brand } from '../../../components/Brand';
import { AudioDashboard } from '../../../components/AudioDashboard';

export default function AudioAdminPage() {
  return <main className="shell">
    <Brand/>
    <div className="activity-header"><h1>Audio coverage</h1></div>
    <AudioDashboard/>
  </main>;
}
