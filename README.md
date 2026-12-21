# Mindwork · A second read

**A weekly reread for people who already keep a journal.** Start with one impression, look for a moment that fits and another that complicates it, then write what you think now.

> “I only draw when I have a whole evening free.”
>
> On Wednesday I drew for two hours. On Friday I sketched a stranger on the ten-minute ride home.
>
> *What helped me start on Friday?*

[Open the browser prototype](review.html) · [Research and design decisions](docs/design.md) · [Claude Code skill](skills/mindwork-review/SKILL.md)

## Try it in a minute

Open the downloaded **review.html** in a browser and choose **Try a sample week**. The sample is fictional and its choices are preset. The page works offline as a single file. No account, API key, server or installation is required.

1. Clear the example and write your impression before rereading.
2. Choose UTF-8 Markdown or text files, or paste entries individually. Blank lines separate passages. Check the passages you want to compare. Include some you might otherwise overlook.
3. Pick one passage on each side, or leave either side open. To get suggestions from an AI, expand **Ask a model**. Read the entire prompt before copying it into a fresh chat with tools off. Paste the resulting JSON into the page and check the selections.
4. Write your own response. **Save my note** downloads only that response in plain text. The page has no autosave. Clear it when you finish.

Files are limited to 1 MB per batch, 600 passages per entry and 300,000 characters per review. A chat's limits may be lower. Choose fewer passages if necessary. IDs such as E2.P3 mean the third paragraph of the second entry in this review.

## Privacy and limitations

The page keeps the review in browser memory and makes no service calls. It does not render Markdown or load external content. If you copy a prompt, the clipboard may retain your impression and checked passages. If you send it to a model, the provider receives that text. Check the passages themselves for names, links and sensitive details. Clearing the page cannot erase other copies, downloads, browser history or provider records.

A valid reply can still misread your writing. The app checks IDs and displays your original passages. You can change or ignore the suggestions. This is a personal writing exercise with no clinical assessment or monitoring.

## Optional Claude Code workflow

From this checkout, run `claude --plugin-dir "$PWD"` for a temporary session. Alternatively, `./install.sh` links just the review skill into your personal Claude skills folder. Restart Claude Code after linking. Run `./install.sh --uninstall` from the same directory to remove that link.

You can supply the browser prompt or use the skill directly. For example, in a folder containing fictional test entries, ask

> Use mindwork-review on monday.md and friday.md only. My impression was that I needed an entire free evening to draw. What fits and what complicates it?

Direct file use puts the named entries into your Claude session. Use the browser selection flow for finer control. Skill instructions guide model behavior and cannot enforce file isolation. Keep private entries outside a public repository.

## Fork and status

This is an experimental v2 branch of [Tolga’s Mindwork](https://github.com/tolgaio/mindwork/tree/d9e73b384bedd6b7b4732295a410876f708faa3a). It replaces the five original skills with one weekly journal review. It has no audio or transcript workflow, vault scanner, profile or background process. Nothing migrates old files or uninstalls old skills. Use a separate checkout if you still need v1.

[Browser tests](tests/review.cjs) use synthetic entries and simulated replies. With Node, Playwright and Google Chrome available, run `node tests/review.cjs`. No live model or user study is implied.

Upstream declares the MIT license in its README and plugin metadata.
