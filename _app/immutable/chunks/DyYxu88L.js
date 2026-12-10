const e="aosabook",n="v1-violet",s="Violet",a="index",t="Violet",o=[{depth:2,id:"221-introducing-violet-مقدمة-إلى-violet",text:"22.1. Introducing Violet (مقدّمة إلى Violet)"},{depth:2,id:"222-the-graph-framework-إطار-الرسم-البياني",text:"22.2. The Graph Framework (إطار الرسم البياني)"},{depth:2,id:"223-use-of-javabeans-properties-استعمال-خصائص-javabeans",text:"22.3. Use of JavaBeans Properties (استعمال خصائص JavaBeans)"},{depth:2,id:"224-long-term-persistence-الحفظ-الدائم",text:"22.4. Long-Term Persistence (الحفظ الدائم)"},{depth:2,id:"225-java-webstart-تقنية-webstart-java-webstart",text:"22.5. Java WebStart (تقنية WebStart) Java WebStart"},{depth:2,id:"226-java-2d",text:"22.6. Java 2D"},{depth:2,id:"227-no-swing-application-framework-غياب-إطار-لتطبيقات-swing",text:"22.7. No Swing Application Framework (غياب إطار لتطبيقات Swing)"},{depth:2,id:"228-undoredo-التراجعالإعادة",text:"22.8. Undo/Redo (التراجع/الإعادة)"},{depth:2,id:"229-plugin-architecture-معمارية-الإضافات",text:"22.9. Plugin Architecture (معمارية الإضافات)"},{depth:2,id:"2210-conclusion-الخاتمة",text:"22.10. Conclusion (الخاتمة)"}],l=`<p>معمارية تطبيقات المصادر المفتوحة (المجلد الأول)Violet</p>
<h1><bdi>The Architecture of Open Source Applications (Volume 1) Violet </bdi>(معمارية تطبيقات المصادر المفتوحة، المجلد الأول: Violet)</h1>
<p>Cay Horstmann</p>
<p>إذا استمتعت بهذه الكتب، فقد يعجبك أيضًا <a href="https://third-bit.com/sdxpy/">التصميم البرمجي بالأمثلة في بايثون (Software Design by Example in Python)</a> و<a href="https://third-bit.com/sdxjs/">التصميم البرمجي بالأمثلة في جافاسكربت (Software Design by Example in JavaScript)</a>.</p>
<p>في عام 2002 كتبتُ كتابًا جامعيًّا عن الـ <strong>object-oriented (التصميم الكائنيّ)</strong> وأنماط التصميم <a href="https://aosabook.org/en/v1/bib1.html#bib:horstmann:oodp">Hor05</a>. وكما حال كثيرٍ من الكتب، فإنّ هذا الكتاب جاء بدافعٍ من الإحباط إزاء المنهج الكلاسيكي. فكثيرًا ما يتعلّم طلبةُ علوم الحاسوب في مقرّهم الأول في البرمجة كيف يصمّمون صنفًا واحدًا، ثمّ لا يتلقّون أيّ تدريبٍ إضافي على التصميم الكائنيّ حتى مقرّهم في هندسة البرمجيات لمرحلة التخرّج. وفي ذلك المقرّ يمرّ الطلبة على بضعة أسابيع من UML وأنماط التصميم على عجل، فلا يمنحهم ذلك أكثر من وهمٍ بالمعرفة. ويدعم كتابي مقررًا مدّة فصلٍ دراسيٍّ كاملًا لطلبةٍ لديهم خلفيةٌ في البرمجة بلغة Java وفي بنى البيانات الأساسية (وهي عادةً ما تأتي من تسلسل CS1/CS2 القائم على Java). ويغطّي الكتاب مبادئ التصميم الكائنيّ وأنماط التصميم في سياق مواقف مألوفة. فمثلًا يُقدَّم نمطُ التصميم Decorator من خلال <code>JScrollPane</code> الخاص بـ Swing، على أمل أن يكون هذا المثال أسهلَ حفظًا من المثال الكلاسيكي الخاص بتدفّقات Java.</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-violet-object-sample.webp" alt="مخطط كائنات مرسوم بـ Violet" id="fig.vio.diagram"></p>
<p>الشكل 22.1: مخطط كائنات مرسوم بـ Violet</p>
<p>احتجتُ إلى مجموعةٍ خفيفة من مخطّطات UML في الكتاب: مخطّطات الأصناف، ومخطّطات التسلسل، وصنفًا من مخطّطات الكائنات يُظهر مراجع كائنات Java (<a href="#fig.vio.diagram">الشكل 22.1</a>). كما أردتُ للطلبة أن يرسموا مخطّطاتهم بأنفسهم. غير أنّ العروض التجارية مثل Rational Rose لم تكن باهظة الثمن فحسب، بل كانت أيضًا مرهقةً في التعلّم والاستعمال <a href="https://aosabook.org/en/v1/bib1.html#bib:shumba:ratrose">Shu05</a>، وكانت البدائل مفتوحة المصدر المتاحة في تلك الحقبة محدودةً إلى حدّ لا ينفع أو مليئةً بالأخطاء بحيث لا تصلح للاستخدام<sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>، كما أنّ المخطّطات فيها تُحدَّد بإعلاناتٍ نصّية بدلًا من واجهة النقر والاختيار الأكثر شيوعًا.}. ولا سيّما أنّ مخطّطات التسلسل في ArgoUML كانت معطوبةً إلى حدّ خطير.</p>
<p>قرّرتُ أن أخوض محاولةً في تنفيذ أبسط محرِّرٍ يكون (أ) نافعًا للطلبة و(ب) مثالًا على إطار عمل قابل للتوسيع يستطيع الطلبة فهمَه وتعديلَه. وهكذا وُلد Violet.</p>
<h2 id="221-introducing-violet-مقدمة-إلى-violet"><bdi>22.1. Introducing Violet </bdi>(مقدّمة إلى Violet)</h2>
<p>‏Violet محرِّر UML خفيف الوزن، مُعدّ للطلبة والمعلّمين والمؤلّفين الذين يحتاجون إلى إنتاج مخطّطات UML بسيطة بسرعة. تعلُّمه واستعمالُه سهلان إلى حدٍّ بعيد. فهو يرسم مخطّطات الأصناف والتسلسل والحالات والكائنات وحالات الاستخدام. (وقد أُضيفت منذ ذلك الحين أنواعٌ أخرى من المخطّطات.) وهو برمجيةٌ open source وقابلةٌ للعمل على عدّة منصّات. وفي جوهره يستعمل Violet إطار رسمٍ بيانيٍّ بسيطٍ ومرنٍّ ينتفع إلى أقصى حدٍّ من واجهة Java 2D الرسومية.</p>
<p>واجهةُ المستخدم في Violet بسيطةٌ بقصد. فأنت لا تضطرّ إلى اجتياز سلسلةٍ مملّة من نوافذ الحوار لإدخال الـ <strong>attributes (السمات)</strong> والـ <strong>methods (الدوالّ)</strong>. بل تكتفي بكتابتها مباشرةً في حقل نصّي. وبضعة نقراتٍ بالفأرة تستطيع أن تنشئ بسرعة مخطّطاتٍ جذّابة ومفيدة.</p>
<p>لا يحاول Violet أن يكون برنامج UML بمستوى الـ <strong>industrial-strength (الإنتاجية الكامل)</strong>. وهذه بعض المزايا التي لا يوفّرها Violet:</p>
<ul>
<li>لا يولّد Violet شيفرة مصدرية من مخطّطات UML، ولا مخطّطات UML من الشيفرة المصدرية.</li>
<li>لا يُجري Violet أيّ <strong>semantic checking (فحص دلاليّ)</strong> للنماذج؛ فبإمكانك استعمال Violet لرسم مخطّطاتٍ متناقضة.</li>
<li>لا يولّد Violet ملفاتٍ يمكن استيرادها في أدوات UML أخرى، كما أنّه لا يستطيع قراءة ملفات النماذج القادمة من أدواتٍ أخرى.</li>
<li>لا يحاول Violet توزيع المخطّطات تلقائيًّا (lay out)، باستثناء آليةٍ بسيطة تتمثّل في «المحاذاة مع الشبكة» (snap to grid).</li>
</ul>
<p>(محاولة معالجة بعض هذه القيود مشاريعٌ طلابيةٌ جيّدة.)</p>
<p>حين نشأ حول Violet جمهورٌ متعصّب من المصمّمين أرادوا شيئًا أكثر من منديلٍ في المقهى وأقلّ من أداة UML بمستوى الـ industrial-strength، نشرتُ الشيفرة على SourceForge بموجب رخصة GNU General Public License. وابتداءً من عام 2005 انضمّ Alexandre de Pellegrin إلى المشروع بقيَمته إضافةً لـ Eclipse وواجهة مستخدمٍ أكثر أناقة. وهو منذ ذلك الحين أجرى تغييراتٍ معماريةً كثيرة، وصار اليوم هو الصيانةَ الرئيسة للمشروع.</p>
<p>في هذا الفصل، أناقش بعض الخيارات المعمارية الأصلية في Violet، وكذلك تطوّره. فجزءٌ من الفصل يركّز على تحرير الرسوم البيانية، أمّا أجزاءٌ أخرى—مثل استعمال خصائص JavaBeans وآليّة الـ <strong>persistence (الحفظ)</strong>، وJava WebStart، ومعمارية الإضافات—فينبغي أن تهمّ القارئ العامّ.</p>
<h2 id="222-the-graph-framework-إطار-الرسم-البياني"><bdi>22.2. The Graph Framework </bdi>(إطار الرسم البياني)</h2>
<p>يعتمد Violet على إطارٍ عامّ لتحرير الرسوم البيانية قادرٍ على عرض وتحرير <strong>nodes (عقد)</strong> و<strong>edges (حوافّ)</strong> بأشكالٍ اعتباطية. فمحرِّر UML في Violet عُقدٌ للأصناف (classes)، والكائنات، و<strong>activation bars (أشرطة التنشيط)</strong> في مخطّطات التسلسل، وهكذا، إضافةً إلى حوافّ لأشكال الحوافّ المختلفة في مخطّطات UML. وقد يعرض نموذجٌ آخر (instance) من إطار الرسم البياني <strong>entity-relationship (مخطّطات الكيانات والعلاقات)</strong> أو مخطّطات سكك الحديد.</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-violet-Ch8-06.webp" alt="مثال بسيط على إطار المحرِّر" id="fig.vio.editor"></p>
<p>الشكل 22.2: مثال بسيط على إطار المحرِّر</p>
<p>لأغراض توضيح الإطار، لنفرض محرِّرًا للرسوم البيانية شديدة البساطة، بعُقدٍ دائرية سوداء وبيضاء وبحوافَّ مستقيمة (<a href="#fig.vio.editor">الشكل 22.2</a>). يحدّد الصنف <code>SimpleGraph</code> كائنات <strong>prototype (نمطيّة)</strong> لأنواع العقد والحوافّ، ممّا يوضّح نمطَ الـ <strong>prototype pattern (النموذج الأولي)</strong>:</p>
<pre><code>public class SimpleGraph extends AbstractGraph
{
  public Node[] getNodePrototypes()
  {
    return new Node[]
    {
      new CircleNode(Color.BLACK),
      new CircleNode(Color.WHITE)
    };
  }
  public Edge[] getEdgePrototypes()
  {
    return new Edge[]
    {
      new LineEdge()
    };
  }
}
</code></pre>
<p>تُستعمل الكائناتُ النموذجية لرسم أزرار العقد والحوافّ في أعلى <a href="#fig.vio.editor">الشكل 22.2</a>، وتُنسَخ (cloned) كلّما أضاف المستخدم عقدةً أو حافّةً جديدةً إلى الرسم البياني. أمّا <code>Node</code> و<code>Edge</code> فواجهتان لهما الدوالّ الرئيسة التالية:</p>
<ul>
<li>لكلٍّ من الواجهتين دالّةُ <code>getShape</code> التي تُعيد كائن <code>Shape</code> من Java2D يمثّل شكلَ العقدة أو الحافّة.</li>
<li>وللواجهة <code>Edge</code> دوالّ تُعطي العقدتين في بداية الحافّة ونهايتها.</li>
<li>دالّةُ <code>getConnectionPoint</code> الموجودة في نوع الواجهة Node تحسب نقطة ارتباطٍ مثلى على حدود العقدة (انظر <a href="#fig.vio.connection">الشكل 22.3</a>).</li>
<li>ودالّةُ <code>getConnectionPoints</code> في الواجهة <code>Edge</code> تعطي نقطتَي نهاية الحافّة. وتحتاج هذه الدالّة لرسم «الـ <strong>grabbers (مُمسِكات)</strong>» التي تميّز الحافّة المحدَّدة حاليًّا.</li>
<li>قد تكون للعقدة أبناءُ يتحرّكون معها مع الأب، وتتوفّر عدّةُ دوالّ لتعداد الأبناء وإدارتهم.</li>
</ul>
<p><img src="/arabic-cs-library/images/aosabook/v1-violet-Ch8-07.webp" alt="إيجاد نقطة ارتباط على حدود شكل العقدة" id="fig.vio.connection"></p>
<p>الشكل 22.3: إيجاد نقطة ارتباط على حدود شكل العقدة</p>
<p>تنفّذ الأصنافُ المساعدة <code>AbstractNode</code> و<code>AbstractEdge</code> عددًا من هذه الدوالّ، كما تقدّم الأصنافُ <code>RectangularNode</code> و<code>SegmentedLineEdge</code> تنفيذًا كاملًا للعُقد المستطيلة ذات سلسلة العنوان، وللحوافّ المكوَّنة من مقاطعَ خطوط.</p>
<p>في حالة محرِّر الرسوم البيانية البسيط خاصّتنا، سنحتاج إلى تزويده بصنفين فرعيّين هما <code>CircleNode</code> و<code>LineEdge</code> يوفّران دالّةَ <code>draw</code> ودالّةَ <code>contains</code> ودالّةَ <code>getConnectionPoint</code> التي تصف شكل حدود العقدة. وفيما يلي الشيفرة، ويعرض <a href="#fig.vio.classdiag">الشكل 22.4</a> مخطط أصنافٍ لهذه الأصناف (مرسومًا بالطبع بـ Violet).</p>
<pre><code>public class CircleNode extends AbstractNode
{
  public CircleNode(Color aColor)
  {
    size = DEFAULT_SIZE;
    x = 0;
    y = 0;
    color = aColor;
  }

  public void draw(Graphics2D g2)
  {
    Ellipse2D circle = new Ellipse2D.Double(x, y, size, size);
    Color oldColor = g2.getColor();
    g2.setColor(color);
    g2.fill(circle);
    g2.setColor(oldColor);
    g2.draw(circle);
  }

  public boolean contains(Point2D p)
  {
    Ellipse2D circle = new Ellipse2D.Double(x, y, size, size);
    return circle.contains(p);
  }

  public Point2D getConnectionPoint(Point2D other)
  {
    double centerX = x + size / 2;
    double centerY = y + size / 2;
    double dx = other.getX() - centerX;
    double dy = other.getY() - centerY;
    double distance = Math.sqrt(dx * dx + dy * dy);
    if (distance == 0) return other;
    else return new Point2D.Double(
      centerX + dx * (size / 2) / distance,
      centerY + dy * (size / 2) / distance);
  }

  private double x, y, size, color;
  private static final int DEFAULT_SIZE = 20;
}

public class LineEdge extends AbstractEdge
{
  public void draw(Graphics2D g2)
  { g2.draw(getConnectionPoints()); }

  public boolean contains(Point2D aPoint)
  {
    final double MAX_DIST = 2;
    return getConnectionPoints().ptSegDist(aPoint) &lt; MAX_DIST;
  }
}
</code></pre>
<p><img src="/arabic-cs-library/images/aosabook/v1-violet-SimpleGraph-in-Violet.webp" alt="مخطط أصناف لرسم بياني بسيط" id="fig.vio.classdiag"></p>
<p>الشكل 22.4: مخطط أصناف لرسم بياني بسيط</p>
<p>باختصار، يوفّر Violet إطارًا بسيطًا لإنتاج محرِّرات الرسوم البيانية. وللحصول على نسخة من المحرِّر، عرِّف أصنافَ العقد والحوافّ، وقدِّم في صنف الرسم دوالّ تُعطي كائناتِ عقدٍ وحوافّ نموذجية.</p>
<p>بالطبع، تتوفّر أطرُ رسمٍ بيانيٍّ أخرى، مثل JGraph <a href="https://aosabook.org/en/v1/bib1.html#bib:alder:jgraph">Ald02</a> وJUNG<sup class="footnote-ref"><a href="#fn2" id="fnref2">[2]</a></sup>. غير أنّ تلك الأطر أعقدُ بكثير، فهي تقدّم أطرًا لرسم الرسوم البيانية لا تطبيقات ترسم رسومًا بيانية.</p>
<h2 id="223-use-of-javabeans-properties-استعمال-خصائص-javabeans"><bdi>22.3. Use of JavaBeans Properties </bdi>(استعمال خصائص JavaBeans)</h2>
<p>في أيّام Java على جانب العميل المزدهرة، طُوِّرت مواصفةُ JavaBeans لتوفير آليّاتٍ محمولةٍ لتحرير مكوّنات <strong>GUI (واجهة المستخدم الرسومية)</strong> في بيئات بناء الواجهات المرئيّة. وكانت الرؤية أنّه يمكن إسقاط مكوّن GUI من طرفٍ ثالث في أيّ باني واجهات، حيث تُضبط خصائصُه بالطريقة نفسها التي تُضبط بها الأزرار القياسية ومكوّنات النصّ وما شابه.</p>
<p>لا تمتلك Java <strong>native properties (خصائص أصلية)</strong>. بل يمكن اكتشاف خصائص JavaBeans بوصفها أزواجًا من دوالّ getter وsetter، أو تحديدَها بمرافقة أصناف BeanInfo. وزيادةً على ذلك، يمكن تحديد *الـ <strong>property editors (محرِّرات الخصائص)</strong> لتحرير قيم الخصائص بصريًّا. وحتى حزمة JDK تضمّ بضع محرِّرات خصائص أساسية، مثلًا للنوع <code>java.awt.Color</code>.</p>
<p>ينتفع إطار Violet انتفاعًا كاملًا من مواصفة JavaBeans. فمثلًا، يستطيع الصنف <code>CircleNode</code> أن يكشف عن خاصية لونٍ (color property) بمجرّد توفير دالّتين:</p>
<pre><code>public void setColor(Color newValue)
public Color getColor()
</code></pre>
<p>ولا يلزم أيّ عملٍ إضافي. فأصبح محرِّر الرسوم البيانية قادرًا الآن على تحرير ألوان العقد الدائرية (<a href="#fig.vio.circlecolors">الشكل 22.5</a>).</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-violet-Ch8-11.webp" alt="تحرير ألوان الدوائر بواسطة محرِّر ألوان JavaBeans الافتراضي" id="fig.vio.circlecolors"></p>
<p>الشكل 22.5: تحرير ألوان الدوائر بواسطة محرِّر ألوان JavaBeans الافتراضي</p>
<h2 id="224-long-term-persistence-الحفظ-الدائم"><bdi>22.4. Long-Term Persistence </bdi>(الحفظ الدائم)</h2>
<p>مثل أيّ برنامج تحرير، يجب على Violet أن تحفظ إبداعات المستخدم في ملف ثمّ تعيد تحميلها لاحقًا. وقد أطلعتُ على مواصفة XMI<sup class="footnote-ref"><a href="#fn3" id="fnref3">[3]</a></sup> التي صُمِّمت بوصفها صيغةَ تبادلٍ مشتركةً لنماذج UML. فوجدتها مرهقةً ومُربكةً وعسيرةَ الاستهلاك. ولا أظنّني كنت الوحيد الذي يرى ذلك—فقد كانت XMI ذات سمعةٍ سيّئةٍ من حيث <strong>interoperability (التوافق البينيّ)</strong> حتى مع أبسط النماذج <a href="https://aosabook.org/en/v1/bib1.html#bib:persson:osstools">PGL+05</a>.</p>
<p>فكّرتُ ببساطة في استعمال الـ <strong>serialization (التسلسل)</strong> الخاص بـ Java، لكنّ قراءة الإصدارات القديمة لكائنٍ مُسلسَلٍ قد تغيّر تنفيذُه مع الزمن أمرٌ صعب. وقد توقّع مهندسو JavaBeans هذه المشكلة أيضًا، فطوّروا صيغة XML قياسيةً للحفظ الدائم<sup class="footnote-ref"><a href="#fn4" id="fnref4">[4]</a></sup>. ويُسلسَل كائنُ Java—وفي حالة Violet هو مخططُ UML—في صورة سلسلةٍ من البيانات المُنشِّئة والمعدِّلة له. وإليك مثالًا:</p>
<pre><code class="language-html"><span class="hljs-meta">&lt;?xml version=<span class="hljs-string">&quot;1.0&quot;</span> encoding=<span class="hljs-string">&quot;UTF-8&quot;</span>?&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">java</span> <span class="hljs-attr">version</span>=<span class="hljs-string">&quot;1.0&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;java.beans.XMLDecoder&quot;</span>&gt;</span>
 <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;com.horstmann.violet.ClassDiagramGraph&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">void</span> <span class="hljs-attr">method</span>=<span class="hljs-string">&quot;addNode&quot;</span>&gt;</span>
   <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;ClassNode0&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;com.horstmann.violet.ClassNode&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">void</span> <span class="hljs-attr">property</span>=<span class="hljs-string">&quot;name&quot;</span>&gt;</span><span class="hljs-symbol">&amp;hellip;</span><span class="hljs-tag">&lt;/<span class="hljs-name">void</span>&gt;</span>
   <span class="hljs-tag">&lt;/<span class="hljs-name">object</span>&gt;</span>
   <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;java.awt.geom.Point2D$Double&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">double</span>&gt;</span>200.0<span class="hljs-tag">&lt;/<span class="hljs-name">double</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">double</span>&gt;</span>60.0<span class="hljs-tag">&lt;/<span class="hljs-name">double</span>&gt;</span>
   <span class="hljs-tag">&lt;/<span class="hljs-name">object</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">void</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">void</span> <span class="hljs-attr">method</span>=<span class="hljs-string">&quot;addNode&quot;</span>&gt;</span>
   <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;ClassNode1&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;com.horstmann.violet.ClassNode&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">void</span> <span class="hljs-attr">property</span>=<span class="hljs-string">&quot;name&quot;</span>&gt;</span><span class="hljs-symbol">&amp;hellip;</span><span class="hljs-tag">&lt;/<span class="hljs-name">void</span>&gt;</span>
   <span class="hljs-tag">&lt;/<span class="hljs-name">object</span>&gt;</span>
   <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;java.awt.geom.Point2D$Double&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">double</span>&gt;</span>200.0<span class="hljs-tag">&lt;/<span class="hljs-name">double</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">double</span>&gt;</span>210.0<span class="hljs-tag">&lt;/<span class="hljs-name">double</span>&gt;</span>
   <span class="hljs-tag">&lt;/<span class="hljs-name">object</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">void</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">void</span> <span class="hljs-attr">method</span>=<span class="hljs-string">&quot;connect&quot;</span>&gt;</span>
   <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;com.horstmann.violet.ClassRelationshipEdge&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">void</span> <span class="hljs-attr">property</span>=<span class="hljs-string">&quot;endArrowHead&quot;</span>&gt;</span>
     <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;com.horstmann.violet.ArrowHead&quot;</span> <span class="hljs-attr">field</span>=<span class="hljs-string">&quot;TRIANGLE&quot;</span>/&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">void</span>&gt;</span>
   <span class="hljs-tag">&lt;/<span class="hljs-name">object</span>&gt;</span>
   <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">idref</span>=<span class="hljs-string">&quot;ClassNode0&quot;</span>/&gt;</span>
   <span class="hljs-tag">&lt;<span class="hljs-name">object</span> <span class="hljs-attr">idref</span>=<span class="hljs-string">&quot;ClassNode1&quot;</span>/&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">void</span>&gt;</span>
 <span class="hljs-tag">&lt;/<span class="hljs-name">object</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">java</span>&gt;</span>
</code></pre>
<p>وحين يقرأ الصنفُ <code>XMLDecoder</code> هذا الملف، ينفّذ هذه البيانات (مع حذف أسماء الحزم للتبسيط).</p>
<pre><code>ClassDiagramGraph obj1 = new ClassDiagramGraph();
ClassNode ClassNode0 = new ClassNode();
ClassNode0.setName(&amp;hellip;);
obj1.addNode(ClassNode0, new Point2D.Double(200, 60));
ClassNode ClassNode1 = new ClassNode();
ClassNode1.setName(&amp;hellip;);
obj1.addNode(ClassNode1, new Point2D.Double(200, 60));
ClassRelationShipEdge obj2 = new ClassRelationShipEdge();
obj2.setEndArrowHead(ArrowHead.TRIANGLE);
obj1.connect(obj2, ClassNode0, ClassNode1);
</code></pre>
<p>ما دام دلالةُ المُنشئات والخصائص والدوالّ لم تتغيّر، أمكن لإصدارٍ أحدث من البرنامج أن يقرأ ملفًا أنتجه إصدارٌ أقدم.</p>
<p>وتوليدُ هذه الملفات سهلٌ إلى حدٍّ كبير. فالـ <strong>encoder (المُرمِّز)</strong> يعدّ خصائصَ كل كائن آليًّا ويكتب بيانات setterٍ لتلك القيم التي تختلف عن القيمة الافتراضية. وتتولّى منصّةُ Java معظم أنواع البيانات الأساسية؛ غير أنّني اضطررتُ إلى توفير معالجاتٍ خاصةٍ لـ <code>Point2D</code> و<code>Line2D</code> و<code>Rectangle2D</code>. والأهمّ من ذلك أنّ المُرمِّز يجب أن يعرف أنّ الرسم البياني يمكن تسلسلُه في صورة سلسلةٍ من نداءات الدوالّ <code>addNode</code> و<code>connect</code>:</p>
<pre><code>encoder.setPersistenceDelegate(Graph.class, new DefaultPersistenceDelegate()
{
  protected void initialize(Class&lt;?&gt; type, Object oldInstance,
    Object newInstance, Encoder out)
  {
    super.initialize(type, oldInstance, newInstance, out);
    AbstractGraph g = (AbstractGraph) oldInstance;
    for (Node n : g.getNodes())
      out.writeStatement(new Statement(oldInstance, &quot;addNode&quot;, new Object[]
      {
        n,
        n.getLocation()
      }));
    for (Edge e : g.getEdges())
      out.writeStatement(new Statement(oldInstance, &quot;connect&quot;, new Object[]
      {
        e, e.getStart(), e.getEnd()
      }));
   }
 });
</code></pre>
<p>وبعد ضبط المُرمِّز، يصبح حفظُ رسمٍ بياني بسيطًا مثل الآتي:</p>
<pre><code>encoder.writeObject(graph);
</code></pre>
<p>ولأنّ الـ <strong>decoder (فاكّ الترميز)</strong> ينفّذ البيانات كما هي، فهو لا يحتاج إلى أيّ ضبط. وتُقرأ الرسومُ البيانية ببساطة هكذا:</p>
<pre><code>Graph graph = (Graph) decoder.readObject();
</code></pre>
<p>وقد نجح هذا المنهج على امتداد عدّةٍ من إصدارات Violet على نحوٍ ممتاز، باستثناءٍ واحد. فقد أدخلت <strong>refactoring (إعادة هيكلة)</strong> حديث تغييرَ أسماء بعض الحزم، فضاع بالتالي <strong>backwards compatibility (التوافق الخلفي)</strong>. وكان أحد الخيارات هو الإبقاءُ على الأصناف في الحزم الأصلية، وإن كانت لم تعد توافق بنيةَ الحزم الجديدة. وبدلًا من ذلك، قدّم الصيانةُ محوِّل XML لإعادة كتابة أسماء الحزم عند قراءة ملفٍ قديم.</p>
<h2 id="225-java-webstart-تقنية-webstart-java-webstart"><bdi>22.5. Java WebStart </bdi>(تقنية WebStart) Java WebStart</h2>
<p>‏Java WebStart تقنيةٌ لتشغيل تطبيقٍ من متصفّح ويب. ينشر الناشرُ ملف JNLP يُطلق تطبيقًا مساعدًا (helper application) داخل المتصفّح، المسؤول عن تنزيل برنامج Java وتشغيله. وقد يكون التطبيق موقَّعًا رقميًّا، وعندئذٍ يجب أن يقبل المستخدمُ الشهادة، أو قد يكون غيرَ موقَّع، وعندئذٍ يعمل البرنامج في <strong>sandbox (صندوق معزول)</strong> أقلّ تقييدًا بدرجةٍ يسيرة من صندوق الـ applet المعزول.</p>
<p>لا أظنّ أنّ المستخدمين النهائيين يمكنهم أو ينبغي لهم الموثوقُ بهم لتقييم صلاحية شهادةٍ رقميةٍ وآثارِها الأمنية. ومن نقاط القوة في منصّة Java أمنُها، وأرى أنّ من المهمّ أن نستثمر هذه القوة.</p>
<p>صندوقُ Java WebStart المعزول قويٌّ بما يكفي ليتيح للمستخدمين إنجاز عملٍ مفيد، بما في ذلك تحميلُ الملفات وحفظُها والطباعة. وتُعالَج هذه العمليات بأمانٍ وسهولةٍ من منظور المستخدم. فيُنبَّه المستخدم على أنّ التطبيق يريد الوصول إلى نظام الملفات المحلية، ثمّ يختار الملف المطلوب قراءته أو كتابته. ولا يتلقّى التطبيق سوى كائنِ تدفّق (stream object)، دون أن تتاح له فرصةُ التصفّح في نظام الملفات أثناء عمليّة اختيار الملف.</p>
<p>من المُزعج أنّ المطوّر مضطرٌّ إلى كتابة شيفرةٍ مخصّصةٍ للتفاعل مع <code>FileOpenService</code> و<code>FileSaveService</code> حين يعمل التطبيق تحت WebStart، وهو أمرٌ أكثر إزعاجًا أنّه لا يوجد أيّ نداءٍ في واجهة WebStart البرمجية لمعرفة ما إذا كان التطبيق قد أُطلق بواسطة WebStart أم لا.</p>
<p>وبالمثل، يجب تنفيذُ حفظ تفضيلات المستخدم بأسلوبين: استعمال واجهة Java preferences البرمجية حين يعمل التطبيق بصورة طبيعية، أو استعمال خدمة تفضيلات WebStart حين يكون التطبيق تحت WebStart. أمّا الطباعة، من جهةٍ أخرى، فشفّافةٌ تمامًا أمام مطوّر التطبيق.</p>
<p>يوفّر Violet طبقاتِ تجريدٍ بسيطةً فوق هذه الخدمات لتسهيل حياة مطوّر التطبيق. فمثلًا، إليك كيفية فتح ملف:</p>
<pre><code>FileService service = FileService.getInstance(initialDirectory);
  // detects whether we run under WebStart
FileService.Open open = fileService.open(defaultDirectory, defaultName,
  extensionFilter);
InputStream in = open.getInputStream();
String title = open.getName();
</code></pre>
<p>وتُنفِّذ واجهةُ <code>FileService.Open</code> صنفان: صنفًا لفّافًا (wrapper) حول <code>JFileChooser</code> أو صنفَ <code>FileOpenService</code> الخاص بـ JNLP.</p>
<p>لا شيءٌ من هذه الراحة جزءٌ من واجهة JNLP البرمجية نفسها، غير أنّ تلك الواجهة لم تنل نصيبَها من الاهتمام طوال عمرها وقد أُهملت إلى حدٍّ واسع. فمعظم المشاريع تستعمل مجرّدًا شهادةً موقَّعة ذاتيًا (self-signed) لتطبيق WebStart الخاص بها، ممّا لا يمنح المستخدمين أيّ أمنٍ حقيقي. وهذا أمرٌ يُأسف عليه—ينبغي لمطوّري المصادر المفتوحة أن يتبنّوا صندوقَ JNLP المعزول بوصفه طريقةً خاليةٍ من المخاطر لتجربة مشروعٍ ما.</p>
<h2 id="226-java-2d">22.6. Java 2D</h2>
<p>يستعمل Violet بكثافة مكتبةَ Java2D، وهي إحدى الجواهر الأقلّ شهرةً في واجهة Java البرمجية. ولكلّ عقدةٍ وحافّةٍ دالّةُ <code>getShape</code> تُعطي كائن <code>java.awt.Shape</code>، وهو الواجهةَ المشتركة لجميع أشكال Java2D. وهذه الواجهة مُنفَّذةٌ في المستطيلات والدوائر والمسارات، وفي اتّحادها وتقاطعاتها وفروقها. والصنفُ <code>GeneralPath</code> مفيدٌ لصناعة الأشكال المكوَّنة من مقاطعَ خطوطٍ ومنحنيات تربيعية/تكعيبيّة اعتباطية، مثل الأسهم المستقيمة والمنحنية.</p>
<p>ولكي تُدرك مرونة واجهة Java2D البرمجية، تأمّل الشيفرة التالية لرسم ظلٍّ في دالّة <code>AbstractNode.draw</code>:</p>
<pre><code>Shape shape = getShape();
if (shape == null) return;
g2.translate(SHADOW_GAP, SHADOW_GAP);
g2.setColor(SHADOW_COLOR);
g2.fill(shape);
g2.translate(-SHADOW_GAP, -SHADOW_GAP);
g2.setColor(BACKGROUND_COLOR);
g2.fill(shape);
</code></pre>
<p>بضعةُ أسطرٍ من الشيفرة تُنتج ظلًّا لأيّ شكل، حتى للأشكال التي قد يضيفها المطوّر لاحقًا.</p>
<p>بالطبع، يحفظ Violet <strong>bitmap (صورًا نقطية)</strong> بأيّ صيغةٍ تدعمها حزمةُ <code>javax.imageio</code>؛ أي GIF وPNG وJPEG وهكذا. وحين طلب منّي ناشرُ الكتاب <strong>vector images (صورًا متجهيّة)</strong>، لاحظتُ ميزةً أخرى لمكتبة Java 2D. فحين تطبع إلى طابعة PostScript، تُترجَم عملياتُ Java2D إلى عمليات رسمٍ متجهيّة بلغة PostScript. أمّا إن طبعتَ إلى ملف، فيمكن استهلاكُ النتيجة بواسطة برنامجٍ مثل <code>ps2eps</code> ثمّ استيرادُها إلى Adobe Illustrator أوInkscape. وإليك الشيفرة، حيث يكون <code>comp</code> مكوّن Swing الذي ترسم دالّةُ <code>paintComponent</code> فيه الرسمَ البيانيّ:</p>
<pre><code class="language-python">DocFlavor flavor = DocFlavor.SERVICE_FORMATTED.PRINTABLE;
String mimeType = <span class="hljs-string">&quot;application/postscript&quot;</span>;
StreamPrintServiceFactory[] factories;
StreamPrintServiceFactory.lookupStreamPrintServiceFactories(flavor, mimeType);
FileOutputStream out = new FileOutputStream(fileName);
PrintService service = factories[<span class="hljs-number">0</span>].getPrintService(out);
SimpleDoc doc = new SimpleDoc(new Printable() {
  public <span class="hljs-built_in">int</span> <span class="hljs-built_in">print</span>(Graphics g, PageFormat pf, <span class="hljs-built_in">int</span> page) {
      <span class="hljs-keyword">if</span> (page &gt;= <span class="hljs-number">1</span>) <span class="hljs-keyword">return</span> Printable.NO_SUCH_PAGE;
      <span class="hljs-keyword">else</span> {
        double sf1 = pf.getImageableWidth() / (comp.getWidth() + <span class="hljs-number">1</span>);
        double sf2 = pf.getImageableHeight() / (comp.getHeight() + <span class="hljs-number">1</span>);
        double s = Math.<span class="hljs-built_in">min</span>(sf1, sf2);
        Graphics2D g2 = (Graphics2D) g;
        g2.translate((pf.getWidth() - pf.getImageableWidth()) / <span class="hljs-number">2</span>,
            (pf.getHeight() - pf.getImageableHeight()) / <span class="hljs-number">2</span>);
        g2.scale(s, s);

        comp.paint(g);
        <span class="hljs-keyword">return</span> Printable.PAGE_EXISTS;
      }
  }
}, flavor, null);
DocPrintJob job = service.createPrintJob();
PrintRequestAttributeSet attributes = new HashPrintRequestAttributeSet();
job.<span class="hljs-built_in">print</span>(doc, attributes);
</code></pre>
<p>في البداية، كنتُ قلقًا من احتمال وجود عقوبةٍ في الأداء عند استعمال الأشكال العامة، لكنّ ذلك تبيّن خلافَ ذلك. فالـ <strong>clipping (القصّ)</strong> يعمل جيّدًا إلى حدٍّ إنّه لا تُنفَّذ فعليًّا إلّا تلك العمليات على الأشكال المطلوبة لتحديث إطار العرض الحاليّ.</p>
<h2 id="227-no-swing-application-framework-غياب-إطار-لتطبيقات-swing"><bdi>22.7. No Swing Application Framework </bdi>(غياب إطار لتطبيقات Swing)</h2>
<p>معظمُ أطر واجهات المستخدم الرسومية تحمل تصوّرًا لتطبيقٍ يدير مجموعةً من المستندات ويتعامل مع القوائم وأشرطة الأدوات وأشرطة الحالة وهكذا. غير أنّ ذلك لم يكن يومًا جزءًا من واجهة Java البرمجية. وكان من المفترض أن توفّر JSR 296<sup class="footnote-ref"><a href="#fn5" id="fnref5">[5]</a></sup> إطارًا أساسيًّا لتطبيقات Swing، لكنّها خاملةٌ حاليًّا. ومن ثمّ فإنّ مطوّر تطبيق Swing أمامه خياران: أن يعيد اختراع عجلةٍ تلو الأخرى، أو أن يستند إلى إطارٍ من طرفٍ ثالث. وفي الوقت الذي كُتب فيه Violet، كانت الخياراتُ الرئيسة لإطار التطبيق هي منصّتَي Eclipse وNetBeans، وكلتاهما بدت ثقيلةً في تلك الحقبة. (وفي اليوم تتوفّر خياراتٌ أكثر، ومنها تشتقّاتُ JSR 296 مثل GUTS<sup class="footnote-ref"><a href="#fn6" id="fnref6">[6]</a></sup>.) ومن ثمّ اضطرّ Violet إلى إعادة اختراع آليّاتٍ للتعامل مع القوائم والإطارات الداخلية.</p>
<p>في Violet، تُحدَّد عناصرُ القوائم في ملفات الخصائص، على النحو التالي:</p>
<pre><code>file.save.text=Save
file.save.mnemonic=S
file.save.accelerator=ctrl S
file.save.icon=/icons/16x16/save.png
</code></pre>
<p>وتنشئ دالّةٌ مساعدة عنصرَ القائمة انطلاقًا من البادئة (وهي هنا <code>file.save</code>). أمّا اللواحق <code>.text</code> و<code>.mnemonic</code> وغيرها فما هو مسمّى اليوم بـ«<strong>convention over configuration (الاتّفاقية على حساب الإعداد)</strong>». واستعمالُ ملفات الموارد لوصف هذه الإعدادات أفضلُ بوضوحٍ من ضبط القوائم عبر نداءات الواجهة البرمجية، لأنّه يتيح الترجمةَ المحلية بسهولة. وقد أعدتُ استعمال هذه الآليّة في مشروعٍ آخر مفتوح المصدر، وهو بيئة GridWorld لتعليم علوم الحاسوب في المرحلة الثانوية<sup class="footnote-ref"><a href="#fn7" id="fnref7">[7]</a></sup>.</p>
<p>يسمح تطبيقٌ مثل Violet للمستخدمين بفتح عدّة «مستندات»، كلٌّ منها يحوي رسمًا بيانيًّا. وحين كُتب Violet للمرّة الأولى، كانت <strong>MDI (الواجهة متعددة المستندات)</strong> ما زالت مستعملةً على نطاقٍ واسع. وفي MDI، يكون للإطار الرئيس شريطُ قوائم، وتُعرض كلُّ طريقة عرضٍ لمستندٍ في إطارٍ داخليٍّ له عنوانٌ لكن بلا شريط قوائم. ويحتوي كلُّ إطارٍ داخليٍّ الإطارَ الرئيسَ، ويستطيع المستخدم تكبيرَه أو تصغيرَه (تصغيره إلى أيقونة). وهناك عملياتُ تتابع النوافذ (cascading) وبلطِرها (tiling).</p>
<p>لم يُعجب كثيرٌ من المطوّرين واجهة MDI، ومن ثمّ خرج هذا الأسلوب عن الموضة. ولمدةٍ من الزمن، اعتُبرت <strong>SDI (واجهة المستند الواحد)</strong>، التي يعرض فيها التطبيق عدّةَ إطاراتِ عليا، أفضلَ على الأرجح لأنّ تلك الإطارات يمكن معالجتها بأدوات إدارة النوافذ القياسية في نظام التشغيل المُضيف. وحين اتّضح أنّ امتلاك أعدادٍ كبيرة من النوافذ العليا ليس بالأمر جيّدٍ في النهاية، بدأت تظهر واجهاتُ ذاتِ علاماتٍ تبويب (tabbed interfaces)، تُحوى فيها المستنداتُ المتعدّدة من جديد في إطارٍ واحد، لكنّها تُعرض جميعًا بالحجم الكامل ويُنتقى بينها بعلامات التبويب. ولا يتيح ذلك للمستخدمين مقارنة مستندين جنبًا إلى جنب، لكنّه يبدو أنّه انتصر في النهاية.</p>
<p>استخدمت النسخةُ الأصلية من Violet واجهةَ MDI. وللواجهةُ البرمجية في Java ميزةُ <strong>internal frames (الإطارات الداخلية)</strong>، لكنّني اضطررتُ إلى إضافة دعمٍ للتبليط والتتابع. وبدلًا من ذلك تحوّل Alexandre إلى واجهةٍ ذاتِ علاماتِ تبويب، وهي مدعومةٌ إلى حدٍّ أفضل بالواجهة البرمجية في Java. ومن المرغوب فيه وجودُ إطارِ تطبيقاتٍ تكون فيه سياسةُ عرض المستندات شفّالةً أمام المطوّر وقابلةً للاختيار من المستخدم.</p>
<p>كما أضاف Alexandre دعمًا للـ <strong>sidebars (الأشرطة الجانبية)</strong>، وشريط الحالة، ولوحة ترحيب، و<strong>splash screen (شاشة بدء)</strong>. ولعلّه من المفيد لكلّ هذا أن يكون جزءًا من إطار تطبيقات Swing.</p>
<h2 id="228-undoredo-التراجعالإعادة"><bdi>22.8. Undo/Redo </bdi>(التراجع/الإعادة)</h2>
<p>قد يبدو تنفيذُ تراجعٍ متعدّد/إعادةٍ متعدّدة مهمةً شاقة، لكنّ حزمةَ التراجع في Swing (<a href="https://aosabook.org/en/v1/bib1.html#bib:topley:coreswing">Top00</a>، الفصل 9) توفّر إرشاداتٍ معماريةً جيّدة. فمديرُ <code>UndoManager</code> يدير مكدّسًا من كائنات <code>UndoableEdit</code>. ولكلٍّ منها دالّةُ <code>undo</code> تلغي أثرَ عملية التحرير، ودالّةُ <code>redo</code> تلغي التراجعَ (أي أنّها تنفّذ عمليةَ التحرير الأصلية). أمّا <code>CompoundEdit</code> فهو سلسلةُ عمليات <code>UndoableEdit</code> ينبغي التراجعُ عنها أو إعادُها بالكامل. ويُشجَّعك على تحديد عملياتِ تحريرٍ صغيرةٍ ذرّية (مثل إضافة حافّةٍ واحدة أو عقدةٍ واحدة أو إزالتهما في حالة الرسم البياني) تُجمَّع في <strong>compound edits (تحرير مركَّب)</strong> عند الحاجة.</p>
<p>التحدّي هو تحديد مجموعةٍ صغيرة من العمليات الذرّية، كلٌّ منها يمكن التراجعُ عنه بسهولة. وفي Violet هي:</p>
<ul>
<li>إضافة عقدةٍ أو حافّة أو إزالتهما</li>
<li>إرفاق ابنِ عقدةٍ بعقدة أو فصله عنها</li>
<li>تحريك عقدة</li>
<li>تغيير خاصيةٍ من خصائص عقدةٍ أو حافّة</li>
</ul>
<p>ولكلٍّ من هذه العمليات تراجعٌ بديهي. فمثلًا، التراجعُ عن إضافة عقدةٍ هو إزالةُ تلك العقدة، والتراجعُ عن تحريك عقدةٍ هو تحريكُها بالمتجه المعاكس.</p>
<p><img src="/arabic-cs-library/images/aosabook/v1-violet-undo.webp" alt="يجب أن يتراجع التراجع عن التغييرات البنيوية في النموذج" id="fig.vio.undo"></p>
<p>الشكل 22.6: يجب أن يتراجع التراجع عن التغييرات البنيوية في النموذج</p>
<p>لاحظ أنّ هذه العمليات الذرّية <em>ليست</em> هي نفسها إجراءاتِ واجهة المستخدم ولا دوالّ واجهة <code>Graph</code> التي تستدعيها إجراءاتُ واجهة المستخدم. فمثلًا، تأمّل مخططَ التسلسل في <a href="#fig.vio.undo">الشكل 22.6</a>، وافترض أنّ المستخدم يسحب الفأرة من شريط التنشيط إلى خطّ الحياة (lifeline) الموجود يمينًا. وحين يُفلَتُ زرُّ الفأرة، تُستدعى الدالّة:</p>
<pre><code>public boolean addEdgeAtPoints(Edge e, Point2D p1, Point2D p2)
</code></pre>
<p>تضيفُ هذه الدالّة حافّةً، غير أنّها قد تنفّذ أيضًا عملياتٍ أخرى بحسب ما تحدّده الصنفان الفرعيّان المشاركان من <code>Edge</code> و<code>Node</code>. وفي هذه الحالة سيُضاف شريطُ تنشيطٍ إلى خطّ الحياة الموجود يمينًا. ويلزم التراجعُ عن العملية إزالةَ ذلك الشريط أيضًا. ومن ثمّ فإنّ <em>النموذج</em> (في حالتنا هو الرسم البياني) يحتاج إلى تسجيل التغييرات البنيوية التي يلزم التراجعُ عنها. وليس كافيًا جمعُ عمليات المتحكّم (controller).</p>
<p>وكما تصوّرتها حزمةُ التراجع في Swing، ينبغي أن تُرسل أصنافُ الرسم البياني والعقد والحوافّ إشعاراتِ <code>UndoableEditEvent</code> إلى <code>UndoManager</code> كلّما وقع تغييرٌ بنيويّ. أمّا Violet فله تصميمٌ أكثر عموميةً، إذ يتولّى الرسمُ البياني نفسه إدارةَ الـ <strong>listeners (المستمِعين)</strong> للواجهة التالية:</p>
<pre><code>public interface GraphModificationListener
{
  void nodeAdded(Graph g, Node n);
  void nodeRemoved(Graph g, Node n);
  void nodeMoved(Graph g, Node n, double dx, double dy);
  void childAttached(Graph g, int index, Node p, Node c);
  void childDetached(Graph g, int index, Node p, Node c);
  void edgeAdded(Graph g, Edge e);
  void edgeRemoved(Graph g, Edge e);
  void propertyChangedOnNodeOrEdge(Graph g, PropertyChangeEvent event);
}
</code></pre>
<p>يثبّت الإطارُ مستمعًا في كلّ رسمٍ بياني يكون جسرًا إلى مدير التراجع. ولأغراض دعم التراجع، فإنّ إضافة دعمٍ عامٍّ للمستمِعين إلى النموذج هي <strong>overdesigned (تصميمٌ زائد)</strong>—فيمكن لعمليات الرسم البياني أن تتفاعل مباشرةً مع مدير التراجع. غير أنّني أردتُ أيضًا دعمَ ميزةٍ تجريبيةٍ للتحرير التعاونيّ.</p>
<p>إن أردتَ دعمَ التراجع/الإعادة في تطبيقك، فكّر بعنايةٍ في العمليات الذرّية في نموذجك (لا في واجهة المستخدم). وفي النموذج، أطلق الأحداث (fire events) حين يقع تغييرٌ بنيويّ، ودعْ مديرَ التراجع في Swing يجمع هذه الأحداث ويجمّعها في مجموعات.</p>
<h2 id="229-plugin-architecture-معمارية-الإضافات"><bdi>22.9. Plugin Architecture </bdi>(معمارية الإضافات)</h2>
<p>بالنسبة إلى مبرمجٍ متمرّسٍ في <strong>2D graphics (الرسوميات ثنائية الأبعاد)</strong>، ليس من الصعب إضافة نوعٍ جديدٍ من المخطّطات إلى Violet. فمخطّطاتُ الأنشطة مثلًا تبرّع بها طرفٌ ثالث. وحين احتجتُ إلى إنشاء مخطّطات سكك الحديد ومخطّطات الـ <strong>ER (الكيانات والعلاقات)</strong>، وجدتُ كتابةَ إضافاتِ Violet أسرعَ من الانشغال بـ Visio أو Dia. (وكلُّ نوعٍ من المخطّطات استغرق يومًا لتنفيذه.)</p>
<p>لا تتطلّب هذه التنفيذاتُ معرفةً بإطار Violet كاملًا، بل كلُّ ما يلزم هو واجهاتُ الرسم البياني والعقد والحوافّ وتنفيذاتها المساعدة. ومن أجل تسهيل الأمر على المساهمين أن ينفصلوا عن تطوّر الإطار، صمّمتُ معماريةَ إضافاتٍ بسيطة.</p>
<p>بالطبع، تملك برامجٌ كثيرة معماريةَ إضافات، بعضها في غاية الإتقان. وحين اقترح أحدهم أن يدعم Violet معيار OSGi، ارتجفتُ وبدلًا من ذلك نفّذتُ أبسط شيءٍ يعمل.</p>
<p>يكفي أن يُنتج المساهمون ملفَّ JAR يحتوي تنفيذاتهم للرسم البياني والعقد والحوافّ ثمّ يضعونه في دليل <code>plugins</code>. وحين يبدأ Violet، يحمّل تلك الإضافات باستعمال صنف <code>ServiceLoader</code> في Java. وقد صُمِّم هذا الصنف لتحميل خدماتٍ مثل محرّكات JDBC. ويحمّل <code>ServiceLoader</code> ملفات JAR التي تَعِد بتقديم صنفٍ يُنفِّذ واجهةً معيّنة (وفي حالتنا الواجهةُ <code>Graph</code>).</p>
<p>يجب أن يحتوي كلُّ ملف JAR على دليلٍ فرعيٍّ اسمه <code>META-INF/services</code> يحوي ملفًّا اسمُه الاسمُ الـ <strong>fully qualified (المؤهَّل تمامًا)</strong> لصنف الواجهة (مثل <code>com.horstmann.violet.Graph</code>)، ويحتوي هذا الملف على أسماء جميع الأصناف المنفِّذة، اسمًا واحدًا في كلّ سطر. ويُنشئ <code>ServiceLoader</code> محمِّلَ أصنافٍ لدليل الإضافات، ثمّ يحمّل جميع الإضافات:</p>
<pre><code>ServiceLoader&lt;Graph&gt; graphLoader = ServiceLoader.load(Graph.class, classLoader);
for (Graph g : graphLoader) // ServiceLoader&lt;Graph&gt; implements Iterable&lt;Graph&gt;
  registerGraph(g);
</code></pre>
<p>وهذه ميزةٌ بسيطةٌ ونافعةٌ في Java القياسية قد تجدها قيّمةً لمشاريعك الخاصّة.</p>
<h2 id="2210-conclusion-الخاتمة"><bdi>22.10. Conclusion </bdi>(الخاتمة)</h2>
<p>مثل كثيرٍ من مشاريع المصادر المفتوحة، وُلد Violet من حاجةٍ لم تكن ملبَّاةً—وهي رسمُ مخطّطات UML بسيطةٍ بأقلّ قدرٍ من المتاعب. وقد جعل Violet ممكنًا لاتّساع منصّة Java SE الهائل، وهو يستمدّ من مجموعةٍ متنوّعةٍ من التقنيات التي تشكّل جزءًا من تلك المنصّة. وقد وصفتُ في هذا الفصل كيف يستعمل Violet تقنياتِ Java Beans، والحفظِ الدائم، وJava Web Start، وJava 2D، والتراجعِ والإعادة في Swing، وآليّةِ تحميل الخدمات. وهذه التقنيات ليست مفهومةً دائمًا بقدر أساسيات Java وSwing، لكنّها تستطيع أن تبسّط إلى حدٍّ كبير معماريةَ تطبيقٍ مكتبيّ. وقد أتاحت لي، بوصفي المطوّرَ الوحيد في البداية، أن أُنتج تطبيقًا ناجحًا في بضعة أشهرٍ من العمل بدوامٍ جزئي. كما جعل الاعتمادُ على هذه الآليّات القياسية الأمرَ أيسر على الآخرين في تحسين Violet واستخراج أجزاءٍ منه إلى مشاريعهم الخاصّة.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>في ذلك الحين، لم يكن لي علمٌ ببرنامج UMLGraph المحمود لـ Diomidis Spinellis <a href="https://aosabook.org/en/v1/bib1.html#bib:spinellis:umlgraph">Spi03</a> <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn2" class="footnote-item"><p><code>http://jung.sourceforge.net</code> <a href="#fnref2" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn3" class="footnote-item"><p><code>http://www.omg.org/technology/documents/formal/xmi.htm</code> <a href="#fnref3" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn4" class="footnote-item"><p><code>http://jcp.org/en/jsr/detail?id=57</code> <a href="#fnref4" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn5" class="footnote-item"><p><code>http://jcp.org/en/jsr/detail?id=296</code> <a href="#fnref5" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn6" class="footnote-item"><p><code>http://kenai.com/projects/guts</code> <a href="#fnref6" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn7" class="footnote-item"><p><code>http://horstmann.com/gridworld</code> <a href="#fnref7" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,p={book:e,chapter:n,chapterTitle:s,slug:a,title:t,headings:o,html:l};export{e as book,n as chapter,s as chapterTitle,p as default,o as headings,l as html,a as slug,t as title};
