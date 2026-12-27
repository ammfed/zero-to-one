---
name: design-direction
description: Decides the look and layout of a product before it is built, so that the result is specific to its subject and not a generic page. It writes a design brief from real content and reference pictures, builds three different variants in clean sessions, takes the builder's choice and exact notes, and writes docs/design.md for every later ticket. Use in the Prototype phase of zero-to-one, when a product with a screen has no docs/design.md, or when someone says the result looks generic.
metadata:
  version: "0.1.0"
---

# Design direction

A model asked for "a nice page" returns the average of all pages. This skill replaces that request with real content, real reference pictures and the builder's own judgment, and it fixes the result in one file that every later ticket follows.

The result is `docs/design.md` on the main branch, and a rubric that the builder scored at 4 or more on every line.

## 1. Write the design brief

Write `docs/design/brief.md` from [design-brief-template.md](design-brief-template.md), with the builder. Take the people and the real content from `docs/brief.md`. Ask the builder for:

- **Reference pictures**, saved in `docs/design/references/`: screenshots of products the builder likes, a sketch on paper, a photograph of the place or the thing the product is about. Give models the picture itself. A description of a picture loses what made it good.
- **Three to five feel words**, and for each word one thing it rules out. "Calm, so no badges that count" tells a model more than "calm".
- **The most characteristic thing** of the subject: the one object, number or moment that this product is about. The first screen is built around it.
- **The sources of icons and pictures**: an icon set by name, real photographs, the builder's own drawings.

A builder with no pictures still has taste. Show three or four well-known products in different styles and ask which is closest and what is wrong with it.

## 2. Build three variants in clean sessions

Start three subagents with a fresh context, or three new sessions. Each one receives only the design brief, the reference pictures and the real content. Give them nothing of this conversation, because a variant that knows your first idea repeats it.

Give each variant a different structure, so that the builder compares three real choices. The same layout in three colors is one choice. Derive the three structures from the subject. For a status page they could be: one large current state with history below, a timeline that reads top to bottom, and a dense table for people who check daily.

Ask each variant for one working screen with the real content. In this phase the project normally has no app yet. Each variant is then one HTML file with its own styles, `docs/design/variants/<a|b|c>.html`, that opens in a browser with no build step. When the project already has an app, each variant is one component, and the three are mounted on one route with a switch, as `UI.md` of the `prototype` skill describes.

Each variant first writes a short plan (four to six named colors, the type roles, the layout idea, the one memorable thing), checks the plan against the brief, and then builds. When the three are back, open each one in the browser for the builder and take a screenshot of each.

## 3. Let the builder choose

Show the three screenshots side by side. Ask which one is closest, which parts of the others to take, and what is wrong. Write the builder's notes down in their exact words. "The date is too small and I look for it first" is a note a model can act on. "Improve it" is not.

## 4. Second round, with a fresh critic

Build the chosen mix. Tell the session what changes, in the builder's words, and that everything unmarked stays as it is.

Then start a critic with a fresh context. It receives the screenshot, the design brief and [generic-signs.md](generic-signs.md). Ask it what is still weak and what it could not check. The author session fixes what the critic found. Stop after two rounds: later rounds change taste, not quality, and the builder's score decides.

## 5. Write the design direction

Write `docs/design.md` from [design-md-template.md](design-md-template.md): the tokens, the layout rules, the patterns, the voice and the one memorable thing. The cells that name a place in code stay open until Build, where the first ticket that builds a screen fills them in. It is part of the shared record, so every ticket session reads it and every review checks against it. Keep the chosen screenshot in `docs/design/` beside it.

## 6. The builder scores

Ask the builder to score each line from 1 to 5:

| Line | The question |
| --- | --- |
| Fit to the subject | Does this screen belong to this product and to no other? |
| Placement and hierarchy | Is the first thing you see the thing you came for? |
| Real content | Is every text, number and picture real? |
| Feel | Does it match the feel words? |
| Usefulness | Can the people in the brief do their task on it? |

A score below 4 means the design brief missed something. Go back to step 1 with the builder's reason, and change the brief before you change the screen.

## Done when

- `docs/design/brief.md`, the reference pictures and `docs/design.md` are on the main branch.
- The builder scored every line at 4 or more, and the scores are recorded at the end of `docs/design.md`.
