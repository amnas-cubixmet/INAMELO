import Link from 'next/link';
import { Brand } from '../../../../components/Brand';
import { VacationProgramme } from '../../../../components/VacationProgramme';

export const metadata = { title: '10-Day Junior Foundation Programme' };

export default function JuniorFoundationProgramme() {
  return <main className="shell programme-page">
    <Brand/>
    <Link className="back-link print-hide" href="/learn">All learning activities</Link>
    <header className="activity-header">
      <h1>10-Day Junior Foundation Programme</h1>
      <p>Select a day and follow the three lesson steps.</p>
    </header>
    <VacationProgramme/>
  </main>;
}
