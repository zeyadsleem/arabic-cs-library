---
title: "25 Fuzzing with afl-fuzz (الاختبار العشوائي باستخدام afl-fuzz)"
lang: ar
source: https://ocaml.org/manual/5.5/
---

# 25 Fuzzing with afl-fuzz (الفصل 25: الاختبار العشوائي باستخدام afl-fuzz)

## 25.1 Overview (نظرة عامة)

«American fuzzy lop» (أو «afl-fuzz») أداة *اختبار عشوائي* (fuzzer)، أي أداة لاختبار البرمجيات بتزويدها مدخلات مولَّدة عشوائيًا والبحث عن المدخلات التي تُسبّب انهيار البرنامج.

وخلافًا لمعظم أدوات الاختبار العشوائي، تراقب afl-fuzz السلوك الداخلي للبرنامج المُختبَر، وتعدّل حالات الاختبار التي تولّدها كي تبلغ مسارات تنفيذ لم تُستكشف بعد. ونتيجةً لذلك، تغطّي حالات الاختبار التي تولّدها afl-fuzz من سلوكيات البرنامج المُختبَر أكثر ممّا تغطّيه الأدوات الأخرى.

ويتطلّب ذلك أن تكون البرامج المُختبَرة مُجهَّزة بأدوات قياس تتواصل مع afl-fuzz. ويستطيع مترجم الشيفرة الأصلية «ocamlopt» توليد هذا التجهيز، ممّا يتيح استعمال afl-fuzz مع البرامج المكتوبة بلغة OCaml.

لمزيد من المعلومات عن afl-fuzz، انظر الموقع [http://lcamtuf.coredump.cx/afl/](http://lcamtuf.coredump.cx/afl/).

## 25.2 Generating instrumentation (توليد التجهيز)

التجهيز الذي تحتاجه afl-fuzz لا يُولَّد افتراضيًا، بل يجب تمكينه صراحةً بتمرير الخيار `-afl-instrument` إلى `ocamlopt`.

ولاختبار نظام كبير دون تعديل أدوات البناء، يقبل سكربت `configure` الخاص بـ OCaml أيضًا الخيار `afl-instrument`. فإذا كان OCaml مهيّأً بـ `afl-instrument`، جُهّزت كل البرامج التي يُصرّفها `ocamlopt`.

### 25.2.1 Advanced options (خيارات متقدّمة)

في حالات نادرة، يفيد التحكّم في مقدار التجهيز المولَّد. فبتمرير الوسيطة `-afl-inst-ratio N` إلى `ocamlopt` حيث `N` أقل من 100، يمكن توليد التجهيز لنسبة `N` بالمئة من الفروع فقط. (انظر توثيق afl-fuzz حول المعامل `AFL_INST_RATIO` لمعرفة أثره الدقيق.)

## 25.3 Example (مثال)

على سبيل المثال، نُخضع البرنامج التالي `readline.ml` لاختبار عشوائي:

```text
let _ =
  let s = read_line () in
  match Array.to_list (Array.init (String.length s) (String.get s)) with
    ['s'; 'e'; 'c'; 'r'; 'e'; 't'; ' '; 'c'; 'o'; 'd'; 'e'] -> failwith "uh oh"
  | _ -> ()
```

ثمّة مدخل واحد (السلسلة «secret code») يجعل هذا البرنامج ينهار، لكن العثور عليه ببحث عشوائي أعمى غير عملي.

لذلك نُصرّف البرنامج مع تمكين تجهيز afl-fuzz:

```text
ocamlopt -afl-instrument readline.ml -o readline
```

ثم نشغّل البرنامج تحت afl-fuzz:

```text
mkdir input
echo asdf > input/testcase
mkdir output
afl-fuzz -m none -i input -o output ./readline
```

وبفحص خَرْج التجهيز، تجد الأداة المدخل المُسبِّب للانهيار سريعًا.

ملاحظة: لاختبار برنامج OCaml عشوائيًا باستخدام afl-fuzz، يلزم تمرير الخيار `-m none` لتعطيل حدّ الذاكرة الافتراضي لأداة afl-fuzz وقدره 50 ميغابايت.
