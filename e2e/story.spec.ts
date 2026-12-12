import { expect, test } from '@playwright/test';

test('story scenes, Malayalam assistance, word explorer and low-data mode work', async ({ page }) => {
  await page.goto('/learn/stories');
  await page.getByRole('link', { name: /Anu and the Apple/ }).click();
  await expect(page.getByRole('heading', { name: 'Anu and the Apple' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Previous scene' })).toBeDisabled();
  const first = page.getByRole('img', { name: 'Anu walks along a garden path.' });
  await expect.poll(() => first.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await page.getByText('Malayalam help').click();
  await expect(page.getByText('അനു തോട്ടത്തിലാണ്.')).toBeVisible();
  await page.getByRole('button', { name: 'Next scene' }).click();
  await page.getByRole('button', { name: 'apple', exact: true }).first().click();
  const explorer = page.getByRole('region', { name: 'Word explorer' });
  await expect(explorer.getByText('ആപ്പിൾ')).toBeVisible();
  await expect(explorer.getByRole('button', { name: 'Rotate in 3D' })).toBeVisible();
  await page.getByRole('checkbox', { name: 'Read without images or video' }).check();
  await expect(page.locator('.story-scene-image')).toHaveCount(0);
  await expect(explorer.getByRole('button', { name: 'Hear apple', exact: true })).toBeVisible();
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'Next scene' }).click();
  await expect(page.getByText('Scene 6 of 6')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next scene' })).toBeDisabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('story questions retry and completion saves to Story Theatre', async ({ page }) => {
  await page.goto('/learn/stories/anu-and-the-apple');
  await page.getByRole('button', { name: 'Story questions' }).click();
  await page.getByRole('button', { name: 'A leaf', exact: true }).click();
  await expect(page.getByText('Try another answer.')).toBeVisible();
  for (const answer of ['An apple','Red','Her friend']) {
    await page.getByRole('button', { name: answer, exact: true }).click();
    const next = page.getByRole('button', { name: 'Next question' });
    if (answer !== 'Her friend') await next.click();
  }
  await expect(page.getByText('Story practice saved in this browser.')).toBeVisible();
  await page.getByRole('link', { name: 'Back to Story Theatre' }).click();
  await expect(page.getByText('Practice saved in this browser')).toBeVisible();
});

test('read-along media and captions are only introduced when selected', async ({ page, request }) => {
  await page.goto('/learn/stories/anu-and-the-apple');
  await expect(page.locator('video')).toHaveCount(0);
  await page.getByRole('button', { name: 'Watch illustrated read-along' }).click();
  await expect(page.locator('video')).toBeVisible();
  const response = await request.get('/stories/apple/readalong.mp4', { headers: { Range: 'bytes=0-127' } });
  expect(response.status()).toBe(206);
  expect((await response.body()).toString('ascii',4,8)).toBe('ftyp');
  const captions = await request.get('/stories/apple/readalong.vtt');
  expect(await captions.text()).toContain('They eat their apples.');
  await page.locator('video').evaluate((video: HTMLVideoElement) => {
    video.muted = true;
    return video.play();
  });
  await expect.poll(() => page.locator('video').evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
  await page.getByRole('checkbox', { name: 'Read without images or video' }).check();
  await expect(page.locator('video')).toHaveCount(0);
});

test('tutor can launch the story and the studio API denies unauthenticated access', async ({ page, request }) => {
  await page.goto('/tutor/dashboard');
  await page.getByRole('link', { name: 'Launch Anu and the Apple' }).click();
  await expect(page.getByRole('heading', { name: 'Anu and the Apple' })).toBeVisible();
  const response = await request.get('/api/admin/story');
  expect([401,503]).toContain(response.status());
});
