---
title: "Syntactic sugar, and computing every function (السكر النحوي، وحساب كل دالة {#finiteuniversalchap })"
lang: ar
source: https://introtcs.org/
---

# Syntactic sugar, and computing every function {#finiteuniversalchap } (السكر النحوي، وحساب كل دالة) {#finiteuniversalchap }

> ### { .objectives }
* أن تتمرّس على السكر النحوي أو الترجمة التلقائية للمنطق عالي المستوى إلى البوابات منخفضة المستوى.
* أن تتعلّم برهان نتيجة رئيسية: كل دالة متناهية يمكن حسابها بدائرة منطقية.
* أن تبدأ التفكير _كمّيًا_ في عدد الأسطر التي تتطلّبها عملية الحساب.



>_«[في عام 1951] كان لديّ مُصرِّف (compiler) يعمل، ولم يقترب منه أحد لأنهم، كما قالوا بعناية، لا يمكن للحواسيب سوى أن تقوم بالحساب العددي (arithmetic)؛ إذ لا يمكنها تنفيذ البرامج.»_، غريس موراي هوبِر، 1986.


>_«السكر النحوي يُسبّب سرطان الفاصلة المنقوطة.»_، آلان بيرليس، 1982.




النماذج الحوسبية التي نظرناها حتى الآن في أبسط صورة ممكنة لها.
على سبيل المثال، لا تمتلك «لغة البرمجة» NAND-CIRC لدينا سوى عملية واحدة وهي `foo = NAND(bar,blah)`.
في هذا الفصل سنرى أن هذه النماذج البسيطة هي في الواقع _متكافئة_ مع نماذج أكثر تطوّرًا.
الملاحظة المفتاحية هي أننا نستطيع تنفيذ سمات أكثر تعقيدًا باستخدام لبناتنا الأساسية، ثم نستخدم هذه السمات الجديدة بدورها لبناتٍ أكثر تعقيدًا.
ويُعرف هذا بـ«السكر النحوي» (syntactic sugar) في مجال تصميم لغات البرمجة، لأننا لا نعدّل نموذج البرمجة الأساسي نفسه، بل نكتفي بتنفيذ سمات جديدة عبر تحويل برنامج يستعمل هذه السمات نحويًا إلى برنامج لا يستعملها.


