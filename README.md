# Mindwork

**A second opinion for the thing you keep turning over in your head.** A Claude plugin for talking through an argument, a decision, an uncomfortable feeling, or a message you’re about to send.

[Download the Claude plugin](https://raw.githubusercontent.com/JoshCCorby/mindwork/main/dist/mindwork.zip) · [How it works](docs/design.md) · [Read the instructions Claude gets](skills/talk/SKILL.md)

## Start anywhere

Open Claude and tell Mindwork what’s going on. Half a thought is enough. Here’s a fictional exchange.

> **You** — I got the promotion I’ve been chasing for a year and I feel sick about saying yes. What the hell is wrong with me?
>
> **Mindwork** — You can want something for a year and still hesitate when you see the actual offer. What were you most looking forward to doing in the new role?
>
> **You** — I wanted more say in what we build. Turns out I’d mostly be doing performance reviews and hiring. The money’s good though.
>
> **Mindwork** — I’d pause before accepting. You wanted influence over the product, and so far they’ve described a job managing people. The raise might still be worth it. Before you decide, I’d ask whoever’s hiring, “Can you give me an example of a product decision I’d own in my first three months?”
>
> **You** — Actually, I’d have final say on the roadmap. I just found that in the offer.
>
> **Mindwork** — That changes my read. The influence is there. Now I’d want to know whether you’d enjoy a week where most of your time goes to people and the biggest product decision takes twenty minutes.

## Install

### Claude on web or desktop

1. [Download mindwork.zip](https://raw.githubusercontent.com/JoshCCorby/mindwork/main/dist/mindwork.zip) and keep it zipped.
2. Open [Customize](https://claude.ai/customize) → **Plugins** → **Add** → **Upload plugin** and select the ZIP. Availability depends on your account and workspace settings. [Claude’s plugin guide](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) covers the different apps.
3. Start a new chat. Try “Use Mindwork to help me think through something with a friend.” You can also type `/` and pick **talk** from the plugin’s skills.

### Claude Code

Run these commands one at a time in Claude Code.

```text
/plugin marketplace add JoshCCorby/mindwork
/plugin install mindwork@mindwork
/reload-plugins
```

Then try `/mindwork:talk` by itself, or add whatever’s on your mind.

```text
/mindwork:talk I want an honest take. Was I unfair to my sister?
```

If you already added the upstream marketplace named `mindwork`, check its source before installing. To try this fork without changing existing installations, clone it and run `claude --plugin-dir "$PWD"` from the checkout in a fresh session.

The legacy `install.sh` script only links the standalone journal skill. Use the plugin installation above for the full conversation experience.

## What you can ask for

| You say | What Mindwork tries to do |
| --- | --- |
| “I just need to be pissed off for a minute.” | Listen. Leave the advice for later. |
| “Be honest. Am I being unfair here?” | Give a view, explain what supports it and point out your part if it matters. |
| “My partner says I’m distant. I think I’m exhausted.” | Help separate what’s happening from what each of you thinks it means. |
| “I keep writing this text and deleting it.” | Find the point you want to get across and draft something you’d actually send. |
| “Everything feels like a mess and I don’t know where to start.” | Pick one manageable thread with you. |
| “I’ve got enough. Can you sum that up?” | Leave a short recap in the chat and stop. |

No setup questionnaire, journal habit or file access is needed to talk. If you already write, the [weekly reread](docs/journal-design.md) remains available through `/mindwork:mindwork-review` in Claude Code. The [offline journal page](review.html) also still works when downloaded and opened locally.

## Before you share

This is an experimental conversation aid. Claude can misunderstand a situation, especially when it only has one person’s account. You make the call. For immediate danger, seek local emergency help. Mindwork cannot monitor you or contact anyone.

The talk skill asks Claude to stay in the conversation. The plugin adds no servers, hooks, external API keys, or personal database. Your messages still go to Claude, and your account’s settings govern history and memory. Skill instructions cannot enforce privacy. You can leave out names and identifying details. The optional journal skill can read files you explicitly choose in Claude Code.

## Development

- Run `python3 tests/plugin.py` with Claude Code on the path to check the ZIP, validate both manifests and install in a temporary profile. Use `python3 tests/plugin.py --build` after changing the skills.
- Use the [conversation scenarios](tests/conversations.md) for live model evaluation. They’re fictional examples, separate from the installation checks.
- With Node, Playwright and Chrome installed, `node tests/review.cjs` checks the optional browser page.

Forked from [Tolga’s Mindwork](https://github.com/tolgaio/mindwork) under the MIT license declared upstream. This fork focuses on everyday conversations. The [earlier journal version](https://github.com/JoshCCorby/mindwork/tree/59b0717) remains in Git history.
