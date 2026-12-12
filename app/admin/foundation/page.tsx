import { Brand } from '../../../components/Brand';
import { FoundationEditor } from '../../../components/FoundationEditor';

export default function FoundationAdminPage() {
  return <main className="shell"><Brand/><div className="activity-header"><h1>Foundation lesson review</h1>
    <p>Review tutor guidance and supplemental assessment questions.</p></div><FoundationEditor/></main>;
}
