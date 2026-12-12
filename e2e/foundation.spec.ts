import { expect, test } from '@playwright/test';
import { findClip } from '../lib/audio-assets/catalogue';

test('phonics keeps sound recordings separate and supports blending and segmentation', async ({ page }) => {
  await page.goto('/learn/phonics');
  await page.getByRole('button', { name: 'Blend and read' }).click();
  await expect(page.getByText('Audio pending', { exact: true })).toHaveCount(3);
  await page.getByRole('button', { name: 'Blend the sounds' }).click();
  await expect(page.getByRole('img', { name: 'A real cat sitting on the ground' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Hear the complete word', exact: true })).toBeEnabled();
  await page.getByRole('button', { name: 'Watch real cats' }).click();
  await expect(page.locator('video')).toBeVisible();
  await page.locator('video').evaluate((video: HTMLVideoElement) => video.play());
  await expect.poll(() => page.locator('video').evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Segment a word' }).click();
  const choices = page.getByLabel('Available tiles');
  for (const letter of ['c','a','t']) await choices.getByRole('button', {name:letter, exact:true}).click();
  await page.getByRole('button', { name: 'Check order' }).click();
  await expect(page.getByText('Practice saved in this browser')).toBeVisible();
});

test('vowels explain vowel teams and sorting offers a retry', async ({ page }) => {
  await page.goto('/learn/vowels-consonants');
  await page.getByRole('button',{name:'E',exact:true}).click();
  await expect(page.getByText('Long-vowel spelling ee · /iː/',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Sort letters',exact:true}).click();
  await page.getByRole('button',{name:'Consonant',exact:true}).click();
  await expect(page.getByText(/Try again/)).toBeVisible();
  await page.getByRole('button',{name:'Vowel',exact:true}).click();
  await expect(page.getByText('Vowels placed: A',{exact:true})).toBeVisible();
});

test('distance and count select the matching local sentence audio', async ({ page }) => {
  await page.goto('/learn/this-that');
  await expect(page.getByText('This is an apple.',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Move far'}).click();
  await expect(page.getByText('That is an apple.',{exact:true})).toBeVisible();
  await page.goto('/learn/these-those');
  await expect(page.getByText('These are apples.',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Move far'}).click();
  await expect(page.getByText('Those are apples.',{exact:true})).toBeVisible();
  const recording = findClip('sentence','Those are apples.')!;
  const response = page.waitForResponse(r => r.url().endsWith('/api/audio/'+recording.id) && r.ok());
  await page.getByRole('button',{name:'Hear the sentence',exact:true}).click();
  await response;
  await page.getByRole('button',{name:'Show one'}).click();
  await expect(page.getByRole('img',{name:'One apple far from Anu'})).toBeVisible();
  await expect(page.getByText('That is an apple.',{exact:true})).toBeVisible();
});

test('greeting role-play switches speakers and the new story is discoverable', async ({ page }) => {
  await page.goto('/learn/greetings');
  await page.getByLabel('Your role').selectOption('1');
  await expect(page.getByText(/Listen to your partner/)).toBeVisible();
  await page.getByRole('button',{name:'Next turn'}).click();
  await expect(page.getByText(/Your turn to speak/)).toBeVisible();
  await page.getByRole('button',{name:'Phrase library'}).click();
  await expect(page.getByRole('heading',{name:'Good night!'})).toBeVisible();
  await page.goto('/learn/stories/anu-morning');
  await expect(page.getByRole('heading',{name:'Anu’s Morning'})).toBeVisible();
  await page.getByRole('button',{name:'Next scene'}).click();
  await expect(page.getByText('Good morning!',{exact:true})).toBeVisible();
});
