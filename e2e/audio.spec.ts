import { expect, test } from '@playwright/test';
import { findClip } from '../lib/audio-assets/catalogue';

test('bundled English and Malayalam MP3s play with browser speech disabled', async ({ page, request }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: undefined });
    const NativeAudio = window.Audio;
    Object.defineProperty(window, 'Audio', { value: function (source?: string) {
      const element = new NativeAudio(source);
      const list = ((window as unknown as { testedAudio?: HTMLAudioElement[] }).testedAudio ??= []);
      list.push(element);
      return element;
    } });
  });
  await page.goto('/learn/vocabulary');
  await page.getByRole('checkbox', { name: 'Slow' }).first().check();
  await page.getByRole('button', { name: 'Hear apple', exact: true }).click();
  await expect(page.getByRole('progressbar', { name: 'Audio playback progress' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => {
    const element = (window as unknown as { testedAudio: HTMLAudioElement[] }).testedAudio.at(-1);
    return element ? element.currentTime > 0 && element.playbackRate === .72 : false;
  })).toBe(true);
  await page.getByRole('button', { name: 'Hear Malayalam meaning', exact: true }).click();
  await expect.poll(() => page.evaluate(() => {
    const elements = (window as unknown as { testedAudio: HTMLAudioElement[] }).testedAudio;
    return elements.length === 2 && elements[0].paused && elements[1].currentTime > 0;
  })).toBe(true);
  const word = findClip('word', 'apple')!;
  const result = await request.get(`/api/audio/${word.id}`, { headers: { Range: 'bytes=0-127' } });
  expect(result.status()).toBe(206);
  expect(result.headers()['content-type']).toBe('audio/mpeg');
  expect((await result.body()).length).toBe(128);
});

test('draft phonemes are absent from the public audio route and dashboard requires staff access', async ({ request }) => {
  const sound = findClip('phoneme', 'æ')!;
  expect(sound.pack).toBeTruthy();
  expect((await request.get(`/api/audio/${sound.id}`)).status()).toBe(404);
  expect([401, 503]).toContain((await request.get('/api/admin/audio')).status());
});

test('illustrated scenes have separate English and Malayalam playable narration', async ({ page }) => {
  await page.goto('/learn/stories/anu-and-the-apple');
  await page.getByRole('checkbox', { name: 'Slow' }).first().check();
  await page.getByRole('button', { name: 'Hear this scene', exact: true }).click();
  await expect.poll(() => page.getByRole('progressbar', { name: 'Audio playback progress' }).evaluate((progress: HTMLProgressElement) => progress.value))
    .toBeGreaterThan(0);
  await page.getByText('Malayalam help').click();
  const translated = findClip('malayalam', 'അനു തോട്ടത്തിലാണ്.')!;
  const response = page.waitForResponse(result => result.url().endsWith('/api/audio/' + translated.id) && result.ok());
  await page.getByRole('button', { name: 'Hear Malayalam explanation' }).click();
  await response;
  await expect(page.getByRole('button', { name: 'Pause Hear Malayalam explanation', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Hear this scene', exact: true })).toBeVisible();
});

test('alphabet has local word pictures and one recording-only control per item', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: undefined });
  });
  await page.goto('/learn/alphabet');
  await expect(page.getByRole('combobox', { name: 'Voice' })).toHaveCount(0);
  await page.getByText('Letter sounds for tutors', { exact: true }).click();
  await expect(page.getByText('Audio pending', { exact: true })).toHaveCount(2);
  const examples = page.getByLabel('Spelling examples');
  await expect(examples.locator('article')).toHaveCount(3);
  await page.getByRole('button', { name: 'Show more words' }).click();
  await expect(examples.locator('article')).toHaveCount(10);
  const apple = examples.locator('article').filter({ has: page.getByText('Apple', { exact: true }) });
  await expect(apple.locator('mark')).toHaveText('A');
  await expect(apple.locator('.alphabet-word-picture')).toHaveCSS('background-image', /sheet-1\.webp/);
  await expect(apple.getByRole('button')).toHaveCount(1);
  await page.getByRole('button', { name: 'Hear Apple', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Stop Hear Apple', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Stop Hear Apple', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Hear Apple', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'C', exact: true }).click();
  await page.getByRole('button', { name: 'Show more words' }).click();
  await expect(examples.getByRole('button', { name: 'Hear Camera' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Z', exact: true }).click();
  await expect(examples.locator('.alphabet-word-picture').first()).toHaveCSS('background-image', /sheet-6\.webp/);
});
