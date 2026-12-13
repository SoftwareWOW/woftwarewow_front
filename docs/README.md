# SoftwareWOW help articles

Every file in here is a help article. The folder is the collection, the file is
the article, and the front matter is the metadata.

    docs/
      getting-started/
        installing.md
        your-first-week.md
      billing/
        invoices.md

Front matter:

```yaml
---
title: Exporting invoices
description: Download a PDF of any invoice.
status: published        # or draft, or archived
order: 1                 # within the collection
appliesTo: Pro and above # optional
---
```

After editing, run `helpwell sync` to reindex. The repo is the source of
truth: the dashboard's editor saves back into these files through your app
(see "Editing from the dashboard" below), never anywhere else.

## Blocks

Headings, lists, tables, code, links and images all work. The help center and
the widget also understand these blocks, and `helpwell docs generate` and
`docs update` know how to write them.

### Callouts

```md
> [!TIP]
> Export before you close the month.
```

`NOTE`, `TIP`, `IMPORTANT`, `WARNING` or `CAUTION`, as on GitHub. Text after
the marker becomes the title: `> [!WARNING] Deleting is permanent`.

### Steps

```md
:::steps
### Open Billing
Go to **Settings**, then **Billing**.

![The billing page](../_screenshots/billing.png)

### Export
Click **Export** and pick a month.
:::
```

Each heading starts a numbered step, and everything under it is that step.
Without headings, a numbered list inside `:::steps` is drawn as steps.

### Tabs

```md
:::tabs
== macOS
Press **Cmd+K**.
== Windows
Press **Ctrl+K**.
:::
```

In the widget, tabs show as collapsible sections with the first one open.

### Accordions

```md
:::details How are refunds calculated?
Pro rata, to the day.
:::
```

### Video

```md
![Setting up billing](https://www.youtube.com/watch?v=VIDEO_ID)
```

On a line of its own: a YouTube, Vimeo, Loom or Wistia link, or an `.mp4` or
`.webm` file, which can sit beside the article like an image. YouTube plays
from youtube-nocookie.com. In the widget such a video is a link that opens the
player, because the widget lives on your app's pages and a
third-party player does not belong there. Anywhere else in a sentence, a video
is a plain link.

## Screenshots

Reference a screenshot by its path from the article:

```md
![The dashboard](../_screenshots/dashboard.png)
```

`helpwell sync` rewrites that to where your API serves it,
`/api/helpwell/screenshots/dashboard.png`, so the same image loads in the help
center and in the widget. An image beside an article (`./step-1.png`) works the
same way, from `/api/helpwell/media/`. If your app mounts the API somewhere
else, set `"apiPath"` in `helpwell/helpwell.config.json`.

`helpwell capture` retakes the images, against your running app, so a release
can refresh them like anything else. List them under `screenshots.shots` in
`helpwell/helpwell.config.json`:

```json
"screenshots": {
  "dir": "docs/_screenshots",
  "shots": [
    { "name": "dashboard", "path": "/dashboard", "waitFor": ".chart", "clip": ".main" },
    {
      "name": "billing",
      "path": "/settings/billing",
      "dark": true,
      "annotate": [
        { "type": "spotlight", "target": "#plan-card" },
        { "type": "step", "target": "#upgrade" },
        { "type": "arrow", "target": "#upgrade", "direction": "left", "text": "Upgrade here" }
      ]
    }
  ]
}
```

Each shot needs a `name` (the file, without `.png`) and a `path` on the app.
`waitFor` and `click` take CSS selectors, `clip` crops to one, and
`dark: true` also writes `<name>-dark.png`.

### Annotations

`annotate` draws on the page just before the shot, in light and dark. Each
item points at a CSS selector in `target`, not at pixels, so it follows the
element when the layout moves.

