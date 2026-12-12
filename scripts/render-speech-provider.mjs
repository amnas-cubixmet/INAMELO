// Optional, one clip at a time. Nothing calls paid services during dev, build or playback.
import { writeFile } from 'node:fs/promises';
import { audioRequirements } from '../lib/audio-assets/requirements.mjs';

const [provider, key, locale, voice, path] = process.argv.slice(2);
const item = audioRequirements.find(entry => entry.key === key);
if (!item || item.kind === 'phoneme' || !['azure', 'google'].includes(provider) ||
    !['en-GB', 'en-IN', 'en-US', 'ml-IN'].includes(locale) || !/^[\w-]+$/.test(voice ?? '') ||
    !path?.toLowerCase().endsWith('.mp3') || process.env.CONFIRM_METERED_SPEECH !== 'yes') {
  throw new Error('Pass azure|google, registered non-phoneme audio key, locale, voice, MP3 destination and CONFIRM_METERED_SPEECH=yes.');
}
if ((item.locale === 'ml-IN') !== (locale === 'ml-IN')) throw new Error('The provider language must match the lesson text.');
const text = item.kind === 'letter-name' ? `The letter ${item.text}.` : item.text;
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

let response;
if (provider === 'azure') {
  const { AZURE_SPEECH_REGION: region, AZURE_SPEECH_KEY: secret } = process.env;
  if (!region || !/^[a-z0-9-]+$/.test(region) || !secret) throw new Error('Azure credentials are missing.');
  response = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST', signal: AbortSignal.timeout(15000), headers: {
      'Ocp-Apim-Subscription-Key': secret, 'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-16khz-32kbitrate-mono-mp3', 'User-Agent': 'INAMELO-speech-authoring',
    },
    body: `<speak version="1.0" xml:lang="${locale}"><voice name="${voice}">${escape(text)}</voice></speak>`,
  });
} else {
  const token = process.env.GOOGLE_SPEECH_ACCESS_TOKEN;
  if (!token) throw new Error('Google OAuth access token is missing.');
  response = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', {
    method: 'POST', signal: AbortSignal.timeout(15000), headers: {
      Authorization: `Bearer ${token}`, 'Content-Type': 'application/json',
    },
    body: JSON.stringify({ input: { text }, voice: { languageCode: locale, name: voice },
      audioConfig: { audioEncoding: 'MP3', speakingRate: 0.92 } }),
  });
}
if (!response.ok) throw new Error(`${provider} rejected the request (HTTP ${response.status}).`);
const bytes = provider === 'azure' ? Buffer.from(await response.arrayBuffer()) :
  Buffer.from((await response.json()).audioContent ?? '', 'base64');
if (!bytes.length) throw new Error('The provider returned no audio.');
await writeFile(path, bytes, { flag: 'wx' });
console.log('Draft generated. Confirm redistribution rights and upload it for review.');
