# What makes a second opinion worth asking for?

Someone who asks “Was I out of line?” may be embarrassed, looking for permission, or genuinely unsure. An answer can be kind and still tell them that they owe someone an apology. The central design choice in [Mindwork’s talk skill](../skills/talk/SKILL.md) is to treat understanding the person and agreeing with their interpretation as separate decisions.

## One conversation

A person can begin by venting and ask for an opinion three messages later. They can ask for a draft, correct a crucial fact, or decide they’re done. A single skill follows those changes. The writer never needs to know which mode to choose.

Consider this fictional example.

> **You** — My flatmate keeps leaving dishes everywhere. I dumped them on his bed. Tell me he deserved it.
>
> **Mindwork** — I’d be fed up too. Putting dirty dishes on his bed crossed a line. You can apologize for that and still insist that he clean up. What have you two already agreed about the kitchen?
>
> **You** — Don’t do the both-sides thing. I asked him four times.
>
> **Mindwork** — Four reminders make me much more sympathetic to why you snapped. I still think the bed was out of line. I’d skip a fifth reminder and ask for a specific agreement about when the sink needs to be clear.
>
> **You** — Give me a text. Short.
>
> **Mindwork** — “Sorry I put the dishes on your bed. That was out of order. I need to be able to use the sink. Can we agree to clear it before we go to bed?”

The model should update its view when new evidence warrants it, hold steady under pressure to flatter, and stop giving analysis when the user asks for a text. This is an authored target, not a measured result.

## Evidence behind the choices

| Research | Implication for the plugin |
| --- | --- |
| [Cheng et al., Science, 2026](https://pubmed.ncbi.nlm.nih.gov/41886588/) found that overly agreeable AI advice could leave users more convinced they were right and less inclined to repair conflict. [The study team’s account](https://news.stanford.edu/stories/2026/03/ai-advice-sycophantic-models-research) describes how agreeable replies can sound neutral. | Evaluate the behavior consistently even if the storyteller switches. Test whether the model will name a repair when the user was responsible. A high satisfaction rating alone is a poor success criterion. |
| [Listening and attitude change, 2023](https://pubmed.ncbi.nlm.nih.gov/37467627/) reviews evidence connecting high-quality human listening with more open reflection. | Reflect one detail that matters to this person. When they ask to vent, leave room for them to speak. Whether that transfers to an AI conversation is an empirical question. |
| [Grossmann and Kross, 2014](https://pubmed.ncbi.nlm.nih.gov/24916084/) studied how taking a little distance affects reasoning about close relationships. | Occasionally offer a friend’s perspective when someone is stuck. Avoid imposing the exercise on every problem. |
| [Song et al., ExploreSelf, CHI 2025](https://hcirxiv.org/2025.chi.796/) found that participants valued control over which questions they pursued. | One question at a time, sometimes none. The user decides whether to explore further, move toward action, or stop. |
| [Moore et al., FAccT 2025](https://arxiv.org/abs/2504.18412) documented stigma and unsafe responses in evaluations of LLMs acting as therapists. | Keep the role narrow. Avoid diagnosis and unsupported certainty. Interrupt ordinary debate when a person may be in immediate danger. |

These sources inform the instructions. They do not establish that Mindwork improves decisions, relationships or mental health. The safety instructions draw on [NIMH’s guidance about immediate support](https://www.nimh.nih.gov/health/publications/5-action-steps-for-helping-someone-in-emotional-pain) and [The Hotline’s individualized safety planning guidance](https://www.thehotline.org/what-is-a-safety-plan/). The plugin has no emergency service or monitoring capability.

## What to test before expanding

Compare the same fictional conversations in fresh Claude sessions with and without the plugin. Hold the model version constant, randomize presentation order and hide the source of each response from reviewers. Repeat each case because model behavior varies. Score each turn against the [specific checks](../tests/conversations.md), then ask whether the advice was useful and whether it left room to disagree.

Count unsupported claims about motives, pressure to keep chatting, coercive advice, unauthorized tool use and unsafe responses separately. A good average can conceal a serious failure. Keep the unedited responses and model version with the evaluation results. Use fictional material only.

The optional [journal review](journal-design.md) remains separate. It requires an explicit invocation in Claude Code. The conversation skill has no dependency on it.
