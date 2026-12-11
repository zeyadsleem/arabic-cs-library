# Heading exceptions

The library rule is that a heading carries both halves: `English (عربي)`, English
first. It exists so a reader can match a heading to the English term it comes
from.

That only works when an English original exists. A course built from video
lessons has no English headings: its English side is a transcript, and the
speaker's headings are their own framing. Inventing an English half for
"لماذا كُتبت التحية بالصينية" would be a claim about a source that does not say
it. So the rule is narrowed, once, for that class of course.

## The class rule for transcript-based courses

- A heading that names a documented concept takes the English half, and the
  wording comes from the document that names it: the Go specification,
  Effective Go, or the language tour. Never a paraphrase of our own.
- A heading that is the speaker's own framing stays Arabic-only. It is listed
  here as a count, not row by row.
- Page titles are unaffected: every course's title still carries both halves,
  because the lesson's own English title is in its source frontmatter.

## Members

### go-production

- 37 pages, 226 headings.
- 27 headings now carry an English half taken from Effective Go, the Go
  specification or the tour: Names, Commentary, Formatting, Semicolons,
  Redeclaration and reassignment, Named result parameters, Printing, The blank
  identifier, Embedding, Methods, Pointers vs. Values, Channels, sync.Mutex,
  Interfaces, Interfaces and other types, Type assertions, Type switch, Range,
  Length and capacity, Conversions, Constants, Method sets, Type identity,
  Assignability, Struct types, Arrays, Function values.
- Two near-matches were deliberately left Arabic-only: "التنسيق ليس نقاشًا" (the
  speaker's claim, not the document's heading, so pairing it with Formatting
  would assert a match that is not there) and "المزامنة التقليدية" (a category
  where sync.Mutex is one type). A near-match is not good enough for this rule.
