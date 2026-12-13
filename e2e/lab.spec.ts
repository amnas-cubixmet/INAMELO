import { expect, test } from '@playwright/test';

test('all sixteen areas and their pages render within supported widths', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/learn');
  await expect(page.getByRole('heading', { name: 'Junior Foundation Learning Lab' })).toBeVisible();
  const links = page.locator('.world-grid a');
  await expect(links).toHaveCount(16);
  const areas = await links.evaluateAll(items => items.map(item => item.getAttribute('href')!));
  for (const width of info.project.name === 'mobile' ? [320, 360, 390, 430] : [768, 1280]) {
    await page.setViewportSize({ width, height: 760 });
    for (const url of ['/learn', ...areas]) {
      await page.goto(url);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${url} at ${width}`).toBeLessThanOrEqual(width);
    }
  }
  expect(errors).toEqual([]);
});

test('alphabet separates letter names and gated sound clips and gives matching feedback', async ({ page }) => {
  await page.goto('/learn/alphabet');
  const letters = page.locator('.letters button');
  await expect(letters).toHaveCount(26);
  await letters.last().click();
  await expect(page.getByText('Zebra', { exact: true }).first()).toBeVisible();
  await page.getByRole('button', { name: 'X', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Hear letter name', exact: true })).toBeEnabled();
  await page.getByText('Letter sounds for tutors', { exact: true }).click();
  await expect(page.getByText('Audio pending', { exact: true })).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Hear /ks/', exact: true })).toHaveCount(0);
  await expect(page.getByLabel('Spelling examples').getByText('End', { exact: true }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Match capital and small letters' }).click();
  await page.getByRole('button', { name: 'h', exact: true }).click();
  await expect(page.getByText('Try another answer.')).toBeVisible();
  await page.getByRole('button', { name: 'a', exact: true }).click();
  await expect(page.getByText('You found it.')).toBeVisible();
  await page.getByRole('button', { name: 'Next question' }).click();
  await expect(page.getByText('Question 2 of 26')).toBeVisible();
});

test('sentence order can be corrected and practice persists across reload', async ({ page }) => {
  await page.goto('/learn/sentences');
  const tiles = page.getByLabel('Available tiles');
  for (const word of ['a', 'I', 'have', 'mango.']) await tiles.getByRole('button', { name: word, exact: true }).press('Enter');
  await page.getByRole('button', { name: 'Check order' }).click();
  await expect(page.getByText('Try changing the order.')).toBeVisible();
  await page.getByRole('button', { name: 'Reset' }).click();
  for (const word of ['I', 'have', 'a', 'mango.']) await tiles.getByRole('button', { name: word, exact: true }).click();
  await page.getByRole('button', { name: 'Check order' }).click();
  await expect(page.getByText('Practice complete.')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Practice saved in this browser')).toBeVisible();
});

test('writing saves a pointer stroke and supports undo, restore and lower case', async ({ page }, info) => {
  await page.goto('/learn/writing');
  const surface = page.getByRole('img', { name: 'Drawing surface for A', exact: true });
  if (info.project.name === 'mobile') {
    const position = await surface.boundingBox();
    await page.touchscreen.tap(position!.x + 30, position!.y + 30);
  } else {
    const position = await surface.boundingBox();
    await page.mouse.move(position!.x + 30, position!.y + 30);
    await page.mouse.down();
    await page.mouse.move(position!.x + 80, position!.y + 60, { steps: 4 });
    await page.mouse.up();
  }
  await expect(surface.locator('polyline')).toHaveCount(1);
  await page.getByRole('button', { name: 'Undo last stroke' }).click();
  await expect(surface.locator('polyline')).toHaveCount(0);
  await page.getByRole('button', { name: 'Restore stroke' }).click();
  await expect(surface.locator('polyline')).toHaveCount(1);
  await page.getByLabel('Letter or word').selectOption('a');
  await expect(page.getByRole('img', { name: 'Drawing surface for a', exact: true })).toBeVisible();
});

test('the apple has a loaded picture and the 3D viewer loads only after selection', async ({ page }) => {
  await page.goto('/learn/vocabulary');
  const picture = page.getByRole('img', { name: 'apple' });
  await expect(picture).toBeVisible();
  await expect.poll(() => picture.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('model-viewer')).toHaveCount(0);
  const glb = page.waitForResponse(response => response.url().endsWith('/models/apple.glb') && response.ok());
  await page.getByRole('button', { name: 'Rotate in 3D' }).click();
  await glb;
  await expect.poll(() => page.locator('model-viewer').evaluate(element => (element as HTMLElement & { loaded?: boolean }).loaded)).toBe(true);
  await page.getByRole('button', { name: 'Picture', exact: true }).click();
  await expect(picture).toBeVisible();
});

test('3D failure returns to the picture', async ({ page }) => {
  await page.route('**/models/apple.glb', route => route.abort());
  await page.goto('/learn/vocabulary');
  await page.getByRole('button', { name: 'Rotate in 3D' }).click();
  await expect(page.getByText('3D is unavailable on this device. Showing the picture.')).toBeVisible();
  await expect(page.getByRole('img', { name: 'apple' })).toBeVisible();
});

test('fictional tutor observation suggests an activity and assignment appears on the lab', async ({ page }) => {
  await page.goto('/tutor/dashboard');
  await page.getByRole('combobox', { name: 'Letter recognition', exact: true }).selectOption('assisted');
  await expect(page.getByText('Suggested for practice')).toBeVisible();
  await page.getByRole('checkbox', { name: /Alphabet Island.*Assign/ }).check();
  await page.getByLabel('Oral warm-up minutes').fill('11');
  await expect(page.getByRole('button', { name: 'Save lesson' })).toBeDisabled();
  await page.getByLabel('Target skill instruction minutes').fill('11');
  await page.getByRole('button', { name: 'Save lesson' }).click();
  await page.reload();
  await expect(page.getByLabel('Oral warm-up minutes')).toHaveValue('11');
  await page.getByRole('link', { name: 'Learning Lab' }).click();
  await expect(page.getByRole('heading', { name: 'Assigned in tutor preview' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Alphabet Island', exact: true }).first()).toBeVisible();
});

test('memory pairs support unsuccessful turns and completion', async ({ page }) => {
  await page.goto('/learn/vocabulary');
  await page.getByRole('button', { name: 'Memory cards', exact: true }).click();
  async function card(number: number) {
    await page.getByRole('button', { name: `Card ${number}`, exact: true }).click();
  }
  await card(1);
  await card(2);
  await expect(page.getByText(/Those words are different/)).toBeVisible();
  await page.getByRole('button', { name: 'Turn cards back' }).click();
  for (const number of [1, 4, 2, 6, 3, 5]) await card(number);
  await expect(page.getByText('Practice complete.')).toBeVisible();
});

test('speech controls follow playback and cancel previous speech on navigation', async ({ page }) => {
  await page.addInitScript(() => {
    const events: string[] = [];
    Object.defineProperty(window, '__speechEvents', { value: events });
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
      getVoices: () => [{ lang: 'en-GB', localService: true }],
      speak: (utterance: SpeechSynthesisUtterance) => {
        events.push(utterance.text);
        utterance.onstart?.(new Event('start') as SpeechSynthesisEvent);
      },
      pause: () => events.push('paused'),
      resume: () => events.push('resumed'),
      cancel: () => events.push('cancelled'),
    } });
    class PreviewUtterance { constructor(public text: string) {} }
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: PreviewUtterance });
  });
  await page.goto('/learn/reading');
  await page.getByRole('combobox', { name: 'Voice' }).first().selectOption('en-GB');
  await page.getByRole('button', { name: 'Hear the passage', exact: true }).click();
  await page.getByRole('button', { name: 'Pause Hear the passage', exact: true }).click();
  await page.getByRole('button', { name: 'Resume Hear the passage', exact: true }).click();
  await page.getByRole('link', { name: 'All activities' }).click();
  await expect(page.getByRole('heading', { name: 'Junior Foundation Learning Lab' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __speechEvents: string[] }).__speechEvents))
    .toEqual(['A cat sat. A dog ran.', 'paused', 'resumed', 'cancelled']);
});


test('speech uses an alternate local English voice without requiring en-GB', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
      getVoices: () => [{ lang: 'en-IN', localService: true }],
      speak: (u: SpeechSynthesisUtterance) => { document.documentElement.dataset.voiceLocale = u.lang; u.onstart?.(new Event('start') as SpeechSynthesisEvent); },
      cancel: () => {}, pause: () => {}, resume: () => {},
    }});
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class { constructor(public text: string) {} } });
  });
  await page.goto('/learn/reading');
  await page.getByRole('combobox', { name: 'Voice' }).first().selectOption('en-GB');
  await page.getByRole('button', { name: 'Hear the passage', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Pause Hear the passage', exact: true })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-voice-locale', 'en-IN');
});

test('late local voices load and missing local voices offer explicit browser retry', async ({ page }) => {
  await page.addInitScript(() => {
    let voices: { lang: string; localService: boolean }[] = [];
    const engine = new EventTarget();
    Object.assign(engine, {
      getVoices: () => voices,
      speak: (u: SpeechSynthesisUtterance) => { document.documentElement.dataset.spoken = u.text; u.onstart?.(new Event('start') as SpeechSynthesisEvent); },
      cancel: () => {}, pause: () => {}, resume: () => {},
    });
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: engine });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class { constructor(public text: string) {} } });
    Object.defineProperty(window, 'loadLocalVoice', { value: () => { voices = [{lang: 'en-US', localService: true}]; engine.dispatchEvent(new Event('voiceschanged')); } });
  });
  await page.goto('/learn/reading');
  await page.getByRole('combobox', { name: 'Voice' }).first().selectOption('en-GB');
  await page.getByRole('button', { name: 'Hear the passage', exact: true }).click();
  await page.evaluate(() => (window as unknown as { loadLocalVoice: () => void }).loadLocalVoice());
  await expect(page.getByRole('button', { name: 'Pause Hear the passage', exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole('combobox', { name: 'Voice' }).first().selectOption('en-GB');
  await page.getByRole('button', { name: 'Hear the passage', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Try browser voice', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Try browser voice', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-spoken', 'A cat sat. A dog ran.');
});
