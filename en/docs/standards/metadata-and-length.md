# Content and length of canonical documents

## Keep information that changes actions

Lead with the title and conclusion. Explain current usage, conditions, limits and where to find necessary details. Put critical operation times next to the operation when they affect validity, sequence or recovery. Keep design rationale only where it affects future trade-offs.

For example, write “New connections read the current configuration. Existing connections must reconnect for changes to take effect.” Add the effective time only while the transition window affects users. Leave investigation order, failed commands and editing dates out of current guidance.

## Fields to keep

- Ordinary canonical documents need no “verification status,” “evidence source” or “last updated” fields in any language. Put limits and key evidence near the conclusions they support. Use Git for file changes.
- When a title or directory explains the purpose, avoid repeating lifecycle and scope. Mark drafts, archives, environment-specific content and material prone to misuse clearly.
- Platform discovery fields, fields used in routing or generation, business timestamps and formal acceptance records serve distinct purposes. Keep the minimum fields that readers or tools actually use. Avoid maintaining duplicates in the body.
- Before migrating, identify field consumers, templates, generators, checkers and tests. Move unique limits, unverified items and critical times into the relevant text. Update consumers together and verify that new documents work and real errors still surface. Historical archives can remain unchanged.

## Manage length

An index should say where to read and when. Replace current snapshots in place and link briefly from elsewhere. Trim repetition and process history before splitting long documents into independent topics by task. Keep prerequisites, operation order and recovery steps together regardless of line counts.

Test the result against a real task. Can readers find the authoritative conclusion, its boundaries and the next step?
