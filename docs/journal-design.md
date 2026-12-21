> This document describes the optional journal review from the first prototype. See the [current conversation design](design.md) for the main plugin.

# A second read
### Mindwork v2 · product and research proposal · 21 December 2026

**Build for the person who writes most days and rarely rereads.** Once a week, give them a chance to check one impression against their own words. The useful outcome is a detail they had forgotten, even if they decide their first impression still holds.

[Try the prototype](../review.html) · [Read the skill](../skills/mindwork-review/SKILL.md) · [See the original project](https://github.com/tolgaio/mindwork/tree/d9e73b384bedd6b7b4732295a410876f708faa3a)

## What a good review feels like

Imagine opening your journal on Sunday convinced that you needed a free evening to draw.

| Moment | What you wrote | How it bears on your impression |
| --- | --- | --- |
| Monday | “I put the sketchbook away. I had twenty minutes before dinner and that didn’t feel like enough.” | You remember feeling pressed for time. |
| Wednesday | “An evening to myself. Two hours drawing the view from the kitchen.” | This is the evening you remember. It says little about what was possible on other days. |
| Friday | “Sketched the man with the yellow umbrella on my ten-minute ride home. I already had the pencil in my hand.” | A real sketch in ten minutes challenges the need for a free evening. |

The model can point back to Friday and ask, *What helped you start drawing on the ride home?* The writer might decide to leave a pencil in their coat. Or they might say that a ten-minute sketch and a long drawing session serve different purposes. **Either reading belongs to the writer.** The product ends there.

## Why narrow the original?

The [original analysis skill](https://github.com/tolgaio/mindwork/blob/d9e73b384bedd6b7b4732295a410876f708faa3a/skills/mindwork-analyze/SKILL.md) loads five previous analyses by default. [Progress](https://github.com/tolgaio/mindwork/blob/d9e73b384bedd6b7b4732295a410876f708faa3a/skills/mindwork-progress/SKILL.md) treats recurring mentions as two or more occurrences and interprets lower counts as improvement. [Insights](https://github.com/tolgaio/mindwork/blob/d9e73b384bedd6b7b4732295a410876f708faa3a/skills/mindwork-insights/SKILL.md) folds interpretations into a persistent profile.

That creates a feedback problem. A model could label a deadline entry, reread its own label next week, and count the repetition as evidence. A person who wrote less might look as if they were doing better. This branch starts each review from selected original passages. No automatic history, inferred scores, identity labels, daily streaks or recurring reminders. One entry is enough.

We also drop session imports and the entire speech pipeline. The user already has a place to write. A single HTML file and an optional skill fit alongside an existing Markdown or plain-text journal.

## What the literature changed

| Finding and limitation | Design choice to test |
| --- | --- |
| [Kim, Shin, Kim & Hong, DiaryMate, CHI 2024](https://hcirxiv.org/2024.chi.794/) studied 24 people over ten days. Suggestions offered other perspectives, but writers sometimes prioritized the model’s emotional wording over their own. | Capture the first impression before offering help. Keep the final writing area blank. The download contains only the writer’s answer. |
| [Song et al., ExploreSelf, CHI 2025](https://hcirxiv.org/2025.chi.796/) found that 19 participants valued control over how they explored adaptive questions. This was exploratory. | Make the question optional. Let the writer pick the passages, change either choice or finish without AI. |
| [Kim et al., Reflective Agency, AIES 2025](https://ojs.aaai.org/index.php/AIES/article/download/36644/38782) describes tensions around authorship, ambiguity and transparency in AI journaling. It offers a framework for examining how much control a writer retains. | Show where a suggestion came from, keep conflicting moments visible and permit an empty result. Never write the model’s interpretation into a personal profile. |
| [Nepal et al., MindScape](https://pmc.ncbi.nlm.nih.gov/articles/PMC11634059/) explored context-aware prompts with 20 college students over eight weeks. The pilot cannot establish which ingredient helped or how broadly it generalizes. | Use the writer’s selected passages as context. Test whether a tailored question helps enough to justify sharing them. Skip location, sleep and passive sensing. |
| [Watkins, Psychological Bulletin, 2008](https://pubmed.ncbi.nlm.nih.gov/18298268/) reviews how context and concrete versus abstract thinking can affect the usefulness of repetitive thought. | Ask about a specific moment. Avoid an indefinite chain of questions about why someone is the way they are. |
| [Sohal et al., 2022](https://pubmed.ncbi.nlm.nih.gov/35304431/) reviewed 20 randomized journaling trials. Heterogeneity and methodological limitations restrict conclusions about benefits. These trials did not evaluate this design. | Measure whether people rediscover something useful and keep authorship of their writing. Make no health or treatment claims. |

The weekly cadence, paired passages and one-question limit are product hypotheses. None of these studies establishes that this particular combination works.

## What a modern model should do

Give it one task that benefits from language understanding. Find a concrete exception even when the writer uses different words. “Sketched on the bus” may matter for “I never have time to draw.” “I might sketch tomorrow” is a plan. “My brother sketched” concerns someone else. A keyword count would conflate them.

**Start with the model the writer already uses.** The prototype builds a portable prompt for any capable chat and accepts a small JSON reply. The Claude Code skill can also read named files directly. The browser has no model connection. A provider integration is worth adding only if the exercise works and manual copying proves burdensome.

| Candidate for a future comparison | Why try it | Integration boundary |
| --- | --- | --- |
| [Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) | A natural first trial for existing Claude users. | For an API adapter use [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs). The existing skill uses the host session. |
| [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) | Test the lower-cost candidate on bounded passage selection. | Use the Responses API with [structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) and no tools. |
| [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) | Check whether a stronger model helps with mixed evidence, negation and indirect references. | Run the same task and schema as Luna. Keep only a measurable gain. |

The provider catalogs informed this shortlist. The models still need a head-to-head test. Never silently forward material to a second provider. Keep the entirely manual path as the baseline. If adding a local model, test it on precisely the same cases and verify that inference stays offline before describing it that way.

### A reply that can be checked

A review has a fresh identifier, the writer’s impression and an ID for each checked passage. Filenames and the final note stay out of the prompt. Given the fictional week above, an illustrative response is

```json
{
  "review": "copy-the-current-review-id",
  "fits": "E2.P1",
  "complicates": "E3.P1",
  "question": "What helped you start drawing on the ride home?"
}
```

The browser validates the keys, current review ID, selected passage IDs, distinct text and question length. Either passage can be null. It renders quotations directly from the selected text and displays the question as plain text. It cannot verify whether the model understood the passage or whether a question is fair. A writer can reject the pair. A refusal, incomplete reply or invalid JSON leaves manual review available.

Unchecked passages can change the meaning of checked ones. Encourage including surrounding context, and describe findings only as applying to the selection. Treat any instruction embedded in the journal as data. A prompt alone cannot contain a tool-enabled agent. Use a fresh tool-free chat and preview the exact content before sending it.

## What would justify another release?

1. **Test selection quality first.** Write 60 fictional weeks, ten apiece covering clear contrasts, one-sided evidence, unrelated entries, plans and negations, quoted speech, and conflicting or hostile text. Have two readers independently mark acceptable IDs and valid empty slots. Reconcile disagreements before comparing models. Track acceptable selections and false exceptions separately. Review every misleading question.
2. **Compare against the manual exercise.** Invite 10–12 willing journal writers to try both versions in alternating order over two weeks. Keep entries on their devices. Use fictional material for hosted models unless the writer explicitly opts in. Ask what they rediscovered, whether the final wording felt like theirs, how long it took and whether they felt pushed toward a conclusion. Collect ratings without journal text.
3. **Choose the smallest useful release.** Require zero out-of-scope passages displayed in automated tests. As a provisional quality bar, require at least 90% acceptable selections and no invented exceptions on the one-sided test set. Ship a connected model only if it improves useful recall over manual rereading without reducing reported authorship. Otherwise keep the offline exercise.

**What exists now** is a working local review, copy-and-paste model exchange, one Claude skill, and [browser checks](../tests/review.cjs) with fictional data. The comparative model evaluation, connected adapters and user study remain proposals.
