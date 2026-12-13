import { expect, test } from '@playwright/test';
import { findClip } from '../lib/audio-assets/catalogue';

const programme = '/learn/programmes/junior-foundation-10-day';

test('the 10-day plan retains a tailored activity, timing and observations', async ({ page }) => {
  await page.goto(programme);
  const days = page.getByLabel('Select day', { exact: true });
  await expect(days.locator('option')).toHaveCount(10);
  await expect(page.getByRole('heading', { name: 'Show the child' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Practise together' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Let the child try' })).toBeVisible();
  await expect(page.getByLabel('Movement break (minutes)', { exact: true })).toBeHidden();
  await page.getByText('Observations and progress report', { exact: true }).click();
  await page.getByLabel('Baseline Letter recognition', { exact: true }).selectOption('With support');
  await days.selectOption('4');
  await page.getByText('Adapt this day', { exact: true }).click();
  await page.getByRole('checkbox', { name: 'Word Workshop', exact: true }).uncheck();
  await page.getByRole('checkbox', { name: 'Reading Forest', exact: true }).check();
  await page.getByRole('button', { name: 'Mark complete' }).click();
  await page.getByText('One-hour session', { exact: true }).click();
  await page.getByLabel('Movement break (minutes)', { exact: true }).fill('4');
  await expect(page.getByText('61 of 60 minutes', { exact: false })).toBeVisible();
  await days.selectOption('10');
  await page.getByLabel('Review Letter recognition', { exact: true }).selectOption('Independent');
  await page.getByLabel('Suggested next learning goal').fill('Blend short A words independently.');
  await page.reload();
  await expect(days).toHaveValue('10');
  await days.selectOption('4');
  await expect(page.getByRole('link', { name: 'Reading Forest', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Completed' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByText('One-hour session', { exact: true }).click();
  await expect(page.getByLabel('Movement break (minutes)', { exact: true })).toHaveValue('4');
  await days.selectOption('10');
  await page.getByText('Observations and progress report', { exact: true }).click();
  await page.getByRole('button', { name: 'Show progress report' }).click();
  await expect(page.getByRole('row', { name: /Letter recognition.*With support.*Independent/i })).toBeVisible();
});

test('the syllabus covers A–Z and opens each letter directly', async ({ page }) => {
  await page.goto(programme);
  const days = page.getByLabel('Select day', { exact: true });
  const letters = page.getByRole('list', { name: 'Letter and word practice' });
  let initials = '';
  for (const day of ['1','2','3','4','5']) {
    await days.selectOption(day);
    initials += (await letters.getByRole('link').allTextContents()).map(text => text[0]).join('');
  }
  expect(initials).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  await days.selectOption('1');
  await expect(letters).toContainText('Apple, Ant, Aeroplane');
  await days.selectOption('4');
  await expect(letters).toContainText('X-ray, Xylophone');
  await expect(letters).toContainText('X at the end of Box');
  await letters.getByRole('link', { name: 'Practise letter X', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Words with X', exact: true })).toBeVisible();
  await page.goBack();
  await expect(days).toHaveValue('4');
  await days.selectOption('6');
  await expect(page.getByRole('link', { name: 'Consonants and Vowels', exact: true })).toBeVisible();
  await days.selectOption('9');
  await expect(page.getByRole('link', { name: 'These and Those', exact: true })).toBeVisible();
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
  await page.getByRole('button', { name: 'Show more words' }).click();
  await expect(examples.getByText('Inside', { exact: true })).toHaveCount(2);
  await page.goto('/learn/these-those');
  await page.getByLabel('Object', { exact: true }).selectOption({ label: 'butterfly' });
  await page.getByRole('button', { name: 'Move far' }).click();
  await expect(page.getByText('Those are butterflies.', { exact: true })).toBeVisible();
});
