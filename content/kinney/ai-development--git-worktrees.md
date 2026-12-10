---
title: "أشجار عمل Git"
lang: ar
source: "https://stevekinney.com/courses/ai-development/git-worktrees"
---

تتيح [**Git worktrees (أشجار عمل Git)**](https://git-scm.com/docs/git-worktree) لمستودع واحد أن يملك عدة **working directories (أدلة عمل)** مُستخرَجة عند فروع مختلفة. وهي مفيدة مع **agents (الوكلاء)** لأن الوكلاء يُنتجون تغييرات في الملفات، وتغييرات الملفات تحتاج إلى **isolation (عزل)**.

## Why worktrees help (لماذا تساعد أشجار العمل)

استخدم أشجار العمل عندما:

- تريد تشغيل تجربتين لوكيلين **in parallel (بالتوازي)**.
- يجب ألّا يلمس **cloud agent or command line agent (وكيل سحابي أو وكيل سطر أوامر)** **main working tree (شجرة عملك الرئيسية)**.
- تحتاج فرعًا نظيفًا للمراجعة بينما يستمر العمل المحلي في مكان آخر.
- تريد مقارنة مسارَي تنفيذ دون استخدام **stash (التخزين المؤقت)**.

## Basic commands (الأوامر الأساسية)

```bash
git worktree add ../project-feature feature/agent-experiment
git worktree list
git worktree remove ../project-feature
```

شغّل الوكيل من داخل شجرة العمل:

```bash
cd ../project-feature
claude
```

أو:

```bash
agent
```

## Review discipline (انضباط المراجعة)

تعزل شجرة العمل الملفات. لكنها لا تُثبت **correctness (الصحّة)**. قبل **merging (دمج)** العمل القادم من أي فرع أنشأه وكيل:

```bash
git status --short
git diff
bun run lint
bun run test:unit
```

استخدم أشجار العمل لجعل العمل المتوازي **reviewable (قابلًا للمراجعة)**، لا لتجنّب المراجعة.
