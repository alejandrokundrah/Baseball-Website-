# IHB website

Baseball academy site built with TypeScript, React, TanStack Start and Tailwind.

    bun install
    bun run dev      # local development
    bun run build    # production build
    bun run start    # serve the build

## Photos

Photos are Pexels links listed in `src/lib/photos.ts`. To use your own, put the file in
`public/images/` and change the link there to `/images/your-file.jpg`.

For a hero video, add `public/videos/opening.mp4` and set `HERO_VIDEO` in
`src/routes/index.tsx`.

## Before launch

Testimonials, event dates, the "100+ locations" figure and the contact details are samples.

## Enrollment form
`/enroll` sends nothing until `VITE_ENROLL_ENDPOINT` is set to a form service or API URL that
accepts a POST. Set it in your host's environment variables and redeploy. The form collects
details about children, so publish a privacy notice before turning it on.

## Contact page
`/contact` sends nothing until `VITE_CONTACT_ENDPOINT` is set, in the same way as enrollment.
Replace the sample address, phone and email in `src/lib/contact.ts`.
