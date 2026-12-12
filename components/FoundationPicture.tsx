import Image from 'next/image';
import { alphabetPicture } from '../lib/alphabet-pictures.mjs';

const extraWords = ['aeroplane','astronaut','coconut','xylophone','x-ray','yellow','unicorn','bat','mat','pin','chat','thin','clap','stop','eagle','boat'];
export function FoundationPicture({ word, design = '' }: { word: string; design?: string }) {
  const key = word.toLowerCase();
  if (extraWords.includes(key)) return <Image className={`alphabet-word-picture ${design}`}
    src={`/foundation/${key}.webp`} alt="" width={180} height={180} sizes="(max-width: 540px) 46vw, 180px"/>;
  const pic = alphabetPicture(key);
  if (!pic) return null;
  return <span className={`alphabet-word-picture ${design}`} aria-hidden="true" style={{
    backgroundImage: `url(${pic.source})`, backgroundSize: `500% ${pic.rows * 100}%`,
    backgroundPosition: `${pic.x}% ${pic.y}%`,
  }}/>;
}
