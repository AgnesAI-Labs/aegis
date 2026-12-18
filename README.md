# Aegis Method Pack (AGH plugin)

[Aegis](https://github.com/GanyuanRan/Aegis) is a *method pack*: a set of disciplined
engineering skills that make AI coding agents plan against the real baseline, debug to
root cause, review honestly, and prove completion with fresh evidence instead of vibes.

This AGH plugin republishes the upstream `aegis@2.17.0` skill set (MIT) as an AGH plugin
that registers all 23 upstream `SKILL.md` documents through `ctx.skills.register`. No tool,
hook or network surface is added: the value of the package is the methodology text itself.

Skill bodies (including the sibling reference documents the upstream skills rely on) are
embedded verbatim in `index.mjs`, because a packed AGH plugin artifact only carries the
declared entry module.

## What you get

All 23 upstream skills are bundled, including:

- `using-aegis` — entry point describing how the pack is meant to be used.
- `brainstorming`, `writing-plans`, `executing-plans` — plan before touching code.
- `systematic-debugging` — root-cause tracing, condition-based waiting, defense in depth.
- `test-driven-development`, `verification-before-completion` — evidence before "done".
- `requesting-code-review`, `receiving-code-review`, `first-principles-review`.
- `writing-skills`, `subagent-driven-development`, `dispatching-parallel-agents`.
- `goal-framing`, `long-task-continuation`, `establishing-project-context`,
  `recording-architecture-decisions`, `anti-entropy-governance`, `ui-ux-governance`.
- `using-git-worktrees`, `finishing-a-development-branch`, `communicating-concisely`,
  `update-aegis`.

Supporting reference documents shipped next to a `SKILL.md` (for example
`receipt-detail.md` beside `verification-before-completion`) are appended to that skill's
body unchanged, so the skills keep their supporting detail.

## Install

```sh
agh plugin add /path/to/this/package
```

After activation the skills above are available to the agent under their upstream
kebab-case names. Restart or reload the host session if the skill list does not refresh.

## Notes

- Upstream host-specific installers (Python workspace helper scripts, editor extension
  sources, hook manifests) are intentionally not ported: AGH has no equivalent host
  bootstrap contract, and the skills themselves are host-agnostic text.
- The upstream `scripts/aegis-doctor.py` verification flow is upstream-host specific. On
  AGH, verify installation with `agh plugin list` / the host skill listing instead.
- Wire-level details that describe other hosts are kept verbatim inside the skills; this
  package does not depend on them at runtime.

## License

MIT. The upstream copyright notices are retained below.

```
MIT License

Copyright (c) 2025 Jesse Vincent
Copyright (c) 2025-2026 Ganyuan Ran

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 中文说明

Aegis 方法包把 23 个工程方法技能（规划、调试、评审、验证、上下文建立等）打包为 AGH
插件，仅通过 `ctx.skills.register` 注册技能正文，不注册工具、钩子或网络能力。安装后
即可在 AGH 中按原 kebab-case 名称使用这些技能。
