---
title: "Higher-Order Programming (البرمجة من الرتبة العليا)"
lang: ar
source: https://cs3110.github.io/textbook/chapters/hop/intro.html
author: "Michael R. Clarkson et al."
license: "CC BY-NC-ND 4.0"
---

## 4. Higher-Order Programming (البرمجة من الرتبة العليا) {#higher-order-programming}

الدوال قيم كأي قيمة أخرى في OCaml. وماذا يعني ذلك بالضبط؟ يعني أننا نستطيع تمرير الدوال كوسائط إلى دوال أخرى، وأننا نستطيع تخزين الدوال في بنى بيانات، وأننا نستطيع إعادة الدوال كنتيجة من دوال أخرى، وهكذا.

*الدوال من الرتبة العليا* (higher-order functions) إما تأخذ دوال أخرى كمدخل أو تعيد دوال أخرى كمخرج (أو كليهما معًا). وتُعرف الدوال من الرتبة العليا أيضًا باسم *الدواليات* (functionals)، ولذا يمكن تسمية البرمجة بها *البرمجة الوظيفية* — بما يدل على جوهر البرمجة في لغات مثل OCaml.

كانت الدوال من الرتبة العليا من أحدث ما تبنّته اللغات السائدة من اللغات الوظيفية. ومن الأمثلة على ذلك مكتبة Java 8 Streams ووحدات `itertools` في Python 2.3؛ كما تزيد C++ دعمها لها منذ عام 2011 على الأقل.

ملاحظة

قد يعترض سحرة C بأن هذا التبنّي ليس حديثًا إلى هذا الحد. فبعد كل شيء، تمتلك C منذ زمن طويل القدرة على البرمجة من الرتبة العليا عبر مؤشرات الدوال. لكن تلك القدرة تعتمد أيضًا على نمط برمجي يقوم بتمرير معامل *بيئة* (environment) إضافي لتوفير قيم المتغيرات في الدالة التي ستُستدعى عبر المؤشر. وكما سنرى في فصلنا اللاحق عن المفسّرات، فإن جوهر الدوال (من الرتبة العليا) في لغة وظيفية أنها في الحقيقة شيء يسمى *إغلاقًا* (closure) يغني عن الحاجة إلى ذلك المعامل الإضافي. وضع في اعتبارك أن المسألة ليست ما *يمكن* حسابه بلغة ما — ففي النهاية يُصرَّف كل شيء إلى شيفرة الآلة، فيمكننا ببساطة الكتابة بها حصرًا — بل ما هو *ممتع* الحساب بها.

في هذا الفصل سنرى ما هذه الضجة كلها. فالدوال من الرتبة العليا تتيح شيفرة جميلة وعامة وقابلة لإعادة الاستخدام.

## 4.1. Higher-Order Functions (الدوال من الرتبة العليا) {#higher-order-functions}

انظر إلى الدالتين `double` و`square` على الأعداد الصحيحة:

```ocaml
let double x = 2 * x
let square x = x * x
```

```text
val double : int -> int = <fun>
```

```text
val square : int -> int = <fun>
```

لنستخدم هاتين الدالتين لكتابة دالتين أخريين تضاعفان العدد أربع مرات وترفعانه إلى القوة الرابعة:

```ocaml
let quad x = double (double x)
let fourth x = square (square x)
```

```text
val quad : int -> int = <fun>
```

```text
val fourth : int -> int = <fun>
```

هناك تشابه واضح بين هاتين الدالتين: فما تفعلانه هو تطبيق دالة معطاة مرتين على قيمة. وبتمرير الدالة إلى دالة أخرى `twice` كوسيط، يمكننا تجريد هذه الوظيفة:

```ocaml
let twice f x = f (f x)
```

```text
val twice : ('a -> 'a) -> 'a -> 'a = <fun>
```

الدالة `twice` من الرتبة العليا: فمدخلها `f` دالة. وبما أننا نتذكر أن جميع دوال OCaml تأخذ في الحقيقة وسيطًا واحدًا فقط، فمخرجها تقنيًا هو `fun x -> f (f x)`، لذا تعيد `twice` دالة، ومن ثم فهي من الرتبة العليا من هذه الناحية أيضًا.

وباستخدام `twice`، يمكننا تنفيذ `quad` و`fourth` بطريقة موحّدة:

```ocaml
let quad x = twice double x
let fourth x = twice square x
```

```text
val quad : int -> int = <fun>
```

```text
val fourth : int -> int = <fun>
```

### 4.1.1. The Abstraction Principle (مبدأ التجريد) {#the-abstraction-principle}

أعلاه، استغللنا التشابه البنيوي بين `quad` و`fourth` لتوفير الجهد. ومع التسليم بأنه قد لا يبدو جهدًا كبيرًا في هذا المثال اللعبة. لكن تخيّل أن `twice` كانت في الواقع دالة أكثر تعقيدًا بكثير. عندئذ، لو جاء أحدهم بنسخة أكثر كفاءة منها، لاستفادت كل دالة مكتوبة بدلالتها (مثل `quad` و`fourth`) من ذلك التحسن في الكفاءة، دون حاجة إلى إعادة كتابتها.

وجزء من كونك مبرمجًا ممتازًا هو إدراك مثل هذه التشابهات و*تجريدها* بإنشاء دوال (أو وحدات شيفرة أخرى) تنفّذها. ويسمي بروس ماكلينان هذا **مبدأ التجريد** (Abstraction Principle) في كتابه *Functional Programming: Theory and Practice* (1990). ويقول مبدأ التجريد إنه ينبغي تجنّب اشتراط قول شيء ما أكثر من مرة؛ بل *استخلص* النمط المتكرر. وتتيح الدوال من الرتبة العليا إعادة الهيكلة هذه، لأنها تسمح لنا باستخلاص الدوال وجعل الدوال تتضمن معاملات هي دوال أخرى.

وإلى جانب `twice`، إليك بعض الأمثلة الأخرى البسيطة نسبيًا، وعليها أيضًا فضل لماكلينان:

**Apply.** يمكننا كتابة دالة تطبّق مدخلها الأول على مدخلها الثاني:

```ocaml
let apply f x = f x
```

```text
val apply : ('a -> 'b) -> 'a -> 'b = <fun>
```

بالطبع، كتابة `apply f` عمل أكبر بكثير من كتابة `f` فحسب.

**خط الأنابيب.** مؤثر خط الأنابيب، الذي رأيناه سابقًا، دالة من الرتبة العليا:

```ocaml
let pipeline x f = f x
let (|>) = pipeline
let x = 5 |> double
```

```text
val pipeline : 'a -> ('a -> 'b) -> 'b = <fun>
```

```text
val ( |> ) : 'a -> ('a -> 'b) -> 'b = <fun>
```

```text
val x : int = 10
```

**Compose.** يمكننا كتابة دالة تركّب دالتين أخريين:

```ocaml
let compose f g x = f (g x)
```

```text
val compose : ('a -> 'b) -> ('c -> 'a) -> 'c -> 'b = <fun>
```

ستتيح لنا هذه الدالة إنشاء دالة جديدة يمكن تطبيقها مرات كثيرة، مثل التالية:

```ocaml
let square_then_double = compose double square
let x = square_then_double 1
let y = square_then_double 2
```

```text
val square_then_double : int -> int = <fun>
```

```text
val x : int = 2
```

```text
val y : int = 8
```

**كلاهما.** يمكننا كتابة دالة تطبّق دالتين على الوسيط نفسه وتعيد زوجًا من النتيجتين:

```ocaml
let both f g x = (f x, g x)
let ds = both double square
let p = ds 3
```

```text
val both : ('a -> 'b) -> ('a -> 'c) -> 'a -> 'b * 'c = <fun>
```

```text
val ds : int -> int * int = <fun>
```

```text
val p : int * int = (6, 9)
```

**Cond.** يمكننا كتابة دالة تختار شرطيًا أي الدالتين ستطبّق بناءً على محمول (predicate):

```ocaml
let cond p f g x =
  if p x then f x else g x
```

```text
val cond : ('a -> bool) -> ('a -> 'b) -> ('a -> 'b) -> 'a -> 'b = <fun>
```

### 4.1.2. The Meaning of “Higher Order” (معنى «الرتبة العليا») {#the-meaning-of-higher-order}

تُستخدم عبارة «الرتبة العليا» في المنطق وعلوم الحاسوب كله، وإن لم يكن لها بالضرورة معنى دقيق أو متسق في جميع الحالات.

في المنطق، يشير *التكميم من الرتبة الأولى* (first-order quantification) أساسًا إلى المُكمِّمين الكلي والوجودي (\(\forall\) و\(\exists\)). وهذان يتيحان لك التكميم على *مجال* ما يهمنا، مثل الأعداد الطبيعية. لكن في أي تكميم معيّن، لنقل \(\forall x\)، يمثل المتغير المكمَّم عليه عنصرًا فرديًا من ذلك المجال، لنقل العدد الطبيعي 42.

ويتيح لك *التكميم من الرتبة الثانية* فعل شيء أقوى تمامًا، وهو التكميم على *خصائص* المجال. والخصائص عبارة عن تأكيدات حول العناصر الفردية، مثل أن عددًا طبيعيًا زوجي، أو أنه أولي. وفي بعض المنطقيات يمكننا مساواة الخصائص بمجموعات العناصر الفردية، مثل مجموعة الأعداد الطبيعية الزوجية كلها. لذا كثيرًا ما يُفكَّر في التكميم من الرتبة الثانية على أنه تكميم على *المجموعات*. ويمكنك أيضًا التفكير في الخصائص كدوال تأخذ عنصرًا وتعيد قيمة منطقية تشير إلى ما إذا كان العنصر يحقق الخاصية؛ وتسمى هذه *الدالة المميزة* (characteristic function) للخاصية.

ويتيح منطق *الرتبة الثالثة* التكميم على خصائص الخصائص، ومنطق *الرتبة الرابعة* التكميم على خصائص خصائص الخصائص، وهكذا. ويشير *منطق الرتبة العليا* إلى كل هذه المنطقيات الأقوى من منطق الرتبة الأولى؛ وإن كانت هناك نتيجة مثيرة للاهتمام في هذا المجال مفادها أن جميع المنطقيات من الرتب العليا يمكن التعبير عنها في منطق الرتبة الثانية.

وفي لغات البرمجة، تشير *الدوال من الرتبة الأولى* (first-order functions) بالمثل إلى دوال تعمل على عناصر بيانات فردية (مثل السلاسل النصية والأعداد الصحيحة والسجلات والأنواع المتغايرة وغيرها). أما *الدوال من الرتبة العليا* فيمكنها العمل على الدوال، تمامًا كما يمكن لمنطقيات الرتب العليا التكميم على الخصائص (وهي شبيهة بالدوال).

### 4.1.3. Famous Higher-order Functions (دوال شهيرة من الرتبة العليا) {#famous-higher-order-functions}

في الأقسام القليلة التالية سنغوص في ثلاث من أشهر الدوال من الرتبة العليا: map وfilter وfold. وهذه دوال يمكن تعريفها لكثير من بنى البيانات، ومنها القوائم والأشجار. والفكرة الأساسية لكل منها هي:

