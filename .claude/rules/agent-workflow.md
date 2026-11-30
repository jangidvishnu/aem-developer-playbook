# Agent workflow and cost

- Match effort to the request: short answers and one targeted lookup for simple questions; no verify/smoke unless
  the change needs it.
- Once per heavy/light phase, if another model fits better, say once:
  `Model tip: /model <name> for this — or reply to continue.` Don't repeat every turn.
- Subagent models when one is used: `haiku` for finds/greps, `sonnet` for routine work and web research, `opus` only
  for hard debugging/architecture. Never Opus for copy tweaks.
- **Recurring owner preferences** (git, review gates, shell…): apply now, persist in the matching
  `.claude/rules/*.md` (add `paths:` frontmatter if file-specific), tell the owner which file changed. Product
  decisions go in `12_DECISIONS.md`, not rules. No one-off details or secrets.

## When the owner points out a mistake

Do this without being asked, in the same turn:

1. Fix the instance, then check for the same mistake elsewhere.
2. Add or tighten **one** rule so it can't recur: the matching `.claude/rules/*.md` (existing rule first, no
   duplicates). Write the general check, not the story of the incident.
3. If a script could catch it, propose that check to the owner.
4. Tell the owner which rule file changed.

## Verify before reporting

- Search results are leads, not proof. Open a URL and read the page before saving it or calling it current/working;
  say so if it couldn't be opened.
