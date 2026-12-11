---
title: "7.1.1 Structural Induction (الاستقراء البنيوي)"
lang: ar
source: https://courses.csail.mit.edu/6.042/spring18/mcs.pdf
---

# 7.1.1 Structural Induction (الاستقراء البنيوي)

الاستقراء البنيوي طريقة لإثبات أن كل عناصر نوع بيانات معرَّف عوديًّا تملك خاصية ما. وبرهان الاستقراء البنيوي جزءان يقابلان التعريف العودي:

- أن تبرهن أن كل عنصر من عناصر الحالة الأساسية يملك الخاصية؛
- أن تبرهن أن كل عنصر من عناصر حالة المُنشئ يملك الخاصية، عندما يُطبَّق المُنشئ على عناصر تملك الخاصية.

فمثلًا، عرّفنا الوصل في الحالة الأساسية من التعريف ٧.١.٣ بحيث تكون السلسلة الفارغة «محايدًا أيسر»، أي \(\lambda \cdot s \triangleq s\). ونريد للسلسلة الفارغة أن تكون أيضًا «محايدًا أيمن»، أي \(s \cdot \lambda = s\). وكونها محايدًا أيمن ليس جزءًا من التعريف ٧.١.٣، لكننا نستطيع أن نبرهنه بسهولة بالاستقراء البنيوي:

**لمّة ٧.١.٤.** لكل \(s \in A^{*}\)،

\[
s \cdot \lambda = s.
\tag{7.1.4}
\]

**البرهان.** البرهان بالاستقراء البنيوي على التعريف العودي ٧.١.٣ للوصل. وفرضية الاستقراء هي

\[
P(s) \triangleq \bigl[s \cdot \lambda = s\bigr].
\]

**الحالة الأساسية:** (\(s = \lambda\)).

\[
\begin{aligned}
s \cdot \lambda &= \lambda \cdot \lambda \\
&= \lambda && (7.1.3) \\
&= s.
\end{aligned}
\]

**حالة المُنشئ:** (\(s = \langle a, t\rangle\)).

\[
\begin{aligned}
s \cdot \lambda &= \langle a, t\rangle \cdot \lambda \\
&\triangleq \langle a, t \cdot \lambda\rangle && (7.1.3) \\
&= \langle a, t\rangle && \bigl(P(t)\bigr) \\
&= s.
\end{aligned}
\]

إذن \(P(s)\) صادقة. وهذا يتمّم برهان حالة المُنشئ، ونستنتج بالاستقراء البنيوي أن المعادلة (٧.١.٤) صادقة لكل \(s \in A^{*}\). \(\blacksquare\)

ونستطيع أيضًا أن نتحقق من خصائص الدوال العودية بالاستقراء البنيوي على تعريفاتها. فمثلًا لنتحقق من الحقيقة المألوفة أن طول وصل سلسلتين هو مجموع طوليهما.

**لمّة.** \(\card{s \cdot t} = \card{s} + \card{t}\) لكل \(s, t \in A^{*}\).

**البرهان.** بالاستقراء البنيوي على تعريف \(s \in A^{*}\). وفرضية الاستقراء هي

\[
P(s) \triangleq \forall t \in A^{*}:\ \card{s \cdot t} = \card{s} + \card{t}.
\]

**الحالة الأساسية** (\(s = \lambda\)):

\[
\begin{aligned}
\card{s \cdot t} &= \card{\lambda \cdot t} \\
&= \card{t} && (7.1.3) \\
&= 0 + \card{t} \\
&= \card{s} + \card{t} && \bigl(\card{\lambda} = 0\bigr).
\end{aligned}
\]

**حالة المُنشئ:** (\(s \triangleq \langle a, r\rangle\)).

\[
\begin{aligned}
\card{s \cdot t} &= \card{\langle a, r\rangle \cdot t} \\
&= \card{\langle a, r \cdot t\rangle} && (7.1.3) \\
&= 1 + \card{r \cdot t} && (7.1.2) \\
&= 1 + \bigl(\card{r} + \card{t}\bigr) && \bigl(P(r)\bigr) \\
&= \bigl(1 + \card{r}\bigr) + \card{t} \\
&= \card{\langle a, r\rangle} + \card{t} && (7.1.2) \\
&= \card{s} + \card{t}.
\end{aligned}
\]

وهذا يبرهن أن \(P(s)\) صادقة، فيتمّ بذلك حالة المُنشئ. وبالاستقراء البنيوي نستنتج أن \(P(s)\) صادقة لكل السلاسل \(s \in A^{*}\). \(\blacksquare\)

يوضّح هذان البرهانان المبدأ العام الآتي.

**مبدأ الاستقراء البنيوي.** ليكن \(P\) محمولًا على نوع بيانات معرَّف عوديًّا \(R\). إذا كان

- \(P(b)\) صادقة لكل عنصر أساسي \(b \in R\)، و
- لكل مُنشئ \(c\) يأخذ وسيطين، كانت \(\bigl[P(r) \wedge P(s)\bigr] \implies P\bigl(c(r,s)\bigr)\) لكل \(r, s \in R\)، وكذلك لكل مُنشئ يأخذ عددًا آخر من الوسائط،

فإن \(P(r)\) صادقة لكل \(r \in R\).