| type | draws |
| --- | --- |
| `rect` | a box around the target |
| `ellipse` | an ellipse around it |
| `arrow` | an arrow pointing at it. `direction` is the way it points (`down` by default), `text` a caption at its tail, `length` in pixels |
| `step` | a numbered marker on its corner, numbered in order unless `step` sets the number |
| `label` | `text` beside it. `direction` is the side it sits on (`bottom` by default) |
| `spotlight` | dims everything but the target |
| `blur` | blurs it: an email, a key, a customer's name |

Every item can also take `color` (a hex colour; the widget accent by default),
`offset` (`{ "x": 0, "y": 8 }`) and `padding`. A target that matches nothing is
skipped and `capture` says which one; it is never drawn somewhere else. A
`"blur": [".account-email"]` list under `screenshots` blurs those selectors on
every shot.

### Pages behind a sign-in

```json
"screenshots": {
  "login": {
    "url": "/login",
    "fill": [
      { "selector": "input[name=email]", "env": "HELPWELL_CAPTURE_EMAIL" },
      { "selector": "input[name=password]", "env": "HELPWELL_CAPTURE_PASSWORD" }
    ],
    "submit": "button[type=submit]",
    "success": "[data-testid=account-menu]"
  }
}
```

The config names environment variables and never holds a value: a `value` in
`fill` is refused. HelpWell signs in once and reuses the session for every
shot. `success` is a selector that only exists once signed in; `successUrl`
(part of the URL the app lands on) works instead. Use a test account with demo
data. Two alternatives: `"storageState": "helpwell/.auth/state.json"`, a
Playwright storage-state file you keep out of git, and
`"cookies": [{ "name": "session", "env": "APP_SESSION" }]`.

### Set this up with an AI assistant

Screenshot capture:

````
You are helping me set up screenshot capture for our HelpWell help articles. Work through the steps in order. Do what you can yourself if you have access to the tools involved; otherwise tell me exactly what to click or type. Pause and tell me whenever a step needs something only I can do, like signing in or pasting a secret.

## Goal

`npx helpwell capture` takes the screenshots the help articles reference, from the running app, and writes them to docs/_screenshots/, where the help center and the widget load them from.

## What you need to know

- HelpWell is installed. Its config is helpwell/helpwell.config.json and the articles are Markdown files in docs/.
- Capture runs wherever the app runs: this machine, CI or a container. The server that answers HelpWell requests never needs a browser, and Docker is not required.
- The app runs at http://localhost:3000: that is the config's appUrl. Change it there if the app runs somewhere else.
- Each screenshot is one entry under screenshots.shots: a name (the file name without .png) and a path on the app. waitFor and click take CSS selectors, clip crops to one element, and dark: true also writes <name>-dark.png.
- annotate draws on the screenshot before it is taken: rect, ellipse, arrow, step (a numbered marker), label, spotlight and blur, each anchored to a CSS selector in target. A target that matches nothing is skipped with a warning, never drawn somewhere else.

## Steps

1. Install Playwright as a dev dependency and download Chromium: `npm i -D playwright`, then `npx playwright install chromium`. On Linux, in CI or in a Docker image, use `npx playwright install --with-deps chromium` so the system libraries are installed too. Run `npx helpwell doctor`: its Screenshots line should pass.
2. If the screenshots should be retaken in CI (for example on each release), add a job that installs Chromium as above, starts the app, waits for it to answer, then runs `npx helpwell capture` and commits the changed images. Ask me first.
3. Read the articles and pick the two or three screens they describe most. For each, find a stable CSS selector for the part worth showing: ids, data-testid attributes and aria labels, not generated class names.
4. Add those shots under screenshots.shots in helpwell/helpwell.config.json, following the example below. Keep every shot that is already listed.
5. Where an article describes one of those screens, reference the image by a path relative to the article, e.g. `![The billing page](../_screenshots/billing.png)` from docs/<collection>/<article>.md.
6. If a screen needs a signed-in user, stop and tell me: signing in is set up separately, with environment variables I fill in myself.
7. Start the app, then run `npx helpwell capture`.

## Use exactly as written

An example screenshots block for helpwell/helpwell.config.json:

