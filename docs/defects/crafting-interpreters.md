# Defects found while doing the terminology pass: crafting-interpreters

The terminology pass is a labelling pass, so nothing here was fixed inside it.
Each row is a page, the text as it stands, and the correction I would make.
A separate cleanup pass can apply them in one go.

| Page | As it stands | Suggested | Note |
| --- | --- | --- | --- |
| `introduction` | ولكي أزجم تطبيقين كاملين في كتابٍ واحد | ولكي أُزحم ... | verb looks like a typo for أُزحم (cram) |
| `introduction` | عليك أن تتقنى التعاود | عليك أن تتقن التعاود | verb form |
| `introduction` | وإن لم تكن متمرّساً في Java إلى حدٍّ كافٍ، فلا تذهب. | ... فلا تفزع. | the source says "don't freak out"; تذهب changes the meaning |
| `introduction` | فبإمكانك أن تتدبّر أمراك | فبإمكانك أن تتدبّر أمرك | possessive suffix |
| `introduction` | فأنت تنزلق بموياصفة اللّغة تحت بابهم | بمواصفة اللّغة | duplicated letters |
| `introduction` | يمكنك تشغيله والعب به | يمكنك تشغيله واللعب به | coordination of two masdars |
| `types-of-values` | وعلىنا علينا أن نقرّر | علينا أن نقرّر | word duplicated |
| `types-of-values` | فيمكننالفّ النتيجة | فيمكننا لفّ النتيجة | two words run together |
| `a-map-of-the-territory` | ولبهذه الأشجار عدّة أسماء | ولهذه الأشجار عدّة أسماء | stray ب |
| `a-map-of-the-territory` | ففي ذلك الحين كانت الذاكرة بكلّ غالٍ | كانت الذاكرة باهظة | بكلّ غالٍ is not idiomatic |
| `a-map-of-the-territory` | بينما "خضراوت" مصطلح طبخيّ | بينما "خضراوات" مصطلح طبخيّ | spelling, occurs twice on the page |
| `the-lox-language` | the "لا أطيق الانتظار لأحدّد الموضع الصحيح ... لكلّ بايت من الذاكرة أُخصّصه اليوم!" sentence is printed twice in a row | keep one copy | duplicated paragraph from the import |
| `the-lox-language` | وتنقيح أخطاء جامع نفايات قد يتركك ت يرى في أحلامك مطبوعاتٍ سداسية. لكنّ تذكّر أنّ هذا الكتاب في كون Lox الصغير هذا، الذرّات التي يتكوّن منها كلّ المادة هي بكتابة جامع نفايات خاصّنا. | وتنقيح أخطاء جامع نفايات قد يتركك ترى مطبوعاتٍ سداسية في أحلامك. لكن تذكّر أنّ هذا الكتاب يكتب جامع نفاياته الخاصّ. | two sentences merged and broken mid-word; the same clause reappears under أنواع البيانات |
| `the-lox-language` | في كون Lox الصغير هذا، الذرّات التي يتكوّن منها كلّ المادّة هي / الذرّات التي يتكوّن منها كلّ المادة هي | keep the clause once, in أنواع البيانات only | the clause appears in two paragraphs |
| `the-lox-language` | إلىها لاحقاً)، فلنرتقِ مستوى. | سنعود إلى ذلك لاحقاً، فلنرتقِ المستوى. | garbled sentence |
| `the-lox-language` | أنا معاذ ضد التحويلات الضمنية في الغالب. | أنا معارضٌ للتحويلات الضمنية في الغالب. | معاذ is a name, not a word here |
| `the-lox-language` | لم ترقَ إلى مستوىضجيجها | لم ترقَ إلى مستوى ضجيجها | missing space |
| `the-lox-language` | بعد أننفدت لغةً موجّهةٌ نحو الأشياء مثل Java تذاكرها | بعد أن نفدت موجةُ اللّغات الموجّهة نحو الأشياء | missing space, and the clause does not parse |
| `the-lox-language` | فيختفي تلك المشكلة | فتختفي تلك المشكلة | agreement |
| `the-lox-language` | معاملٌ **محدَّد** (infix) و**سابق** (prefix) | معاملٌ وسطيّ (infix) | محدد renders "definite", not infix; also fixed in the terminology pass as infix |
| `scanning` | ولهذا السبب، المصطلحان متكادفان عملياً. | ولهذا السبب، المصطلحان مترادفان عملياً. | not a word; the source says the two terms are used interchangeably |
| `scanning` | فسي يرى خطأً صغيراً فيصلحه | فسيرى خطأً صغيراً فيصلحه | verb form |
| `scanning` | ونمنح مستخدمينا تجربةً أفضل ... ونسح بقيةَها | ونمسح بقيةَها | missing م |
| `scanning` | الإدراج الفاصل المنقوطي التلقائي | الإدراج التلقائي للفاصلة المنقوطة | word order and agreement |
| `scanning` | والفواصل المنقوطة بالٍ عتيقةٌ مثل الكلمات المفتاحية | والفواصل المنقوطة باليةٌ عتيقةٌ | بالٍ is not a word |
| `scanning` | إلى مطالعةٍ تصميميةٍ هtjائلة | إلى مطالعةٍ تصميميةٍ هائلة | Latin letters inside the word |
| `scanning` | ولو جُمِع متتالٍ من المحارف غير الصالحة | ولو جُمِع تتالٍ من المحارف غير الصالحة | متتالٍ is not a word here |
| `scanning` | المبرمجون كائناتٍ مغراةٌ بالأناقة | المبرمجون كائناتٌ مغرمةٌ بالأناقة | case ending and adjective form |
| `scanning-on-demand` | أمّا Java فتتناها عنا ببساطة. | أمّا Java فتفعل ذلك عنّا ببساطة. | verb is garbled |
| `scanning-on-demand` | وكثيرٌ من شيفرة C، فإنّها تحتاج إلى جهدٍ أكبر ممّا يبدو | ومثل كثيرٍ من شيفرة C، فإنّها تحتاج إلى جهدٍ أكبر ممّا يبدو | the sentence starts mid-clause |
| `scanning-on-demand` | تخبرنا بعدد البتات التي نبعدها عن بداية الملفّ | تخبرنا بعدد البايتات التي نبعدها عن بداية الملفّ | ftell returns bytes, not bits |
| `scanning-on-demand` | ومنكباتٌ ذاكرةٍ كثيرة | وتسريباتُ ذاكرةٍ كثيرة | not a word |
| `scanning-on-demand` | وستتغيّر تلك التوقيع، لكنّها تُنشئنا على الطريق | وسيتغيّر ذلك التوقيع، لكنّه ينشئنا على الطريق | gender agreement |
| `scanning-on-demand` | كنا ن stuffingها كلّها في Map | كنّا نحشوها كلّها في Map | Latin word left in the Arabic |
| `scanning-on-demand` | **الآلة المحدّدة الحتمدية** | **الآلة المحدّدة الحتمية** | spelling; the terminology pass carries the corrected spelling in the gloss |
| `scanning-on-demand` | فإن وجدتناه، نستهلكه | فإن وجدناه، نستهلكه | verb form |
| `scanning-on-demand` | والشيفرة السابقة تتdeal مع كلّ محارف المسافات البيضاء | والشيفرة السابقة تتعامل مع كلّ محارف المسافات البيضاء | Latin word left in the Arabic |
| `scanning-on-demand` | يتجاوز المحرف الحالي بمحلرفٍ واحد | يتجاوز المحرف الحالي بمحرفٍ واحد | duplicated letter |
| `scanning-on-demand` | aside `railroad`: تُسمّى هذه النمط من المخطّطات ... أو / *لا* تحتوي على "banque" ... / وسبب التسمية الأخيرة | the aside is missing its first sentence and carries a stray fragment copied from the trie paragraph | text lost in the import |
| `scanning-on-demand` | aside `short`: ومن تحسيناتٍ أخرى **مخطّط السكك الحديدية** (railroad diagram) الأكثر طُرافة | remove the stray fragment; it belongs to the railroad aside | text lost in the import |
| `scanning-on-demand` | صنع تلك الـDFa العملاقة | صنع تلك الـDFA العملاقة | capitalisation |
| `representing-code` | تحتاج إلى معرفة القيم العددية لشجاناتها الفرعية | تحتاج إلى معرفة القيم العددية لأشجانها الفرعية | not a word |
| `representing-code` | بسهولة كبيرة.Sight وبالنظر إلى شجرة | بسهولة كبيرة. وبالنظر إلى شجرة | stray Latin word in the sentence |
| `representing-code` | جُوِّع كلّ رمزٍ لا ختامي في النصّ حتى لم يبقَ فيه إلّا رموز ختامية | جُرِّد كلّ رمزٍ لا ختامي في النصّ حتى لم يبقَ فيه إلّا رموز ختامية | the source says every nonterminal has been expanded |
| `representing-code` | وأدخالُ أن تستدعي قاعدةٌ نفسها | وإدخالُ أن تستدعي قاعدةٌ نفسها | spelling |
| `representing-code` | لاحقة `+` مشابئة | لاحقة `+` مشابهة | spelling |
| `representing-code` | له <span name="purity">نقاوة</span>quite آسِرة | له نقاوةٌ آسِرة | stray Latin word |
| `representing-code` | فلن worrying إلاّ عن حفنةٍ صغيرة من التعبيرات | فلن نقلق إلاّ عن حفنةٍ صغيرة من التعبيرات | stray Latin word |
| `representing-code` | فإنّنا نُضع `CAPITALIZE` على الرموز الختامية | فإنّنا نضع `CAPITALIZE` على الرموز الختامية | spelling |
| `representing-code` | حشمتُ أوصاف أنواع التعبيرات في نصوص | حشرتُ أوصاف أنواع التعبيرات في نصوص | not a word |
| `representing-code` | كان ملائماً للتوجيه نحو الأشياء ب admirable شكل | كان ملائماً للتوجيه نحو الأشياء على نحوٍ بديع | stray Latin word |
| `representing-code` | لكنّني لا أقول إنّها جيّدةٌ في ذلك على وجهٍ particular | لكنّني لا أقول إنّها جيّدةٌ في ذلك على وجهٍ خاصّ | stray Latin word |
| `representing-code` | يمكننا إضافة طريقةٍ مجرّبة `interpret()` | يمكننا إضافة طريقةٍ مجرّدة `interpret()` | spelling; the terminology pass carries the corrected spelling in the gloss |
| `representing-code` | يطبّقها كلّ صنفٍ فرعي afterwards لفهم نفسه | يطبّقها كلّ صنفٍ فرعي ليفهم نفسه | stray Latin word |
| `representing-code` | واللّغة تجعل / واللّغة تجعل من السهل تحديدها معاً | واللّغة تجعل من السهل تحديدها معاً | phrase duplicated |
| `representing-code` | هناك نمط تصميم يمكننا تسخيرمه | هناك نمط تصميم يمكننا تسخيره | spelling |
| `representing-code` | متجاورَين في comfort داخل صنفٍ واحد | متجاورَين داخل صنفٍ واحد | stray Latin word |
| `representing-code` | نريد بعض الشيفرة التي-given شجرة صياغة تُنتج تمثيلاً نصّياً | نريد بعض الشيفرة التي، مُعطاةً شجرةَ صياغة، تُنتج تمثيلاً نصّياً | stray Latin word |
| `representing-code` | أو إن لم تَرِب الحفاظ على AstPrinter | أو إن لم ترغب في الحفاظ على AstPrinter | not a word |
| `representing-code` | عرّف صنف زائر لأصناف شجرة الصياغة لدينا يأخذ تعبيراً، ويحوّله (printed twice in a row) | keep one copy | duplicated paragraph at the end of the challenges |
| `resolving-and-binding` | يبدو أنّ هذا قد يُهدر memórORY والوقت | يبدو أنّ هذا قد يُهدر الذاكرة والوقت | stray Latin word |
| `resolving-and-binding` | ولا أريد أن أُطرح away كومةً من الشيفرة | ولا أريد أن أطرح كومةً من الشيفرة | stray Latin word |
| `resolving-and-binding` | فالجواب الواضح هو في المحلّل النحوي.(ISPR) ذلك هو موطنه | فالجواب الواضح هو في المحلّل النحوي. ذلك هو موطنه | stray token |
| `resolving-and-binding` | نبدأ بال-simple منها | نبدأ بالبسيط منها | stray Latin word |
| `resolving-and-binding` | يفشل وقت التصريف أو وقت التشغيل إذاذكر مُهيّئٌ المتغيّرَ | يفشل وقت التصريف أو وقت التشغيل إذا ذكر مُهيّئٌ المتغيّرَ | two words run together |
| `resolving-and-binding` | ولأنّ التحليل الساكن لا تحكّماً في التنفيذ ولا تحقّقاً شرطياً | ولأنّ التحليل الساكن لا يملك تحكّماً في التنفيذ ولا تحقّقاً شرطياً | verb missing |
| `resolving-and-binding` | وهناك أمورٌ paar تجري هنا | وهناك أمورٌ قليلة تجري هنا | stray Latin word |
| `resolving-and-binding` | لترى إن كان المتغيّر قداختبأ في مكانٍ ما | لترى إن كان المتغيّر قد اختبأ في مكانٍ ما | two words run together |
| `resolving-and-binding` | وإلّا فنسنّدي هذه الطريقة الجديدة | وإلّا فنسند إليه هذه الطريقة الجديدة | verb form |
| `resolving-and-binding` | ويمكننا توسيع الحالّ لكشف هذا ساكناً.-just كما نتتبّع النطاقات | ويمكننا توسيع الحالّ لكشف هذا ساكناً. وكما نتتبّع النطاقات | stray token |
| `resolving-and-binding` | سنست piggyback على JVM | سنستغلّ مكدّس JVM | Latin word left in the Arabic |
| `statements-and-state` | صحيح أنّ Python أزالة جملة `print` الخاصة بها | صحيح أنّ Python أزالت جملة `print` الخاصة بها | verb form |
| `statements-and-state` | ومدخلاً واحداً في REPL.|Program | ومدخلاً واحداً في REPL. برنامجٌ | stray token |
| `statements-and-state` | RIGHT الآن، لا تحتوي `statement` | الآن، لا تحتوي `statement` | stray token |
| `statements-and-state` | وبما يح-suitedŕian تماماً | وبما يتّفق تماماً | stray Latin letters |
| `statements-and-state` | وبما أنّنا نعمل مع القوائم الآن، نحتاج إلى إخبار Java بذلك | وبما أنّنا نعمل مع القوائم الآن، نحتاج إلى إخبار Java بذلك | — |
| `statements-and-state` | وتَعوّذ الشيفرة الجديدة على طريقة المساعدة | وتعوّل الشيفرة الجديدة على طريقة المساعدة | verb form |
| `statements-and-state` | بادئين بالصياغة.aumeOyAgent وتصريحات المتغيّرات جمل | بادئين بالصياغة. وتصريحات المتغيّرات جمل | stray token |
| `statements-and-state` | ● / الأقسام في جمل التحكّم في التنفيذ | الأقسام في جمل التحكّم في التنفيذ | stray bullet character |
| `statements-and-state` | ولت accommodate هذا التمييز | ولاستيعاب هذا التمييز | Latin word left in the Arabic |
| `statements-and-state` | وأخيراً، نضع فيراغاً على ذلك بالفاصلة المنقوطة | وأخيراً، نضع حدّاً على ذلك بالفاصلة المنقوطة | not a word |
| `statements-and-state` | د ذلك الخلل. لكنّ فعل ذلك يتفاعل بسوء مع الـREPL | ذلك الخلل. لكنّ فعل ذلك يتفاعل بسوء مع الـREPL | stray letter |
| `statements-and-state` | فلمهوسو Scheme probably أمضوا وقتاً أطول | فلمهوسي Scheme أمضوا وقتاً أطول | stray Latin word |
| `statements-and-state` | فمن Okay الإشارة إلى متغيّر قبل أن يُعرَّف | فلا بأس بالإشارة إلى متغيّر قبل أن يُعرَّف | stray Latin word |
| `statements-and-state` | لحدّث خطأ وقت التشغيل حدث | لحدث خطأ وقت التشغيل | stray letter |
| `statements-and-state` | والناقص في الأثر الأساس هو اصطلاحيةُ إسنادٍ صريحة | والناقص في الآليّة الأساس هو اصطلاحيةُ إسنادٍ صريحة | not a word |
| `statements-and-state` | RIGHT الآن، الهدف الصالح الوحيد هو تعبير متغيّر بسيط | الآن، الهدف الصالح الوحيد هو تعبير متغيّر بسيط | stray token |
| `statements-and-state` | وأسهل ما فيه تحليل تعبير متغيّر Incl. في `primary()` | وتحليل تعبير متغيّر أسهل. في `primary()` | stray Latin word |
| `statements-and-state` | ورأيي أنّ التصريح الضمني كان له معنى في سنينٍ مضت ... في سنينٍ / مضت ... وكانت / حدٍّ كبير | the closing paragraph repeats two fragments and loses a clause | text duplicated in the import |
| `control-flow` | فجاء رَسل — وهوح — بما يلي | فجاء رَسل -- وهو -- بما يلي | garbled word |
| `control-flow` | هذه زاوية
م fascinating في الرياضيات | هذه زاويةٌ ساحرة في الرياضيات | stray Latin word |
| `control-flow` | يمكنه حساب أي دالة قابلة للحساب | يمكنها حساب أي دالة قابلة للحساب | agreement |
| `control-flow` | للغلات المشتقّة من C | للغات المشتقّة من C | spelling |
| `control-flow` | تتلقّى قواعدنا اللغويةللجمل إنتاجاً جديداً | تتلقّى قواعدنا اللغوية للجمل إنتاجاً جديداً | two words run together |
| `control-flow` | أما لغات أخرى مثل Lua وبعض نسخ BASIC فستخدم كلمة مفتاحية | أما لغات أخرى مثل Lua وبعض نسخ BASIC فتستخدم كلمة مفتاحية | spelling |
| `control-flow` | فمهما كانت الحيلة التي يبتذرونها | فمهما كانت الحيلة التي يبتكرونها | not a word |
| `control-flow` | فبما أن `ifStatement()` يبحث ب المدرّية عن `else` قبل أن يُرجع، فإنّ innermost استدعاء | فبما أن `ifStatement()` يبحث عن `else` قبل أن يُرجع، فإنّ الاستدعاء الأعمق | stray Latin word and a broken phrase |
| `control-flow` | ثم تستدعي `logic_and` الدالة `equality` لمُعامليها، Returning إلى بقية قواعد التعبير | ثم تستدعي `logic_and` الدالة `equality` لمُعامليها، فتعود إلى بقية قواعد التعبير | stray Latin word |
| `control-flow` | فذلك concern دلالي | فذلك شأنٌ دلالي | Latin word left in the Arabic |
| `control-flow` | تكلّفتها باهظة | تكلفتها باهظة | verb form |
| `control-flow` | لا يوفّر لنا نزع السفر حقاً الكثير | لا يوفّر لنا نزع السكر حقاً الكثير | wrong word |
| `control-flow` | إنه مشبه ببند الشرط | إنه مشابه لبند الشرط | spelling |
| `control-flow` | أمحلوى فاخرة فاخرة حيث يمكن التعبير | أم حلوى فاخرة حيث يمكن التعبير | two words run together, word duplicated |
| `control-flow` | فإن الموقع على الطيف correlates مع العمر | فإن الموقع على الطيف يرتبط بالعمر | stray Latin word |
| `control-flow` | تلك الطبقات المتراكمة من الك frosting | تلك الطبقات المتراكمة من السكر | stray Latin word |
| `control-flow` | ولأنهناك ضغطاً دائماً ... ,it takes انضباط وتركيز | ولأنّ هناك ضغطاً دائماً ... يتطلّب الأمر انضباطاً وتركيزاً | words run together and a stray English fragment |
| `control-flow` | أن تختار مستوى الحلاوة المناسب للغةك | أن تختار مستوى الحلاوة المناسب للغة | stray letter |
| `functions` | مقارب مختلفة | مقاربات مختلفة | spelling, occurs twice |
| `functions` | الحدّ هو 25*4* وسيطاً | الحدّ هو 255 وسيطاً | broken number |
| `functions` | لكنها لا *tُلقي* الخطأ | لكنها لا *تُلقي* الخطأ | stray Latin letter |
| `functions` | ليس في هذه الواجهة الجديدة much much | ليس في هذه الواجهة الجديدة الكثير | stray English |
| `functions` | لقد نقلتُ بعض الأشياء أن تكون الشيفرة أنظف | لقد نقلتُ بعض الأشياء لتكون الشيفرة أنظف | verb form |
| `functions` | غير أن الدوال المُسمّاة هي الحالة الشائعة، ف went  وأعطيتُ Lox صياغة | غير أن الدوال المُسمّاة هي الحالة الشائعة، فأعطيتُ Lox صياغة | stray English |
| `functions` | وترفض صرّف الشيفرة إذا لم يطابق | وترفض تصريف الشيفرة إذا لم يطابق | spelling |
| `functions` | تحت قاعدة `statement` venerable | تحت قاعدة `statement` الموقّرة | stray Latin word |
| `functions` | الفجوة كبيرة بما يكفي We'll spend لقضاء معظم الفصل التالي | الفجوة كبيرة بما يكفي لقضاء معظم الفصل التالي | stray English |
| `functions` | أهملتُ نقطة مهمة واحدة: ما *ال أب* لتلك البيئة؟ | أهملتُ نقطة مهمة واحدة: ما *الأب* لتلك البيئة؟ | two words split |
| `functions` | لكل الجمل المحتِثة حتى نعود | لكل الجمل المحتواة حتى نعود | not a word |
| `functions` | أصوات بدائية وإيماءات أيدي خمشك | أصوات بدائية وإيماءات أيدي | stray word |
| `classes` | ويبونها | ويبنونها | verb form |
| `classes` | سناخذ بالخيار الثاني | سنأخذ بالخيار الثاني | spelling |
| `classes` | تذهب شيفرة التحليل الجديدة إلى دالة `call()` القائمة لديّ | تذهب شيفرة التحليل الجديدة إلى دالة `call()` القائمة لدينا | garbled word |
| `classes` | «الوصول إلى خاصية» عبارة مُرهِقة | «الوصول إلى خاصية» عبارة مُتعِبة | wrong word |
| `classes` | متبعةً للقواعد اللغوية، تذهب شيفرة التحليل | اتباعاً للقواعد اللغوية، تذهب شيفرة التحليل | verb form |
| `classes` | أما جزآ `.omelette` و`.filling` | أما جزءا `.omelette` و`.filling` | dual form |
| `classes` | فعن Ruby، تتبّعاً لـ Smalltalk | فعند Ruby، تتبّعاً لـ Smalltalk | wrong preposition |
| `classes` | [hidden classes]: http://richardartoul.github.io/jekyll/update/2015/04/26/hidden-/book/crafting-interpreters/classes/index | https://richardartoul.github.io/jekyll/update/2015/04/26/hidden-classes.html | the URL was overwritten with an internal link during the import |
| `global-variables` | `"التصاريح" (declarations)` | `"التصريحات" (declarations)` | the page uses التصاريح for statements two lines above, so declarations and statements carry the same Arabic word here |
| `global-variables` | `مُرسِل (receiver)` | `المستقبِل (receiver)` | مُرسِل means sender; the receiver is المستقبِل. Written correctly in the terms pass because a gloss has to name the term, and noted here rather than left silent |