- 186 headings stay Arabic-only (the count is check-headings' own, not an estimate): the speaker's framing ("لماذا كُتبت التحية
  بالصينية", "المنطق وراء كل اختيار", "الحذف، وسؤال «هل المفتاح موجود؟»") and the
  "المراجع" heading that closes every page.
- Reason: `content-src/go-production/*.md` are YouTube transcript pages with no
  headings at all, so there is no English heading text to borrow.

### go-tasker

- 50 pages, 219 headings, 0 violations: every heading already carries both
  halves, so this course needs no exception. Its 50 page titles took their
  English half from the lesson source frontmatter.

### algorithms-unplugged

- 48 pages, 283 headings, 81 violations after this pass (was 187).
- The course is unaudited: there is no English source in `content-src/`, so a
  heading's English has to come from the page itself. The 24 chapter titles and
  24 H1s take theirs from the book's own published table of contents, which every
  page declares as its `source`
  (https://link.springer.com/book/10.1007/978-3-642-15328-0).
- 25 section headings take an English half built from the page's own vocabulary,
  under the rule that every English word in the new heading appears in that page's
  body. Six first attempts were refused by that rule and are exceptions here.
- 32 structural headings carry the library's fixed English instead: Introduction,
  Discussion, Conclusion, Further Reading, Acknowledgments, References, plus four
  composite ones (Links and References, FAQ and Further Reading, Notes on the
  Fingerprint Theorem, Concluding Notes). These are furniture, not terms, and they
  read the same in every course.
- The 81 below stay Arabic-only. 66 name a concept the page never names in English;
  15 are questions or prose framings rather than terms. Writing an English half for
  either would put a word in the navigation that the book never uses.

| Page | Line | As it stands | Why it stays Arabic-only |
| --- | --- | --- | --- |
| ch18_poker_by_email--index.md | 21 | كيفية خلط الأوراق وتوزيعها | a question or a prose framing, not a term |
| ch18_poker_by_email--index.md | 33 | كيفية المزايدة | a question or a prose framing, not a term |
| ch18_poker_by_email--index.md | 37 | كيفية استبدال الأوراق | a question or a prose framing, not a term |
| ch18_poker_by_email--index.md | 55 | كيفية التحقق من عدم الغش | a question or a prose framing, not a term |
| ch18_poker_by_email--index.md | 72 | المظاريف الإلكترونية | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 78 | كيفية خلط الأوراق وتوزيعها على بوب | a question or a prose framing, not a term |
| ch18_poker_by_email--index.md | 112 | كيفية استبدال الأوراق | a question or a prose framing, not a term |
| ch18_poker_by_email--index.md | 118 | وصف رياضي | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 126 | توزيع الأوراق على اللاعبين كليهما | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 140 | الالتزام بجداول الترميز المختارة | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 146 | وضع الأوراق في المظاريف | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 152 | توزيع الأوراق على أليس | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 156 | توزيع الأوراق على بوب | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 160 | إسقاط الأوراق | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 164 | خصائص المظاريف الإلكترونية | the page names this concept only in Arabic, never in English |
| ch18_poker_by_email--index.md | 174 | كيفية التحقق من غش الخصم | a question or a prose framing, not a term |
| ch18_poker_by_email--index.md | 178 | البوكر بأكثر من لاعبين | the page names this concept only in Arabic, never in English |
| ch19_fingerprinting--index.md | 13 | كيف نقارن نصوصًا طويلة عبر الهاتف | a question or a prose framing, not a term |
| ch19_fingerprinting--index.md | 27 | النصوص بوصفها متتاليات من الأعداد والحساب المعياري | the page names this concept only in Arabic, never in English |
| ch19_fingerprinting--index.md | 218 | البروتوكول | the page names this concept only in Arabic, never in English |
| ch20_hashing--index.md | 41 | التجزئة الآمنة | the page names this concept only in Arabic, never in English |
| ch20_hashing--index.md | 67 | التجزئة في القواميس | the page names this concept only in Arabic, never in English |
| ch20_hashing--index.md | 109 | تخزين عنصر بيانات z بمفتاح x | the page names this concept only in Arabic, never in English |
| ch20_hashing--index.md | 113 | البحث عن عنصر بيانات يقابل المفتاح x | the page names this concept only in Arabic, never in English |
| ch21_codes--index.md | 75 | أين تُستخدم الشيفرات؟ | a question or a prose framing, not a term |
| ch21_codes--index.md | 227 | أماكن للبدء في البحث عن مزيد من المعلومات | the page names this concept only in Arabic, never in English |
| ch23_numbers_into_words--index.md | 43 | تطوير الخوارزمية خطوة بخطوة | the page names this concept only in Arabic, never in English |
| ch23_numbers_into_words--index.md | 66 | تقسيم الأعداد إلى مجموعات من ثلاث خانات … | the page names this concept only in Arabic, never in English |
| ch23_numbers_into_words--index.md | 81 | … وتوليد الكلمات الإنجليزية | the page names this concept only in Arabic, never in English |
| ch23_numbers_into_words--index.md | 175 | الدروس المستفادة | the page names this concept only in Arabic, never in English |
| ch23_numbers_into_words--index.md | 187 | ما تقرأه وتجربه بنفسك | a question or a prose framing, not a term |
| ch24_majority--index.md | 27 | خوارزمية الأغلبية | the page names this concept only in Arabic, never in English |
| ch24_majority--index.md | 90 | صحّة خوارزمية الأغلبية | the page names this concept only in Arabic, never in English |
| ch24_majority--index.md | 101 | كم عدد المقارنات اللازمة؟ | a question or a prose framing, not a term |
| ch24_majority--index.md | 177 | التطبيقات والامتدادات | the page names this concept only in Arabic, never in English |
| ch24_majority--index.md | 183 | ماذا نتعلّم من حلول مسألة الأغلبية؟ | a question or a prose framing, not a term |
| ch25_random_numbers--index.md | 27 | لعبة تكتيكية: «مقص وورقة وحجرة» | the page names this concept only in Arabic, never in English |
| ch25_random_numbers--index.md | 39 | أمثلة على الحساب المتبقي | the page names this concept only in Arabic, never in English |
| ch25_random_numbers--index.md | 48 | توضيح الحساب المتبقي | the page names this concept only in Arabic, never in English |
| ch25_random_numbers--index.md | 102 | السلوك الدوري | the page names this concept only in Arabic, never in English |
| ch25_random_numbers--index.md | 106 | محاكاة مولّدات الأعداد العشوائية الحقيقية | the page names this concept only in Arabic, never in English |
| ch25_random_numbers--index.md | 112 | خوارزمية مقص وورقة وحجرة | the page names this concept only in Arabic, never in English |
| ch26_matchstick_game--index.md | 25 | التعلّم من أمثلة صغيرة | the page names this concept only in Arabic, never in English |
| ch26_matchstick_game--index.md | 44 | خوارزمية لحساب استراتيجية الفوز | the page names this concept only in Arabic, never in English |
| ch26_matchstick_game--index.md | 77 | زمن تشغيل الخوارزمية | the page names this concept only in Arabic, never in English |
| ch26_matchstick_game--index.md | 117 | امتدادات وخلفية | the page names this concept only in Arabic, never in English |
| ch27_scheduling_tournaments--index.md | 36 | إنشاء الجداول الزمنية | the page names this concept only in Arabic, never in English |
| ch27_scheduling_tournaments--index.md | 110 | جداول بتعيينات اللعب على الأرض وخارجها | the page names this concept only in Arabic, never in English |
| ch28_eulerian_circuits--index.md | 37 | متى توجد دورة أويلرية؟ | a question or a prose framing, not a term |
| ch28_eulerian_circuits--index.md | 43 | إيجاد الدورات الأويلرية | the page names this concept only in Arabic, never in English |
| ch28_eulerian_circuits--index.md | 116 | عن سعاة البريد وجامعي القمامة | the page names this concept only in Arabic, never in English |
| ch29_high_speed_circles--index.md | 19 | رسم الدوائر: فلنُبقِ الأمر بسيطًا! | the page names this concept only in Arabic, never in English |
| ch29_high_speed_circles--index.md | 73 | خوارزمية Bresenham للدوائر | the page names this concept only in Arabic, never in English |
| ch29_high_speed_circles--index.md | 221 | مبارزة سرعة | the page names this concept only in Arabic, never in English |
| ch30_gauss_seidel--index.md | 13 | تمرين تمهيدي: كرة القدم | the page names this concept only in Arabic, never in English |
| ch30_gauss_seidel--index.md | 37 | حساب درجة الحرارة في قضيب (بُعد واحد) | the page names this concept only in Arabic, never in English |
| ch30_gauss_seidel--index.md | 67 | حساب درجة الحرارة على صفيحة (بُعدان) | the page names this concept only in Arabic, never in English |
| ch31_dynamic_programming--index.md | 15 | النموذج الرياضي | the page names this concept only in Arabic, never in English |
| ch31_dynamic_programming--index.md | 60 | حساب المسافة التطورية | the page names this concept only in Arabic, never in English |
| ch32_shortest_paths--index.md | 39 | خوارزمية Dijkstra | the page names this concept only in Arabic, never in English |
| ch33_minimum_spanning_trees--index.md | 21 | مشروع الجسر لدى عشيرة Algo | the page names this concept only in Arabic, never in English |
| ch33_minimum_spanning_trees--index.md | 49 | بناء الجسور بعد الإعصار | the page names this concept only in Arabic, never in English |
| ch33_minimum_spanning_trees--index.md | 73 | خوارزميتا Prim وKruskal | the page names this concept only in Arabic, never in English |
| ch34_maximum_flows--index.md | 181 | بعض الأسئلة المفتوحة | the page names this concept only in Arabic, never in English |
| ch34_maximum_flows--index.md | 186 | لماذا ينجح؟ | a question or a prose framing, not a term |
| ch34_maximum_flows--index.md | 203 | خاتمة | the page names this concept only in Arabic, never in English |
| ch34_maximum_flows--index.md | 207 | الحل | the page names this concept only in Arabic, never in English |
| ch35_marriage_broker--index.md | 31 | 35.2 المبدأ الأساسي للإجراء | the page names this concept only in Arabic, never in English |
| ch35_marriage_broker--index.md | 140 | 35.5 مبرهنة الزواج | the page names this concept only in Arabic, never in English |
| ch35_marriage_broker--index.md | 148 | 35.6 أين تحتاج الخوارزمية إلى مبرهنة الزواج | the page names this concept only in Arabic, never in English |
| ch35_marriage_broker--index.md | 172 | 35.7 تحليل الزمن | the page names this concept only in Arabic, never in English |
| ch36_smallest_circle--index.md | 47 | لماذا ينجح هذا | a question or a prose framing, not a term |
| ch37_online_algorithms--index.md | 13 | مسألة استئجار الزلّاجات | the page names this concept only in Arabic, never in English |
| ch38_bin_packing--index.md | 21 | المسألة الفورية «الانتقال بأقلّ تكلفة» | the page names this concept only in Arabic, never in English |
| ch38_bin_packing--index.md | 58 | تحليل الخوارزميتين | the page names this concept only in Arabic, never in English |
| ch39_knapsack--index.md | 63 | خوارزمية Nemhauser–Ullmann | the page names this concept only in Arabic, never in English |
| ch40_travelling_salesman--index.md | 25 | طريقة القوة الغاشمة | the page names this concept only in Arabic, never in English |
| ch40_travelling_salesman--index.md | 56 | البرمجة الديناميكية | the page names this concept only in Arabic, never in English |
| ch40_travelling_salesman--index.md | 117 | الحلول التقريبية | the page names this concept only in Arabic, never in English |
| ch41_simulated_annealing--index.md | 70 | مسألة البائع المتجول | the page names this concept only in Arabic, never in English |
| ch41_simulated_annealing--index.md | 92 | تطبيقات أخرى | the page names this concept only in Arabic, never in English |