يوفّر هذا الفصل «عدّة أدوات» (toolkit) يمكن استعمالها لإظهار أن كثيرًا من الدوال يمكن حسابها ببرامج NAND-CIRC، وبالتالي أيضًا بدوائر منطقية.
وسنستعمل هذه العدّة أيضًا لإثبات مبرهنة أساسية: _كل_ دالة متناهية $f:\{0,1\}^n \rightarrow \{0,1\}^m$ يمكن حسابها بدائرة منطقية، انظر [circuit-univ-thm](#circuit-univ-thm){.ref} أدناه.
ولأهمية عدّة السكر النحوي في ذاتها، يمكن أيضًا إثبات [circuit-univ-thm](#circuit-univ-thm){.ref} مباشرة دون استعمال هذه العدّة.
ونعرض هذا البرهان البديل في [seccomputalternative](#seccomputalternative){.ref}.
انظر [computefuncoverviewfig](#computefuncoverviewfig){.ref} لتجد ملخّص نتائج هذا الفصل.



![ملخّص نتائج هذا الفصل. في [secsyntacticsugar](#secsyntacticsugar){.ref} نقدّم عدّة أدوات تحويل «سكر نحوي» تبيّن كيف يمكن تنفيذ سمات مثل الدوال المعرَّفة من المُبرمِج (programmer-defined functions) والجمل الشرطية (conditional statements) في NAND-CIRC. نستعمل هذه الأدوات في [seclookupfunc](#seclookupfunc){.ref} لنقدّم برنامج NAND-CIRC (أو بدلًا من ذلك دائرة منطقية) يحسب دالة $LOOKUP$. ثم نبني على هذه النتيجة لنبيّن في [seccomputeallfunctions](#seccomputeallfunctions){.ref} أن برامج NAND-CIRC (أو ما يماثلها من دوائر منطقية) تستطيع حساب _كل_ دالة متناهية. ويُعرض برهان بديل مباشر للنتيجة نفسها في [seccomputalternative](#seccomputalternative){.ref}.](/images/introtcs/original-compute_every_function_overview.webp){#computefuncoverviewfig  }




::: {.nonmath}

في هذا الفصل سنرى نتيجتنا الرئيسية الأولى: _كل_ دالة متناهية يمكن حسابها بدائرة منطقية ما (انظر [circuit-univ-thm](#circuit-univ-thm){.ref} و[finitecomputation](#finitecomputation){.ref}).
ويُعرف هذا أحيانًا بـ«شمولية» (universality) عمليات $AND$ و$OR$ و$NOT$ (وباستعمال تكافؤ [compchap](#compchap){.ref}، كذلك $NAND$)

ولأهمية هذه النتيجة، إلا أن [circuit-univ-thm](#circuit-univ-thm){.ref} ليس صعب الإثبات في الحقيقة. إذ يعرض [seccomputalternative](#seccomputalternative){.ref} برهانًا مباشرًا بسيطًا نسبيًا لهذه النتيجة.
غير أننا في [secsyntacticsugar](#secsyntacticsugar){.ref} و[seclookupfunc](#seclookupfunc){.ref} نستنتج هذه النتيجة باستعمال مفهوم «السكر النحوي» (انظر [synsugar](#synsugar){.ref}).
وهذا مفهوم مهم في نظرية لغات البرمجة وفي ممارستها.
الفكرة وراء «السكر النحوي» هي أننا نستطيع توسيع لغة برمجة بتنفيذ سمات متقدّمة انطلاقًا من مكوّناتها الأساسية.
على سبيل المثال، يمكننا أن نأخذ لغتَي البرمجة AON-CIRC وNAND-CIRC اللتين رأيناهما في [compchap](#compchap){.ref}، ونوسّعهما للحصول على سمات مثل الدوال المعرَّفة من المستخدم (user-defined functions) (مثل `def Foo(...)`)، والجمل الشرطية (conditional statements) (مثل `if blah ...`)، وغيرها.
وبعد أن تتوفّر لدينا هذه السمات، ليس من الصعب البتّة أن نبيّن أننا نستطيع أن نأخذ «جدول الصدق» (truth table)، أي جدول كل المُداخل والمُخارج، لأي دالة، ونستعمله لإنشاء برنامج AON-CIRC أو NAND-CIRC يُسقط كل مُدخل على مُخرجه المقابل.

وسنلمّ في هذا الفصل أيضًا لأول مرة إلى _المقادير الكمية_ (quantitative measures). فبينما تخبرنا [circuit-univ-thm](#circuit-univ-thm){.ref} أن كل دالة يمكن حسابها بدائرة _ما_، فإن عدد البوابات في هذه الدائرة قد يكون أُسّيّ النمو.
(لا نستعمل هنا كلمة «أُسّيّ» بالمعنى العامي الذي يعني «كبير جدًا جدًا»، بل بمعنى رياضي دقيق جدًّا، وهو ما يتزامن بالمصادفة مع كونه كبيرًا جدًا جدًا.)
ويبيّن الأمر في الواقع أن _بعض الدوال_ (مثل جمع الأعداد الصحيحة وضربها) يمكن حسابها فعلًا بعدد بوابات أقل بكثير.
وسنتناول مسألة «تعقيد البوابات» (gate complexity) بمزيد من التعمّق في [codeanddatachap](#codeanddatachap){.ref} والفصول التالية.
:::




## Some examples of syntactic sugar { #secsyntacticsugar } (بعض أمثلة السكر النحوي  { #secsyntacticsugar })

نعرض الآن بعض أمثلة تحويلات «السكر النحوي» التي يمكننا استعمالها في بناء برامج مستقيمة أو دوائر.
نركّز على رؤية «لغة البرمجة المستقيمة» (_straight-line programming language_) لنماذجنا الحوسبية، وتحديدًا (من أجل الاتّضاح) على لغة البرمجة NAND-CIRC.
وهذا مريح لأن كثيرًا من تحويلات السكر النحوي التي نعرضها يسهل التفكير فيها بوصفها تطبيقات لعمليات «بحث واستبدال» (search and replace) على الشيفرة المصدرية لبرنامج.
غير أنه، بموجب [equivalencemodelsthm](#equivalencemodelsthm){.ref}، تنطبق كل نتائجنا على الدوائر على قدم المساواة، سواء كانت دوائر تستعمل بوابات NAND أو دوائر منطقية تستعمل العمليات AND وOR وNOT.
قد يكون استعراض أمثلة تحويلات السكر النحوي هذه مملًّا بعض الشيء، غير أننا نفعله لسببين:

1. كي نُقنعك بأنه، رغم بساطتها الظاهرة ومحدودياتها، فإن النماذج البسيطة مثل الدوائر المنطقية أو لغة البرمجة NAND-CIRC قوية في الواقع إلى حدٍّ كبير.

2. كي تدرك كم أنت محظوظ لأنك تدرس مساقًا في نظرية الحوسبة (theory of computation) لا مساقًا في مُصرِّفات المترجِمين (compilers)... `:)`








### User-defined procedures (إجراءات معرَّفة من المستخدم)

من أركان أي لغة برمجة تقريبًا القدرة على تعريف _إجراءات_ (procedures) أو _دوال فرعية_ (subroutines) ثم تنفيذها.
(وتُسمّى هذه في بعض لغات البرمجة _دوال_ (functions)، لكننا نفضّل اسم _إجراءات_ (procedures) تفاديًا للالتباس مع الدالة التي يحسبها البرنامج.)
ليس في لغة البرمجة NAND-CIRC هذه الآلية مُدمجة.
غير أننا نستطيع تحقيق الأثر نفسه باستعمال التقنية العريقة «نسخ ولصق» (copy and paste).
على وجه التحديد، يمكننا استبدال شيفرة تعرّف إجراءً مثل

```python
def Proc(a,b):
    proc_code
    return c
some_code
f = Proc(d,e)
some_more_code
```

بالشيفرة التالية التي «نلصق» فيها شيفرة `Proc`

```python
some_code
proc_code'
some_more_code
```

وحيث إنّ `proc_code'` يُنتَج باستبدال كل ورود لـ `a` بـ `d`، و`b` بـ `e`، و`c` بـ `f`.
وعندئذٍ سنحتاج إلى التأكّد من أن بقية المتغيّرات الظاهرة في `proc_code'` لا تتداخل مع متغيّرات أخرى.
ويمكننا دائمًا فعل ذلك بإعادة تسمية المتغيّرات إلى أسماء جديدة لم تُستعمل من قبل.
ويؤدّي الاستدلال أعلاه إلى برهان المبرهنة التالية:

> ### {.theorem title="سكر نحوي لتعريف الإجراءات" #functionsynsugarthm}
لتكن NAND-CIRC-PROC هي لغة البرمجة NAND-CIRC معزَّزة بالصياغة أعلاه لتعريف الإجراءات.
عندئذٍ، لكل برنامج NAND-CIRC-PROC من الشكل $P$، يوجد برنامج NAND-CIRC معياري (أي «خالٍ من السكر») $P'$ يحسب الدالة نفسها التي يحسبها $P$.


::: {.remark title="لا إجراءات تكرارية" #norecursion}
لا تسمح NAND-CIRC-PROC إلّا بـ_إجراءات غير تكرارية_ (_non-recursive_). وعلى وجه الخصوص، لا تستطيع شيفرة إجراء `Proc` أن تستدعي `Proc`، بل تستعمل فقط الإجراءات التي عُرِّفت قبله.
ومن دون هذا القيد، قد لا ينتهي إجراء «البحث والاستبدال» أعلاه أبدًا، ولن يكون [functionsynsugarthm](#functionsynsugarthm){.ref} صحيحًا.
:::


يمكن إثبات [functionsynsugarthm](#functionsynsugarthm){.ref} باستعمال التحويل أعلاه، لكن بما أن البرهان الرسمي طويل ومملّ بعض الشيء، فإننا نُهمله هنا.


::: {.example title="حساب دالة الأغلبية انطلاقًا من NAND باستعمال السكر النحوي" #majcircnand}
تتيح لنا الإجراءات التعبير عن برامج NAND-CIRC بوضوح وإيجاز أكبر بكثير.
على سبيل المثال، بما أننا نستطيع حساب AND وOR وNOT باستعمال NAND، يمكننا حساب دالة _الأغلبية_ (_Majority_) على النحو التالي:

```python
def NOT(a):
    return NAND(a,a)
def AND(a,b):
    temp = NAND(a,b)
    return NOT(temp)
def OR(a,b):
    temp1 = NOT(a)
    temp2 = NOT(b)
    return NAND(temp1,temp2)

def MAJ(a,b,c):
    and1 = AND(a,b)
    and2 = AND(a,c)
    and3 = AND(b,c)
    or1 = OR(and1,and2)
    return OR(or1,and3)

print(MAJ(0,1,1))
# 1
```

يعرض [progcircmajfig](#progcircmajfig){.ref} برنامج NAND-CIRC «الخالي من السكر» (والدائرة المقابلة له) الذي ينتج عن «فكّ» هذا البرنامج، أي استبدال استدعاءات الإجراءات بتعريفاتها.
:::



::: { .bigidea #synsugar}
متى بيّنا أن نموذجًا حوسبًا $X$ متكافئ مع نموذج يملك السمة $Y$، استطعنا أن نفترض توفّر $Y$ عند إظهار أن دالة $f$ قابلة للحساب بواسطة $X$.
:::




![برنامج NAND-CIRC معياري (أي «خالٍ من السكر») يُنتَج بفكّ تعريفات الإجراءات في برنامج الأغلبية ([majcircnand](#majcircnand){.ref}). الدائرة المقابلة له على اليمين. لاحظ أن هذه ليست أكثر دائرة NAND ولا أكثر برنامج NAND كفاءةً للأغلبية: يمكننا توفير بعض البوابات عبر «اختصار» الخطوات التي تحسب فيها بوابة $u$ القيمة $NAND(v,v)$ ثم تحسب بوابة $w$ القيمة $NAND(u,u)$ (كما تُشير إليه الأسهم الخضراء المتقطّعة في الشكل أعلاه).](/images/introtcs/original-progcircmaj.webp){#progcircmajfig}




::: {.remark title="عدّ الأسطر" #countinglines}
رغم أننا نستطيع استعمال السكر النحوي لـ_عرض_ برامج NAND-CIRC بصورة أكثر قابلية للقراءة، فإننا لم نغيّر تعريف اللغة نفسها.
لذلك، كلما قلنا إن دالة ما $f$ لها برنامج NAND-CIRC من $s$ سطرًا، فإننا نعني برنامج NAND-CIRC معياريًا «خالٍ من السكر»، قد فُكّ فيه كل السكر النحوي.
على سبيل المثال، برنامج [majcircnand](#majcircnand){.ref} هو برنامج من $12$ سطرًا لحساب دالة $MAJ$، رغم أنه يمكن كتابته في أسطر أقل باستعمال NAND-CIRC-PROC.
:::




### Proof by Python (optional) { #functionsynsugarthmpython } (البرهان بـ Python (اختياري) { #functionsynsugarthmpython })

يمكننا كتابة برنامج بلغة Python يُنفّذ برهان [functionsynsugarthm](#functionsynsugarthm){.ref}.
وهذا برنامج Python يأخذ برنامج NAND-CIRC-PROC من الشكل $P$ الذي يتضمّن تعريفات إجراءات، ويستعمل «بحثًا واستبدالًا» بسيطًا (search and replace) لتحويل $P$ إلى برنامج NAND-CIRC معياري (أي «خالٍ من السكر») $P'$ يحسب الدالة نفسها التي يحسبها $P$ دون استعمال أي إجراء.
والفكرة بسيطة: إذا احتوى البرنامج $P$ على تعريف إجراء `Proc` ذي وسيطين هما `x` و`y`، فعند كل ما نرى سطرًا من الشكل `foo = Proc(bar,blah)` يمكننا استبدال هذا السطر بـ:


1. جسم الإجراء `Proc` (مع استبدال كل ورود لـ `x` و`y` بـ `bar` و`blah` على الترتيب).

2. سطر `foo = exp`، حيث `exp` هو التعبير الوارد بعد عبارة `return` في تعريف الإجراء `Proc`.

ولجعل هذا أمتن، نضيف بادئةً إلى المتغيّرات الداخلية التي يستعملها `Proc` حتى لا تتنازع مع متغيّرات $P$؛ نبساطةٍ نُهمل هذه المسألة في الشيفرة أدناه مع أنها يمكن إضافتها بسهولة.

وتحقّق شيفرة الدالة `desugar` في Python أدناه هذا النوع من التحويلات.

``` { .python .full #desugarcode title="Python code for transforming NAND-CIRC-PROC programs into standard sugar-free NAND-CIRC programs." }
def desugar(code, func_name, func_args,func_body):
    """
    Replaces all occurences of 
       foo = func_name(func_args) 
    with
       func_body[x->a,y->b]
       foo = [result returned in func_body]    
    """
    # Uses Python regular expressions to simplify the search and replace,
    # see https://docs.python.org/3/library/re.html and Chapter 9 of the book

    # regular expression for capturing a list of variable names separated by commas
    arglist = ",".join([r"([a-zA-Z0-9\_\[\]]+)" for i in range(len(func_args))])
    # regular expression for capturing a statement of the form
    # "variable = func_name(arguments)"
    regexp = fr'([a-zA-Z0-9\_\[\]]+)\s*=\s*{func_name}\({arglist}\)\s*$'
    while True:
        m = re.search(regexp, code, re.MULTILINE)
        if not m: break
        newcode = func_body 
        # replace function arguments by the variables from the function invocation
        for i in range(len(func_args)): 
            newcode = newcode.replace(func_args[i], m.group(i+2))
        # Splice the new code inside
        newcode = newcode.replace('return', m.group(1) + " = ")
        code = code[:m.start()] + newcode + code[m.end()+1:]
    return code
```

يبيّن [progcircmajfig](#progcircmajfig){.ref} نتيجة تطبيق `desugar` على برنامج [majcircnand](#majcircnand){.ref} الذي يستعمل السكر النحوي لحساب دالة الأغلبية.
وعلى وجه التحديد، نطبّق `desugar` أولًا لإزالة استعمال دالة OR، ثم نطبّقه لإزالة استعمال دالة AND، وأخيرًا نطبّقه ثالث مرة لإزالة استعمال دالة NOT.


::: {.remark title="تحليل تعريفات الدوال (اختياري)" #parsingdeg}
تفترض الدالة `desugar` في [desugarcode](#desugarcode){.ref} أنها تتلقّى الإجراء وقد قُسِّم مسبقًا إلى اسمه ووسيطيه وجسمه.
وليس من الضروري لأغراضنا أن نصف بدقّة كيفية تفحّص تعريف وتقسيمه إلى هذه المكوّنات، لكن إن كنت فضوليًا فيمكن إنجاز ذلك في Python عبر الشيفرة التالية:

```python
def parse_func(code):
    """Parse a function definition into name, arguments and body"""
    lines = [l.strip() for l in code.split('\n')]
    regexp = r'def\s+([a-zA-Z\_0-9]+)\(([\sa-zA-Z0-9\_,]+)\)\s*:\s*'
    m = re.match(regexp,lines[0])
    return m.group(1), m.group(2).split(','), '\n'.join(lines[1:])
```
:::







### Conditional statements {#ifstatementsec } (الجمل الشرطية) {#ifstatementsec }

من السمات المفقودة بشدّة في NAND-CIRC الجملة الشرطية مثل بُنى `if`/`then` الموجودة في كثير من لغات البرمجة.
غير أننا نستطيع، باستعمال الإجراءات، الحصول على بديل (ersatz) لبنية if/then.
أوّلًا يمكننا حساب الدالة $IF:\{0,1\}^3 \rightarrow \{0,1\}$ بحيث تساوي $IF(a,b,c)$ القيمة $b$ إذا كان $a=1$ والقيمة $c$ إذا كان $a=0$.

> ### { .pause }
قبل أن تتابع القراءة، حاول أن ترى كيف يمكنك حساب الدالة $IF$ باستعمال NANDs.
وبعد أن تتمكّن من ذلك، حاول أن ترى كيف يمكنك استعماله لتقليد بُنى من نوع `if`/`then`.

يمكن تنفيذ الدالة $IF$ انطلاقًا من NANDs على النحو التالي (انظر [mux-ex](#mux-ex){.ref}):

```python
def IF(cond,a,b):
    notcond = NAND(cond,cond)
    temp = NAND(b,notcond)
    temp1 = NAND(a,cond)
    return NAND(temp,temp1)
```

وتُعرف الدالة $IF$ أيضًا باسم دالة _التبادل_ (_multiplexing_)، إذ يمكن التفكير في `cond` بوصفه مفتاحًا يحدّد ما إذا كان الخرج موصولًا بـ $a$ أم بـ $b$.
وبعد أن يتوفّر لدينا إجراء لحساب الدالة $IF$، يمكننا تنفيذ الجمل الشرطية في NAND.
والفكرة أنك نستبدل شيفرة من الشكل

```python
if (condition):  assign blah to variable foo
```

بالشيفرة من الشكل

```python
foo   = IF(condition, blah, foo)
```

وهي شيفرة تُسند إلى `foo` قيمته القديمة عندما يساوي `condition` القيمة $0$، وتُسند إلى `foo` قيمة `blah` في غير ذلك.
والأعمّ من ذلك، يمكننا استبدال شيفرة من الشكل

```python
if (cond):
    a = ...
    b = ...
    c = ...
```

بالشيفرة من الشكل

```python
temp_a = ...
temp_b = ...
temp_c = ...
a = IF(cond,temp_a,a)
b = IF(cond,temp_b,b)
c = IF(cond,temp_c,c)
```

وباستعمال تحويلات من هذا النوع، يمكننا إثبات المبرهنة التالية.
ونُهمل مرة أخرى البرهان الرسمي الكامل (الذي لا يقدّم فكرة غير بديهية)، لكن انظر [functionsynsugarthmpython](#functionsynsugarthmpython){.ref} لبعض القرائن على كيفية إتمامه.

> ### {.theorem title="السكر النحوي للجمل الشرطية" #conditionalsugarthm }
لتكن NAND-CIRC-IF هي لغة البرمجة NAND-CIRC معزَّزة بعبارات `if`/`then`/`else` التي تسمح بتنفيذ الشيفرة شرطًا على أساس ما إذا كان متغيّر ما يساوي $0$ أم $1$.  
عندئذٍ، لكل برنامج NAND-CIRC-IF من الشكل $P$، يوجد برنامج NAND-CIRC معياري (أي «خالٍ من السكر») $P'$ يحسب الدالة نفسها التي يحسبها $P$.




## Extended example: Addition and Multiplication (optional) { #addexample } (مثال موسَّع: الجمع والضرب (اختياري) { #addexample })


باستعمال «السكر النحوي» يمكننا كتابة دالة جمع الأعداد الصحيحة على النحو التالي:

```python
# Add two n-bit integers
# Use LSB first notation for simplicity
def ADD(A,B):
    Result = [0]*(n+1)
    Carry  = [0]*(n+1)
    Carry[0] = zero(A[0])
    for i in range(n):
        Result[i] = XOR(Carry[i],XOR(A[i],B[i]))
        Carry[i+1] = MAJ(Carry[i],A[i],B[i])
    Result[n] = Carry[n]
    return Result

ADD([1,1,1,0,0],[1,0,0,0,0]);;
# [0, 0, 0, 1, 0, 0]
```

حيث `zero` هي دالة الصفر الثابت، و`MAJ` و`XOR` تمثّلان على الترتيب دالتي الأغلبية وXOR.
ولأغراض الراحة نستعمل صياغة Python، لكنّ $n$ في هذا المثال _عددٌ صحيح ثابت_، ومن ثمّ فلكل قيمة من هذه القيم يكون `ADD` دالةً _متناهية_ تأخذ $2n$ بتًّا مُدخلًا وتُخرج $n+1$ بتًّا.
وبالذات، لكل $n$ يمكننا إزالة بِنية الحلقة `for i in range(n)` ببساطة بتكرار الشيفرة $n$ مرة، مع استبدال قيمة `i` بـ $0,1,2,\ldots,n-1$.
وبفكّ كل السمات، لكل قيمة من $n$ يمكننا ترجمة البرنامج أعلاه إلى برنامج NAND-CIRC معياري («خالٍ من السكر»). ويصوّر [add2bitnumbersfig](#add2bitnumbersfig){.ref} ما نحصل عليه عند $n=2$.


![برنامج NAND-CIRC والدائرة المقابلة له لإضافة عددين ثنائيّين، ويُحصل عليهما بفكّ كل السكر النحوي. يتكوّن البرنامج/الدائرة من 43 سطرًا/بوابة، وهذا ليس ضروريًا البتّة. ومن الممكن جمع أعداد بطول $n$ بت باستخدام $9n$ بوابة NAND، انظر [halffulladderex](#halffulladderex){.ref}.](/images/introtcs/original-add2bitnumbers.webp){#add2bitnumbersfig .class  }

وبمراجعة البرنامج أعلاه بعناية وحساب عدد البوابات، نرى أنّه يؤدّي إلى برهان المبرهنة التالية (انظر أيضًا [addnumoflinesfig](#addnumoflinesfig){.ref}):

> ### {.theorem title="الجمع ببرامج NAND-CIRC" #addition-thm}
لكل $n\in \N$، لتكن $ADD_n:\{0,1\}^{2n}\rightarrow \{0,1\}^{n+1}$ الدالة التي، عند إعطائها $x,x'\in \{0,1\}^n$، تحسب تمثيل مجموع العددين اللذين يمثّلهما $x$ و$x'$. عندئذٍ يوجد ثابت $c \leq 30$ بحيث لكل $n$ يوجد برنامج NAND-CIRC من $cn$ سطرًا على الأكثر يحسب $ADD_n$.^[يمكن تحسين قيمة $c$ إلى $9$، انظر [halffulladderex](#halffulladderex){.ref}.]


![/images/introtcs/lec_03a_computing_every_function-1.webp](/images/introtcs/original-addnumberoflines.webp){#addnumoflinesfig .margin  }


وبعد أن يتوفّر لدينا الجمع، يمكننا استعمال خوارزمية المدرسة الابتدائية للحصول على الضرب أيضًا، وبذلك نحصل على المبرهنة التالية:


> ### {.theorem title="الضرب ببرامج NAND-CIRC" #theoremid}
لكل $n$، لتكن $MULT_n:\{0,1\}^{2n}\rightarrow \{0,1\}^{2n}$ الدالة التي، عند إعطائها $x,x'\in \{0,1\}^n$، تحسب تمثيل حاصل ضرب العددين اللذين يمثّلهما $x$ و$x'$. عندئذٍ يوجد ثابت $c$ بحيث لكل $n$ يوجد برنامج NAND-CIRC من $cn^2$ سطرًا على الأكثر يحسب الدالة $MULT_n$.

ونُهمل البرهان، لكنّنا في [multiplication-ex](#multiplication-ex){.ref} نطلب منك تقديم «برهان بنائي» (constructive proof) على صورة برنامج (بلغتك البرمجية المفضّلة) يُدخل إليه عدد $n$ ويُخرج شيفرة برنامج NAND-CIRC من $1000n^2$ سطرًا على الأكثر يحسب دالة $MULT_n$.
وفي الواقع، يمكننا استعمال خوارزمية كارا تسوبا (Karatsuba) لإظهار أنّ هناك برنامج NAND-CIRC من $O(n^{\log_2 3})$ سطرًا لحساب $MULT_n$
(ويمكننا أيضًا الحصول على تحسينات أُسّية (asymptotic) أبعد باستخدام خوارزميات أفضل).


## The LOOKUP function { #seclookupfunc } (دالة $LOOKUP$ { #seclookupfunc })

ستلعب دالة $LOOKUP$ دورًا مهمًا في هذا الفصل وفيما بعده.
وهي معرَّفة على النحو التالي:


> ### {.definition title="دالة البحث" #lookup-def}
لكل $k$، تُعرَّف دالةُ _البحث_ (_lookup_) من الرتبة $k$، $LOOKUP_k: \{0,1\}^{2^k+k}\rightarrow \{0,1\}$، على النحو التالي:
لكل $x\in\{0,1\}^{2^k}$ و$i\in \{0,1\}^k$،
$$
LOOKUP_k(x,i)=x_i
$$
حيث $x_i$ تدلّ على المُدخل رقم $i^{th}$ من $x$، مع استعمال التمثيل الثنائي لتحديد $i$ بعدد ضمن $\{0,\ldots,2^k - 1 \}$.

![تدخل دالة $LOOKUP_k$ مُدخلًا في $\{0,1\}^{2^k+k}$، نرمّز له بـ $x,i$ (مع $x\in \{0,1\}^{2^k}$ و$i \in \{0,1\}^k$). والمخرج هو $x_i$: الإحداثي رقم $i$ من $x$، حيث نحدّد $i$ بعدد في $[k]$ باستعمال التمثيل الثنائي. في المثال أعلاه $x\in \{0,1\}^{16}$ و$i\in \{0,1\}^4$. وبما أنّ $i=0110$ هو التمثيل الثنائي للعدد $6$، فإن مُخرج $LOOKUP_4(x,i)$ في هذه الحالة هو $x_6 = 1$.](/images/introtcs/original-lookupfunc.webp){#lookupfig}

انظر [lookupfig](#lookupfig){.ref} لتجد تصويرًا توضيحيًا لدالة LOOKUP.
ويبيّن الأمر أنّ لكل $k$ يمكننا حساب $LOOKUP_k$ باستعمال برنامج NAND-CIRC:

># {.theorem title="دالة البحث" #lookup-thm}
لكل $k>0$، يوجد برنامج NAND-CIRC يحسب الدالة $LOOKUP_k: \{0,1\}^{2^k+k}\rightarrow \{0,1\}$. وزيادةً على ذلك، فإن عدد الأسطر في هذا البرنامج هو $4\cdot 2^k$ على الأكثر.

ومن النتائج الفورية لـ [lookup-thm](#lookup-thm){.ref} أنّ لكل $k>0$ يمكن حساب $LOOKUP_k$ بدائرة منطقية (ذات بوابات AND وOR وNOT) من $8 \cdot 2^k$ بوابة على الأكثر.




### Constructing a NAND-CIRC program for $LOOKUP$ (بناء برنامج NAND-CIRC لدالة $LOOKUP$)

نُثبت [lookup-thm](#lookup-thm){.ref} بالاستدلال (induction).
في الحالة $k=1$، تُسقط $LOOKUP_1$ العنصر $(x_0,x_1,i) \in \{0,1\}^3$ على $x_i$.
بعبارة أخرى، إذا كان $i=0$ فإنها تُخرج $x_0$، وإلّا فإنها تُخرج $x_1$، وهذا (حتى إعادة ترتيب المتغيّرات) هو نفسه
الدالة $IF$ المعروضة في [ifstatementsec](#ifstatementsec){.ref}، والتي يمكن حسابها ببرنامج NAND-CIRC من أربعة أسطر.

وتمرينًا تمهيديًا على الحالة العامة $k$، لننظر في الحالة $k=2$.
إذا أُعطينا مُدخلًا $x=(x_0,x_1,x_2,x_3)$ لدالة $LOOKUP_2$ وفهرسًا $i=(i_0,i_1)$، وكان البتّ الأعلى قيمةً $i_0$ من الفهرس يساوي $0$، فإن $LOOKUP_2(x,i)$ تساوي $x_0$ إذا كان $i_1=0$ وتساوي $x_1$ إذا كان $i_1=1$.
وبالمثل، إذا كان البتّ الأعلى قيمةً $i_0$ يساوي $1$، فإن $LOOKUP_2(x,i)$ تساوي $x_2$ إذا كان $i_1=0$ وتساوي $x_3$ إذا كان $i_1=1$.
وتُقال هذه بطريقة أخرى، إنّنا نستطيع كتابة $LOOKUP_2$ على النحو التالي:

```python
def LOOKUP2(X[0],X[1],X[2],X[3],i[0],i[1]):
    if i[0]==1:
        return LOOKUP1(X[2],X[3],i[1])
    else:
        return LOOKUP1(X[0],X[1],i[1])
```

أو بعبارة أخرى،

```python
def LOOKUP2(X[0],X[1],X[2],X[3],i[0],i[1]):
    a = LOOKUP1(X[2],X[3],i[1])
    b = LOOKUP1(X[0],X[1],i[1])
    return IF( i[0],a,b)
```

والأعمّ من ذلك، كما تبيّن الملاحظة التالية، يمكننا حساب $LOOKUP_k$ باستعمال استدعاءين لـ $LOOKUP_{k-1}$ واستدعاء واحد لـ $IF$:

> ### {.lemma title="تكرار دالة البحث" #lookup-rec-lem}
لكل $k \geq 2$، فإن $LOOKUP_k(x_0,\ldots,x_{2^k-1},i_0,\ldots,i_{k-1})$
تساوي
$$
IF \left(i_0, LOOKUP_{k-1}(x_{2^{k-1}},\ldots,x_{2^k-1},i_1,\ldots,i_{k-1}), LOOKUP_{k-1}(x_0,\ldots,x_{2^{k-1}-1},i_1,\ldots,i_{k-1}) \right)
$$

> ### {.proof data-ref="lookup-rec-lem"}
إذا كان البتّ الأعلى قيمةً $i_{0}$ من $i$ يساوي صفرًا، فإن الفهرس $i$ يقع في $\{0,\ldots,2^{k-1}-1\}$، ومن ثمّ يمكننا إجراء البحث في «النصف الأول» من $x$، وستكون نتيجة $LOOKUP_k(x,i)$ نفسها هي $a=LOOKUP_{k-1}(x_0,\ldots,x_{2^{k-1}-1},i_1,\ldots,i_{k-1})$.
ومن جهة أخرى، إذا كان هذا البتّ الأعلى قيمةً $i_{0}$ مساويًا لـ $1$، فإن الفهرس يقع في $\{2^{k-1},\ldots,2^k-1\}$، وعندئذٍ تكون نتيجة $LOOKUP_k(x,i)$ نفسها هي $b=LOOKUP_{k-1}(x_{2^{k-1}},\ldots,x_{2^k-1},i_1,\ldots,i_{k-1})$.
وعليه يمكننا حساب $LOOKUP_k(x,i)$ بحساب $a$ و$b$ أولًا ثم بإخراج $IF(i_0,b,a)$.


__برهان [lookup-thm](#lookup-thm){.ref} انطلاقًا من [lookup-rec-lem](#lookup-rec-lem){.ref}.__ وبعد أن صار لدينا [lookup-rec-lem](#lookup-rec-lem){.ref}، يمكننا إتمام برهان [lookup-thm](#lookup-thm){.ref}.
سنُثبت بالاستدلال على $k$ أنّ هناك برنامج NAND-CIRC من $4\cdot (2^k-1)$ سطرًا على الأكثر لـ $LOOKUP_k$.
وبالنسبة إلى $k=1$، فإن ذلك يتّضح من برنامج $IF$ ذي الأربعة أسطر الذي رأيناه من قبل.
وبالنسبة إلى $k>1$، نستعمل الشيفرة شبه البرمجية (pseudocode) التالية:

```python
a = LOOKUP_(k-1)(X[0],...,X[2^(k-1)-1],i[1],...,i[k-1])
b = LOOKUP_(k-1)(X[2^(k-1)],...,X[2^(k-1)],i[1],...,i[k-1])
return IF(i[0],b,a)
```

إذا تركنا $L(k)$ تدلّ على عدد الأسطر المطلوبة لـ $LOOKUP_k$، فإن الشيفرة شبه البرمجية أعلاه تُظهر أنّ
$$
L(k) \leq 2L(k-1)+4 \;. \label{induction-lookup}
$$
وبموجب فرضية الاستدلال لدينا $L(k-1) \leq 4(2^{k-1}-1)$، نحصل على أنّ
$L(k) \leq 2\cdot 4 (2^{k-1}-1) + 4 = 4(2^k - 1)$ وهو ما كنا نريد إثباته.
انظر [lookuplinesfig](#lookuplinesfig){.ref} لتجد رسمًا بيانيًا لعدد الأسطر الفعلي في تنقيذنا لدالة $LOOKUP_k$.

![/images/introtcs/lec_03a_computing_every_function-2.webp](/images/introtcs/original-lookup_numlines.webp){#lookuplinesfig .margin  }


## Computing _every_ function { #seccomputeallfunctions } (حساب _كل_ دالة { #seccomputeallfunctions })

حتى هذه اللحظة نعرف الحقائق التالية عن برامج NAND-CIRC (وعن الدوائر المنطقية، وبالتالي، وعن نماذجنا الأخرى المتكافئة معها):

1. إنّها تحسب على الأقل بعض الدوال غير البديهية.

2. إنّ ابتكار برامج NAND-CIRC لدوال مختلفة مهمّة بالغة.

لذلك لا ألوم القارئ إن لم يكن متلهّفًا على نحو خاص لمطَوّلة من الأمثلة للدوال التي يمكن حسابها ببرامج NAND-CIRC.
غير أنّه تبيّن أنّنا لن نحتاج إلى هذا، إذ يمكننا في ضربة واحدة أن نبيّن أنّ برامج NAND-CIRC تستطيع حساب _كل_ دالة متناهية:

> ### {.theorem title="شمولية NAND" #NAND-univ-thm}
يوجد ثابت ما $c>0$ بحيث لكل $n,m>0$ ولكل دالة $f: \{0,1\}^n\rightarrow \{0,1\}^m$، يوجد برنامج NAND-CIRC من $c \cdot m 2^n$ سطرًا على الأكثر يحسب الدالة $f$.

وبموجب [equivalencemodelsthm](#equivalencemodelsthm){.ref}، فإن نماذج دوائر NAND وبرامج NAND-CIRC وبرامج AON-CIRC والدوائر المنطقية متكافئة فيما بينها جميعًا، ومن ثمّ فإن [NAND-univ-thm](#NAND-univ-thm){.ref} تنطبق على كل هذه النماذج.
وبالذات، المبرهنة التالية تكافئ [NAND-univ-thm](#NAND-univ-thm){.ref}:


> ### {.theorem title="شمولية الدوائر المنطقية" #circuit-univ-thm}
يوجد ثابت ما $c>0$ بحيث لكل $n,m>0$ ولكل دالة $f: \{0,1\}^n\rightarrow \{0,1\}^m$، توجد دائرة منطقية من $c \cdot m 2^n$ بوابة على الأكثر تحسب الدالة $f$.

::: { .bigidea #finitecomputation }
_كل_ دالة متناهية يمكن حسابها بدائرة منطقية كبيرة بما يكفي.
:::




_حدود محسّنة._ وإن كانت أهميتها ليست بالغة بالنسبة لنا، فمن الممكن تحسين برهان [NAND-univ-thm](#NAND-univ-thm){.ref} وتشذيب عامل إضافي من $n$، فضلًا عن تحسين الثابت $c$، وبذلك نُثبت أنّ لكل $\epsilon>0$ و$m\in \N$ و$n$ كبير بما يكفي، إذا كانت $f:\{0,1\}^n \rightarrow \{0,1\}^m$ فإن $f$ يمكن حسابها بدائرة NAND من
$(1+\epsilon)\tfrac{m\cdot 2^n}{n}$ بوابة على الأكثر.
برهان هذه النتيجة خارج نطاق هذا الكتاب، لكنّنا نناقش في [tight-upper-bound](#tight-upper-bound){.ref} كيفية الحصول على حدٍّ من الشكل $O(\tfrac{m \cdot 2^n}{n})$؛ وانظر أيضًا الملاحظات الببليوغرافية.




### Proof of NAND's Universality (برهان شمولية NAND)

لإثبات [NAND-univ-thm](#NAND-univ-thm){.ref}، نحتاج إلى إعطاء دائرة NAND، أو بما يكافئها برنامج NAND-CIRC، لكل دالة ممكنة.
سنقصر اهتمامنا على حالة الدوال المنطقية (أي $m=1$).
يطلب منك [mult-bit-ex](#mult-bit-ex){.ref} توسيع البرهان على جميع قيم $m$.
يمكن تحديد دالة $F: \{0,1\}^n\rightarrow \{0,1\}$ بجدول من قيمها لكل واحد من الـ $2^n$ مُدخلًا.
على سبيل المثال، يصف الجدول أدناه دالة بعينها $G: \{0,1\}^4 \rightarrow \{0,1\}$:^[إن كنت فضوليًا، فإن هذه هي الدالة التي على المُدخل $i\in \{0,1\}^4$ (الذي نفسّره بعدد في $[16]$) تُخرج الرقم رقم $i$ من $\pi$ في الأساس الثنائي.]


| المُدخل ($x$) | المُخرج ($G(x)$) |
|:------------|:----------------|
| $0000$      | 1               |
| $0001$      | 1               |
| $0010$      | 0               |
| $0011$      | 0               |
| $0100$      | 1               |
| $0101$      | 0               |
| $0110$      | 0               |
| $0111$      | 1               |
| $1000$      | 0               |
| $1001$      | 0               |
| $1010$      | 0               |
| $1011$      | 0               |
| $1100$      | 1               |
| $1101$      | 1               |
| $1110$      | 1               |
| $1111$      | 1               |


جدول: مثال على دالة $G:\{0,1\}^4 \rightarrow \{0,1\}$.






لكل $x\in \{0,1\}^4$، لدينا $G(x)=LOOKUP_4(1100100100001111,x)$، ومن ثمّ فالشيفرة التالية هي «شيفرة شبه برمجية» (pseudocode) بلغة NAND-CIRC لحساب $G$ باستعمال السكر النحوي للإجراء `LOOKUP_4`.


```python
G0000 = 1
G1000 = 1
G0100 = 0
...
G0111 = 1
G1111 = 1
Y[0] = LOOKUP_4(G0000,G1000,...,G1111,
                X[0],X[1],X[2],X[3])
```


يمكننا ترجمة هذه الشيفرة شبه البرمجية إلى برنامج NAND-CIRC حقيقي بإضافة ثلاثة أسطر لتعريف المتغيّرين `zero` و`one` اللذين يُهيَّآن على $0$ و$1$ على الترتيب،
ثم باستبدال عبارة مثل `Gxxx = 0` بـ `Gxxx = NAND(one,one)`، وعبارة مثل `Gxxx = 1` بـ `Gxxx = NAND(zero,zero)`.
وسيُستبدَل الاستدعاء إلى `LOOKUP_4` ببرنامج NAND-CIRC الذي يحسب $LOOKUP_4$، مع تلقيم المُداخل المناسبة.

لم يكن في الاستدلال أعلاه شيء يخصّ الدالة $G$ بعينها.
ولكل دالة $F: \{0,1\}^n \rightarrow \{0,1\}$، يمكننا كتابة برنامج NAND-CIRC يفعل ما يلي:

1. تهيئة $2^n$ متغيّرًا من الشكل `F00...0` إلى `F11...1` بحيث لكل $z\in\{0,1\}^n$ يُسنَد إلى المتغيّر المقابل لـ $z$ القيمة $F(z)$.

2. حساب $LOOKUP_n$ على الـ $2^n$ متغيّرًا المهيّأة في الخطوة السابقة، مع كون متغيّر الفهرس هو متغيّرات المُدخل `X[`$0$ `]`,...,`X[`$n-1$ `]`. أي أنّنا، تمامًا كما في الشيفرة شبه البرمجية للدالة `G` أعلاه، نستعمل `Y[0] = LOOKUP(F00..00,...,F11..1,X[0],..,X[`$n-1$`])`

مجموع عدد الأسطر في البرنامج الناتج هو $3+2^n$ سطرًا لتهيئة المتغيّرات، إضافةً إلى $4\cdot 2^n$ سطرًا ندفع ثمنها مقابل حساب $LOOKUP_n$.
وهذا يُتمّ برهان [NAND-univ-thm](#NAND-univ-thm){.ref}.



> ### {.remark title="النتيجة في منظور" #discusscomputation}
ولأنّ [NAND-univ-thm](#NAND-univ-thm){.ref} تبدو مذهلة في البداية، فمن المحتمل — إذا أعدنا النظر إليها — ألّا يكون مُدهشًا البتّة أن كل دالة متناهية يمكن حسابها ببرنامج NAND-CIRC. فبعد كلّ شيء، يمكن تمثيل دالة متناهية $F: \{0,1\}^n \rightarrow \{0,1\}^m$ بمجرّد قائمة مُخرجاتها لكل واحد من الـ $2^n$ قيمة مُدخل.
ولذلك يكون من المعقول أن نتمكّن من كتابة برنامج NAND-CIRC بحجم مماثل لحسابها.
والأكثر إثارةً للاهتمام هو أنّ _بعض_ الدوال، مثل الجمع والضرب، لها تمثيل أكثر كفاءة بكثير: تمثيل يتطلّب $O(n^2)$ سطرًا أو حتى أقل.


### Improving by a factor of $n$ (optional) {#tight-upper-bound} (تحسين بمعامل $n$ (اختياري)) {#tight-upper-bound}

بمزيد من العناية قليلًا، يمكننا تحسين حدّ [NAND-univ-thm](#NAND-univ-thm){.ref} وإظهار أنّ كل دالة $F:\{0,1\}^n \rightarrow \{0,1\}^m$ يمكن حسابها ببرنامج NAND-CIRC من $O(m 2^n/n)$ سطرًا على الأكثر.
بعبارة أخرى، يمكننا إثبات الصيغة المحسّنة التالية:

> ### {.theorem title="شمولية دوائر NAND، بحدّ محسّن" #NAND-univ-thm-improved}
يوجد ثابت $c>0$ بحيث لكل $n,m>0$ ولكل دالة $f: \{0,1\}^n\rightarrow \{0,1\}^m$، يوجد برنامج NAND-CIRC من $c \cdot m 2^n / n$ سطرًا على الأكثر يحسب الدالة $f$.^[الثابت $c$ في هذه المبرهنة هو $10$ على الأكثر، ويمكن في الواقع أن يقترب من $1$ إلى أي حدّ شئنا، انظر [computeeveryfunctionbibnotes](#computeeveryfunctionbibnotes){.ref}.]


::: {.proof data-ref="NAND-univ-thm-improved"}
كما من قبل، يكفي إثبات الحالة التي يكون فيها $m=1$.
ومن ثمّ نترك $f:\{0,1\}^n \rightarrow \{0,1\}$، وهدفنا هو إثبات أنّ هناك برنامج NAND-CIRC من $O(2^n/n)$ سطرًا (أو بما يكافئه دائرة منطقية من $O(2^n/n)$ بوابة) يحسب $f$.

نترك $k= \log(n-2\log n)$ (وسيصير سبب هذا الاختيار واضحًا لاحقًا).
نعرّف الدالة $g:\{0,1\}^k \rightarrow \{0,1\}^{2^{n-k}}$ على النحو التالي:
$$
g(a) = f(a0^{n-k})f(a0^{n-k-1}1) \cdots f(a1^{n-k}) \;.
$$
بعبارة أخرى، إذا استعملنا التمثيل الثنائي المعتاد لتحديد الأعداد $\{0,\ldots, 2^{n-k}-1 \}$ مع النصوص $\{0,1\}^{n-k}$، فإن لكل $a\in \{0,1\}^k$ و$b\in \{0,1\}^{n-k}$
$$
g(a)_b = f(ab) \;. \label{eqcomputefusinggeffcircuit}
$$

![/images/introtcs/lec_03a_computing_every_function-3.webp](/images/introtcs/original-efficient_circuit_allfunc.webp){#efficient_circuit_allfuncfig}


تعني [eqcomputefusinggeffcircuit](#eqcomputefusinggeffcircuit){.eqref} أنّ لكل $x\in \{0,1\}^n$، إذا كتبنا $x=ab$ مع $a\in \{0,1\}^k$ و$b\in \{0,1\}^{n-k}$، فإننا نستطيع حساب $f(x)$ بحساب النص $T=g(a)$ الطويل من $2^{n-k}$ أولًا، ثم بحساب $LOOKUP_{n-k}(T\;,\; b)$ لاسترجاع العنصر من $T$ عند الموضع المقابل لـ $b$ (انظر [efficient_circuit_allfuncfig](#efficient_circuit_allfuncfig){.ref}).
تكلّفة حساب $LOOKUP_{n-k}$ هي $O(2^{n-k})$ سطرًا/بوابة، وتكلّفة حساب $f$ مقيسةً بأسطر NAND-CIRC (أو البوابات المنطقية) هي على الأكثر
$$
cost(g) + O(2^{n-k}) \;, \label{eqcostcomputefusingg}
$$
حيث $cost(g)$ هو عدد العمليات (أي أسطر برامج NAND-CIRC أو بوابات الدائرة) اللازمة لحساب $g$.


ولإتمام البرهان نحتاج إلى إعطاء حدٍّ لـ $cost(g)$.
وبما أنّ $g$ دالة تُسقط $\{0,1\}^k$ على $\{0,1\}^{2^{n-k}}$، يمكننا أيضًا التفكير فيها بوصفها مجموعة
من $2^{n-k}$ دالة $g_0,\ldots, g_{2^{n-k}-1}: \{0,1\}^k \rightarrow \{0,1\}$، حيث
$g_i(x) = g(a)_i$ لكل $a\in \{0,1\}^k$ و$i\in [2^{n-k}]$. (أي أنّ $g_i(a)$ هو البتّ رقم $i$ من $g(a)$.)
بشكل ساذج، يمكننا استعمال [NAND-univ-thm](#NAND-univ-thm){.ref} لحساب كل $g_i$ في $O(2^k)$ سطرًا، لكن عندئذٍ
تكون التكلّفة الكلية $O(2^{n-k} \cdot 2^k) = O(2^n)$ وهو ما لا يوفّر علينا شيئًا.
غير أنّ الملاحظة الحاسمة هي أنّه لا يوجد سوى $2^{2^k}$ _دالة متمايزة_ تُسقط
$\{0,1\}^k$ على $\{0,1\}$.
على سبيل المثال، إذا كانت $g_{17}$ هي الدالة نفسها $g_{67}$، فهذا يعني أنّنا إذا كنّا قد حسبنا $g_{17}(a)$ نستطيع عندئذٍ حساب $g_{67}(a)$ بعدد عمليات ثابت فقط: بمجرّد نسخ القيمة نفسها!
وبشكل عام، إذا كانت لديك مجموعة من $N$ دالة $g_0,\ldots,g_{N-1}$ تُسقط $\{0,1\}^k$ على $\{0,1\}$، منها $S$ على الأكثر متمايزة، فإن لكل قيمة $a\in \{0,1\}^k$ نستطيع حساب القيم $g_0(a),\ldots,g_{N-1}(a)$ البالغة $N$ قيمة باستعمال $O(S\cdot 2^k + N)$ عملية على الأكثر (انظر [computemanyfunctionsfig](#computemanyfunctionsfig){.ref}).



![/images/introtcs/lec_03a_computing_every_function-4.webp](/images/introtcs/original-computemanyfunctions.webp){#computemanyfunctionsfig .margin }

في حالتنا، ولأنّ عدد الدوال المتمايزة التي تُسقط $\{0,1\}^k$ على $\{0,1\}$ هو $2^{2^k}$ على الأكثر، يمكننا حساب الدالة $g$ (وبالتالي أيضًا $f$ بموجب [eqcomputefusinggeffcircuit](#eqcomputefusinggeffcircuit){.eqref}) باستعمال
$$O(2^{2^k} \cdot 2^k + 2^{n-k}) \label{eqboundoncostg}$$
عمليات.
وكل ما تبقّى الآن هو التعويض في [eqboundoncostg](#eqboundoncostg){.eqref} عن اختيارنا $k = \log (n-2\log n)$.
وبالتعريف، $2^k = n-2\log n$، ما يعني أنّ [eqboundoncostg](#eqboundoncostg){.eqref} يمكن تحديد حدٍّ له كـ
$$
O\left(2^{n-2\log n} \cdot (n-2\log n) +  2^{n-\log(n-2\log n)}\right) \leq
$$

$$
O\left(\tfrac{2^n}{n^2} \cdot n + \tfrac{2^n}{n-2\log n} \right)
\leq
O\left(\tfrac{2^n}{n}  + \tfrac{2^n}{0.5n} \right)  = O\left( \tfrac{2^n}{n} \right)
$$
وهو ما كنا نريد إثباته. (استعملنا أعلاه الحقيقة أنّ $n - 2\log n \geq 0.5 \log n$ لـ $n$ كبير بما يكفي.)
:::

وباستعمال الصلة بين برامج NAND-CIRC والدوائر المنطقية، فإنّ النتيجة الفورية لـ [NAND-univ-thm-improved](#NAND-univ-thm-improved){.ref} هي التحسين التالي لـ [circuit-univ-thm](#circuit-univ-thm){.ref}:

> ### {.theorem title="شمولية الدوائر المنطقية، بحدّ محسّن" #circuit-univ-thm-improved}
يوجد ثابت ما $c>0$ بحيث لكل $n,m>0$ ولكل دالة $f: \{0,1\}^n\rightarrow \{0,1\}^m$، توجد دائرة منطقية من $c \cdot m 2^n / n$ بوابة على الأكثر تحسب الدالة $f$.


## Computing every function: An alternative proof {#seccomputalternative } (حساب كل دالة: برهان بديل) {#seccomputalternative }

[circuit-univ-thm](#circuit-univ-thm){.ref} نتيجة أساسية في نظرية الحوسبة (وفي ممارستها أيضًا!).
في هذا القسم نعرض برهانًا بديلًا لهذه الحقيقة الأساسية القائلة إنّ الدوائر المنطقية تستطيع حساب كل دالة متناهية.
ويعطي هذا البرهان البديل حدًّا كمّيًا أضعف قليلًا لعدد البوابات، لكنّ له ميزة أنّه أبسط، إذ يعمل مباشرةً مع الدوائر ويتفادى استعمال آليات السكر النحوي بأسرها.
(غير أنّ تلك الآليات مفيدة في ذاتها، وستجد لها تطبيقات أخرى لاحقًا.)


> ### {.theorem title="شمولية الدوائر المنطقية (صياغة بديلة)" #circuit-univ-alt-thm}
يوجد ثابت ما $c>0$ بحيث لكل $n,m>0$ ولكل دالة $f: \{0,1\}^n\rightarrow \{0,1\}^m$، توجد دائرة منطقية من $c \cdot m\cdot n 2^n$ بوابة على الأكثر تحسب الدالة $f$.

![معطاةً الدالة $f:\{0,1\}^n \rightarrow \{0,1\}$، نُعرِّف $\{ x_0, x_1, \ldots, x_{N-1} \} \subseteq \{0,1\}^n$ لتكون مجموعة المُداخل التي تتحقّق فيها $f(x_i)=1$، ولاحظ أنّ $N \leq 2^n$. يمكننا التعبير عن $f$ بأنها OR لـ $\delta_{x_i}$ لكل $i\in [N]$، حيث تُعرَّف الدالة $\delta_\alpha:\{0,1\}^n \rightarrow \{0,1\}$ (لكل $\alpha \in \{0,1\}^n$) على النحو التالي: $\delta_\alpha(x)=1$ إذا ونحو فقط إذا كان $x=\alpha$. ويمكننا حساب OR لـ $N$ قيمة باستعمال $N$ بوابة OR ثنائية المُدخل. لذلك، إذا كانت لدينا دائرة بحجم $O(n)$ لحساب $\delta_\alpha$ لكل $\alpha \in \{0,1\}^n$، فيمكننا حساب $f$ باستعمال دائرة بحجم $O(n \cdot N) = O(n \cdot 2^n)$. ](/images/introtcs/original-computeallfunctionalt.webp){#computeallfuncaltfig  .margin }



> ### {.proofidea data-ref="circuit-univ-alt-thm"}
فكرة البرهان مصوّرة في [computeallfuncaltfig](#computeallfuncaltfig){.ref}. وكما من قبل، يكفي التركيز على الحالة التي يكون فيها $m=1$ (أي أنّ الدالة $f$ لها مُخرج واحد)، إذ يمكننا دائمًا توسيع ذلك إلى الحالة $m>1$ بالنظر في تركيب $m$ دائرة، كل واحدة تحسب بتًّا مختلفًا من مُخرجات الدالة $f$.
نبدأ بإظهار أنّ لكل $\alpha \in \{0,1\}^n$ توجد دائرة بحجم $O(n)$ تحسب الدالة $\delta_\alpha:\{0,1\}^n \rightarrow \{0,1\}$ المعرَّفة على النحو التالي: $\delta_\alpha(x)=1$ إذا ونحو فقط إذا كان $x=\alpha$ (أي أنّ $\delta_\alpha$ تُخرج $0$ على كل المُداخل ما عدا المُدخل $\alpha$). وعندئذٍ يمكننا كتابة أي دالة $f:\{0,1\}^n \rightarrow \{0,1\}$ بأنها OR لـ $2^n$ دالة $\delta_\alpha$ على الأكثر، حيث $\alpha$ تلك القيم التي تتحقّق عندها $f(\alpha)=1$.

::: {.proof data-ref="circuit-univ-alt-thm"}
نُثبت المبرهنة للحالة $m=1$. ويمكن توسيع النتيجة إلى $m>1$ كما من قبل (انظر أيضًا [mult-bit-ex](#mult-bit-ex){.ref}).
لتكن $f:\{0,1\}^n \rightarrow \{0,1\}$.
سنُثبت أنّ هناك دائرة منطقية بحجم $O(n\cdot 2^n)$ لحساب $f$ عبر الخطوات التالية:

1. نُبيّن أنّ لكل $\alpha\in \{0,1\}^n$ توجد دائرة بحجم $O(n)$ تحسب الدالة $\delta_\alpha:\{0,1\}^n \rightarrow \{0,1\}$، حيث $\delta_\alpha(x)=1$ إذا ونحو فقط إذا كان $x=\alpha$.

2. ثم نُبيّن أنّ هذا يقتضي وجود دائرة بحجم $O(n\cdot 2^n)$ تحسب $f$، بكتابة $f(x)$ بأنها OR لـ $\delta_\alpha(x)$ لكل $\alpha\in \{0,1\}^n$ بحيث $f(\alpha)=1$. (وإذا كانت $f$ هي دالة الصفر الثابت، وبالتالي لا توجد مثل هذه القيمة $\alpha$، فيمكننا استعمال الدائرة $f(x) = x_0 \wedge \overline{x}_0$.)

نبدأ بالخطوة 1:

__ادّعاء:__ لكل $\alpha \in \{0,1\}^n$، نُعرِّف $\delta_\alpha:\{0,1\}^n$ على النحو التالي:
$$
\delta_\alpha(x) = \begin{cases}1 & x=\alpha \\ 0 & \text{otherwise} \end{cases} \;.
$$
عندئذٍ توجد دائرة منطقية تستعمل $2n$ بوابة على الأكثر تحسب $\delta_\alpha$.

__برهان الادّعاء:__ البرهان مصوَّر في [deltafuncfig](#deltafuncfig){.ref}.
مثالًا، لننظر في الدالة $\delta_{011}:\{0,1\}^3 \rightarrow \{0,1\}$.
تُخرج هذه الدالة $1$ على $x$ إذا ونحو فقط إذا كان $x_0=0$ و$x_1=1$ و$x_2=1$، ومن ثمّ يمكننا كتابة $\delta_{011}(x) = \overline{x_0} \wedge x_1 \wedge x_2$، وهو ما ينطوي على دائرة منطقية ببوابة NOT واحدة وبوابة AND ثانية.
وبشكل عام، لكل $\alpha \in \{0,1\}^n$ يمكننا التعبير عن $\delta_{\alpha}(x)$ على صورة $(x_0 = \alpha_0) \wedge (x_1 = \alpha_1) \wedge \cdots \wedge (x_{n-1} = \alpha_{n-1})$، حيث إذا كان $\alpha_i=0$ نستبدل $x_i = \alpha_i$ بـ $\overline{x_i}$، وإذا كان $\alpha_i=1$ نستبدل $x_i=\alpha_i$ ببساطة $x_i$.
وهذا يعطي دائرة تحسب $\delta_\alpha$ باستعمال $n$ بوابة AND و$n$ بوابة NOT على الأكثر، أي بمجموع $2n$ بوابة على الأكثر.

والآن، لكل دالة $f:\{0,1\}^n \rightarrow \{0,1\}$، يمكننا كتابة

$$
f(x) = \delta_{x_0}(x) \vee \delta_{x_1}(x) \vee \cdots \vee \delta_{x_{N-1}}(x) \label{eqorofdeltafunc}
$$

حيث $S=\{ x_0 ,\ldots, x_{N-1}\}$ هي مجموعة المُداخل التي تُخرج فيها $f$ القيمة $1$.
(ولرؤية ذلك، يمكنك التحقّق من أنّ الطرف الأيمن من [eqorofdeltafunc](#eqorofdeltafunc){.eqref} يُقيَّم إلى $1$ على $x\in \{0,1\}^n$ إذا ونحو فقط إذا كان $x$ في المجموعة $S$.)

لذلك يمكننا حساب $f$ باستعمال دائرة منطقية من $2n$ بوابة على الأكثر لكل واحدة من الدوال $\delta_{x_i}$ وعددها $N$، ثمّ دمجها مع $N$ بوابة OR على الأكثر، فنحصل بذلك على دائرة من $2n\cdot N + N$ بوابة على الأكثر.
وبما أنّ $S \subseteq \{0,1\}^n$، فإنّ حجمها $N$ هو $2^n$ على الأكثر، ومن ثمّ فإنّ مجموع عدد البوابات في هذه الدائرة هو $O(n\cdot 2^n)$.
:::



![/images/introtcs/lec_03a_computing_every_function-5.webp](/images/introtcs/original-deltafunc.webp){#deltafuncfig .margin }


## The class $SIZE_{n,m}(s)$ {#secdefinesizeclasses } (الصنف $SIZE_{n,m}$) {#secdefinesizeclasses }


لقد رأينا أنّ _كل_ دالة $f:\{0,1\}^n \rightarrow \{0,1\}^m$ يمكن حسابها بدائرة بحجم $O(m\cdot 2^n)$، وأنّ _بعض_ الدوال (مثل الجمع والضرب) يمكن حسابها بدوائر أصغر بكثير.
نُعرِّف $SIZE_{n,m}(s)$ لتكون مجموعة الدوال التي تُسقط $n$ بتًّا على $m$ بتًّا والتي يمكن حسابها بدوائر NAND من $s$ بوابة على الأكثر (أو بما يكافئها، ببرامج NAND-CIRC من $s$ سطرًا على الأكثر).
والتعريف الرسمي هو كما يلي:

> ### {.definition title="صنف حجم الدوال" #sizedef}
لكل الأعداد الطبيعية $n,m,s$، لتُدلّ $SIZE_{n,m}(s)$ على مجموعة كل الدوال $f:\{0,1\}^n \rightarrow \{0,1\}^m$ بحيث توجد دائرة NAND من $s$ بوابة على الأكثر تحسب $f$.
ونرمز بـ $SIZE_n(s)$ إلى المجموعة $SIZE_{n,1}(s)$.
ولكل عدد صحيح $s \geq 1$، نضع $SIZE(s) = \cup_{n,m} SIZE_{n,m}(s)$ لتكون مجموعة كل الدوال $f$ التي توجد دائرة NAND من $s$ بوابة على الأكثر تحسب $f$.


يصوّر [funcvscircfig](#funcvscircfig){.ref} المجموعة $SIZE_{n,1}(s)$.
لاحظ أنّ $SIZE_{n,m}(s)$ مجموعة _دوال_ لا مجموعة _برامج!_ فالسؤال عمّا إذا كان برنامج أو دائرة عضوًا في $SIZE_{n,m}(s)$ هو _خطأ في التصنيف_ (_category error_) بالمعنى المذكور في [cucumberfig](#cucumberfig){.ref}.
وكما ناقشنا في [specvsimplrem](#specvsimplrem){.ref} (و[secimplvsspec](#secimplvsspec){.ref})، فإنّ التمييز بين _البرامج_ و_الدوال_ بالغ الأهمية.
وينبغي أن تتذكّر دائمًا أنّ البرنامج _يحسب_ الدالة، لكنه ليس _مساويًا_ لها.
وبالذات، كما رأينا، قد يوجد أكثر من برنامج واحد يحسب الدالة نفسها.



![هناك $2^{2^n}$ دالة تُسقط $\{0,1\}^n$ على $\{0,1\}$، وعددٌ لا نهائي من الدوائر ذات $n$ بتًّا مُدخلًا وبتّ خرج واحد. كل دائرة تحسب دالة واحدة، لكن كل دالة يمكن حسابها بدوائر عديدة. نقول إنّ $f \in SIZE_{n,1}(s)$ إذا كانت أصغر دائرة تحسب $f$ لها $s$ بوابة أو أقل. مثلًا $XOR_n \in SIZE_{n,1}(4n)$. وتُظهر [NAND-univ-thm](#NAND-univ-thm){.ref} أنّ _كل_ دالة $g$ قابلة للحساب بدائرة ما من $c\cdot 2^n/n$ بوابة على الأكثر، ومن ثمّ فإنّ $SIZE_{n,1}(c\cdot 2^n/n)$ يقابل مجموعة _كل_ الدوال من $\{0,1\}^n$ إلى $\{0,1\}$.](/images/introtcs/original-funcvscircs.webp){#funcvscircfig .class  }


ولأَنّنا عرّفنا $SIZE_n(s)$ بالنسبة إلى بوابات NAND، فسنحصل على الصنف نفسه جوهريًا لو عرّفناه بالنسبة إلى بوابات AND/OR/NOT:

> ### {.lemma #nandaonsizelem}
لتُدلّ $SIZE^{AON}_{n,m}(s)$ على مجموعة كل الدوال $f:\{0,1\}^n \rightarrow \{0,1\}^m$ التي يمكن حسابها بدائرة منطقية AND/OR/NOT من $s$ بوابة على الأكثر.
عندئذٍ،
$$
SIZE_{n,m}(s/2) \subseteq SIZE^{AON}_{n,m}(s) \subseteq SIZE_{n,m}(3s)
$$

::: {.proof data-ref="nandaonsizelem"}
إذا كانت $f$ قابلة للحساب بدائرة NAND من $s/2$ بوابة على الأكثر، فإنّه باستبدال كل NAND ببوابتَي NOT وAND يمكننا الحصول على دائرة منطقية AND/OR/NOT من $s$ بوابة على الأكثر تحسب $f$.
ومن جهة أخرى، إذا كانت $f$ قابلة للحساب بدائرة منطقية AND/OR/NOT من $s$ بوابة على الأكثر، فإنّها بموجب [NANDuniversamthm](#NANDuniversamthm){.ref} قابلة للحساب بدائرة NAND من $3s$ بوابة على الأكثر.
:::




![/images/introtcs/lec_03a_computing_every_function-6.webp](/images/introtcs/original-cucumber.webp){#cucumberfig .margin  }


يمكن صياغة النتائج التي رأيناها في هذا الفصل على صورة أنّ $ADD_n \in SIZE_{2n,n+1}(100 n)$
و$MULT_n \in SIZE_{2n,2n}(10000 n^{\log_2 3})$.
وتُظهر [NAND-univ-thm](#NAND-univ-thm){.ref} أنّه لبعض الثابت $c$، تكون $SIZE_{n,m}(c m 2^n)$ مساوية لمجموعة كل الدوال من $\{0,1\}^n$ إلى $\{0,1\}^m$.




:::  {.remark title="الدوال المتناهية في مقابل اللانهائية" #infinitefunc}
على خلاف لغات البرمجة مثل _Python_ أو _C_ أو _JavaScript_، فإن لغتَي البرمجة NAND-CIRC وAON-CIRC لا تملكان _مصفوفات_ (_arrays_).
ولبرنامج NAND-CIRC $P$ عددٌ ثابت $n$ من مُدخلات وعددٌ ثابت $m$ من متغيّرات مُخرج. ولذلك، مثلًا، لا يوجد برنامج NAND-CIRC واحد يستطيع حساب دالة الزيادة $INC:\{0,1\}^* \rightarrow \{0,1\}^*$ التي تُسقط نصًّا $x$ (الذي نحدّده بعددٍ عبر التمثيل الثنائي) على النص الذي يمثّل $x+1$. بل إنّ لكل $n>0$ يوجد برنامج NAND-CIRC $P_n$ يحسب التقييد $INC_n$ للدالة $INC$ على المُداخل من الطول $n$. وبما أنّه يمكن إظهار أنّه لكل $n>0$ يوجد مثل هذا البرنامج $P_n$ بطول $10n$ على الأكثر، فإنّ $INC_n \in SIZE_{n,n+1}(10n)$ لكل $n>0$.

أمّا في الوقت الحالي فسيتركّز اهتمامنا على الدوال _المتناهية_، لكنّنا سنناقش لاحقًا في [nonuniformcompsec](#nonuniformcompsec){.ref} كيفية توسيع تعريف تعقيد الحجم على الدوال ذات أطوال المُداخل غير المحدودة.
:::


::: {.solvedexercise title="انغلاق $SIZE$ تحت التكامل." #sizeclosundercomp}
في هذا التمرين نُثبت خاصيةَ انغلاق (closure property) معيّنة للصنف $SIZE_n(s)$.
أي أنّنا نُبيّن أنّه إذا كانت $f$ في هذا الصنف فإنّ تكاملها — أي الدالة $g(x)=1-f(x)$ — يكون كذلك فيه (حتى حدٍّ جُمعِي صغير).

أثبِت أنّه يوجد ثابت $c$ بحيث لكل $f:\{0,1\}^n \rightarrow \{0,1\}$ و$s\in \N$، إذا كان $f \in SIZE_n(s)$ فإنّ $1-f \in SIZE_n(s+c)$.
:::

::: {.solution data-ref="sizeclosundercomp"}
إذا كان $f\in SIZE_n(s)$ فإنّ هناك برنامج NAND-CIRC $P$ من $s$ سطرًا يحسب $f$.
يمكننا إعادة تسمية المتغيّر `Y[0]` في $P$ إلى متغيّر اسمه `temp` وإضافة السطر

```python
Y[0] = NAND(temp,temp)
```

في نهايته تمامًا للحصول على برنامج $P'$ يحسب $1-f$.
:::



> ### { .recap }
* يمكننا تعريف فكرة حساب دالة عبر «لغة برمجة» مبسّطة، بحيث إنّ حساب الدالة $F$ في $T$ خطوة يقابل وجود برنامج NAND-CIRC من $T$ سطرًا يحسب $F$.
* ولأَنّ لغة البرمجة NAND-CIRC لا تملك سوى عملية واحدة، فإنّ العمليات الأخرى مثل الدوال والتنفيذ الشرطي يمكن تنفيذها باستعمالها.
* كل دالة $f:\{0,1\}^n \rightarrow \{0,1\}^m$ يمكن حسابها بدائرة من $O(m 2^n)$ بوابة على الأكثر (وفي الحقيقة من $O(m 2^n/n)$ بوابة على الأكثر).
* أحيانًا (وربما دائمًا؟) يمكننا ترجمة خوارزمية _كفؤة_ لحساب $f$ إلى دائرة تحسب $f$ بعدد بوابات يقارن عدد خطوات هذه الخوارزمية.



## Exercises (تمارين)



::: {.exercise title="الاقتران" #embedtuples-ex}
يطلب منك هذا التمرين إعطاء خريطة (map) واحد-إلى-واحد (one-to-one) من $\N^2$ إلى $\N$. ويمكن أن يكون ذلك مفيدًا لتنفيذ المصفوفات ثنائية الأبعاد بوصفها «سكرًا نحويًا» في لغات البرمجة التي لا تملك إلّا مصفوفات أحادية البعد.

1. أثبِت أنّ الخريطة $F(x,y)=2^x3^y$ هي خريطة واحد-إلى-واحد من $\N^2$ إلى $\N$.

2. بيّن أنّه توجد خريطة واحد-إلى-واحد $F:\N^2 \rightarrow \N$ بحيث لكل $x,y$، لدينا $F(x,y) \leq 100\cdot \max\{x,y\}^2+100$.

3. لكل $k$، بيّن أنّه توجد خريطة واحد-إلى-واحد $F:\N^k \rightarrow \N$ بحيث لكل $x_0,\ldots,x_{k-1} \in \N$، لدينا $F(x_0,\ldots,x_{k-1}) \leq 100 \cdot (x_0+x_1+\ldots+x_{k-1}+100k)^k$.
:::

::: {.exercise title="حساب MUX" #mux-ex}
أثبِت أنّ برنامج NAND-CIRC أدناه يحسب الدالة $MUX$ (أي $LOOKUP_1$)، حيث تساوي $MUX(a,b,c)$ القيمة $a$ إذا كان $c=0$ والقيمة $b$ إذا كان $c=1$:

```python
t = NAND(X[2],X[2])
u = NAND(X[0],t)
v = NAND(X[1],X[2])
Y[0] = NAND(u,v)
```
:::


::: {.exercise title="على الأقل اثنين / الأغلبية" #atleasttwo-ex}
اكتب برنامج NAND-CIRC من 6 أسطر على الأكثر يحسب الدالة $MAJ:\{0,1\}^3 \rightarrow \{0,1\}$
حيث $MAJ(a,b,c) = 1$ إذا ونحو فقط إذا كان $a+b+c \geq 2$.
:::

::: {.exercise title="الجمل الشرطية" #conditionalsugarthmex}
في هذا التمرين سنستكشف [conditionalsugarthm](#conditionalsugarthm){.ref}: تحويل برامج NAND-CIRC-IF التي تستعمل شيفرة مثل `if .. then .. else ..` إلى برامج NAND-CIRC معيارية.

1. قدّم «برهانًا بالشيفرة» لـ [conditionalsugarthm](#conditionalsugarthm){.ref}: برنامجًا بلغة برمجة من اختيارك يحوّل برنامج NAND-CIRC-IF من الشكل $P$ إلى برنامج NAND-CIRC «خالٍ من السكر» $P'$ يحسب الدالة نفسها. انظر الحاشية للتلميح.^[يمكنك البدء بتحويل $P$ إلى برنامج NAND-CIRC-PROC يستعمل عبارات الإجراءات، ثمّ استعمال شيفرة [desugarcode](#desugarcode){.ref} لتحويل الأخير إلى برنامج NAND-CIRC «خالٍ من السكر».]

2. أثبِت العبارة التالية، وهي جوهر [conditionalsugarthm](#conditionalsugarthm){.ref}: افترض أنّه يوجد برنامج NAND-CIRC من $s$ سطرًا يحسب $f:\{0,1\}^n \rightarrow \{0,1\}$، وبرنامج NAND-CIRC من $s'$ سطرًا يحسب $g:\{0,1\}^n \rightarrow \{0,1\}$.
أثبِت أنّه يوجد برنامج NAND-CIRC من $s+s'+10$ أسطر على الأكثر يحسب الدالة $h:\{0,1\}^{n+1} \rightarrow \{0,1\}$ حيث $h(x_0,\ldots,x_{n-1},x_n)$ تساوي $f(x_0,\ldots,x_{n-1})$ إذا كان $x_n=0$ وتساوي $g(x_0,\ldots,x_{n-1})$ في غير ذلك. (جميع البرامج في هذا البند هي برامج NAND-CIRC معيارية «خالية من السكر».)
:::



::: {.exercise title="نصف الجامع والجامع الكامل" #halffulladderex}
1. _نصف الجامع_ (_half adder_) هو الدالة $HA:\{0,1\}^2 :\rightarrow \{0,1\}^2$ التي تقابل إضافة بتّين ثنائيين. أي أنّه لكل $a,b \in \{0,1\}$، لدينا $HA(a,b)= (e,f)$ حيث $2e+f = a+b$. أثبِت أنّه توجد دائرة NAND من خمس بوابات NAND على الأكثر تحسب $HA$.

2. _الجامع الكامل_ (_full adder_) هو الدالة $FA:\{0,1\}^3 \rightarrow \{0,1\}^{2}$ التي تأخذ بتّين وبتّ «احتفاظ» (_carry_) وتُخرج مجموعها. أي أنّه لكل $a,b,c \in \{0,1\}$، لدينا $FA(a,b,c) = (e,f)$ بحيث $2e+f = a+b+c$. أثبِت أنّه توجد دائرة NAND من تسع بوابات NAND على الأكثر تحسب $FA$.

3. أثبِت أنّه إذا كانت هناك دائرة NAND من $c$ بوابة تحسب $FA$، فإنّ هناك دائرة من $cn$ بوابة تحسب $ADD_n$، حيث (كما في [addition-thm](#addition-thm){.ref}) $ADD_n:\{0,1\}^{2n} \rightarrow \{0,1\}^{n+1}$ هي الدالة التي تُخرج مجموع عددين مُدخلين من $n$ بت. انظر الحاشية للتلميح.^[استعمل «سلسلة» (_cascade_) من إضافة البتات واحدًا تلو الآخر، بدءًا من الرقم الأقل قيمة، تمامًا كما في خوارزمية المدرسة الابتدائية.]

4. بيّن أنّه لكل $n$ يوجد برنامج NAND-CIRC يحسب $ADD_n$ بـ $9n$ سطرًا على الأكثر.
:::


> ### {.exercise title="الجمع" #addition-ex}
اكتب برنامجًا بلغتك البرمجية المفضّلة، يُدخل إليه عدد صحيح $n$ ويُخرج برنامج NAND-CIRC يحسب $ADD_n$. هل تستطيع أن تضمن أنّ البرنامج الذي يُخرجه لـ $ADD_n$ يكون في أقلّ من $10n$ سطرًا؟

> ### {.exercise title="الضرب" #multiplication-ex}
اكتب برنامجًا بلغتك البرمجية المفضّلة، يُدخل إليه عدد صحيح $n$ ويُخرج برنامج NAND-CIRC يحسب $MULT_n$. هل تستطيع أن تضمن أنّ البرنامج الذي يُخرجه لـ $MULT_n$ يكون في أقلّ من $1000\cdot n^2$ سطرًا؟

> ### {.exercise title="ضرب كفؤ (تحدٍّ)" #eff-multiplication-ex}
اكتب برنامجًا بلغتك البرمجية المفضّلة، يُدخل إليه عدد صحيح $n$ ويُخرج برنامج NAND-CIRC يحسب $MULT_n$ ولا يتجاوز $10000 n^{1.9}$ سطرًا.^[__تلميح:__ استعمل خوارزمية كارا تسوبا (Karatsuba).] ما أصغر عدد أسطر تستطيع استعماله لضرب عددين من 2048 بت؟


::: {.exercise title="دوال متعدّدة البتات" #mult-bit-ex}
في متن الكتاب، لم تُثبَت [NAND-univ-thm](#NAND-univ-thm){.ref} إلّا للحالة $m=1$.
وفي هذا التمرين ستوسّع البرهان لكل $m$.

أثبِت أنّ

1. إذا كان هناك برنامج NAND-CIRC من $s$ سطرًا يحسب $f:\{0,1\}^n \rightarrow \{0,1\}$ وبرنامج NAND-CIRC من $s'$ سطرًا يحسب $f':\{0,1\}^n \rightarrow \{0,1\}$، فإنّ هناك برنامجًا من $s+s'$ سطرًا يحسب الدالة $g:\{0,1\}^n \rightarrow \{0,1\}^2$ بحيث $g(x)=(f(x),f'(x))$.

2. لكل دالة $f:\{0,1\}^n \rightarrow \{0,1\}^m$، يوجد برنامج NAND-CIRC من $10m\cdot 2^n$ سطرًا على الأكثر يحسب $f$. (يمكنك استعمال حالة $m=1$ من [NAND-univ-thm](#NAND-univ-thm){.ref}، وكذلك البند 1.)
:::


::: {.exercise title="التبسيط باستعمال السكر النحوي" #usesugarex}
لتكن $P$ برنامج NAND-CIRC التالي:

```python
Temp[0] = NAND(X[0],X[0])
Temp[1] = NAND(X[1],X[1])
Temp[2] = NAND(Temp[0],Temp[1])
Temp[3] = NAND(X[2],X[2])
Temp[4] = NAND(X[3],X[3])
Temp[5] = NAND(Temp[3],Temp[4])
Temp[6] = NAND(Temp[2],Temp[2])
Temp[7] = NAND(Temp[5],Temp[5])
Y[0] = NAND(Temp[6],Temp[7])
```

1. اكتب برنامجًا $P'$ من ثلاثة أسطر شيفرة على الأكثر يستعمل كلًّا من `NAND` والسكر النحوي `OR`، ويحسب الدالة نفسها التي يحسبها $P$.

2. ارسم دائرة تحسب الدالة نفسها التي يحسبها $P$ وتستعمل بوابات $AND$ و$NOT$ فقط.
:::



في التمارين التالية يُطلب منك مقارنة _القدرة_ (_power_) لثنائيات من لغات البرمجة.
وبـ«مقارنة القدرة» لغتَي برمجة $X$ و$Y$ فإننا نعني تحديد العلاقة بين مجموعة الدوال القابلة للحساب ببرامج مكتوبة بـ $X$ وببرامج مكتوبة بـ $Y$ على الترتيب. أي أنّ للإجابة عن مثل هذا السؤال عليك أن تفعل ما يلي معًا:

1. إمّا أن تُثبت أنّ لكل برنامج $P$ في $X$ يوجد برنامج $P'$ في $Y$ يحسب الدالة نفسها التي يحسبها $P$، _أو_ أن تعطي مثالًا لدالة قابلة للحساب ببرنامج في $X$ وغير قابلة للحساب ببرنامج في $Y$.

_و_

2. إمّا أن تُثبت أنّ لكل برنامج $P$ في $Y$ يوجد برنامج $P'$ في $X$ يحسب الدالة نفسها التي يحسبها $P$، _أو_ أن تعطي مثالًا لدالة قابلة للحساب ببرنامج في $Y$ وغير قابلة للحساب ببرنامج في $X$.

وعندما تعطي مثالًا كما سبق لدالة قابلة للحساب في لغة برمجة واحدة وغير قابلة للحساب في الأخرى، فعليك أن _تُثبت_ أنّ الدالة التي أظهرتها هي _(1)_ قابلة للحساب في لغة البرمجة الأولى و_(2)_ _غير قابلة للحساب_ في لغة البرمجة الثانية.

::: {.exercise title="قارن IF وNAND" #compareif}
لتكن IF-CIRC هي لغة البرمجة التي نملك فيها العمليات التالية `foo = 0` و`foo = 1` و`foo = IF(cond,yes,no)` (أي أنّنا نستطيع استعمال الثابتين $0$ و$1$، والدالة $IF:\{0,1\}^3 \rightarrow \{0,1\}$ بحيث تساوي $IF(a,b,c)$ القيمة $b$ إذا كان $a=1$ والقيمة $c$ إذا كان $a=0$). قارن بين قدرة لغة البرمجة NAND-CIRC ولغة البرمجة IF-CIRC.
:::

::: {.exercise title="قارن XOR وNAND" #comparexor}
لتكن XOR-CIRC هي لغة البرمجة التي نملك فيها العمليات التالية `foo = XOR(bar,blah)` و`foo = 1` و`bar = 0` (أي أنّنا نستطيع استعمال الثابتين $0$ و$1$ والدالة $XOR$ التي تُسقط $a,b \in \{0,1\}^2$ على $a+b \mod 2$). قارن بين قدرة لغة البرمجة NAND-CIRC ولغة البرمجة XOR-CIRC. انظر الحاشية للتلميح.^[يمكنك استعمال الحقيقة $(a+b)+c \mod 2 = a+b+c \mod 2$. وبخاصة فهي تعني أنّه إذا كانت لديك السطران `d = XOR(a,b)` و`e = XOR(d,c)` فإنّ `e` يأخذ مجموع المتغيّرات `a` و`b` و`c` على مقياس $2$.]
:::

::: {.exercise title="دوائر للأغلبية" #majasymp}
أثبِت أنّه يوجد ثابت ما $c$ بحيث لكل $n>1$، لدينا $MAJ_n \in SIZE_n(cn)$، حيث $MAJ_n:\{0,1\}^n \rightarrow \{0,1\}$ هي دالة الأغلبية على $n$ بتًّا مُدخلًا. أي أنّ $MAJ_n(x)=1$ إذا ونحو فقط إذا كان $\sum_{i=0}^{n-1}x_i > n/2$. انظر الحاشية للتلميح.^[أحد الطرق لحلّ هذا هو استعمال التكرارية وما يُعرف بـ[مبرهنة المُعلِّم](https://en.wikipedia.org/wiki/Master%5Ftheorem%5F(analysis%5Fof%5Falgorithms)) (_Master Theorem_).]
:::


::: {.exercise title="دوائر للعتبة" #thresholdcirc}
أثبِت أنّه يوجد ثابت ما $c$ بحيث لكل $n>1$، ولكل أعداد صحيحة $a_0,\ldots,a_{n-1},b \in \{-2^n,-2^n+1,\ldots,-1,0,+1,\ldots,2^n\}$، توجد دائرة NAND من $n^c$ بوابة على الأكثر تحسب دالةَ العتبة (_threshold function_) $f_{a_0,\ldots,a_{n-1},b}:\{0,1\}^n \rightarrow \{0,1\}$ التي على مُدخل $x\in \{0,1\}^n$ تُخرج $1$ إذا ونحو فقط إذا كان $\sum_{i=0}^{n-1} a_i x_i > b$.
:::



## Bibliographical notes { #computeeveryfunctionbibnotes } (ملاحظات ببليوغرافية { #computeeveryfunctionbibnotes  })


انظر كتابَي Jukna وWegener [@Jukna12, @wegener1987complexity] لمناقشة أوسع بكثير للدوائر.
أثبت Shannon أنّ كل دالة منطقية يمكن حسابها بدائرة أُسّية الحجم [@Shannon1938]. والحدّ المحسّن $c \cdot 2^n/n$ (مع القيمة المثلى لـ $c$ بالنسبة لقواعد كثيرة) هو من وضع Lupanov [@Lupanov1958]. وعرضٌ له في حالة NAND (حيث $c=1$) موجود في الفصل 4 من كتابه [@lupanov1984].
(شكرًا لـ Sasha Golovnev على البحث عن هذا المرجع!)

يُعرف مفهوم «السكر النحوي» أيضًا بـ«الماكرو» (_macros_) أو بـ«البرمجة فوق البرمجية» (_meta-programming_)، وأحيانًا ما يُنفَّذ عبر معالِج أولي (preprocessor) أو لغة ماكرو داخل لغة برمجة أو محرّر نصوص. ومن الأمثلة الحديثة محوِّل صياغة JavaScript المعروف بـ[Babel](https://babeljs.io/)، الذي يحوّل برامج JavaScript المكتوبة بأحدث الميزات إلى صيغةٍ تقبلها المتصفّحات الأقدم. بل إنّ له بنية [إضافات](https://babeljs.io/docs/plugins/) (_plug-ins_) تتيح للمستخدمين أن يضيفوا سكّرهم النحوي الخاص إلى اللغة.
