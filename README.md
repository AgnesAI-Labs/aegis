# Aegis method pack for AGH

Aegis ships a set of reusable engineering Skills for planning, debugging, review,
verification and delivery. This package registers all of them as AGH Skills:

- `using-aegis` — routing entry for the method pack
- `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`
- `systematic-debugging`, `test-driven-development`, `verification-before-completion`
- `requesting-code-review`, `receiving-code-review`, `first-principles-review`
- `long-task-continuation`, `goal-framing`, `anti-entropy-governance`
- `establishing-project-context`, `recording-architecture-decisions`
- `ui-ux-governance`, `using-git-worktrees`, `finishing-a-development-branch`
- `writing-skills`, `communicating-concisely`, `dispatching-parallel-agents`
- `update-aegis`

## Install

```sh
agh plugins add ./aegis-2.18.0.tgz --yes
```

After installation the Skills appear in `agh skills list` and can be read through
the normal Skill discovery flow. Each Skill keeps its own routing description;
the router Skill `using-aegis` explains when to select the others.

## Layout

- `index.mjs` — registers the bundled Skills from `skills/*/SKILL.md`
- `skills/<name>/SKILL.md` — the Skill procedure and frontmatter
- `skills/<name>/**/*.md` — supporting references, appended to the Skill body
- `LICENSE` — MIT

## License

MIT. See `LICENSE`.
