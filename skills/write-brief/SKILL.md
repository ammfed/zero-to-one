---
name: write-brief
description: Interviews a builder about a problem or an idea and writes a one-page brief that the stakeholder accepts. The brief names the people, the problem, what done means, the constraints and the real content. Use in the Research phase of zero-to-one, when a project has no docs/brief.md, or when someone wants to frame a problem before building.
metadata:
  version: "0.1.0"
---

# Write the brief

The brief is one page that says who the product is for, what hurts today, and how everyone will know that it is done. Every later document comes from it, and the Test phase accepts the product against it. A builder who skips it builds a guess.

The result is `docs/brief.md` on the main branch, with an `Accepted by` line.

## 1. Read before you ask

Read what exists: the repository, any notes or files the builder points to, and the conversation so far. Answer what you can from them, and ask only for the rest. When the builder gives you a document from a stakeholder, quote its words in the brief, because the stakeholder's own words are what the stakeholder will accept.

## 2. Interview

Use the `grilling` skill for the conversation and the `domain-modeling` skill for the words. Recommend an answer to each question, so that a builder who is new to this can answer "yes".

The interview is done when you can fill in every section of [brief-template.md](brief-template.md) without a guess. These questions find most gaps:

- **People.** Who uses it, and who decides that it is good? Name real roles, and real persons where you can.
- **Problem.** What do these people do today, step by step, and where does it hurt? Ask for one real example from last week.
- **Done means.** What will a person be able to do that they cannot do now? Push each answer until someone could check it: "faster" becomes "a request is logged in under one minute".
- **Constraints.** Deadline, budget, where the data may live, the rules of the organization or the sector, the languages, the devices.
- **Out of scope.** What will people expect that this version will not do?
- **Real content.** Where are the real names, numbers, texts and pictures that the product will show? A product designed around invented content looks generic, so collect real samples now.
- **Unknowns.** What does nobody know yet? Each unknown becomes a decision on the map in the next step.

When a word means two things, or two words mean one thing, settle it and record the term in `GLOSSARY.md` as `domain-modeling` describes.

## 3. Write and check

Write `docs/brief.md` from the template. Keep it to one page, which is 500 words at most: a stakeholder reads one page, and a longer text gets skimmed and accepted unread.

Then check it against what the builder said. Read each line of "Done means" back to the builder, and ask where your text and their meaning do not match. Fix those lines in their words.

## 4. Get it accepted

The stakeholder accepts the brief, not the builder alone, unless they are the same person. Give the builder the short message to send with the brief. When the yes arrives, fill in the `Accepted by` line with the name and the date, and put the file on the main branch through a pull request.

After acceptance, a change to the brief goes through the `handle-change` skill, because later documents depend on it. The `Map:` line is the exception: it is a pointer that the Research phase sets.

## Done when

- `docs/brief.md` is on the main branch, has 500 words at most (`wc -w docs/brief.md`), and every "Done means" line can be checked.
- The `Accepted by` line has a name and a date.
- New terms are in `GLOSSARY.md`.
