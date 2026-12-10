const s="crypto-101",a="key-exchange",n="تبادل المفاتيح",p="index",e="تبادل المفاتيح",t=[{depth:2,id:"تبادل-المفاتيح",text:"تبادل المفاتيح"}],m=`<h2 id="تبادل-المفاتيح">تبادل المفاتيح</h2>
<h4>الوصف</h4>
<p>تسعى بروتوكولات <code>تبادل المفاتيح</code> (key exchange) إلى حلّ مشكلة تبدو للوهلة الأولى
مستحيلة. فـAlice وBob، اللذان لم يلتقيا من قبل، عليهما الاتفاق على قيمة سرّية. أمّا
القناة التي يتواصلان عبرها فهي غير آمنة: فنحن نفترض أنّ كلّ ما يرسلانه عبر القناة
يجري تنصّت عليه.</p>
<p>وسنوضّح هنا بروتوكولًا من هذا النوع. سينتهي Alice وBob إلى توفير سرّ مشترك بينهما،
وهما يتواصلان عبر القناة غير الآمنة وحدها. وبرغم أنّ إيف تملك حرفيًّا كلّ
المعلومات التي يتبادلها Alice وBob، فإنّها لا تستطيع استعمال أيّ منها لتعرف السرّ
المشترك بينهما.</p>
<p>ويُسمَّى ذلك البروتوكول ديفي-هيلمان (Diffie-Hellman)، نسبةً إلى Whitfield Diffie
وMartin Hellman، الرائدين التشفيريَّين اللذين اكتشفاه. وقد اقترحا تسمية البروتوكول
بـ«تبادل مفاتيح ديفي-هيلمان-ميركل» (Diffie-Hellman-Merkle key exchange) تقديرًا لإسهامات Ralph Merkle.
ورغم أنّ إسهاماته تستحقّ التقدير فعلًا، فإنّ هذا المصطلح لم ينتشر كثيرًا.
وسنستعمل، لصالح القارئ، المصطلح الأكثر شيوعًا.</p>
<p>تعتمد التطبيقات العملية لبروتوكول ديفي-هيلمان على مسائل رياضية يُعتقد أنّ حلّها
في الاتجاه «الخاطئ» صعب إلى حدٍّ كبير، في حين أنّ حسابها في الاتجاه «الصحيح»
سهل. وليس من الضروري فهم التنفيذ الرياضي لفهم المبدأ الكامن وراء البروتوكول. كما
يجد كثيرون فهمه أسهل بكثير بعيدًا عن التعقيد الرياضي. لذا سنشرح ديفي-هيلمان أوّلًا
بشكل مجرّد، من دون أيّ تركيبات رياضية. وسننظر بعد ذلك في تطبيقين عمليّين.</p>
<h4>ديفي-هيلمان المجرّد</h4>
<p>لوصف ديفي-هيلمان، سنستعمل تشبيهًا قائمًا على مزج الألوان. يمكننا مزج الألوان وفق
القواعد التالية:</p>
<ul>
<li>من السهل جدًا أن تمزج لونين في لون ثالث.</li>
<li>مزج لونين أو أكثر بترتيب مختلف ينتج اللون نفسه.</li>
<li>مزج الألوان عملية <em>أحادية الاتجاه</em> (one-way). فمن المستحيل أن تحدّد ما إذا كان
لون معيّن قد مزج، فضلًا عن تحديد أيّ الألوان مزج. فحتى وإن كنت تعرف أنّه مزج،
بل وإن كنت تعرف بعض الألوان المستعملة في مزجه، فإنّك لا تدري ما كانت عليه
بقية الألوان.</li>
</ul>
<p>وسنبيّن أنّه بمثل دالة المزج هذه يمكننا إنتاج لون سرّ لا يعرفه إلّا Alice وBob.
وسنضطر لاحقًا مجرّدًا إلى وصف التنفيذ الملموس لهذه الدوالّ للحصول على نظام
<code>تبادل مفاتيح</code> (key exchange) ملموس.</p>
<p>ولتوضيح لماذا يبقى هذا آمنًا في مواجهة المستقِعين، سنمشي في عملية تبادل كاملة مع
إيف المستقِعة (eavesdropper) في الوسط. فإيف تصغي إلى جميع الرسائل المرسلة عبر
الشبكة. وسنتتبّع كلّ ما تعرفه وما تستطيع حسابه، وسننتهي إلى رؤية <em>سبب</em> عجز إيف
عن حساب السرّ المشترك بين Alice وBob.</p>
<p>لبدء البروتوكول، على Alice وBob أن يتّفقا على لون أساسي (base color). ويمكنهما
تبليغه عبر الشبكة: فلا بأس أن يعترض إيف الرسالة ويعرف ما هو ذلك اللون. وعادةً ما
يكون هذا اللون الأساسي جزءًا ثابتًا من البروتوكول؛ فلا يحتاج Alice وBob إلى
تبليغه. وبعد هذه الخطوة، تتوفّر لدى Alice وBob وإيف المعلومات نفسها: وهي اللون
الأساسي.</p>
<p><img src="/arabic-cs-library/images/crypto-101/key-exchange-fig-0-alice-bob-eve.svg" alt="اختيار كلّ من Alice وBob للونه العشوائيّ"></p>
<p>يختار كلٌّ من Alice وBob لونًا عشوائيًّا، ثمّ يمزجه مع اللون الأساسي.</p>
<p><img src="/arabic-cs-library/images/crypto-101/key-exchange-fig-1-alice-bob-secret.svg" alt="معرفة كلّ من Alice وBob للونه السرّي"></p>
<p>في نهاية هذه الخطوة، يعرف كلٌّ من Alice وBob لونَه السرّي الخاص به، والمزيج بين
اللون السرّي واللون الأساسي، واللون الأساسي نفسه. ويعرف الجميع، بما فيهم إيف،
اللون الأساسي.</p>
<p><img src="/arabic-cs-library/images/crypto-101/key-exchange-fig-2-alice-bob-eve-secret.svg" alt="إرسال الألوان المزجّجة عبر الشبكة"></p>
<p>ثمّ يرسل كلٌّ من Alice وBob ألوانَه المزججة عبر الشبكة. فترى إيف كلا اللونين
المزججين، لكنّها لا تستطيع أن تكتشف ما هو اللون <em>السرّي</em> لأيٍّ من Alice وBob.
وبرغم أنّها تعرف اللون الأساسي، فإنّها لا تستطيع «فكّ المزج» عن الألوان المرسلة
عبر الشبكة.
<img src="/arabic-cs-library/images/crypto-101/key-exchange-fig-3-mixed-secret.svg" alt="مزج الألوان المرسلة عبر الشبكة"></p>
<p>قد يبدو هذا عمليّة سهلة عند الاكتفاء بتقريبات بالأبيض والأسود لمزج الألوان،
لكنّ تذكّر أنّ هذا إمّا فشلٌ في الرسم التوضيحي: إذ كان افتراضنا أنّ هذه
العملية صعبة.
في نهاية هذه الخطوة، يعرف Alice وBob اللون الأساسي، وأسرارهما الخاصة، وألوانهما
المزججة الخاصة، وألوان كلٍّ منهما المزججة. أمّا إيف فتعرف اللون الأساسي وكلا
اللونين المزججين.</p>
<p><img src="/arabic-cs-library/images/crypto-101/key-exchange-fig-4-alice-bob-eve-mixed.svg" alt="استلام اللون المزجّج للآخر"></p>
<p>وبعد أن يستلم كلٌّ من Alice وBob اللون المزجج للآخر، يضيف إليه لونه السرّي الخاص.
وبما أنّ ترتيب المزج لا يهمّ، فسينتهي كلاهما إلى السرّ نفسه.</p>
<p><img src="/arabic-cs-library/images/crypto-101/key-exchange-fig-5-alice-bob-shared-mixed.svg" alt="السرّ المشترك النهائيّ بين Alice وBob"></p>
<p>لا تستطيع إيف إجراء ذلك الحساب. فبإمكانها أن تُتمّ الحساب بأحد اللونين السرّيَّين،
لأنّها تملك كلا اللونين المزججين، لكنّها لا تملك أيًّا من ذاك اللونين السرّيَّين.
ويمكنها أيضًا أن تحاول مزج اللونين المزججين، وفي ذلك يكون قد مزج لون Alice
السرّي ولون Bob السرّي معًا. لكنّ ذلك يجعل اللون الأساسي داخله مرّتين، فينتج لون
يختلف عن لون السرّ المشترك الذي حسبه Alice وBob، والذي لا يشمل اللون الأساسي إلّا
مرّة واحدة.</p>
<h4>ديفي-هيلمان مع اللوغاريتمات المتقطّعة</h4>
<p>يصف هذا القسم تطبيقًا عمليًّا لخوارزمية ديفي-هيلمان، قائمًا على مسألة اللوغاريتم
المتقطّع (discrete logarithm). وهو مقدَّم لتوفير بعض الخلفية الرياضية، ويتطلّب فهمه
إلمامًا بالحساب النمطي (modular arithmetic). فإن لم تكن ملمًّا بالحساب النمطي، فيمكنك
إمّا تخطّي هذا الفصل، أو قراءة :ref:<code>ملحق الخلفية الرياضية &lt;modular-arithmetic&gt;</code>
مقدّمًا.</p>
<p>قائم ديفي-هيلمان اللوغاريتمي على الفكرة بأنّ حساب <code>y</code> في المعادلة التالية سهل (على
الأقلّ بالنسبة إلى الحاسوب):</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>y</mi><mo>≡</mo><msup><mi>g</mi><mi>x</mi></msup><mspace></mspace><mspace width="1em"/><mo stretchy="false">(</mo><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow><mspace width="0.3333em"/><mi>p</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">
y \\equiv g^x \\pmod{p}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6582em;vertical-align:-0.1944em;"></span><span class="mord mathnormal" style="margin-right:0.0359em;">y</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≡</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9088em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7144em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">x</span></span></span></span></span></span></span></span><span class="mspace allowbreak"></span><span class="mspace" style="margin-right:1em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.3333em;"></span><span class="mord mathnormal">p</span><span class="mclose">)</span></span></span></span></span>
<p>غير أنّ حساب <code>x</code> انطلاقًا من <code>y</code> و<code>g</code> و<code>p</code> يُعتقد أنّه صعب إلى حدٍّ كبير. وتُسمَّى
هذه مسألة اللوغاريتم المتقطّع، لأنّ عملية مماثلة من دون الحساب النمطي تُسمَّى
لوغاريتمًا.</p>
<p>وهذا ليس إلّا تطبيقًا ملموسًا لعملية ديفي-هيلمان المجرّدة التي ناقشناها في وقت
سابق. فاللون الأساسي المشترك هو عدد أوّلي (prime) كبير <code>p</code>، الأساس هو <code>g</code>. أمّا
عملية «مزج الألوان» فهي المعادلة أعلاه، حيث <code>x</code> هي قيمة الدخل و<code>y</code> هي القيمة
المزججة الناتجة.</p>
<p>وعنما يختار Alice أو Bob أرقامهما العشوائية <code>r_A</code> و<code>r_B</code>، يمزجانها مع الأساس
لإنتاج الأرقام المزججة <code>m_A</code> و<code>m_B</code>:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>m</mi><mi>A</mi></msub><mo>≡</mo><msup><mi>g</mi><msub><mi>r</mi><mi>A</mi></msub></msup><mspace></mspace><mspace width="1em"/><mo stretchy="false">(</mo><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow><mspace width="0.3333em"/><mi>p</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">
m_A \\equiv g^{r_A} \\pmod{p}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6138em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">A</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≡</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9088em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7144em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3567em;margin-left:-0.0278em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mathnormal mtight">A</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.1433em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span><span class="mspace allowbreak"></span><span class="mspace" style="margin-right:1em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.3333em;"></span><span class="mord mathnormal">p</span><span class="mclose">)</span></span></span></span></span>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>m</mi><mi>B</mi></msub><mo>≡</mo><msup><mi>g</mi><msub><mi>r</mi><mi>B</mi></msub></msup><mspace></mspace><mspace width="1em"/><mo stretchy="false">(</mo><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow><mspace width="0.3333em"/><mi>p</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">
m_B \\equiv g^{r_B} \\pmod{p}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6138em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">m</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0502em;">B</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≡</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.9088em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7144em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3567em;margin-left:-0.0278em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0502em;">B</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.1433em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span><span class="mspace allowbreak"></span><span class="mspace" style="margin-right:1em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.3333em;"></span><span class="mord mathnormal">p</span><span class="mclose">)</span></span></span></span></span>
<p>تُرسَل هذه الأرقام عبر الشبكة حيث تستطيع إيف رؤيتها. والافتراض الكامن في مسألة
اللوغاريتم المتقطّع هو أنّ ذلك مقبول، لأنّ استخراج <code>r</code> من <code>m \\equiv g^r \\pmod{p}</code>
يُفترض أنّه صعب إلى حدٍّ كبير.</p>
<p>وبعد أن يحصل كلٌّ من Alice وBob على الرقم المزجج للآخر، يضيف إليه رقمه السرّي
الخاص. فمثلًا، يحسب Bob ما يلي:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>s</mi><mo>≡</mo><mo stretchy="false">(</mo><msup><mi>g</mi><msub><mi>r</mi><mi>A</mi></msub></msup><msup><mo stretchy="false">)</mo><msub><mi>r</mi><mi>B</mi></msub></msup><mspace></mspace><mspace width="1em"/><mo stretchy="false">(</mo><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow><mspace width="0.3333em"/><mi>p</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">
s \\equiv (g^{r_A})^{r_B} \\pmod{p}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4637em;"></span><span class="mord mathnormal">s</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">≡</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">g</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7144em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3567em;margin-left:-0.0278em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mathnormal mtight">A</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.1433em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span><span class="mclose"><span class="mclose">)</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7144em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3448em;"><span style="top:-2.3567em;margin-left:-0.0278em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size3 size1 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0502em;">B</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.1433em;"><span></span></span></span></span></span></span></span></span></span></span></span></span></span></span><span class="mspace allowbreak"></span><span class="mspace" style="margin-right:1em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord"><span class="mord"><span class="mord mathrm">mod</span></span></span><span class="mspace" style="margin-right:0.3333em;"></span><span class="mord mathnormal">p</span><span class="mclose">)</span></span></span></span></span>
<p>ولو بدا حساب Alice مختلفًا، فإنّهما يحصلان على النتيجة نفسها، لأنّ
<code>(g^{r_A})^{r_B} \\equiv (g^{r_B})^{r_A} \\pmod{p}</code>. وهذا هو السرّ المشترك.</p>
<p>ولأنّ إيف لا تملك <code>r_A</code> ولا <code>r_B</code>، فإنّها لا تستطيع إجراء الحساب المكافئ: فإنّما
تملك رقم الأساس <code>g</code> والرقمين المزججين <code>m_A \\equiv g^{r_A} \\pmod{p}</code> و
<code>m_B \\equiv g^{r_B} \\pmod{p}</code>، وهما عديمان الفائدة لها. فهي تحتاج إمّا <code>r_A</code> أو
<code>r_B</code> (أو كليهما) كي تُجري الحساب الذي أجراه Alice وBob.</p>
<p>TODO: اذكر شيئًا عن هجمات MITM النشطة التي يختار فيها المهاجم قيمًا ناعمة
(smooth values) لإنتاج أسرار ضعيفة.</p>
<h4>ديفي-هيلمان مع المنحنيات الإهليلجية</h4>
<p>يصف هذا القسم تطبيقًا عمليًّا لخوارزمية ديفي-هيلمان، قائمًا على مسألة اللوغاريتم
المتقطّع على المنحنيات الإهليلجية. وهو مقدَّم لتوفير بعض الخلفية الرياضية، ويتطلّب
فهمًا (جدًّا أوّليًّا) للرياضيات الكامنة وراء التشفير بالمنحنيات الإهليلجية. فإن لم
تكن ملمًّا بالمنحنيات الإهليلجية، فيمكنك إمّا تخطّي هذا الفصل، أو قراءة
:ref:<code>ملحق الخلفية الرياضية &lt;elliptic-curves&gt;</code> مقدّمًا.</p>
<p>ومن مزايا تنويعة ديفي-هيلمان بالمنحنيات الإهليلجية أنّ حجم المفتاح المطلوب أصغر
بكثير جدًا ممّا هو عليه في التنويعة القائمة على مسألة اللوغاريتم المتقطّع. وذلك لأنّ
أسرع الخوارزميات في كسر مسألة اللوغاريتم المتقطّع على المنحنيات الإهليلجية ذات
تعقيد مقارب (asymptotic) أكبر من نظائرها غير الإهليلجية. فمثلًا، غربال حقل الأعداد
(number field sieve) في اللوغاريتمات المتقطّعة، وهو خوارزمية من الطراز الأول في
مهاجمة ديفي-هيلمان القائم على اللوغاريتم المتقطّع، له التعقيد الزمني التالي:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>L</mi><mrow><mo fence="true">[</mo><mn>1</mn><mi mathvariant="normal">/</mi><mn>3</mn><mo separator="true">,</mo><mroot><mrow><mn>64</mn><mi mathvariant="normal">/</mi><mn>9</mn></mrow><mn>3</mn></mroot><mo fence="true">]</mo></mrow></mrow><annotation encoding="application/x-tex">
L\\left[1/3,\\sqrt[3]{64/9}\\right]
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.8em;vertical-align:-0.65em;"></span><span class="mord mathnormal">L</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;"><span class="delimsizing size2">[</span></span><span class="mord">1/3</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord sqrt"><span class="katex-root"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7589em;"><span style="top:-2.9367em;"><span class="pstrut" style="height:2.5em;"></span><span class="katex-sizing reset-size6 size1 mtight"><span class="mord mtight"><span class="mord mtight">3</span></span></span></span></span></span></span></span><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.9839em;"><span class="svg-align" style="top:-3.2em;"><span class="pstrut" style="height:3.2em;"></span><span class="mord" style="padding-left:1em;"><span class="mord">64/9</span></span></span><span style="top:-2.9439em;"><span class="pstrut" style="height:3.2em;"></span><span class="hide-tail" style="min-width:1.02em;height:1.28em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="1.28em" viewBox="0 0 400000 1296" preserveAspectRatio="xMinYMin slice"><path d="M263,681c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l0 -0
c4.7,-7.3,11,-11,19,-11
H40000v40H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M1001 80h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2561em;"><span></span></span></span></span></span><span class="mclose delimcenter" style="top:0em;"><span class="delimsizing size2">]</span></span></span></span></span></span></span>
<p>وهو أكبر من متعدّد حدود (polynomial) لكنّه أصغر من أُسّي (exponential) في عدد
الخانات. وعلى الجهة المقابلة، فإنّ كلّ أسرع الخوارزميات التي يمكن استعمالها لكسر
مسألة اللوغاريتم المتقطّع على المنحنيات الإهليلجية ذات تعقيد:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>L</mi><mrow><mo fence="true">[</mo><mn>1</mn><mo separator="true">,</mo><mn>1</mn><mi mathvariant="normal">/</mi><mn>2</mn><mo fence="true">]</mo></mrow><mo>=</mo><mi>O</mi><mo stretchy="false">(</mo><msqrt><mi>n</mi></msqrt><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">
L\\left[1, 1/2\\right] = O(\\sqrt{n})
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal">L</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner"><span class="mopen delimcenter" style="top:0em;">[</span><span class="mord">1</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord">1/2</span><span class="mclose delimcenter" style="top:0em;">]</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0992em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">O</span><span class="mopen">(</span><span class="mord sqrt"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8492em;"><span class="svg-align" style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord" style="padding-left:0.833em;"><span class="mord mathnormal">n</span></span></span><span style="top:-2.8092em;"><span class="pstrut" style="height:3em;"></span><span class="hide-tail" style="min-width:0.853em;height:1.08em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="1.08em" viewBox="0 0 400000 1080" preserveAspectRatio="xMinYMin slice"><path d="M95,702
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l0 -0
c5.3,-9.3,12,-14,20,-14
H400000v40H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M834 80h400000v40h-400000z"/></svg></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.1908em;"><span></span></span></span></span></span><span class="mclose">)</span></span></span></span></span>
<p>وبعبارة نسبية، هذا يعني أنّ حلّ مسألة المنحنيات الإهليلجية أصعب بكثير من حلّ مسألة
اللوغاريتم المتقطّع العادية، عند استعمال خوارزميات من الطراز الأول في الحالتين. أمّا
المقابل لهذا فإنّ خوارزمية المنحنيات الإهليلجية تحتاج، عند مستويات أمن متكافئة، إلى
أحجام مفاتيح أصغر بكثير <code>rsa:keysizes</code> <code>nist:keymanagement</code> <sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>:</p>
<p>====================== ===================== =======================
مستوى الأمن (بتّات)    بتّات لوغاريتم متقطّع بتّات مفتاح المنحنيات
====================== ===================== =======================
56                     512                   112
80                     1024                  160
112                    2048                  224
128                    3072                  256
256                    15360                 512
====================== ===================== =======================</p>
<h4>المشكلات المتبقّية</h4>
<p>باستعمال ديفي-هيلمان، يمكننا الاتفاق على أسرار مشتركة عبر إنترنت غير آمن، بأمان من
المستقِعين. لكنّ المهاجم الذي قد لا يستطيع ببساطة أن يحصل على السرّ عبر التنصّت، يبقى
بإمكان المهاجم النشط أن يكسر النظام. فإذا كان هذا المهاجم — الذي يُسمّى عادةً مالوري
(Mallory) — في الوسط بين Alice وBob، فبإمكانه أن ينفّذ بروتوكول ديفي-هيلمان مرّتين:
مرّة مع Alice حيث تتظاهر مالوري بأنّها Bob، ومرّة مع Bob حيث تتظاهر مالوري بأنّها Alice.</p>
<p><img src="/arabic-cs-library/images/crypto-101/key-exchange-fig-6-MITM.svg" alt="هجوم الوسيط في المنتصف"></p>
<p>هناك سرّان مشتركان هنا: أحدهما بين Alice ومالوري، والآخر بين مالوري وBob. ويستطيع
المهاجم (مالوري) ببساطة أن يأخذ جميع الرسائل التي يتلقّاها من شخص ويرسلها إلى
الآخر، وأن يطّلع على الرسائل الصريحة، وأن يحذف رسائل، وأن يعدّلها أيضًا بأيّ شكل
يختاره.</p>
<p>ولتراخي الأمور، حتى لو كان أحد الطرفين مدركًا بطريقة ما أنّ هذا يحدث، فلا سبيل له
إلى إقناع الطرف الآخر بصدقه. فبعد كلّ هذا: لقد نفّذت مالوري عملية تبادل ديفي-هيلمان
ناجحة مع الضحيّة التي لا تدري، ولديها جميع الأسرار المشتركة الصحيحة. فلا لدى Bob
أيّ سرّ مشترك مع Alice، بل مع مالوري فحسب؛ ولا سبيل له إلى إثبات أنّه هو المشارك
الشرعي. وبقدر ما تستطيع Alice تمييزه، فإنّ Bob لم يختَر سوى بضعة أرقام عشوائية. ولا
سبيل إلى ربط أيّ مفتاح لدى Bob بأيّ مفتاح لدى Alice.</p>
<p>وتُسمَّى الهجمات من هذا النوع هجمات MITM، لأنّ المهاجم (مالوري) يقف بين شريكي
الاتصال (Alice وBob). وبما أنّ البنية التحتية للشبكة التي نستعملها عادةً لإرسال
الرسائل يديرها مشغّلون مختلفون كثيرون، فإنّ مثل هذا سيناريو الهجوم واقعيّ جدًّا،
وسيضطر نظام تشفير آمن إلى معالجته بطريقة ما.</p>
<p>وفيما نجح بروتوكول ديفي-هيلمان في إنتاج سرّ مشترك بين شريكي الاتصال، فمن الواضح
أنّ هناك قطعًا في الصورة ما تزال ناقصة لبناء أنظمة تشفير آمنة. فنحتاج إلى أدوات
تساعدنا على مصادقة Alice أمام Bob والعكس، ونحتاج إلى أدوات تساعدنا على ضمان سلامة
(integrity) الرسائل، بما يتيح للمستقبِل أن يتحقّق من أنّ الرسائل المستلَمة هي فعلًا
الرسائل التي قصد المُرسِل إرسالها.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>هذه الأرقام في الحقيقة تخصّ مسألة RSA في مقابل مسألة المنحنيات الإهليلجية المكافئة لها، لكنّ مستويات أمنها متقاربة بما يكفي لتُعطيك فكرة. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,l={book:s,chapter:a,chapterTitle:n,slug:p,title:e,headings:t,html:m};export{s as book,a as chapter,n as chapterTitle,l as default,t as headings,m as html,p as slug,e as title};
