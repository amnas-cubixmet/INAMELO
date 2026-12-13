import { expect, test } from '@playwright/test';
import { findClip } from '../lib/audio-assets/catalogue';

const programme = '/learn/programmes/junior-foundation-10-day';

test('the 10-day plan retains a tailored activity, timing and observations', async ({ page }) => {
  await page.goto(programme);
  const days = page.getByLabel('Select day', { exact: true });
  await expect(days.locator('option')).toHaveCount(10);
  await expect(page.getByRole('navigation',{name:'Session blocks'}).getByRole('button')).toHaveCount(8);
  await expect(page.getByLabel('Activity pack')).toBeVisible();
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
  await page.getByText('A–Z · All letters and words',{exact:true}).click();
  for (const day of ['1','2','3','4','5','6','7','8','9','10']) {
    await days.selectOption(day);
    const initials = (await letters.getByRole('link').allTextContents()).map(text => text[0]).join('');
    expect(initials).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  }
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
  await page.getByLabel('X position').selectOption('Inside');
  await expect(examples.getByText('Inside', { exact: true })).toHaveCount(2);
  await page.goto('/learn/these-those');
  await page.getByLabel('Object', { exact: true }).selectOption({ label: 'butterfly' });
  await page.getByRole('button', { name: 'Move far' }).click();
  await expect(page.getByText('Those are butterflies.', { exact: true })).toBeVisible();
});

test('mixed session plays audio, captures assistance, resumes and hides tutor evidence',async({page})=>{
 await page.goto(programme+'?day=1&block=2&task=1');
 const task=page.locator('.session-task:visible');
 await expect(task).toContainText('D01-P01');
 await expect(task.getByText('Show me the cup.', { exact: true }).filter({ visible: true })).toHaveCount(0);
 await task.getByRole('button',{name:'Hear the task',exact:true}).click();
 await task.getByRole('button',{name:'cup',exact:true}).click();
 await task.getByRole('button',{name:'Check answer'}).click();
 await expect(task).toContainText('That matches.');
 await task.locator('summary').click();
 await task.getByRole('button',{name:'Independent'}).click();
 await page.reload();
 await task.locator('summary').click();
 await expect(task).toContainText('Independent · cup');
 await page.getByRole('button',{name:'Learner view'}).click();
 await expect(task.locator('details')).toHaveCount(0);
 await page.getByRole('button',{name:'Next block'}).click();
 await page.getByRole('button',{name:'Next block'}).click();
 await expect(page.getByText(/Take a screen break/)).toBeVisible();
 await page.goBack();
 await expect(task).toContainText('D01-P04');
});

test('all sixty tasks render on this viewport and story narration plays',async({page})=>{
 await page.goto(programme);
 for(let d=1;d<=10;d++){
   await page.getByLabel('Select day',{exact:true}).selectOption(String(d));
   for(let i=0;i<6;i++){
     await page.getByRole('combobox', { name: 'Activity pack', exact: true }).selectOption(String(i));
     await expect(page.locator('.session-task:visible')).toContainText('D'+String(d).padStart(2,'0')+'-P0'+(i+1));
     expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),d+'-'+i).toBeTruthy();
   }
 }
 await page.goto(programme+'?day=9&block=5');
 await page.getByRole('button',{name:'Hear this scene',exact:true}).click();
 await expect(page.getByRole('progressbar').first()).toBeVisible();
});

test('independent reading waits for prerequisite instruction and a first attempt', async ({ page }) => {
  await page.goto('/learn/reading');
  await page.getByRole('button', { name: 'Words', exact: true }).click();
  await page.getByRole('button', { name: 'Independent reading check' }).click();
  await expect(page.getByText('Record the taught mappings and any pre-taught words before starting this check.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Hear the reading model', exact: true })).toHaveCount(0);
  await page.getByText('Prerequisites for tutors', { exact: true }).click();
  await page.getByLabel('Taught mappings').fill('cat');
  await page.getByRole('button', { name: 'I have tried reading it aloud' }).click();
  await expect(page.getByRole('button', { name: 'Hear the reading model', exact: true })).toBeVisible();
});

test('sentence practice uses count and hides the transfer model until an attempt', async ({ page }) => {
  await page.goto('/learn/sentences');
  await page.getByRole('button', { name: 'Complete a sentence' }).click();
  await expect(page.getByText('This ___ an apple.')).toBeVisible();
  await page.getByRole('button', { name: 'are', exact: true }).click();
  await expect(page.getByText(/number of objects/)).toBeVisible();
  await page.getByRole('button', { name: 'is', exact: true }).click();
  await expect(page.getByText('This is an apple.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Describe a new scene' }).click();
  await expect(page.getByRole('button', { name: 'Hear one model sentence', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'I tried. Show one model' }).click();
  await expect(page.getByRole('button', { name: 'Hear one model sentence', exact: true })).toBeVisible();
});

test('the protected programme endpoint rejects anonymous reads and writes', async ({ request }) => {
  expect((await request.get('/api/programme')).status()).toBe(401);
  expect((await request.post('/api/programme', { data: {} })).status()).toBe(401);
});
