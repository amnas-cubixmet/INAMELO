import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Brand } from '../../../../components/Brand';
import { StoryPlayer } from '../../../../components/StoryPlayer';
import { morningStory } from '../../../../lib/foundation/lessons.mjs';
import { MorningStoryActivity } from '../../../../components/MorningStoryActivity';
import { vacationStories } from '../../../../lib/curriculum/stories.mjs';
import { VacationStory } from '../../../../components/VacationStory';
import { appleStory } from '../../../../lib/story/catalogue';

export function generateStaticParams() { return [{ story: appleStory.id }, { story: morningStory.id }, ...vacationStories.map(entry => ({ story: entry.id }))]; }

export default async function StoryPage({ params }: { params: Promise<{ story: string }> }) {
  const { story } = await params;
  const expanded = vacationStories.find(entry => entry.id === story);
  if (!expanded && story !== appleStory.id && story !== morningStory.id) notFound();

  return <main className="shell">
    <Brand/>
    <Link className="back-link" href="/learn/stories">Back to Story Theatre</Link>
    {expanded ? <>
      <div className="activity-header"><h1>{expanded.title}</h1><p>{expanded.objective}</p></div>
      <VacationStory story={expanded}/>
    </> : story === morningStory.id ? <MorningStoryActivity/> : <>
      <div className="activity-header"><h1>{appleStory.title}</h1><p>{appleStory.objective}</p></div>
      <StoryPlayer story={appleStory}/>
    </>}
    <p className="preview-notice">Adult review preview · Story text, images and narration require academic review.</p>
  </main>;
}