- *map* تحوّل العناصر،
- و*filter* تحذف العناصر، و
- *fold* تدمج العناصر.

## 4.2. Map {#map}

إليك دالتين قد نريد كتابتهما:

```ocaml
(** [add1 lst] adds 1 to each element of [lst]. *)
let rec add1 = function
  | [] -> []
  | h :: t -> (h + 1) :: add1 t
let lst1 = add1 [1; 2; 3]
```

```text
val add1 : int list -> int list = <fun>
```

```text
val lst1 : int list = [2; 3; 4]
```

```ocaml
(** [concat_bang lst] concatenates "!" to each element of [lst]. *)
let rec concat_bang = function
  | [] -> []
  | h :: t -> (h ^ "!") :: concat_bang t
let lst2 = concat_bang ["sweet"; "salty"]
```

```text
val concat_bang : string list -> string list = <fun>
```

```text
val lst2 : string list = ["sweet!"; "salty!"]
```

هناك تشابه كبير بين هاتين الدالتين:

- كلتاهما تطابق نمطيًا قائمة.
- كلتاهما تعيد القيمة نفسها في الحالة الأساسية للقائمة الفارغة.
- كلتاهما تتعاود على الذيل في حالة القائمة غير الفارغة.

بل إن الفرق الوحيد (عدا اسميهما) هو ما تفعلانه بعنصر الرأس: الجمع مقابل الدمج. لنعد كتابة الدالتين لجعل ذلك الفرق أكثر وضوحًا:

```ocaml
(** [add1 lst] adds 1 to each element of [lst]. *)
let rec add1 = function
  | [] -> []
  | h :: t ->
    let f = fun x -> x + 1 in
    f h :: add1 t
(** [concat_bang lst] concatenates "!" to each element of [lst]. *)
let rec concat_bang = function
  | [] -> []
  | h :: t ->
    let f = fun x -> x ^ "!" in
    f h :: concat_bang t
```

```text
val add1 : int list -> int list = <fun>
```

```text
val concat_bang : string list -> string list = <fun>
```

الآن الفرق الوحيد بين الدالتين (مرة أخرى، عدا اسميهما) هو جسم الدالة المساعدة `f`. فلماذا نكرر كل تلك الشيفرة بينما الفرق بين الدالتين بهذا الصغر؟ قد نستخلص تلك الدالة المساعدة الواحدة من كل دالة رئيسية ونجعلها وسيطًا:

```ocaml
let rec add1' f = function
  | [] -> []
  | h :: t -> f h :: add1' f t
(** [add1 lst] adds 1 to each element of [lst]. *)
let add1 = add1' (fun x -> x + 1)
let rec concat_bang' f = function
  | [] -> []
  | h :: t -> f h :: concat_bang' f t
(** [concat_bang lst] concatenates "!" to each element of [lst]. *)
let concat_bang = concat_bang' (fun x -> x ^ "!")
```

```text
val add1' : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val add1 : int list -> int list = <fun>
```

```text
val concat_bang' : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val concat_bang : string list -> string list = <fun>
```

لكن الآن لا يوجد في الحقيقة أي فرق على الإطلاق بين `add1'` و`concat_bang'` إلا اسميهما. فهما شيفرة مكررة تمامًا. بل إن نوعيهما أصبحا متماثلين، لأن شيئًا فيهما لا يذكر الأعداد الصحيحة أو السلاسل النصية. فقد نكتفي بالإبقاء على واحدة منهما فحسب ونأتي باسم جديد جيد لها. ومن الاحتمالات اسم `transform`، لأنهما يحوّلان قائمة بتطبيق دالة على كل عنصر من عناصر القائمة:

```ocaml
let rec transform f = function
  | [] -> []
  | h :: t -> f h :: transform f t
(** [add1 lst] adds 1 to each element of [lst]. *)
let add1 = transform (fun x -> x + 1)
(** [concat_bang lst] concatenates "!" to each element of [lst]. *)
let concat_bang = transform (fun x -> x ^ "!")
```

```text
val transform : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val add1 : int list -> int list = <fun>
```

```text
val concat_bang : string list -> string list = <fun>
```

ملاحظة

بدلًا من

```ocaml
let add1 lst = transform (fun x -> x + 1) lst
```

أعلاه، كتبنا

```ocaml
let add1 = transform (fun x -> x + 1)
```

وهذه طريقة أخرى لكون الدالة من الرتبة العليا، لكنها طريقة تعلمناها بالفعل تحت غطاء التطبيق الجزئي. فطريقة كتابة الدالة الأخيرة تطبّق `transform` جزئيًا على وسيط واحد فحسب من وسيطيها، فتعيد دالة. وتلك الدالة تُربط بالاسم `add1`.

والواقع أن مكتبة C++ تسمي الدالة المكافئة `transform`. لكن OCaml ولغات أخرى كثيرة (منها Java وPython) تستخدم الكلمة الأقصر *map*، بالمعنى الرياضي لكيفية ربط دالة مدخلًا بمخرج. فلنُجرِ تغييرًا أخيرًا على ذلك الاسم:

```ocaml
let rec map f = function
  | [] -> []
  | h :: t -> f h :: map f t
(** [add1 lst] adds 1 to each element of [lst]. *)
let add1 = map (fun x -> x + 1)
(** [concat_bang lst] concatenates "!" to each element of [lst]. *)
let concat_bang = map (fun x -> x ^ "!")
```

```text
val map : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val add1 : int list -> int list = <fun>
```

```text
val concat_bang : string list -> string list = <fun>
```

طبّقنا الآن مبدأ التجريد بنجاح: فاستُخلصت البنية المشتركة. وما تبقّى يعبّر بوضوح عن الحساب، على الأقل للقارئ المألوف بـ `map`، على نحو لا توضحه النسخ الأصلية بهذه السرعة.

### 4.2.1. Side Effects (الآثار الجانبية) {#side-effects}

توجد الدالة `map` بالفعل في المكتبة القياسية لـ OCaml باسم `List.map`، لكن مع فرق صغير عن التنفيذ الذي اكتشفناه أعلاه. أولًا، لنرَ ما قد يكون معيبًا في تنفيذنا، ثم سننظر في تنفيذ المكتبة القياسية.