```json
{
  "screenshots": {
    "dir": "docs/_screenshots",
    "shots": [
      {
        "name": "billing",
        "path": "/settings/billing",
        "waitFor": "[data-testid=\"plan-card\"]",
        "clip": "main",
        "dark": true,
        "annotate": [
          {
            "type": "rect",
            "target": "[data-testid=\"plan-card\"]"
          },
          {
            "type": "step",
            "target": "#upgrade",
            "step": 1
          },
          {
            "type": "arrow",
            "target": "#upgrade",
            "direction": "left",
            "text": "Upgrade here"
          },
          {
            "type": "blur",
            "target": ".account-email"
          }
        ]
      }
    ]
  }
}
```

## Rules

- Never ask me to paste a password, API key, token or other secret into this chat. Never print, log, screenshot, commit or save secrets in files. With my authorization and secure tool access, transfer a key directly from its provider into the intended masked setting or secret manager; otherwise tell me exactly where to paste it myself.
- Only add or change what these instructions list. Do not delete or edit anything else. If something already there conflicts with these instructions, stop and ask me.
- Use the values exactly as given. Do not shorten, reformat or "correct" them.
- If a step fails, tell me the exact error message instead of guessing a workaround.
- Never put a password, session cookie or token in helpwell.config.json or in any article.
- Only reference screenshots that are listed under screenshots.shots. Never invent an image path.

## Check your work

1. Run `npx helpwell capture`. It should print "Wrote N screenshots" and no "could not be taken" lines.
2. Open the new images in docs/_screenshots/ and check each shows the intended screen, not a sign-in page or an error.
3. If it printed an annotation warning, a target matched nothing: fix that selector and run it again.
4. Run `npx helpwell sync`, open an article that uses a screenshot in the help center, and check the image loads.

## When you are done

Tell me what you changed, what you could not do, and anything I still need to do myself.
````

Capturing pages behind the sign-in:

````
You are helping me set up signed-in screenshot capture for our HelpWell help articles. Work through the steps in order. Do what you can yourself if you have access to the tools involved; otherwise tell me exactly what to click or type. Pause and tell me whenever a step needs something only I can do, like signing in or pasting a secret.

## Goal

`npx helpwell capture` signs in to the app as a test account before it takes screenshots. The credentials come from environment variables and are never written into the repo.

## What you need to know

