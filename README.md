# INAMELO Learning & Development

**Learning at your own rhythm.**

**പഠനം സ്വന്തം താളത്തിൽ.**

The Junior Foundation Learning Lab is a working adult-review environment for foundational English. It includes 12 activity areas and a same-browser tutor workspace for one fictional learner.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [Learning Lab](http://localhost:3000/learn) or [Tutor Preview](http://localhost:3000/tutor/dashboard). The preview uses browser-local fictional data and requires no credentials.

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

For available projects, validation, a protected Vercel preview, and the work still needed for production, see [Development](DEVELOPMENT.md), [Academic review](docs/ACADEMIC_REVIEW.md) and [Asset register](THIRD_PARTY_ASSETS.md).

The illustrated story and protected draft editor are documented in [Story Studio](docs/STORY_STUDIO.md).

For the pronunciation library, browser fallback, and protected recording reviews, see [Audio](docs/AUDIO.md).

See [Junior Foundation modules](docs/JUNIOR_FOUNDATION.md) for the six lesson routes, tutor workflow and content review.
