# CV Surgery

One static page, many students. `index.html` reads `?s=<slug>`, loads `students/<slug>.js`, and builds the questionnaire and live CV from it. No build step, no server code. The site lives in `public/`.

Student links: `https://<your-site>.onrender.com/?s=albert`, `?s=jamie`, `?s=art`

## Deploying on Render

`render.yaml` is a Render Blueprint for a static site serving `public/` from `main`. In Render: New, Blueprint, pick this repo, Apply. Every push to `main` redeploys. Pages are sent with `X-Robots-Tag: noindex`, and student config files with `no-cache`, so edits show up straight away.

## Adding a student

Copy `public/students/example.js` to `public/students/<slug>.js` (lowercase letters, numbers, hyphens) and edit it. Answers save in the student's browser, keyed by slug.

**This repo is public.** Never put a student's address, phone or email in a config file. Ask for them as a question instead, as the examples do. Use a slug that isn't the student's full name.

## Config

```js
CVS.add({
  title: 'Build your CV in 4 questions',
  teacher: 'Mr Landy',            // used in "send them to ..." messages
  intro: '...',                   // optional, replaces the default intro
  questions: [
    {id:'name', q:'What is your full name?', hint:'...', short:true},  // short = one-line box
    {id:'duties', q:'What do you do there?', hint:'One thing per line.'}
  ],
  cv: `...template...`
});
```

## CV template

Line by line:

| Write | Get |
|---|---|
| `# text` | name heading |
| `## text` | yellow section heading |
| `- text` | bullet |
| `**text**` | bold |
| lines with no blank between | one paragraph, line breaks kept |
| blank line | new paragraph |

Placeholders, filled from answers. The text after `|` shows in red while the answer is empty.

| Write | Get |
|---|---|
| `{{job\|employer, town}}` | the whole answer |
| `{{job.first\|employer}}` | answer up to the first comma |
| `{{name.upper\|YOUR NAME}}` | answer in capitals |
| `- {{duties.lines\|what you do}}` | one bullet per line of the answer (must be the whole bullet) |
| `{{?other}} ... {{/other}}` | block only shown when `other` is answered |

## Student buttons

Copy my answers, Copy the CV (pastes into Word with headings and bullets), Print or save as PDF (prints only the CV), Download answers (a .txt, for when copying is blocked), Clear.
