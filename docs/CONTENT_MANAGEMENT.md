# Changing content

Change both languages, then run `npm run check`. The build stops if a translation or a required field is missing.

## Common changes

| To change                       | Edit                                                              |
| ------------------------------- | ----------------------------------------------------------------- |
| Page text, titles, descriptions | `src/i18n/en.ts` and `src/i18n/sr.ts`                             |
| Email address                   | `publicEmail` in `src/data/profile.ts`                            |
| Social profiles                 | `socialProfiles` in `src/data/profile.ts`                         |
| Job title                       | `profile.jobTitle` in both language files, then redraw the images |
| Employment dates                | `roles` in `src/data/profile.ts`                                  |
| Employment descriptions         | `roles` in both language files                                    |
| Privacy page                    | `privacy` in both language files, including its `updated` date    |

Employment dates also appear in sentences on the About page, in `chart.description` and in the case studies. Search for the year when a date changes.

## Add a job

1. Add an id to `roleOrder` and its dates to `roles` in `src/data/profile.ts`.
2. Add the wording under `roles` in both language files.
3. Update `chart.description`, which is what screen readers announce for the chart.
4. Update `worksFor` in `src/lib/schema.ts` if the current employer changed.

## Add a photo

1. Save the approved image in `src/assets/`, at least 768 pixels wide and in 4:5 format.
2. In `src/data/profile.ts`, import it and set `portrait` to it.

The homepage and the structured data pick it up.

## Add a CV

1. Save the approved PDF in `public/`, for example `public/uros-polovina-cv.pdf`. Remove any home address or phone number first.
2. Set `cvPath` in `src/data/profile.ts` to `/uros-polovina-cv.pdf`.

A download button appears on the homepage.

## Add a case study

1. Add an id to `projectOrder` in `src/data/profile.ts`. The id becomes the address.
2. Create `src/content/projects/en/<id>.md` and `src/content/projects/sr/<id>.md`, using an existing one as the pattern.
3. Redraw the images.
4. Add the page to the expected list in `tests/dist.test.mjs`.

## Publish an article

1. Copy `src/content/insights/en/article-template.md` to a new file in the same folder. The filename becomes the address.
2. Fill in the fields, write the article and set `draft: false`.
3. For a Serbian version, add a file under `src/content/insights/sr/` and point `translation` at each other, for example `translation: sr/planiranje-verzija`.
4. Redraw the images the first time a language gets an article.

## Redraw the social images

```sh
npm run build && npm run images && npm run build
```
