import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Brand } from '../../../../components/Brand';
import { StoryPlayer } from '../../../../components/StoryPlayer';
import { appleStory } from '../../../../lib/story/catalogue';

export function generateStaticParams() { return [{ story: appleStory.id }]; }

export default async function StoryPage({ params }: { params: Promise<{ story: string }> }) {
  const { story } = await params;
  if (story !== appleStory.id) notFound();

  return <main className="shell">
    <Brand/>
    <Link className="back-link" href="/learn/stories">Back to Story Theatre</Link>
    <div className="activity-header"><h1>{appleStory.title}</h1><p>{appleStory.objective}</p></div>
    <StoryPlayer story={appleStory}/>
    <p className="preview-notice">Adult review preview · Story text, images and browser narration require academic review.</p>
  </main>;
}