رأينا سابقًا في مناقشتنا لـ[الاستثناءات](https://cs3110.github.io/textbook/chapters/data/exceptions.html) أن مواصفة لغة OCaml لا تحدد عمومًا ترتيب تقييم التعبيرات الفرعية، وأن تنفيذ اللغة الحالي يقيّم عمومًا من اليمين إلى اليسار. وبسبب ذلك، تتسبب الشيفرة التالية (المتكلّفة نوعًا ما) فعليًا في طباعة عناصر القائمة بترتيب قد يبدو معكوسًا:

```ocaml
let p x = print_int x; print_newline(); x + 1
let lst = map p [1; 2]
```

```text
val p : int -> int = <fun>
```

```text
2
```

```text
1
```

```text
val lst : int list = [2; 3]
```

وإليك السبب:

- التعبير `map p [1; 2]` يقيّم إلى `p 1 :: map p [2]`.
- ثم يقيّم الجانب الأيمن من ذلك التعبير إلى `p 1 :: (p 2 :: map p [])`. ولم يحدث بعد تطبيق `p` على `1`.
- ويقيّم بعد ذلك الجانب الأيمن من `::` مرة أخرى، فينتج `p 1 :: (p 2 :: [])`.
- ثم تُطبَّق `p` على `2`، وأخيرًا على `1`.

ومن المرجح أن ذلك مفاجئ لأي شخص يميل إلى التفكير بأن التقييم سيحدث من اليسار إلى اليمين. والحل هو استخدام تعبير `let` لجعل تقييم تطبيق الدالة يحدث قبل النداء التعاودي:

```ocaml
let rec map f = function
  | [] -> []
  | h :: t -> let h' = f h in h' :: map f t
let lst2 = map p [1; 2]
```

```text
val map : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
1
```

```text
2
```

```text
val lst2 : int list = [2; 3]
```

وإليك سبب نجاح ذلك:

- التعبير `map p [1; 2]` يقيّم إلى `let h' = p 1 in h' :: map p [2]`.
- يقيّم تعبير الربط `p 1`، فيُطبع `1` وتُربط `h'` بـ `2`.
- ثم يقيّم تعبير الجسم `h' :: map p [2]`، فيؤدي ذلك إلى طباعة `2` بعد ذلك.

وهكذا تعرّف المكتبة القياسية `List.map`. وينبغي أن نستخدمها بدلًا من إعادة تعريف الدالة بأنفسنا من الآن فصاعدًا. لكن من الجيد أننا اكتشفنا الدالة «من الصفر» إن جاز التعبير، وأننا نستطيع إعادة كتابتها سريعًا إن احتجنا.

والدرس الأكبر الذي نستخلصه من هذه المناقشة هو أنه عندما يهم ترتيب التقييم، نحتاج إلى استخدام `let` لضمانه. ومتى يهم ذلك؟ فقط عندما توجد آثار جانبية. والطباعة والاستثناءات هما الأثران الجانبيان اللذان رأيناهما حتى الآن. وسنضيف لاحقًا القابلية للتغيير.

### 4.2.2. Map and Tail Recursion (Map والتعاود الذيلي) {#map-and-tail-recursion}

سيلاحظ القراء الفطّن أن تنفيذ `map` ليس تعاوديًا ذليًا. وهذا لا مفر منه إلى حد ما. وإليك طريقة مغربة لكنها سيئة لإنشاء نسخة تعاودية ذيلية منه:

```ocaml
let rec map_tr_aux f acc = function
  | [] -> acc
  | h :: t -> map_tr_aux f (acc @ [f h]) t
let map_tr f = map_tr_aux f []
let lst = map_tr (fun x -> x + 1) [1; 2; 3]
```

```text
val map_tr_aux : ('a -> 'b) -> 'b list -> 'a list -> 'b list = <fun>
```

```text
val map_tr : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val lst : int list = [2; 3; 4]
```

يعمل ذلك إلى حد ما: فالمخرجات صحيحة، و`map_tr_aux` تعاودية ذيلية. والعيب الخفي هو التعبير الفرعي `acc &#64; [f h]`. تذكّر أن الإلحاق عملية خطية الزمن على القوائم المترابطة أحادية الاتجاه. أي أنه إذا كان هناك \(n\) من عناصر القائمة فإن الإلحاق يستغرق زمنًا \(O(n)\). لذا ننفّذ في كل نداء تعاودي عملية \(O(n)\). وسيكون هناك \(n\) من النداءات التعاودية، نداء لكل عنصر من عناصر القائمة. أي مجموع قدره \(n \cdot O(n)\) من العمل، وهو \(O(n^2)\). فحققنا التعاود الذيلي، لكن بكلفة باهظة: ما كان ينبغي أن يكون عملية خطية الزمن أصبح تربيعي الزمن.

وفي محاولة لإصلاح ذلك، يمكننا استخدام عملية cons الثابتة الزمن بدلًا من عملية الإلحاق الخطية الزمن:

```ocaml
let rec map_tr_aux f acc = function
  | [] -> acc
  | h :: t -> map_tr_aux f (f h :: acc) t
let map_tr f = map_tr_aux f []
let lst = map_tr (fun x -> x + 1) [1; 2; 3]
```

```text
val map_tr_aux : ('a -> 'b) -> 'b list -> 'a list -> 'b list = <fun>
```

```text
val map_tr : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val lst : int list = [4; 3; 2]
```

ويعمل ذلك إلى حد ما: فهو تعاودي ذيلي وخطي الزمن. والعيب غير الخفي هذه المرة هو أن المخرجات معكوسة. فبينما نأخذ كل عنصر من مقدمة قائمة المدخل، نضعه في مقدمة قائمة المخرج، لكن ذلك يعكس ترتيبها.

ملاحظة

لفهم سبب حدوث العكس، قد يساعد التفكير في قائمتي المدخل والمخرج كأشخاص واقفين في طابور:

- المدخل: Alice، Bob.
- المخرج: فارغ.

ثم نزيل Alice من المدخل ونضيفها إلى المخرج:

- المدخل: Bob.
- المخرج: Alice.

ثم نزيل Bob من المدخل ونضيفه إلى المخرج:

- المدخل: فارغ.
- المخرج: Bob، Alice.

والنقطة هي أننا مع القوائم المترابطة أحادية الاتجاه لا نستطيع العمل إلا على رأس القائمة وأن نبقى في زمن ثابت. فلا يمكننا نقل Bob إلى مؤخرة المخرج دون أن يجتاز Alice — وأي شخص آخر قد يكون واقفًا في المخرج.

ولهذا السبب، تسمي المكتبة القياسية هذه الدالة `List.rev_map`، أي دالة map (تعاودية ذيلية) تعيد مخرجاتها بترتيب معكوس.

```ocaml
let rec rev_map_aux f acc = function
  | [] -> acc
  | h :: t -> rev_map_aux f (f h :: acc) t
let rev_map f = rev_map_aux f []
let lst = rev_map (fun x -> x + 1) [1; 2; 3]
```

```text
val rev_map_aux : ('a -> 'b) -> 'b list -> 'a list -> 'b list = <fun>
```

```text
val rev_map : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val lst : int list = [4; 3; 2]
```

وإذا أردت المخرجات بالترتيب «الصحيح»، فالأمر سهل: طبّق `List.rev` عليها فحسب:

```ocaml
let lst = List.rev (List.rev_map (fun x -> x + 1) [1; 2; 3])
```

```text
val lst : int list = [2; 3; 4]
```

وبما أن `List.rev` خطية الزمن وتعاودية ذيلية معًا، فإن ذلك يعطي حلًا كاملًا. فنحصل على حساب map خطي الزمن وتعاودي ذيلي. والكلفة أنه يتطلب مرورين على القائمة: أحدهما للتحويل والآخر للعكس. ولن نصل إلى كفاءة أفضل من هذه مع قائمة مترابطة أحادية الاتجاه. وبالطبع، هناك بنى بيانات أخرى تنفّذ القوائم، وسنصل إليها في النهاية. وفي الأثناء، تذكّر أننا عمومًا لا نحتاج إلى القلق بشأن التعاود الذيلي (أي بشأن مساحة المكدّس) حتى تصل القوائم إلى 10,000 عنصر أو أكثر.

ولماذا لا توفر المكتبة القياسية هذه الدالة الجامعة لكل ذلك؟ ربما ستفعل يومًا ما إن وُجد سبب كافٍ. لكنك قد تكتشف في برمجتك الخاصة أن الحاجة إليها ليست كبيرة. ففي حالات كثيرة، يمكننا إما الاستغناء عن التعاود الذيلي، أو الرضا بقائمة معكوسة.

والدرس الأكبر الذي نستخلصه من هذه المناقشة هو أنه قد توجد مقايضة بين كفاءة الزمن وكفاءة المساحة في الدوال التعاودية. فبمحاولة جعل دالة أكثر كفاءة في المساحة (أي تعاودية ذيلية)، قد نجعلها بالخطأ أقل كفاءة زمنيًا من حيث المقاربة (أي تربيعية بدلًا من خطية)، أو إن كنا أذكياء فنبقي كفاءة الزمن المقاربة كما هي (أي خطية) بكلفة عامل ثابت (أي المعالجة مرتين).

### 4.2.3. Map in Other Languages (Map في لغات أخرى) {#map-in-other-languages}

ذكرنا أعلاه أن فكرة map موجودة في لغات برمجة كثيرة. وإليك مثالًا من Python:

```python
>>> print(list(map(lambda x: x + 1, [1, 2, 3])))
[2, 3, 4]
```

علينا استخدام الدالة `list` لتحويل نتيجة `map` مرة أخرى إلى قائمة، لأن Python، من أجل الكفاءة، تنتج كل عنصر من مخرجات `map` عند الحاجة إليه. وهنا مرة أخرى نرى موضوع «متى تتم التقييم؟» يعود للظهور.

وفي Java، تعد map جزءًا من تجريد `Stream` الذي أُضيف في Java 8. وبما أنه لا توجد صياغة Java مدمجة للقوائم أو التدفقات، فإعطاء مثال يكون أكثر إسهابًا قليلًا. وهنا نستخدم دالة مصنع هي `Stream.of` لإنشاء تدفق:

```java
jshell> Stream.of(1, 2, 3).map(x -> x + 1).collect(Collectors.toList())
$1 ==> [2, 3, 4]
```

وكما في مثال Python، علينا استخدام شيء لتحويل التدفق مرة أخرى إلى قائمة. وفي هذه الحالة هو الطريقة `collect`.

## 4.3. Filter {#filter}

افترض أننا أردنا ترشيح الأعداد الزوجية فقط من قائمة، أو الأعداد الفردية فقط. وإليك بعض الدوال لفعل ذلك:

```ocaml
(** [even n] is whether [n] is even. *)
let even n =
  n mod 2 = 0
(** [evens lst] is the sublist of [lst] containing only even numbers. *)
let rec evens = function
  | [] -> []
  | h :: t -> if even h then h :: evens t else evens t
let lst1 = evens [1; 2; 3; 4]
```

```text
val even : int -> bool = <fun>
```

```text
val evens : int list -> int list = <fun>
```

```text
val lst1 : int list = [2; 4]
```

```ocaml
(** [odd n] is whether [n] is odd. *)
let odd n =
  n mod 2 <> 0
(** [odds lst] is the sublist of [lst] containing only odd numbers. *)
let rec odds = function
  | [] -> []
  | h :: t -> if odd h then h :: odds t else odds t
let lst2 = odds [1; 2; 3; 4]
```

```text
val odd : int -> bool = <fun>
```

```text
val odds : int list -> int list = <fun>
```

```text
val lst2 : int list = [1; 3]
```

الدالتان `evens` و`odds` شيفرة متطابقة تقريبًا: والفرق الجوهري الوحيد هو الاختبار الذي تطبّقانه على عنصر الرأس. فلنستخلص، كما فعلنا مع `map` في القسم السابق، ذلك الاختبار كدالة. ولنسمِّ الدالة `p` اختصارًا لـ «predicate» (محمول)، وهي طريقة منمقة لقول إنها تختبر ما إذا كان شيء صحيحًا أم خاطئًا:

```ocaml
let rec filter p = function
  | [] -> []
  | h :: t -> if p h then h :: filter p t else filter p t
```

```text
val filter : ('a -> bool) -> 'a list -> 'a list = <fun>
```

والآن يمكننا إعادة تنفيذ دالتينا الأصليتين:

```ocaml
let evens = filter even
let odds = filter odd
```

```text
val evens : int list -> int list = <fun>
```

```text
val odds : int list -> int list = <fun>
```

ما أبسطهما! وما أوضحهما! (على الأقل للقارئ المألوف بـ `filter`.)

### 4.3.1. Filter and Tail Recursion (Filter والتعاود الذيلي) {#filter-and-tail-recursion}

كما فعلنا مع `map`، يمكننا إنشاء نسخة تعاودية ذيلية من `filter`:

```ocaml
let rec filter_aux p acc = function
  | [] -> acc
  | h :: t -> if p h then filter_aux p (h :: acc) t else filter_aux p acc t
let filter p = filter_aux p []
let lst = filter even [1; 2; 3; 4]
```

```text
val filter_aux : ('a -> bool) -> 'a list -> 'a list -> 'a list = <fun>
```

```text
val filter : ('a -> bool) -> 'a list -> 'a list = <fun>
```

```text
val lst : int list = [4; 2]
```

ومرة أخرى نكتشف أن المخرجات معكوسة. وهنا تتخذ المكتبة القياسية خيارًا مختلفًا عمّا اتخذته مع `map`. فهي تبني العكس داخل `List.filter`، المنفّذة هكذا:

```ocaml
let rec filter_aux p acc = function
  | [] -> List.rev acc (* note the built-in reversal *)
  | h :: t -> if p h then filter_aux p (h :: acc) t else filter_aux p acc t
let filter p = filter_aux p []
```

```text
val filter_aux : ('a -> bool) -> 'a list -> 'a list -> 'a list = <fun>
```

```text
val filter : ('a -> bool) -> 'a list -> 'a list = <fun>
```

ولماذا تعامل المكتبة القياسية `map` و`filter` معاملة مختلفة في هذه النقطة؟ سؤال جيد. ربما لم يكن هناك ببساطة طلب على دالة `filter` تكون كفاءتها الزمنية أفضل بعامل ثابت. أو ربما هي مجرد مصادفة تاريخية.

### 4.3.2. Filter in Other Languages (Filter في لغات أخرى) {#filter-in-other-languages}

مرة أخرى، فكرة filter موجودة في لغات برمجة كثيرة. وإليك إياها في Python:

```python
>>> print(list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4])))
[2, 4]
```

وفي Java:

```java
jshell> Stream.of(1, 2, 3, 4).filter(x -> x % 2 == 0).collect(Collectors.toList())
$1 ==> [2, 4]
```

## 4.4. Fold {#fold}

تمنحنا دالة map طريقة لتحويل كل عنصر من عناصر القائمة على حدة. وتمنحنا دالة filter طريقة لتقرير ما إذا كنا سنبقي على كل عنصر من عناصر القائمة أو نحذفه على حدة. لكن كلتيهما في الحقيقة تنظر إلى عنصر واحد في كل مرة فحسب. فماذا لو أردنا دمج جميع عناصر القائمة بطريقة ما؟ هذا ما وُجدت الدالة *fold* من أجله. وتبيّن أن لها نسختين، وسندرسهما في هذا القسم. لكن لنبدأ بالنظر إلى دالة ذات صلة — ليست فعلًا في المكتبة القياسية — نسميها *combine*.

### 4.4.1. Combine {#combine}

مرة أخرى، لنكتب دالتين:

```ocaml
(** [sum lst] is the sum of all the elements of [lst]. *)
let rec sum = function
  | [] -> 0
  | h :: t -> h + sum t
let s = sum [1; 2; 3]
```

```text
val sum : int list -> int = <fun>
```

```text
val s : int = 6
```

```ocaml
(** [concat lst] is the concatenation of all the elements of [lst]. *)
let rec concat = function
  | [] -> ""
  | h :: t -> h ^ concat t
let c = concat ["a"; "b"; "c"]
```

```text
val concat : string list -> string = <fun>
```

```text
val c : string = "abc"
```

وكما في تماريننا المشابهة مع map وfilter، تتشارك الدالتان قدرًا كبيرًا من البنية المشتركة. والفرق هنا:

- حالة القائمة الفارغة تعيد قيمة أولية مختلفة، `0` مقابل `""`
- حالة القائمة غير الفارغة تستخدم مؤثرًا مختلفًا لدمج عنصر الرأس مع نتيجة النداء التعاودي، `+` مقابل `^`.

فهل يمكننا تطبيق مبدأ التجريد مرة أخرى؟ بالتأكيد! لكننا هذه المرة نحتاج إلى استخلاص *وسيطين*: واحد لكل من هذين الفرقين.

لنبدأ باستخلاص القيمة الأولية فحسب:

```ocaml
let rec sum' init = function
  | [] -> init
  | h :: t -> h + sum' init t
let sum = sum' 0
let rec concat' init = function
  | [] -> init
  | h :: t -> h ^ concat' init t
let concat = concat' ""
```

```text
val sum' : int -> int list -> int = <fun>
```

```text
val sum : int list -> int = <fun>
```

```text
val concat' : string -> string list -> string = <fun>
```

```text
val concat : string list -> string = <fun>
```

الآن الفرق الحقيقي الوحيد المتبقي بين `sum'` و`concat'` هو المؤثر المستخدم لدمج الرأس مع النداء التعاودي على الذيل. ويمكن أن يصبح ذلك المؤثر أيضًا وسيطًا لدالة موحّدة نسميها `combine`:

```ocaml
let rec combine op init = function
  | [] -> init
  | h :: t -> op h (combine op init t)
let sum = combine ( + ) 0
let concat = combine ( ^ ) ""
```

```text
val combine : ('a -> 'b -> 'b) -> 'b -> 'a list -> 'b = <fun>
```

```text
val sum : int list -> int = <fun>
```

```text
val concat : string list -> string = <fun>
```

وإحدى طرق التفكير في `combine` هي أنها:

- تستبدل القيمة `[]` في القائمة بـ `init`، و
- تستبدل كل منشئ `::` بـ `op`.

على سبيل المثال، `[a; b; c]` مجرد سكر صياغي لـ `a :: (b :: (c :: []))`. لذا إذا استبدلنا `[]` بـ `0` و`::` بـ `(+)`، نحصل على `a + (b + (c + 0))`. ويكون ذلك مجموع القائمة.

ومرة أخرى، قادنا مبدأ التجريد إلى تعبير بسيط وموجز بشكل مذهل عن الحساب.

### 4.4.2. Fold Right (الطي نحو اليمين (Fold Right)) {#fold-right}

دالة `combine` هي الفكرة الكامنة وراء دالة فعلية من مكتبة OCaml. وللوصول إليها، نحتاج إلى إجراء تغييرين على التنفيذ الذي لدينا حتى الآن.

أولًا، لنعد تسمية بعض الوسائط: سنغيّر `op` إلى `f` للتأكيد على أننا في الحقيقة نستطيع تمرير أي دالة، لا مجرد مؤثر مدمج مثل `+`. وسنغيّر `init` إلى `acc`، وهو كما هي العادة اختصار لـ «accumulator» (المجمِّع). فينتج:

```ocaml
let rec combine f acc = function
  | [] -> acc
  | h :: t -> f h (combine f acc t)
```

```text
val combine : ('a -> 'b -> 'b) -> 'b -> 'a list -> 'b = <fun>
```

ثانيًا، لنجرِ تغييرًا أقل تبريرًا كما نعترف. سنبادل وسيط القائمة الضمني لـ `combine` بوسيط `init`:

```ocaml
let rec combine' f lst acc = match lst with
  | [] -> acc
  | h :: t -> f h (combine' f t acc)
let sum lst = combine' ( + ) lst 0
let concat lst = combine' ( ^ ) lst ""
```

```text
val combine' : ('a -> 'b -> 'b) -> 'a list -> 'b -> 'b = <fun>
```

```text
val sum : int list -> int = <fun>
```

```text
val concat : string list -> string = <fun>
```

برمجة الدالة بهذه الطريقة أقل ملاءمة قليلًا، لأننا لم نعد نستفيد من الكلمة المفتاحية `function`، ولا من التطبيق الجزئي في تعريف `sum` و`concat`. لكن لا يوجد تغيير خوارزمي.

وما لدينا الآن هو التنفيذ الفعلي لدالة المكتبة القياسية `List.fold_right`. كل ما بقي علينا فعله هو تغيير اسم الدالة وإضافة تعليق نوعي يدوي:

```ocaml
let rec fold_right f lst (acc : 'acc) = match lst with
  | [] -> acc
  | h :: t -> f h (fold_right f t acc)
```

```text
val fold_right : ('a -> 'acc -> 'acc) -> 'a list -> 'acc -> 'acc = <fun>
```

ولماذا تسمى هذه الدالة «الطي نحو اليمين»؟ الحدس هو أن طريقة عملها هي «الطي للداخل» لعناصر القائمة من اليمين إلى اليسار، بدمج كل عنصر جديد باستخدام المؤثر. على سبيل المثال، ينتج عن `fold_right ( + ) [a; b; c] 0` تقييم التعبير `a + (b + (c + 0))`. والأقواس تترابط من التعبير الفرعي الأقصى يمينًا إلى اليسار.

ملاحظة

التعليق النوعي اليدوي ليس ضروريًا لتنفيذ صحيح للدالة. والغرض منه توفير نوع أجمل. فبدون التعليق، سيكون النوع المستنتج لـ `fold_right` هو `('a -> 'b -> 'b) -> 'a list -> 'b -> 'b`، حيث يختار المصرّف `'b` نوعًا للمجمِّع. وبتعليق ذلك الوسيط يدويًا باسم وصفي لذاته، نحصل على النوع الأكثر قابلية للقراءة `('a -> 'acc -> 'acc) -> 'a list -> 'acc -> 'acc`.

### 4.4.3. Tail Recursion and Combine (التعاود الذيلي وCombine) {#tail-recursion-and-combine}

لا `fold_right` ولا `combine` تعاودية ذيلية: فبعد عودة النداء التعاودي، لا يزال هناك عمل يجب إجراؤه في تطبيق الوسيط الدالي `f` أو `op`. لنعد إلى `combine` ونعد كتابتها لتكون تعاودية ذيلية. وكل ما يتطلبه ذلك هو تغيير فرع cons:

```ocaml
let rec combine_tr f acc = function
  | [] -> acc
  | h :: t -> combine_tr f (f acc h) t  (* only real change *)
```

```text
val combine_tr : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a = <fun>
```

(سيلاحظ القراء المتيقظون أن نوع `combine_tr` مختلف عن نوع `combine`. وسنتناول ذلك قريبًا.)

الآن تُطبَّق الدالة `f` على عنصر الرأس `h` والمجمِّع `acc` *قبل* إجراء النداء التعاودي، مما يضمن عدم بقاء أي عمل يجب إجراؤه بعد عودة النداء. وإن بدا ذلك غامضًا بعض الشيء، فإليك إعادة كتابة للدالتين قد تساعد:

```ocaml
let rec combine f acc = function
  | [] -> acc
  | h :: t ->
    let acc' = combine f acc t in
    f h acc'
let rec combine_tr f acc = function
  | [] -> acc
  | h :: t ->
    let acc' = f acc h in
    combine_tr f acc' t
```

```text
val combine : ('a -> 'b -> 'b) -> 'b -> 'a list -> 'b = <fun>
```

```text
val combine_tr : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a = <fun>
```

انتبه جيدًا إلى تعريف `acc'`، المجمِّع الجديد، في كل من هاتين النسختين:

- في النسخة الأصلية، نؤجّل استخدام عنصر الرأس `h`. فندمج أولًا جميع عناصر الذيل المتبقية لنحصل على `acc'`. وعندها فقط نستخدم `f` لطي الرأس للداخل. لذا فالقيمة الممرَّرة كقيمة أولية لـ `acc` تكون هي نفسها في كل استدعاء تعاودي لـ `combine`: فهي تمرَّرت نزولًا حتى موضع الحاجة إليها، عند العنصر الأقصى يمينًا في القائمة، ثم تُستخدم هناك مرة واحدة بالضبط.
- أما في النسخة التعاودية الذيلية، فنحن «نُقدّم» فورًا بطي `h` باستخدام المجمِّع القديم `acc`. ثم نطوي ذلك مع جميع عناصر الذيل. لذا ففي كل استدعاء تعاودي، يمكن أن تكون القيمة الممرَّرة كوسيط `acc` مختلفة.

تعمل النسخة التعاودية الذيلية من combine بشكل جيد تمامًا في الجمع (والدمج، الذي نحذفه):

```ocaml
let sum = combine_tr ( + ) 0
let s = sum [1; 2; 3]
```

```text
val sum : int list -> int = <fun>
```

```text
val s : int = 6
```

لكن شيئًا قد يكون مفاجئًا يحدث مع الطرح:

```ocaml
let sub = combine ( - ) 0
let s = sub [3; 2; 1]
let sub_tr = combine_tr ( - ) 0
let s' = sub_tr [3; 2; 1]
```

```text
val sub : int list -> int = <fun>
```

```text
val s : int = 2
```

```text
val sub_tr : int list -> int = <fun>
```

```text
val s' : int = -6
```

النتيجتان مختلفتان!

- مع `combine` نحسب `3 - (2 - (1 - 0))`. فنطوي أولًا `1`، ثم `2`، ثم `3`. أي أننا نعالج القائمة من اليمين إلى اليسار، ونضع المجمِّع الأولي في أقصى اليمين.
- أما مع `combine_tr` فنجري الحساب `(((0 - 3) - 2) - 1)`. أي أننا نعالج القائمة من اليسار إلى اليمين، ونضع المجمِّع الأولي في أقصى اليسار.

وفي الجمع لم يكن يهم بأي ترتيب نعالج القائمة، لأن الجمع تجميعي وإبدالي. لكن الطرح ليس كذلك، لذا ينتج عن الاتجاهين إجابتان مختلفتان.

في الواقع، لا ينبغي أن يكون ذلك مفاجئًا كثيرًا إن تذكرنا حين جعلنا `map` تعاودية ذيلية. فقد اكتشفنا حينها أن التعاود الذيلي يمكن أن يجعلنا نعالج القائمة بترتيب معكوس عن النسخة غير التعاودية الذيلية من الدالة نفسها. وهذا ما حدث هنا.

### 4.4.4. Fold Left (الطي نحو اليسار (Fold Left)) {#fold-left}

دالتنا `combine_tr` موجودة أيضًا في المكتبة القياسية باسم `List.fold_left`:

```ocaml
let rec fold_left f (acc : 'acc) = function
  | [] -> acc
  | h :: t -> fold_left f (f acc h) t
let sum = fold_left ( + ) 0
let concat = fold_left ( ^ ) ""
```

```text
val fold_left : ('acc -> 'a -> 'acc) -> 'acc -> 'a list -> 'acc = <fun>
```

```text
val sum : int list -> int = <fun>
```

```text
val concat : string list -> string = <fun>
```

لقد نجحنا مرة أخرى في تطبيق مبدأ التجريد.

### 4.4.5. Fold Left vs. Fold Right (الطي نحو اليسار مقابل الطي نحو اليمين) {#fold-left-vs-fold-right}

لنراجع الفروق بين `fold_right` و`fold_left`:

- إنهما تدمجان عناصر القائمة بترتيبين متعاكسين، كما يشير اسماهما. فالدالة `fold_right` تدمج من اليمين إلى اليسار، بينما تمضي `fold_left` من اليسار إلى اليمين.
- الدالة `fold_left` تعاودية ذيلية بينما `fold_right` ليست كذلك.
- نوعا الدالتين مختلفان. ففي `fold_X` يذهب وسيط المجمِّع إلى موضع `X` من وسيط القائمة. وهذا خيار اتخذته المكتبة القياسية لا فرق تنفيذي ضروري.

وإذا وجدت صعوبة في تتبّع ترتيب الوسائط، فقد تساعدك [وحدة `ListLabels`](https://ocaml.org/api/ListLabels.html) في المكتبة القياسية. فهي تستخدم وسائط مسمّاة لإعطاء أسماء لمؤثر الدمج (الذي تسميه `f`) والقيمة الأولية للمجمِّع (التي تسميها `init`). أما داخليًا، فالتنفيذ في الواقع مطابق لتنفيذ وحدة `List`.

```ocaml
ListLabels.fold_left ~f:(fun x y -> x - y) ~init:0 [1; 2; 3];;
```

```text
- : int = -6
```

```ocaml
ListLabels.fold_right ~f:(fun y x -> x - y) ~init:0 [1; 2; 3];;
```

```text
- : int = -6
```

لاحظ كيف تمكّنا في تطبيقي fold أعلاه من كتابة الوسائط بترتيب موحّد بفضل تسمياتها. ومع ذلك، لا يزال علينا الحذر بشأن أي وسيط لمؤثر الدمج هو عنصر القائمة وأيّها قيمة المجمِّع.

### 4.4.6. A Digression on Labeled Arguments and Fold (استطراد عن الوسائط المسمّاة وFold) {#a-digression-on-labeled-arguments-and-fold}

من الممكن كتابة نسختنا الخاصة من دالتي fold تسمّي وسائط مؤثر الدمج، فلا نضطر حتى إلى تذكّر ترتيبها:

```ocaml
let rec fold_left ~op:(f: acc:'a -> elt:'b -> 'a) ~init:acc lst =
  match lst with
  | [] -> acc
  | h :: t -> fold_left ~op:f ~init:(f ~acc:acc ~elt:h) t
let rec fold_right ~op:(f: elt:'a -> acc:'b -> 'b) lst ~init:acc =
  match lst with
  | [] -> acc
  | h :: t -> f ~elt:h ~acc:(fold_right ~op:f t ~init:acc)
```

```text
val fold_left : op:(acc:'a -> elt:'b -> 'a) -> init:'a -> 'b list -> 'a =
  <fun>
```

```text
val fold_right : op:(elt:'a -> acc:'b -> 'b) -> 'a list -> init:'b -> 'b =
  <fun>
```

لكن هاتين الدالتين ليستا مفيدتين كما قد تبدوان:

```ocaml
let s = fold_left ~op:( + ) ~init:0 [1;2;3]
```

```text
File "[16]", line 1, characters 22-27:
1 | let s = fold_left ~op:( + ) ~init:0 [1;2;3]
                          ^^^^^
Error: The value (+) has type int -> int -> int
       but an expression was expected of type acc:'a -> elt:'b -> 'a
       A label acc was expected
```

المشكلة أن المؤثر المدمج `+` ليس له وسائط مسمّاة، لذا لا يمكننا تمريره كمؤثر دمج إلى دوالنا المسمّاة. وسنضطر إلى تعريف نسختنا المسمّاة منه:

```text
let add ~acc ~elt = acc + elt
let s = fold_left ~op:add ~init:0 [1; 2; 3]
```

لكن علينا الآن أن نتذكر أن المعامل `~acc` في `add` سيصبح الوسيط الأيسر لـ `( + )`. وهذا ليس تحسنًا كبيرًا فعلًا عمّا كان علينا تذكّره في البداية.

### 4.4.7. Using Fold to Implement Other Functions (استخدام Fold لتنفيذ دوال أخرى) {#using-fold-to-implement-other-functions}

الطي قوي إلى حد أننا نستطيع كتابة دوال قوائم كثيرة أخرى بدلالة `fold_left` أو `fold_right`. على سبيل المثال،

```ocaml
let length lst =
  List.fold_left (fun acc _ -> acc + 1) 0 lst
let rev lst =
  List.fold_left (fun acc x -> x :: acc) [] lst
let map f lst =
  List.fold_right (fun x acc -> f x :: acc) lst []
let filter f lst =
  List.fold_right (fun x acc -> if f x then x :: acc else acc) lst []
```

```text
val length : 'a list -> int = <fun>
```

```text
val rev : 'a list -> 'a list = <fun>
```

```text
val map : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val filter : ('a -> bool) -> 'a list -> 'a list = <fun>
```

في هذه المرحلة يصبح من القابل للجدل ما إذا كان الأفضل التعبير عن الحسابات أعلاه بالطي أم بالطرق التي رأيناها بالفعل. فحتى لمبرمج وظيفي متمرس، قد يستغرق فهم ما تفعله fold وقتًا أطول من قراءة التنفيذ التعاودي البديهي. وإذا تصفحت [شيفرة مصادر المكتبة القياسية](https://github.com/ocaml/ocaml/blob/trunk/stdlib/list.ml)، فسترى أن أي شيء داخل وحدة `List` ليس منفّذًا بدلالة الطي، وهذا ربما تعليق على قابلية قراءة fold. وفي المقابل، يضمن استخدام fold ألا يبرمج المبرمج الاجتياز التعاودي على نحو خاطئ بالخطأ. وقد يكون ذلك المتانة مكسبًا لبنية بيانات أكثر تعقيدًا من القوائم.

### 4.4.8. Fold vs. Recursive vs. Library (Fold مقابل التعاود مقابل المكتبة) {#fold-vs-recursive-vs-library}

رأينا الآن ثلاث طرق مختلفة لكتابة الدوال التي تتعامل مع القوائم:

- مباشرةً كدالة تعاودية تطابق نمطيًا القائمة الفارغة وcons،
- باستخدام دوال `fold`، و
- باستخدام دوال مكتبة أخرى.

لنجرّب استخدام كل من تلك الطرق لحل مسألة، حتى نقدّرها على نحو أفضل.

فكّر في كتابة دالة `lst_and: bool list -> bool`، بحيث تعيد `lst_and [a1; ...; an]` ما إذا كانت جميع عناصر القائمة `true`. أي أنها تقيّم مثل `a1 && a2 && ... && an`. وعند تطبيقها على قائمة فارغة، تقيّم إلى `true`.

وإليك ثلاث طرق ممكنة لكتابة دالة كهذه. ونعطي كل طريقة اسم دالة مختلفًا قليلًا للتوضيح.

```ocaml
let rec lst_and_rec = function
  | [] -> true
  | h :: t -> h && lst_and_rec t
let lst_and_fold =
	List.fold_left (fun acc elt -> acc && elt) true
let lst_and_lib =
	List.for_all (fun x -> x)
```

```text
val lst_and_rec : bool list -> bool = <fun>
```

```text
val lst_and_fold : bool list -> bool = <fun>
```

```text
val lst_and_lib : bool list -> bool = <fun>
```

زمن تشغيل الدوال الثلاث في أسوأ الحالات خطي في طول القائمة. لكن:

- للدالة الأولى، `lst_and_rec`، ميزة أنها لا تحتاج إلى معالجة القائمة بأكملها. فهي تعيد `false` فورًا عند أول اكتشافها عنصرًا `false` في القائمة.
- أما الدالة الثانية، `lst_and_fold`، فستعالج دائمًا كل عنصر من عناصر القائمة.
- وأما الدالة الثالثة، `lst_and_lib`، فوفقًا لتوثيق `List.for_all`، تعيد `(p a1) && (p a2) && ... && (p an)`. لذا فهي، مثل `lst_and_rec`، لا تحتاج إلى معالجة كل عنصر.

## 4.5. Beyond Lists (ما بعد القوائم) {#beyond-lists}

لا تقتصر الدواليات مثل map وfold على القوائم. فهي ذات معنى مع أي نوع تقريبًا من تجميعات البيانات. على سبيل المثال، تذكّر تمثيل الشجرة هذا:

```ocaml
type 'a tree =
  | Leaf
  | Node of 'a * 'a tree * 'a tree
```

```text
type 'a tree = Leaf | Node of 'a * 'a tree * 'a tree
```

### 4.5.1. Map on Trees (Map على الأشجار) {#map-on-trees}

هذه سهلة. كل ما علينا فعله هو تطبيق الدالة `f` على القيمة `v` في كل عقدة:

```ocaml
let rec map_tree f = function
  | Leaf -> Leaf
  | Node (v, l, r) -> Node (f v, map_tree f l, map_tree f r)
```

```text
val map_tree : ('a -> 'b) -> 'a tree -> 'b tree = <fun>
```

### 4.5.2. Fold on Trees (Fold على الأشجار) {#fold-on-trees}

هذه أصعب قليلًا فحسب. لنطوّر دالة fold لـ `'a tree` شبيهة بـ `fold_right` لدينا على `'a list`. وإحدى طرق التفكير في `List.fold_right` هي أن القيمة `[]` في القائمة تُستبدل بالوسيط `acc`، وأن كل منشئ `::` يُستبدل بتطبيق للوسيط `f`. على سبيل المثال، `[a; b; c]` سكر صياغي لـ `a :: (b :: (c :: []))`. لذا إذا استبدلنا `[]` بـ `0` و`::` بـ `( + )`، نحصل على `a + (b + (c + 0))`. وعلى هذا المنوال، إليك طريقة يمكننا بها إعادة كتابة `fold_right` تساعدنا على التفكير بوضوح أكبر قليلًا:

```ocaml
type 'a mylist =
  | Nil
  | Cons of 'a * 'a mylist
let rec fold_mylist f acc = function
  | Nil -> acc
  | Cons (h, t) -> f h (fold_mylist f acc t)
```

```text
type 'a mylist = Nil | Cons of 'a * 'a mylist
```

```text
val fold_mylist : ('a -> 'b -> 'b) -> 'b -> 'a mylist -> 'b = <fun>
```

الخوارزمية هي نفسها. كل ما فعلناه هو تغيير تعريف القوائم لاستخدام منشئات مكتوبة بحروف أبجدية بدلًا من علامات ترقيم، وتغيير ترتيب وسائط دالة fold.

وفي الأشجار، سنريد أن تستبدل القيمة الأولية لـ `acc` كل منشئ `Leaf`، تمامًا كما استبدلت `[]` في القوائم. وسنريد أن يستبدل كل منشئ `Node` بالمؤثر. لكن المؤثر سيحتاج الآن إلى أن يكون *ثلاثيًا* بدلًا من *ثنائي* — أي سيحتاج إلى أخذ ثلاثة وسائط بدلًا من اثنين — لأن عقدة الشجرة لها قيمة وطفل أيسر وطفل أيمن، بينما كان cons في القائمة له رأس وذيل فقط.

واستلهامًا من تلك الملاحظات، إليك دالة fold على الأشجار:

```ocaml
let rec fold_tree f acc = function
  | Leaf -> acc
  | Node (v, l, r) -> f v (fold_tree f acc l) (fold_tree f acc r)
```

```text
val fold_tree : ('a -> 'b -> 'b -> 'b) -> 'b -> 'a tree -> 'b = <fun>
```

وإذا قارنت تلك الدالة بـ `fold_mylist`، فستلاحظ أنها تكاد تكون مطابقة لها. فلا يزيد الأمر إلا عن نداء تعاودي واحد في فرع التطابق النمطي الثاني، مقابل وجود إضافي واحد لـ `'a tree` في تعريف ذلك النوع.

ويمكننا بعدها استخدام `fold_tree` لتنفيذ بعض دوال الأشجار التي رأيناها سابقًا:

```ocaml
let size t = fold_tree (fun _ l r -> 1 + l + r) 0 t
let depth t = fold_tree (fun _ l r -> 1 + max l r) 0 t
let preorder t = fold_tree (fun x l r -> [x] @ l @ r) [] t
```

```text
val size : 'a tree -> int = <fun>
```

```text
val depth : 'a tree -> int = <fun>
```

```text
val preorder : 'a tree -> 'a list = <fun>
```

ولماذا اخترنا `fold_right` لا `fold_left` لهذا التطوير؟ لأن `fold_left` تعاودية ذيلية، وهو أمر لن نحققه أبدًا على الأشجار الثنائية. افترض أننا عالجنا الفرع الأيسر أولًا؛ فسيظل علينا بعد ذلك معالجة الفرع الأيمن قبل أن نتمكن من العودة. لذا سيكون هناك دائمًا عمل متبقٍ يجب إجراؤه بعد النداء التعاودي على أحد الفرعين. وبذلك، يكون مكافئ `fold_right` هو أفضل ما نطمح إليه في الأشجار.

والتقنية التي استخدمناها لاشتقاق `fold_tree` تعمل مع أي نوع متغاير `t` في OCaml:

- اكتب دالة `fold` تعاودية تأخذ وسيطًا واحدًا لكل منشئ من منشئات `t`.
- وتطابق تلك الدالة `fold` المنشئات، وتستدعي نفسها تعاوديًا على أي قيمة من النوع `t` تصادفها.
- واستخدم الوسيط المناسب من `fold` لدمج نتائج جميع النداءات التعاودية إضافةً إلى جميع البيانات غير من النوع `t` عند كل منشئ.

وتبني هذه التقنية شيئًا يسمى *كاتامورفيزم* (catamorphism)، أي *عملية طي معمّمة*. ولمعرفة المزيد عن الكاتامورفيزمات، خذ مقررًا في نظرية الفئات (category theory).

### 4.5.3. Filter on Trees (Filter على الأشجار) {#filter-on-trees}

هذه ربما أصعبها تصميمًا. فالمشكلة هي: إذا قررنا ترشيح عقدة، فماذا نفعل بأطفالها؟

- يمكننا التعاود على الأطفال. فإذا لم يبقَ بعد ترشيحهم إلا طفل واحد، أمكننا ترقيته ليحل محل والده. لكن ماذا لو بقي الطفلان معًا، أو لم يبقَ أي منهما؟ عندئذ سيتعين علينا إعادة تشكيل الشجرة بطريقة ما. ومن دون معرفة المزيد عن كيفية استعمال الشجرة — أي نوع البيانات الذي تمثله — نكون متعطلين.
- وبدلًا من ذلك، يمكننا ببساطة إزالة الأطفال كليًا. فيكون قرار ترشيح عقدة يعني تقليم الشجرة الفرعية كلها المتجذرة عند تلك العقدة.

والاحتمال الأخير سهل التنفيذ:

```ocaml
let rec filter_tree p = function
  | Leaf -> Leaf
  | Node (v, l, r) ->
    if p v then Node (v, filter_tree p l, filter_tree p r) else Leaf
```

```text
val filter_tree : ('a -> bool) -> 'a tree -> 'a tree = <fun>
```

## 4.6. Pipelining (خطوط الأنابيب) {#pipelining}

افترض أننا أردنا حساب مجموع مربعات الأعداد من 0 حتى \(n\). كيف قد نفعل ذلك؟ بالطبع (والرياضيات أفضل أشكال التحسين)، ستكون الطريقة الأكثر كفاءة صيغة مغلقة:

\[ \frac{n (n+1) (2n+1)}{6} \]

لكن لنتخيل أنك نسيت تلك الصيغة. في لغة أمرية قد تستخدم حلقة `for`:

```python
# Python
def sum_sq(n):
	sum = 0
	for i in range(0, n+1):
		sum += i * i
	return sum
```

وتكون الشيفرة التعاودية (الذيلية) المكافئة في OCaml:

```ocaml
let sum_sq n =
  let rec loop i sum =
    if i > n then sum
    else loop (i + 1) (sum + i * i)
  in loop 0 0
```

```text
val sum_sq : int -> int = <fun>
```

وثمة طريقة أخرى أوضح لإنتاج النتيجة نفسها في OCaml تستخدم الدوال من الرتبة العليا ومؤثر خط الأنابيب:

```ocaml
let rec ( -- ) i j = if i > j then [] else i :: i + 1 -- j
let square x = x * x
let sum = List.fold_left ( + ) 0
let sum_sq n =
  0 -- n              (* [0;1;2;...;n]   *)
  |> List.map square  (* [0;1;4;...;n*n] *)
  |> sum              (*  0+1+4+...+n*n  *)
```

```text
val ( -- ) : int -> int -> int list = <fun>
```

```text
val square : int -> int = <fun>
```

```text
val sum : int list -> int = <fun>
```

```text
val sum_sq : int -> int = <fun>
```

تنشئ الدالة `sum_sq` أولًا قائمة تحتوي على جميع الأعداد `0..n`. ثم تستخدم مؤثر خط الأنابيب `|>` لتمرير تلك القائمة عبر `List.map square`، الذي يربّع كل عنصر. ثم تمر القائمة الناتجة عبر خط أنابيب إلى `sum`، الذي يجمع جميع العناصر معًا.

أما البدائل الأخرى التي قد تفكر فيها فهي أقبح بعض الشيء:

```ocaml
(* Maybe worse: a lot of extra [let..in] syntax and unnecessary names
   for intermediate values we don't care about. *)
let sum_sq n =
  let l = 0 -- n in
  let sq_l = List.map square l in
  sum sq_l
(* Maybe worse: have to read the function applications from right to left
   rather than top to bottom, and extra parentheses. *)
let sum_sq n =
  sum (List.map square (0--n))
```

```text
val sum_sq : int -> int = <fun>
```

```text
val sum_sq : int -> int = <fun>
```

والجانب السلبي في كل هذه البدائل مقارنةً بالنسخة التعاودية الذيلية الأصلية أنها مبذّرة للمساحة — خطية بدلًا من ثابتة — وتستغرق زمنًا أكبر بعامل ثابت. وكما هي الحال في البرمجة كثيرًا، توجد مقايضة بين وضوح الشيفرة وكفاءتها.

لاحظ أن عدم الكفاءة *ليس* من مؤثر خط الأنابيب نفسه، بل من الاضطرار إلى بناء كل تلك القوائم الوسيطة غير الضرورية. فلا تأخذ الفكرة بأن خطوط الأنابيب سيئة جوهريًا. بل إنها قد تكون مفيدة جدًا. وعندما نصل إلى فصل الوحدات، سنستخدمها كثيرًا مع بعض بنى البيانات التي ندرسها هناك.

## 4.7. Currying (الكاري) {#currying}

رأينا بالفعل أن دالة OCaml تأخذ وسيطين من النوعين `t1` و`t2` وتعيد قيمة من النوع `t3` لها النوع `t1 -> t2 -> t3`. ونستخدم متغيرين بعد اسم الدالة في تعبير let:

```ocaml
let add x y = x + y
```

```text
val add : int -> int -> int = <fun>
```

وثمة طريقة أخرى لتعريف دالة تأخذ وسيطين هي كتابة دالة تأخذ زوجًا مرتبًا:

```ocaml
let add' t = fst t + snd t
```

```text
val add' : int * int -> int = <fun>
```

وبدلًا من استخدام `fst` و`snd`، يمكننا استخدام نمط زوج مرتب في تعريف الدالة، فينتج تنفيذ ثالث:

```ocaml
let add'' (x, y) = x + y
```

```text
val add'' : int * int -> int = <fun>
```

الدوال المكتوبة بالأسلوب الأول (بالنوع `t1 -> t2 -> t3`) تسمى دوال *مكارَية* (curried)، والدوال المستخدمة بالأسلوب الثاني (بالنوع `t1 * t2 -> t3`) تسمى *غير مكارَية* (uncurried). ومن باب الاستعارة، الدوال المكارَية «أكثر بهارات» لأنك تستطيع تطبيقها جزئيًا (وهو ما لا تستطيع فعله بالدوال غير المكارَية: لا يمكنك تمرير نصف زوج). في الواقع، لا يشير مصطلح curry إلى البهارات، بل إلى منطقي اسمه [Haskell Curry](https://en.wikipedia.org/wiki/Haskell_Curry) (وهو واحد من مجموعة صغيرة جدًا من الأشخاص الذين سُميت لغات برمجة باسمهم الأول واسمهم الأخير معًا).

أحيانًا ستصادف مكتبات توفر نسخة غير مكارَية من دالة، لكنك تريد نسخة مكارَية منها لاستخدامها في شيفرتك؛ أو العكس. لذا من المفيد معرفة كيفية التحويل بين نوعي الدوال، كما فعلنا مع `add` أعلاه.

بل يمكنك كتابة بضع دوال من الرتبة العليا تقوم بالتحويل عنك:

```ocaml
let curry f x y = f (x, y)
let uncurry f (x, y) = f x y
```

```text
val curry : ('a * 'b -> 'c) -> 'a -> 'b -> 'c = <fun>
```

```text
val uncurry : ('a -> 'b -> 'c) -> 'a * 'b -> 'c = <fun>
```

```ocaml
let uncurried_add = uncurry add
let curried_add = curry add''
```

```text
val uncurried_add : int * int -> int = <fun>
```

```text
val curried_add : int -> int -> int = <fun>
```

## 4.8. Algebraic Laws for Higher-Order Functions (قوانين جبرية للدوال من الرتبة العليا) {#algebraic-laws-for-higher-order-functions}

استخدمنا `map` و`filter` و`fold` لوصف حسابات على القوائم. وتخضع هذه الدوال أيضًا *لقوانين جبرية* (algebraic laws): معادلات تتيح لنا استبدال تعبير بآخر يحسب النتيجة نفسها. وعلى وجه الخصوص، يمكن للقوانين أن تدمج عدة اجتيازات في اجتياز واحد، وهو تحويل يسمى *الدمج* (fusion).

وكقيد تقني مهم، يجب أن نفترض أن الدوال والمحمولات المتضمنة في هذا القسم نقية ومتوقفة. وسنعود إلى سبب أهمية ذلك الافتراض في النهاية.

### 4.8.1. Three Small Functionals (ثلاث دواليات صغيرة) {#three-small-functionals}

وكخطوة تمهيدية، لنعرّف بعض الدوال التي سنستخدمها في القوانين. يؤلّف المؤثر `<<` بين دالتين: فـ `f << g` تطبّق `g` أولًا ثم `f`. أي أنه يركّب الدوال من اليمين إلى اليسار. ويجمع المؤثر `&&&` بين محمولين. وأخيرًا، تطبّق `guard p f` الدالة `f` فقط عندما يتحقق `p`:

```ocaml
let ( << ) f g x = f (g x)
let ( &&& ) p q x = p x && q x
let id x = x
let guard p f x =
  if p x then f x else id
```

```text
val ( << ) : ('a -> 'b) -> ('c -> 'a) -> 'c -> 'b = <fun>
```

```text
val ( &&& ) : ('a -> bool) -> ('a -> bool) -> 'a -> bool = <fun>
```

```text
val id : 'a -> 'a = <fun>
```

```text
val guard : ('a -> bool) -> ('a -> 'b -> 'b) -> 'a -> 'b -> 'b = <fun>
```

كما سنستخدم هذه الأسماء المختصرة لدوال المكتبة القياسية:

```ocaml
let map = List.map
let filter = List.filter
let foldr f z lst = List.fold_right f lst z
```

```text
val map : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

```text
val filter : ('a -> bool) -> 'a list -> 'a list = <fun>
```

```text
val foldr : ('a -> 'b -> 'b) -> 'b -> 'a list -> 'b = <fun>
```

غيّرنا ترتيب معاملات `foldr` لتصبح القائمة الوسيط الأخير، حتى نتمكن من تركيبها مع `map` و`filter` في القوانين أدناه.

### 4.8.2. Fusing Maps and Filters (دمج Map وFilter) {#fusing-maps-and-filters}

تخطيط دالة الهوية يترك عناصر القائمة دون تغيير. وتخطيط دالتين على التوالي يكافئ تخطيط تركيبتهما:

```ocaml
map id = id
map (f << g) = map f << map g
```

على سبيل المثال، ينتج هذان التعبيران كلاهما `[4; 9; 16]`:

```ocaml
let add_one x = x + 1
let square x = x * x
let mapped = (map square << map add_one) [1; 2; 3]
let mapped_fused = map (square << add_one) [1; 2; 3]
```

```text
val add_one : int -> int = <fun>
```

```text
val square : int -> int = <fun>
```

```text
val mapped : int list = [4; 9; 16]
```

```text
val mapped_fused : int list = [4; 9; 16]
```

تتجنب النسخة المدمجة بناء القائمة الوسيطة `map g lst`.

ويمكن دمج مرشّحين اثنين أيضًا:

```ocaml
filter p << filter q = filter (p &&& q)
```

ومرة أخرى، تتجنب النسخة المدمجة قائمة وسيطة.

```ocaml
let positive x = x > 0
let even x = x mod 2 = 0
let selected = (filter positive << filter even) [-2; -1; 0; 1; 2; 3; 4]
let selected_fused = filter (positive &&& even) [-2; -1; 0; 1; 2; 3; 4]
```

```text
val positive : int -> bool = <fun>
```

```text
val even : int -> bool = <fun>
```

```text
val selected : int list = [2; 4]
```

```text
val selected_fused : int list = [2; 4]
```

كل من `selected` و`selected_fused` هو `[2; 4]`.

### 4.8.3. Fusing Map or Filter into a Right Fold (دمج Map أو Filter في طي نحو اليمين) {#fusing-map-or-filter-into-a-right-fold}

يزيل القانونان التاليان القائمة التي كانت map أو filter ستنشئها قبل الطي نحو اليمين:

```ocaml
foldr f z << map g = foldr (f << g) z
foldr f z << filter p = foldr (guard p f) z
```

في القانون الأول، يحسب `(f << g) x acc` المقدار `f (g x) acc`. وفي الثاني، إما أن تدمج `guard p f x acc` العنصر `x` مع المجمِّع أو تمرّر المجمِّع دون تغيير. ويحافظ كلا القانونين على الترتيب الذي يدمج به الطي نحو اليمين العناصر.

### 4.8.4. Fusing an Entire Pipeline (دمج خط أنابيب كامل) {#fusing-an-entire-pipeline}

يمكننا تطبيق تلك القوانين على التوالي. وعندما يأتي filter قبل map، تختبر خطوة الطي العنصر الأصلي ثم تحوّله:

```ocaml
foldr f z << map g << filter p
= foldr (guard p (f << g)) z
```

وعندما يأتي map قبل filter، يجب أن يختبر المحمول العنصر المحوَّل. وهذا يفسّر التركيب الإضافي `p << g`:

```ocaml
foldr f z << filter p << map g
= foldr (guard (p << g) (f << g)) z
```

وإليك الترتيبين في OCaml:

```ocaml
let sum_even_squares =
  foldr ( + ) 0 << map square << filter even
let sum_even_squares_fused =
  foldr (guard even (( + ) << square)) 0
let large x = x > 10
let sum_large_squares =
  foldr ( + ) 0 << filter large << map square
let sum_large_squares_fused =
  foldr (guard (large << square) (( + ) << square)) 0
```

```text
val sum_even_squares : int list -> int = <fun>
```

```text
val sum_even_squares_fused : int list -> int = <fun>
```

```text
val large : int -> bool = <fun>
```

```text
val sum_large_squares : int list -> int = <fun>
```

```text
val sum_large_squares_fused : int list -> int = <fun>
```

بالنسبة إلى `[1; 2; 3; 4]`، يعيد الزوج الأول `20`: فهو يختار المدخلات الزوجية ثم يربّعها. وبالنسبة إلى `[1; 2; 4; 5]`، يعيد الزوج الثاني `41`: فهو يربّع كل مدخل ثم يختار النتائج الأكبر من `10`. وكل دالة مدمجة تجتاز مدخلها مرة واحدة دون بناء قائمة وسيطة.

### 4.8.5. A Related Law for Left Folds (قانون ذو صلة للطي نحو اليسار) {#a-related-law-for-left-folds}

يمكن أيضًا دمج map في `List.fold_left`:

```ocaml
List.fold_left f z (List.map g lst)
= List.fold_left (fun acc x -> f acc (g x)) z lst
```

يبدأ الطرفان بـ `z` ويحدّثان المجمِّع بـ `f acc (g x)` لكل عنصر، من اليسار إلى اليمين. على سبيل المثال:

```ocaml
let sum_of_squares lst =
  lst |> List.map square |> List.fold_left ( + ) 0
let sum_of_squares_fused lst =
  lst |> List.fold_left (fun acc x -> acc + square x) 0
```

```text
val sum_of_squares : int list -> int = <fun>
```

```text
val sum_of_squares_fused : int list -> int = <fun>
```

### 4.8.6. On the Need for Pure Functions (عن الحاجة إلى دوال نقية) {#on-the-need-for-pure-functions}

تصف المعادلات أعلاه تساوي النتائج، لا تساوي كل سلوك قابل للملاحظة. فدوال map المنفصلة تنفّذ كل استدعاءات `g` قبل أي استدعاء لـ `f`، بينما يمكن لدالة map مدمجة أن تشابك بينها. ويمكن لقانون filter أيضًا أن يغيّر ترتيب استدعاءات المحمول. وإذا كانت دالة تطبع أو تطلق استثناءً أو تغيّر حالة قابلة للتغيير، فإن تلك الفروق تهم.

لذا لا تطبّق OCaml عمومًا عمليات الدمج هذه تلقائيًا، وإن كان بإمكان مصرّف أن يفعل ذلك إن استطاع إثبات أن الدوال نقية. ومصرّف Haskell، أي GHC، ينفّذ بعض عمليات الدمج هذه تلقائيًا.

## 4.9. Summary (الملخّص) {#summary}

هذا الفصل من أهم فصول الكتاب. لم يغطِّ أي ميزة لغوية جديدة. بل تعلمنا كيفية استخدام بعض الميزات القائمة بطرق قد تكون جديدة أو مفاجئة أو صعبة. والبرمجة من الرتبة العليا ومبدأ التجريد فكرتان ستساعدانك على أن تصبح مبرمجًا أفضل في أي لغة، لا في OCaml فقط. وبالطبع، تتفاوت اللغات في مدى دعمها لهاتين الفكرتين، فبعضها يوفر مساعدة أقل بكثير في كتابة شيفرة من الرتبة العليا — وهذا أحد أسباب استخدامنا OCaml في هذا المقرر.

أصبح map وfilter وfold وغيرها من الدواليات معترفًا بها على نطاق واسع طرقًا ممتازة لهيكلة الحساب. ومن أسباب ذلك أنها تستخلص *الاجتياز* (iteration) على بنية بيانات من *الحساب* الذي يُجرى عند كل عنصر. وتدعم لغات مثل Python وRuby وJava 8 الآن هذا النوع من الاجتياز.

وتتيح لنا القوانين الجبرية لهذه الدواليات الاستدلال على خط أنابيب ودمج بعض خطواته، بشرط أن تكون الدوال المتضمنة نقية.

### 4.9.1. Terms and Concepts (المصطلحات والمفاهيم) {#terms-and-concepts}

- مبدأ التجريد (Abstraction Principle)
- قانون جبري (algebraic law)
- المجمِّع (accumulator)
- apply
- تجميعي (associative)
- compose
- استخلاص (factor)
- filter
- دالة من الرتبة الأولى (first-order function)
- fold
- دالية (functional)
- الدمج (fusion)
- عملية طي معمّمة (generalized fold operation)
- guard
- دالة من الرتبة العليا (higher-order function)
- map
- خط أنابيب (pipeline)
- خطوط الأنابيب (pipelining)

### 4.9.2. Further Reading (قراءات إضافية) {#further-reading}

- *Introduction to Objective Caml*، الفصول 3.1.3 و5.3
- *OCaml from the Very Beginning*، الفصل 6
- *More OCaml: Algorithms, Methods, and Diversions*، الفصل 1، بقلم John Whitington. وهذا الكتاب تكملة لـ *OCaml from the Very Beginning*.
- *Real World OCaml*، الفصل 3 (احترس من أن مكتبة `Core` في هذا الكتاب لها وحدة `List` مختلفة عن وحدة `List` في المكتبة القياسية، بأنواع مختلفة لـ `map` و`fold` عن التي رأيناها هنا)
- «Higher Order Functions»، الفصل 6 من *Functional Programming: Practice and Theory*. Bruce J. MacLennan، Addison-Wesley، 1990. مناقشتنا للدوال من الرتبة العليا ومبدأ التجريد مدينة لهذا الفصل.
- «Can Programming be Liberated from the von Neumann Style? A Functional Style and Its Algebra of Programs.» محاضرة جائزة تورينغ لعام 1977 لجون باكوس بصيغتها الموسّعة [مقالًا منشورًا](https://dl.acm.org/doi/pdf/10.1145/359576.359579).
- «[Second-order and Higher-order Logic](http://plato.stanford.edu/entries/logic-higher-order/)» في *The Stanford Encyclopedia of Philosophy*.

## 4.10. Exercises (التمارين) {#exercises}

تتوفر [حلول](https://github.com/cs3110/textbook-solutions) لمعظم التمارين. ويسعدنا إضافة الحلول أو تصحيحها. يرجى تقديم المساهمات عبر GitHub.

**تمرين: twice، بلا وسائط [★]**

انظر إلى التعريفات التالية:

```ocaml
let double x = 2 * x
let square x = x * x
let twice f x = f (f x)
let quad = twice double
let fourth = twice square
```

استخدم الواجهة التفاعلية لتحديد ما نوعا `quad` و`fourth`. واشرح كيف يمكن أن تكون `quad` غير مكتوبة صياغيًا كدالة تأخذ وسيطًا، ومع ذلك يُظهر نوعها أنها في الواقع دالة.

**تمرين: مؤثر غامض 1 [★★]**

ماذا يفعل المؤثر التالي؟

```ocaml
let ( $ ) f x = f x
```

*تلميح: افحص `square $ 2 + 2` مقابل `square 2 + 2`.*

**تمرين: مؤثر غامض 2 [★★]**

ماذا يفعل المؤثر التالي؟

```ocaml
let ( @@ ) f g x = x |> g |> f
```

*تلميح: افحص `String.length &#64;&#64; string_of_int` مطبَّقًا على `1` و`10` و`100` وغيرها.*

**تمرين: repeat [★★]**

عمّم `twice` إلى دالة `repeat`، بحيث تطبّق `repeat f n x` الدالة `f` على `x` عددًا مجموعه `n` مرة. أي أن:

- `repeat f 0 x` يعطي `x`
- `repeat f 1 x` يعطي `f x`
- `repeat f 2 x` يعطي `f (f x)` (وهو نفسه `twice f x`)
- `repeat f 3 x` يعطي `f (f (f x))`
- …

**تمرين: الجداء [★]**

استخدم `fold_left` لكتابة دالة `product_left` تحسب جداء قائمة من أعداد الفاصلة العائمة. وجداء القائمة الفارغة هو `1.0`. *تلميح: تذكّر كيف نفّذنا `sum` في سطر واحد فقط من الشيفرة في المحاضرة.*

واستخدم `fold_right` لكتابة دالة `product_right` تحسب جداء قائمة من أعداد الفاصلة العائمة. *والتلميح نفسه ينطبق.*

**تمرين: الجداء الموجز [★★]**

ما مدى إيجاز حلّيك لتمرين **الجداء**؟ *تلميحات: تحتاج إلى سطر واحد فقط من الشيفرة لكل منهما، ولا تحتاج إلى الكلمة المفتاحية `fun`. وفي حالة `fold_left`، لا يحتاج تعريف دالتك حتى إلى أخذ وسيط قائمة صراحةً. وإذا استخدمت `ListLabels`، فالأمر نفسه ينطبق على `fold_right`.*

**تمرين: sum_cube_odd [★★]**

اكتب دالة `sum_cube_odd n` تحسب مجموع مكعبات جميع الأعداد الفردية بين `0` و`n` شاملًا الطرفين. ولا تكتب أي دوال تعاودية جديدة. بل استخدم الدواليات map وfold وfilter، ومؤثر `( -- )` (المعرّف في مناقشة خطوط الأنابيب).

**تمرين: sum_cube_odd بخط الأنابيب [★★]**

أعد كتابة الدالة `sum_cube_odd` لتستخدم مؤثر خط الأنابيب `|>`.

**تمرين: exists [★★]**

فكّر في كتابة دالة `exists: ('a -> bool) -> 'a list -> bool`، بحيث تعيد `exists p [a1; ...; an]` ما إذا كان عنصر واحد على الأقل من القائمة يحقق المحمول `p`. أي أنها تقيّم مثل `(p a1) || (p a2) || ... || (p an)`. وعند تطبيقها على قائمة فارغة، تقيّم إلى `false`.

اكتب ثلاثة حلول لهذه المسألة، كما فعلنا أعلاه:

- `exists_rec`، ويجب أن تكون دالة تعاودية لا تستخدم وحدة `List`،
- `exists_fold`، وتستخدم إما `List.fold_left` وإما `List.fold_right`، لكن لا تستخدم أي دالة أخرى من وحدة `List` ولا الكلمة المفتاحية `rec`، و
- `exists_lib`، وتستخدم أي جمع من دوال وحدة `List` غير `fold_left` أو `fold_right`، ولا تستخدم الكلمة المفتاحية `rec`.

**تمرين: رصيد الحساب [★★★]**

اكتب دالة، بالنظر إلى قائمة أعداد تمثل مبالغ مدينة، تخصمها من رصيد حساب، ثم تعيد في النهاية المبلغ المتبقي في الرصيد. واكتب ثلاث نسخ: `fold_left` و`fold_right` وتنفيذًا تعاوديًا مباشرًا.

**تمرين: مكتبة غير مكارَية [★★]**

إليك نسخة غير مكارَية من `List.nth`:

```ocaml
let uncurried_nth (lst, n) = List.nth lst n
```

وبطريقة مشابهة، اكتب نسخًا غير مكارَية من دوال المكتبة التالية:

- `List.append`
- `Char.compare`
- `Stdlib.max`

**تمرين: تركيب map [★★★]**

بيّن كيفية استبدال أي تعبير على الصيغة `List.map f (List.map g lst)` بتعبير مكافئ يستدعي `List.map` مرة واحدة فقط.

**تمرين: المزيد من دوال القوائم [★★★]**

اكتب دوالًا تنفّذ الحسابات التالية. وينبغي أن تستخدم كل دالة تكتبها واحدة من `List.fold` أو `List.map` أو `List.filter`. ولاختيار أيها تستخدم، فكّر فيما يفعله الحساب: دمج العناصر أم تحويلها أم ترشيحها.

- جد عناصر قائمة من السلاسل النصية التي طولها أكبر تمامًا من 3.
- أضف `1.0` إلى كل عنصر في قائمة من أعداد الفاصلة العائمة.
- بالنظر إلى قائمة سلاسل نصية `strs` وسلسلة أخرى `sep`، أنتج السلسلة التي تحتوي على كل عنصر من `strs` مفصولًا بـ `sep`. على سبيل المثال، بالنظر إلى المدخلين `["hi";"bye"]` و`","`، أنتج `"hi,bye"`، مع الحرص على عدم إنتاج فاصلة إضافية في بداية سلسلة النتيجة أو نهايتها.

**تمرين: مفاتيح قائمة الترابط [★★★]**

تذكّر أن قائمة الترابط تنفيذ لقاموس بدلالة قائمة من الأزواج، نعامل فيها المكوّن الأول من كل زوج مفتاحًا والمكوّن الثاني قيمة.

اكتب دالة `keys: ('a * 'b) list -> 'a list` تعيد قائمة بالمفاتيح الفريدة في قائمة ترابط. وبما أنه يجب أن تكون فريدة، فلا ينبغي أن تظهر أي قيمة أكثر من مرة في قائمة المخرجات. ولا يهم ترتيب القيم المخرجة. فما مدى الإيجاز والكفاءة اللذين يمكنك بلوغهما في حلك؟ وهل تستطيع فعل ذلك في سطر واحد وبزمن ومساحة من رتبة خطية-لوغاريتمية؟ *تلميح: `List.sort_uniq`.*

**تمرين: مصفوفة صالحة [★★★]**

يمكن تمثيل *المصفوفة* الرياضية بالقوائم. وفي التمثيل *بالترتيب الصفي* (row-major)، تُتمثّل هذه المصفوفة

\[\begin{split} \begin{bmatrix} 1 & 1 & 1 \\ 9 & 8 & 7 \end{bmatrix} \end{split}\]

بالقائمة `[[1; 1; 1]; [9; 8; 7]]`. ولنتمثّل *متجه الصف* (row vector) بـ `int list`. على سبيل المثال، `[9; 8; 7]` متجه صف.

والمصفوفة *الصالحة* هي `int list list` لها صف واحد على الأقل وعمود واحد على الأقل، ويكون في كل عمود منها العدد نفسه من الصفوف. وهناك قيم كثيرة من النوع `int list list` غير صالحة، على سبيل المثال،

- `[]`
- `[[1; 2]; [3]]`

نفّذ دالة `is_valid_matrix: int list list -> bool` تعيد ما إذا كانت المصفوفة المدخلة صالحة. واختبر الدالة اختبار وحدة.

**تمرين: جمع متجهات الصفوف [★★★]**

نفّذ دالة `add_row_vectors: int list -> int list -> int list` للجمع العنصري لمتجهي صف. على سبيل المثال، جمع `[1; 1; 1]` و`[9; 8; 7]` هو `[10; 9; 8]`. وإذا لم يكن للمتجهين العدد نفسه من العناصر، فسلوك دالتك *غير محدد* — أي يمكنها أن تفعل ما تشاء. *تلميح: هناك حل أنيق من سطر واحد باستخدام `List.map2`.* واختبر الدالة اختبار وحدة.

**تمرين: جمع المصفوفات [★★★]**

نفّذ دالة `add_matrices: int list list -> int list list -> int list list` من أجل [جمع المصفوفات](http://mathworld.wolfram.com/MatrixAddition.html). وإذا لم تكن المصفوفتان المدخلتان بالحجم نفسه، فالسلوك غير محدد. *تلميح: هناك حل أنيق من سطر واحد باستخدام `List.map2` و`add_row_vectors`.* واختبر الدالة اختبار وحدة.

**تمرين: ضرب المصفوفات [★★★★]**

نفّذ دالة `multiply_matrices: int list list -> int list list -> int list list` من أجل [ضرب المصفوفات](http://mathworld.wolfram.com/MatrixMultiplication.html). وإذا لم تكن المصفوفتان المدخلتان بالحجمين الذين يمكن ضربهما معًا، فالسلوك غير محدد. واختبر الدالة اختبار وحدة. *تلميح: عرّف دوالًا لتبديل المصفوفة والجداء النقطي لمتجهي صف.*

**تمرين: دمج خط الأنابيب [★★★]**

استخدم `<<` و`&&&` و`guard` و`foldr` كما هي معرّفة في قسم القوانين الجبرية.

```ocaml
let square x = x * x
let even x = x mod 2 = 0
let large x = x > 10
let score =
  foldr ( + ) 0
  << filter large
  << map square
  << filter even
```

عرّف `score_fused` على الصيغة `foldr (guard p f) 0`، حيث تستخدم `p` كلا من `&&&` و`<<`، وتستخدم `f` الرمز `<<`. واشرح أي قوانين الدمج تبرر تعريفك.