- The app runs at http://localhost:3000.
- The sign-in steps live under screenshots.login in helpwell/helpwell.config.json: url (the sign-in page), fill (each field's CSS selector and the name of the environment variable holding its value), submit (the button to press), and success (a selector that only exists once signed in) or successUrl (part of the URL the app lands on).
- HelpWell signs in once per run and reuses that session for every shot, light and dark.
- Instead of signing in, screenshots.storageState can name a Playwright storage-state file, and screenshots.cookies can set cookies whose values come from environment variables.

## Steps

1. Use a dedicated test account with demo data, never a real customer's account.
2. Open the sign-in page and find CSS selectors for the email field, the password field and the submit button, plus one element that only appears after signing in.
3. Add the login block below under screenshots in helpwell/helpwell.config.json, with the selectors you found.
4. Add `HELPWELL_CAPTURE_EMAIL=` and `HELPWELL_CAPTURE_PASSWORD=`, with no values, to .env.example. Then tell me to put the real values in my own .env file, or in the CI secrets if capture runs in CI.
5. Check that .env is in .gitignore.

## Use exactly as written

The login block, under screenshots in helpwell/helpwell.config.json:

```json
{
  "login": {
    "url": "/login",
    "fill": [
      {
        "selector": "input[name=\"email\"]",
        "env": "HELPWELL_CAPTURE_EMAIL"
      },
      {
        "selector": "input[name=\"password\"]",
        "env": "HELPWELL_CAPTURE_PASSWORD"
      }
    ],
    "submit": "button[type=\"submit\"]",
    "success": "[data-testid=\"account-menu\"]"
  }
}
```

## Rules

- Never ask me to paste a password, API key, token or other secret into this chat. Never print, log, screenshot, commit or save secrets in files. With my authorization and secure tool access, transfer a key directly from its provider into the intended masked setting or secret manager; otherwise tell me exactly where to paste it myself.
- Only add or change what these instructions list. Do not delete or edit anything else. If something already there conflicts with these instructions, stop and ask me.
- Use the values exactly as given. Do not shorten, reformat or "correct" them.
- If a step fails, tell me the exact error message instead of guessing a workaround.
- Never write an email address, password, cookie value or token into helpwell.config.json, .env.example, an article, or this chat. Only the names of the environment variables go in the config.
- Never commit a storage-state file: it holds a live session.

## Check your work

1. Once I have filled in my .env, run `npx helpwell capture`. It should print "Signed in" and no sign-in error.
2. Open one of the new screenshots and check it shows the signed-in app, not the sign-in page.
3. Run `git status` and check no file containing credentials is about to be committed.

## When you are done

Tell me what you changed, what you could not do, and anything I still need to do myself.
````

## Editing from the dashboard

The dashboard's knowledge base can edit an article or start a new one, with a
live preview. Saving writes the file into this folder through a
`writeArticle(path, markdown)` hook your app passes to `createDashboard`, then
re-indexes it. Without the hook, the editor offers the file to copy or download
and names the path to save it to. Every change the index sees, from a sync or
the editor, is kept in the article's history with a diff.

### Set this up with an AI assistant

````
You are helping me set up saving help articles from the HelpWell dashboard into our repo. Work through the steps in order. Do what you can yourself if you have access to the tools involved; otherwise tell me exactly what to click or type. Pause and tell me whenever a step needs something only I can do, like signing in or pasting a secret.

## Goal

Pressing Save in the dashboard's article editor writes the Markdown file into docs/, so an edit arrives as an ordinary change to review and commit.

## What you need to know

- HelpWell never writes files itself. The app passes createDashboard a writeArticle(path, markdown) hook, the same way it passes writeInstructions.
- path is relative to the docs folder, always <collection>/<file>.md, and HelpWell has already checked it cannot leave that folder. markdown is the whole file, front matter included.
- After a save, HelpWell re-indexes that article and records a version in its history.
- The same hook can be passed to createHelpWellHandler, so scripts can save through the admin API (POST /admin/articles).

## Steps

1. Find where the app calls createDashboard (often lib/helpwell.ts).
2. Add the writeArticle hook below to that call, keeping everything already passed.
3. In production the server's disk is usually not the repo. There, either write through the Git host's API instead, or leave the hook out and the editor offers the file to download.
4. If scripts should be able to save articles, pass the same function to createHelpWellHandler as writeArticle.

## Use exactly as written

The hook, for a server whose working directory is the repo:

```ts
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DOCS = join(process.cwd(), 'docs');

export const dashboard = createDashboard({
  // ...everything already passed here stays...
  writeArticle: async (path, markdown) => {
    const file = join(DOCS, path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, markdown, 'utf8');
  },
});
```

## Rules

- Never ask me to paste a password, API key, token or other secret into this chat. Never print, log, screenshot, commit or save secrets in files. With my authorization and secure tool access, transfer a key directly from its provider into the intended masked setting or secret manager; otherwise tell me exactly where to paste it myself.
- Only add or change what these instructions list. Do not delete or edit anything else. If something already there conflicts with these instructions, stop and ask me.
- Use the values exactly as given. Do not shorten, reformat or "correct" them.
- If a step fails, tell me the exact error message instead of guessing a workaround.
- Write only inside the docs folder, and do not add any other endpoint that writes files.
- Keep the dashboard behind the app's existing admin check (isAdmin).

## Check your work

1. Open the dashboard, go to Knowledge base, open an article, press Edit, change one word and save.
2. Run `git diff docs/` and check it shows exactly that change and nothing else.
3. Back on the article page, check the History card lists the new version.

## When you are done

Tell me what you changed, what you could not do, and anything I still need to do myself.
````
