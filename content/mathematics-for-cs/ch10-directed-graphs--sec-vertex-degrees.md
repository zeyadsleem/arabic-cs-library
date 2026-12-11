---
title: "10.1 Vertex Degrees (درجات الرؤوس)"
lang: ar
source: https://courses.csail.mit.edu/6.042/spring18/mcs.pdf
---

# 10.1 Vertex Degrees (درجات الرؤوس)

**درجة الدخول** (in-degree) لرأس في رسم بياني موجّه هي عدد الأسهم الداخلة إليه، و**درجة الخروج** (out-degree) هي عدد الأسهم الخارجة منه. وبصياغة أدق:

**تعريف ١٠.١.١.** إذا كان \(G\) رسمًا بيانيًا موجّهًا و\(v \in V(G)\)، فإن

\[
\begin{aligned}
\mathrm{indeg}(v) &\triangleq \card{\{e \in E(G) \mid \mathrm{head}(e) = v\}},\\
\mathrm{outdeg}(v) &\triangleq \card{\{e \in E(G) \mid \mathrm{tail}(e) = v\}}.
\end{aligned}
\]

ومن النتائج المباشرة لهذا التعريف:

**لمّة ١٠.١.٢.**

\[
\sum_{v \in V(G)} \mathrm{indeg}(v) = \sum_{v \in V(G)} \mathrm{outdeg}(v).
\]

**البرهان.** كلا المجموعين يساوي \(\card{E(G)}\). \(\blacksquare\)

ويصوّر الشكل ١٠.٥ الرسم البياني لعلاقة القسمة على المجموعة \(\{1, 2, \dots, 12\}\): فمن كل عدد سهم إلى كل مضاعف له في المجموعة، ومنه سهم إلى نفسه أيضًا.

*الشكل ١٠.٥: الرسم البياني لعلاقة القسمة على \(\{1, 2, \dots, 12\}\). يخرج من كل عدد سهم إلى كل مضاعف له في المجموعة، ومن ثَمّ لكل عدد حلقة ذاتية.*
