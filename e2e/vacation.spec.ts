import { expect, test } from '@playwright/test';
import { findClip } from '../lib/audio-assets/catalogue';

const programme = '/learn/programmes/junior-foundation-10-day';

test('the 10-day plan retains a tailored activity, timing and observations', async ({ page }) => {
  await page.goto(programme);
  const days = page.getByRole('navigation', { name: 'Programme days' });
  await expect(days.getByRole('button')).toHaveCount(10);
  await page.getByLabel('Baseline Letter recognition', { exact: true }).selectOption('With support');
  await days.getByRole('button', { name: 'Day 4', exact: true }).click();
  await page.getByText('Adapt this day', { exact: true }).click();
  await page.getByRole('checkbox', { name: 'Word Workshop', exact: true }).uncheck();
  await page.getByRole('checkbox', { name: 'Reading Forest', exact: true }).check();
  await page.getByLabel('Day status').selectOption('Complete');
  await page.getByLabel('Movement break (minutes)', { exact: true }).fill('4');
  await expect(page.getByText('61 of 60 minutes', { exact: false })).toBeVisible();
  await days.getByRole('button', { name: 'Day 10', exact: true }).click();
  await page.getByLabel('Review Letter recognition', { exact: true }).selectOption('Independent');
  await page.getByLabel('Suggested next learning goal').fill('Blend short A words independently.');
  await page.reload();
  await days.getByRole('button', { name: 'Day 4', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Reading Forest', exact: true })).toBeVisible();
  await expect(page.getByLabel('Day status')).toHaveValue('Complete');
  await expect(page.getByLabel('Movement break (minutes)', { exact: true })).toHaveValue('4');
  await days.getByRole('button', { name: 'Day 10', exact: true }).click();
  await page.getByRole('button', { name: 'Show progress report' }).click();
  await expect(page.getByRole('row', { name: /Letter recognition.*With support.*Independent/i })).toBeVisible();
});

test('listening uses the bundled MP3 and distinguishes text assistance', async ({ page }) => {
  await page.goto('/learn/listening');
  await expect(page.getByRole('button', { name: 'apple', exact: true })).toBeDisabled();
  const recording = findClip('instruction', 'Point to the apple.')!;
  const response = page.waitForResponse(result => result.url().endsWith('/api/audio/' + recording.id) && result.ok());
  await page.getByRole('button', { name: 'Hear the listening instruction', exact: true }).click();
  await response;
  await expect(page.getByRole('button', { name: 'apple', exact: true })).toBeEnabled();
  await page.getByText('Read the listening instruction for help', { exact: true }).click();
  await page.getByRole('button', { name: 'apple', exact: true }).click();
  await page.getByRole('button', { name: 'Check my choices' }).click();
  await expect(page.getByText('Correct with text assistance.', { exact: true })).toBeVisible();
  await expect(page.getByText('Practice saved in this browser')).toHaveCount(0);
});

test('expanded vocabulary search, alphabet positions and demonstrative plurals reach new records', async ({ page }) => {
  await page.goto('/learn/vocabulary');
  await page.getByLabel('Find an English word').fill('ukulele');
  await expect(page.getByRole('heading', { name: 'ukulele', exact: true })).toBeVisible();
  await page.goto('/learn/alphabet');
  await page.getByRole('button', { name: 'X', exact: true }).click();
  const examples = page.getByLabel('Spelling examples');
  await expect(examples.getByText('Beginning', { exact: true })).toHaveCount(2);
  await expect(examples.getByText('Inside', { exact: true })).toHaveCount(2);
  await page.goto('/learn/these-those');
  await page.getByLabel('Object', { exact: true }).selectOption({ label: 'butterfly' });
  await page.getByRole('button', { name: 'Move far' }).click();
  await expect(page.getByText('Those are butterflies.', { exact: true })).toBeVisible();
});
