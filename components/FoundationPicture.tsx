import Image from 'next/image';
import { curriculumPicture } from '../lib/curriculum/pictures.mjs';
export function FoundationPicture({ word, design = '' }: { word: string; design?: string }) {
  const pic = curriculumPicture(word);
  if (!pic) return null;
  if (!pic.rows || !pic.columns) return <Image className={`alphabet-word-picture ${design}`}
    src={pic.source} alt="" width={180} height={180} sizes="(max-width: 540px) 46vw, 180px"/>;
  return <span className={`alphabet-word-picture ${design}`} aria-hidden="true" style={{
    backgroundImage: `url(${pic.source})`, backgroundSize: `${pic.columns * 100}% ${pic.rows * 100}%`,
    backgroundPosition: `${pic.x}% ${pic.y}%`,
  }}/>;
}
