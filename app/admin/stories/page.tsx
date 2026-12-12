import { Brand } from '../../../components/Brand';
import { StoryStudio } from '../../../components/StoryStudio';

export default function StoryStudioPage() {
  return <main className="shell">
    <Brand/>
    <div className="activity-header"><h1>Story Studio</h1></div>
    <StoryStudio/>
  </main>;
}
