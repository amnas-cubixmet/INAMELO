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
      <p>Choose a day and begin with the first block. Use the full alphabet at any time. This draft saves fictional practice in this browser only.</p>
    </header>
    <VacationProgramme/>
  </main>;
}
