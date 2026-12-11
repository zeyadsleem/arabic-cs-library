---
title: "Authentication, Authorization, and Multi-Tenancy (المصادقة والتخويل وتعدّد المستأجرين)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/authentication-and-authorization"
---

**authentication (المصادقة)** وـ **authorization (التخويل)** وتعدّد المستأجرين ثلاث مشكلات تنزع فرق الواجهات الأمامية في المؤسسات إلى اعتبارها «عمل شخص آخر» حتى تصير عملها هي. يتولّى مزوّد الهوية أمر authentication، ويفرض **server (الخادم)** الأذونات، ويدير فريق المنصة المستأجرين — والواجهة الأمامية فقط… تستدعي واجهة API وتأمل أن يكون كل شيء على ما يرام.

وهذا ينجح حتى تحتاج إلى تصيير واجهة تُخفي زر «حذف المؤسسة» عن غير المديرين، وتُظهر هوية بصرية خاصة بمستأجر دون إعادة نشر كاملة، وتتعامل مع تحديث **token (الرمز)** (token) دون مقاطعة نموذج يملؤه المستخدم منذ عشرين دقيقة، وتفعل كل هذا عبر خمس واجهات أمامية مصغّرة منشورة باستقلال لكل منها رأيها في أين يوجد المستخدم الحالي.

يغطي هذا القسم الهموم الخاصة بالواجهة الأمامية: كيف تعمل بروتوكولات الهوية عند حدّ المتصفح، وأين ينبغي أن تعيش tokens (وأين لا ينبغي)، وكيف تُنمذج authorization في الواجهة دون تكرار منطق server، وكيف يعمل التوجيه والسمات (theming) متعددو المستأجرين عمليًا.

## Authentication protocols in the enterprise (بروتوكولات المصادقة في المؤسسات)

authentication المؤسسية ليست بروتوكولًا واحدًا. إنها كومة من البروتوكولات متراكبة بعضها فوق بعض، يحلّ كل منها مشكلة مختلفة، ومهمة الواجهة الأمامية أن تشارك في المراسم دون أن تصبح الحلقة الأمنية الأضعف.

### SAML, OAuth 2.0, and OpenID Connect (بروتوكولات SAML وOAuth 2.0 وOpenID Connect)

تهيمن ثلاثة بروتوكولات على الهوية المؤسسية، وهي غير قابلة للتبادل.

**SAML 2.0** هو أساس الدخول الموحّد (SSO) المؤسسي التقليدي. يستخدم تأكيدات قائمة على XML لنقل بيانات authentication بين مزوّد هوية (مثل Okta أو Microsoft Entra ID) ومزوّد خدمة (تطبيقك). يُعاد توجيه المستخدم إلى مزوّد الهوية، ويُصادق هناك — غالبًا مقابل Active Directory — ثم يُعاد توجيهه راجعًا بتأكيد موقّع. لا يرى التطبيق كلمة مرور المستخدم قط. بروتوكول SAML مطوّل ومثقل بـ XML، لكنه راسخ بعمق في تطبيقات القوى العاملة المتصلة بأدلة الشركات. تصف [وثائق منصة الهوية من Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization) مسار SAML بالتفصيل.

**OAuth 2.0** إطار *تخويل*. يجيب عن «ما المسموح لهذا العميل أن يفعله بالنيابة عن المستخدم؟» لا «من المستخدم؟». يصدر OAuth رموز وصول (access tokens) تمنح أذونات محدودة النطاق على الموارد. وهو أساس تخويل الـ API عبر الويب الحديث.

**OpenID Connect** (OIDC) طبقة *هوية* مبنية فوق OAuth 2.0. يجيب عن «من المستخدم؟» بإضافة رمز هوية (ID token) — وهو JWT يحمل ادّعاءات عن المستخدم المُصادَق — إلى مسار OAuth. تصفه [وثائق OIDC نفسها](https://openid.net/developers/how-connect-works/) بأنه يقدّم إجابة قابلة للتحقّق عن «ما هوية الشخص الذي يستخدم المتصفح حاليًا؟»

```
graph TD
    subgraph "Protocol Stack"
        OIDC["OpenID Connect<br/>(Identity Layer)"]
        OAuth["OAuth 2.0<br/>(Authorization Framework)"]
        HTTP["HTTP / TLS"]
    end

    OIDC --> OAuth
    OAuth --> HTTP

    OIDC -.- IDToken["ID Token (JWT)<br/>Who is the user?"]
    OAuth -.- AccessToken["Access Token<br/>What can they do?"]
```

الفرق العملي مهم. في سياق مؤسسي، غالبًا ما يكون SAML الخيار لتطبيقات القوى العاملة الداخلية المتصلة بأدلة قديمة، بينما يُفضَّل OIDC للبوابات الجديدة المواجهة للعملاء وتطبيقات الجوال. وتشغّل مؤسسات كثيرة الاثنين معًا — SAML لأدوات الموظفين التي سبقت الانتقال إلى السحابة، وOIDC لكل ما بُني في السنوات الخمس الأخيرة.

| الخصيصة | SAML 2.0 | OpenID Connect | OAuth 2.0 |
| --- | --- | --- | --- |
| **الهدف الأساسي** | اتحاد الهوية / الدخول الموحّد | التحقّق من الهوية | تخويل الموارد |
| **صيغة البيانات** | XML | JSON / JWT | JSON / JWT |
| **النقل** | إعادات توجيه المتصفح | ملائم لـ API / REST | ملائم لـ API / REST |
| **مزوّد الهوية المعتاد** | Active Directory، Okta | Google، Auth0، Entra ID | GitHub، Salesforce، Stripe |
| **الأفضل لـ** | تطبيقات القوى العاملة القديمة | تطبيقات السحابة/الجوال الحديثة | تفويض الوصول إلى API |

### The Authorization Code Flow (مسار رمز التخويل)

للتطبيقات القائمة في المتصفح، مسار OIDC المعياري هو **مسار رمز authorization مع PKCE** (مفتاح إثبات لتبادل token). صُمّم PKCE أصلًا لتطبيقات الجوال لكنه صار اليوم التوصية لكل العملاء العامّين، بمن فيهم تطبيقات الصفحة الواحدة (SPAs).

```
sequenceDiagram
    participant Browser as Browser (SPA)
    participant Auth as Authorization Server
    participant API as Resource API

    Browser->>Browser: Generate code_verifier + code_challenge
    Browser->>Auth: /authorize?code_challenge=...&redirect_uri=...
    Auth-->>Browser: Login page
    Browser->>Auth: User enters credentials
    Auth-->>Browser: Redirect with authorization code
    Browser->>Auth: /token (code + code_verifier)
    Auth-->>Browser: ID token + access token
    Browser->>API: Request with access token
    API-->>Browser: Protected resource
```

الـ `code_verifier` سلسلة عشوائية يولّدها العميل. والـ `code_challenge` تجزئة SHA-256 لتلك السلسلة، تُرسَل مع طلب authorization الأولي. وحين يستبدل العميل رمز authorization بـ tokens، يرسل الـ `code_verifier` الأصلي. فيُجزّئه خادم authorization ويقارن — فإن تطابقا، لم يُعترض token ويُعاد تشغيله من مهاجم. يُغلق PKCE هجوم اعتراض رمز authorization دون الحاجة إلى سرّ عميل، وهو ما لا تستطيع التطبيقات القائمة في المتصفح تخزينه بأمان.

## Token management in single page applications (إدارة الرموز في تطبيقات الصفحة الواحدة)

تواجه تطبيقات الصفحة الواحدة توتّرًا جوهريًا: فهي تحتاج tokens لاستدعاء الـ APIs، لكنها تعمل بالكامل في المتصفح، حيث يكون أي شيء مخزّن متاحًا نظريًا للسكربتات الخبيثة.

### Where tokens should not live (أين لا ينبغي أن تعيش الرموز)

انتقلت الصناعة بحسم بعيدًا عن تخزين tokens في `localStorage` أو `sessionStorage`. فكلاهما متاح لأي JavaScript تعمل في أصل التطبيق، ما يعني أن ثغرة XSS واحدة — وسم `<script>` واحد يُحقن عبر اعتمادية مخترقة، أو معامل استعلام منعكس، أو إدخال مستخدم غير مُنقّى — يمكن أن يسرّب كل رمز ويرسله إلى خادم المهاجم. يصف [دليل BFF من FusionAuth](https://fusionauth.io/blog/backend-for-frontend) هذه المخاطرة الجوهرية: فالبيانات في تخزين المتصفح يمكن أن تصل إليها JavaScript وتُرسَل إلى مكان آخر لانتحال هوية المستخدم.

### The Backend-for-Frontend pattern (نمط الواجهة الخلفية للواجهة الأمامية)

الجواب الحديث هو **نمط الواجهة الخلفية للواجهة الأمامية (BFF)**، المشروح بالتفصيل في قسم [خوادم الواجهات](https://stevekinney.com/courses/enterprise-ui/backends-for-frontends). وبالنسبة إلى authentication تحديدًا، يعمل الـ BFF كعميل OAuth سريّ: يستقبل رمز authorization، ويستبدله بـ tokens، ويخزّنها من جهة server (عادةً في Redis أو مخزن جلسات مشفّر)، ويصدر ملف تعريف ارتباط جلسة للمتصفح.

```typescript
// Simplified BFF token exchange
app.get('/auth/callback', async (request, response) => {
  const { code } = request.query;

  const tokens = await authClient.exchangeCode(code, {
    clientId: process.env.OIDC_CLIENT_ID,
    clientSecret: process.env.OIDC_CLIENT_SECRET,
    redirectUri: `${process.env.APP_URL}/auth/callback`,
  });

  // Tokens stay server-side. The browser gets a session cookie.
  request.session.accessToken = tokens.accessToken;
  request.session.refreshToken = tokens.refreshToken;
  request.session.idToken = tokens.idToken;

  response.redirect('/');
});
```

*ملاحظة:* الـ BFF عميل *سريّ* — يملك سرّ عميل لا يراه المتصفح قط.

يُوسَم ملف تعريف ارتباط **session (الجلسة)** بـ `HttpOnly` (لا تستطيع JavaScript قراءته)، و`Secure` (يُرسَل فقط عبر HTTPS)، و`SameSite=Strict` (لا يُرسَل في **requests (الطلبات)** عابرة الأصل). ولأن ملف تعريف الارتباط `HttpOnly`، يمكن لهجوم XSS ناجح أن يجري طلبات *بالنيابة عن* المستخدم خلال مدة session، لكنه لا يستطيع سرقة tokens واستخدامها من جهاز آخر. وهذا تقليص ذو معنى لنطاق الضرر.

| نمط التخزين | أين تعيش tokens | خطر XSS | خطر سرقة tokens |
| --- | --- | --- | --- |
| `localStorage` | JavaScript في المتصفح | وصول كامل إلى tokens | مرتفع |
| `sessionStorage` | JavaScript في المتصفح | وصول كامل إلى tokens (محدود بالتبويب) | مرتفع |
| **BFF + ملف تعريف ارتباط** | جلسة من جهة server | إساءة استخدام session فقط (لا تسريب) | منخفض |

### Token lifecycle: refresh and renewal (دورة حياة الرمز: التحديث والتجديد)

رموز الوصول قصيرة العمر عن قصد — عادةً من 15 دقيقة إلى ساعة — حتى تكون نافذة فائدة token المسروق محدودة. أما رموز التحديث (refresh tokens) فطويلة العمر وتُستخدم للحصول على رموز وصول جديدة دون إجبار المستخدم على إعادة authentication.

بالنسبة إلى العملاء العامّين (تطبيقات الصفحة الواحدة بلا BFF)، التوصية الحالية هي **تدوير رمز التحديث**: في كل مرة يُستخدم فيها رمز تحديث، يُبطله خادم authorization ويصدر واحدًا جديدًا. فإن ظهر token القديم مرة أخرى، فهذه إشارة واضحة إلى سرقة، فيُبطِل server سلسلة tokens كاملة. تصف [وثائق Okta لرموز التحديث](https://developer.okta.com/docs/guides/refresh-tokens/main/) آلية التدوير هذه بالتفصيل.

مع وجود BFF، يصبح التحديث أبسط. يحتفظ الـ BFF برمز التحديث من جهة server ويحصل على رموز وصول جديدة بصمت عند انتهائها. ولا يشارك المتصفح في التجديد قط — بل يواصل إرسال ملف تعريف ارتباط جلسته فقط، ويضمن الـ BFF أن رمز الوصول الكامن حديث.

```
sequenceDiagram
    participant Browser
    participant BFF
    participant Auth as Auth Server
    participant API

    Browser->>BFF: GET /api/data (session cookie)
    Note over BFF: Access token expired
    BFF->>Auth: POST /token (refresh_token)
    Auth-->>BFF: New access token + new refresh token
    Note over BFF: Tokens updated in session store
    BFF->>API: GET /data (new access token)
    API-->>BFF: Response
    BFF-->>Browser: Response
    Note over Browser: User noticed nothing
```

### Session management (إدارة الجلسات)

تحتاج تطبيقات المؤسسات أكثر من مجرد «مسجّل الدخول» أو «مسجّل الخروج». تشمل متطلبات session الشائعة:

- **الجلسات المنزلقة**: يمتد الانتهاء ما دام المستخدم نشطًا. ولا ينبغي إجبار مستخدم يعمل ثماني ساعات على إعادة authentication في منتصف مهمة.
- **المهلات المطلقة**: حدّ صارم تُشترط بعده إعادة authentication بصرف النظر عن النشاط. يخفّف هذا من خطر طرفية مهجورة بجلسة نشطة.
- **حدود الجلسات المتزامنة**: تقييد المستخدم بجلسة أو جلستين نشطتين يمنع مشاركة الحسابات ويحدّ من بصمة حساب مخترق. فـ Salesforce، مثلًا، تتيح للمسؤولين [تهيئة حدود الجلسات المتزامنة](https://help.salesforce.com/s/articleView?id=xcloud.security_login_flow_limit_concurrent_sessions.htm&language=en_US&type=5) عبر مسارات تسجيل الدخول.

### CSRF protection (الحماية من CSRF)

حتى مع ملفات تعريف ارتباط `HttpOnly` وBFF، يبقى تزوير requests عابر المواقع (CSRF) تهديدًا. لا تستطيع صفحة خبيثة *قراءة* ملف تعريف ارتباط session، لكن المتصفح سيرسله تلقائيًا في أي طلب إلى أصل الـ BFF.

الدفاعات المعيارية:

- **`SameSite=Strict`** على ملف تعريف ارتباط session يمنع المتصفح من إرساله في requests عابرة الأصل. وهذا أقوى دفاع على مستوى ملف تعريف الارتباط لكنه يكسر التنقّل الشرعي عابر المواقع (مثل النقر على رابط من بريد إلكتروني).
- **`SameSite=Lax`** حلّ وسط شائع: يُرسَل ملف تعريف الارتباط في التنقّلات العلوية (طلبات GET من روابط خارجية) لكن لا في طلبات POST أو نداءات API من أصول أخرى.
- **شرط ترويسة مخصّصة**: اشترط ترويسة مخصّصة مثل `X-Requested-With` في كل نداءات API. يفرض المتصفح فحصًا مسبقًا لـ CORS على requests عابرة الأصل ذات الترويسات المخصّصة، ويمكن للـ BFF أن يرفض أي طلب تنقصه الترويسة.

## Authorization models (نماذج التخويل)

تخبرك authentication *من* المستخدم. ويخبرك authorization *بما يمكنه فعله*. هذان هَمّان مختلفان جوهريًا، وخلطهما هو السبيل الذي تنتهي به الفرق إلى منطق أذونات متفرّق عبر دستة ملفات وسيط وثلاثة خطّافات في الواجهة الأمامية وجدول Google مشترك لا يحدّثه أحد.

### RBAC: roles and their limits (RBAC: الأدوار وحدودها)

**التحكّم في الوصول القائم على الأدوار** هو نقطة البداية الأكثر شيوعًا. يُسنَد المستخدمون إلى أدوار (`Admin`، `Editor`، `Viewer`)، وتُربَط الأدوار بأذونات، ويفحص التطبيق الدور قبل السماح بإجراء.

```typescript
// Simple RBAC check
function canDeleteProject(user: User): boolean {
  return user.roles.includes('admin');
}
```

إن RBAC سهل الفهم وسهل التنفيذ. وله أيضًا نمط فشل موثّق جيدًا: **انفجار الأدوار**. فمع نمو المؤسسة وصيرورة الأذونات أكثر تفصيلًا، ينتهي بك الأمر إلى إنشاء أدوار مثل `billing-admin-east-coast-read-only` لأن الأدوار الموجودة لا تلتقط التوليفة الدقيقة من الأذونات التي يحتاجها أحدهم. يصف [مقارنة التحكّم في الوصول من Oso](https://www.osohq.com/learn/rbac-vs-abac-vs-pbac) هذا التضخّم بأنه المشكلة الجوهرية في قابلية توسّع RBAC الصرف.

### ABAC: attributes and context (ABAC: الخصائص والسياق)

**التحكّم في الوصول القائم على الخصائص** يقيّم السياسات بناءً على خصائص المستخدم والمورد والبيئة. فبدل ربط المستخدمين بأدوار ثابتة، يقيّم ABAC قواعد ديناميكية:

```
// Pseudocode: ABAC policy
allow if:
  user.department == resource.department
  AND user.clearance >= resource.sensitivity
  AND request.time is within business_hours
```

إن ABAC قوي لأنه يتعامل مع قرارات حساسة للسياق دون إنشاء دور جديد لكل توليفة من الشروط. وهو أيضًا أصعب في الاستيعاب، لأن مساحة سطح السياسة تنمو مع كل خصيصة جديدة تضيفها.

### ReBAC: relationships as a graph (ReBAC: العلاقات كمخطط)

**التحكّم في الوصول القائم على العلاقات** ينمذج authorization كمخطط من العلاقات بين الكيانات. وقد ذاع صيته بعد أن نشرت Google [ورقة Zanzibar][7]، التي وصفت نظام authorization الذي يسند Google Drive وYouTube وخدمات Google الأخرى.

يجيب ReBAC عن أسئلة مثل «هل يمكن لهذا المستخدم تعديل هذا المستند؟» باجتياز مخطط علاقات: المستخدم عضو في فريق، والفريق يملك مشروعًا، والمشروع يحتوي المستند، والمستند يرث أذونات المشروع.

```
graph LR
    Alice["Alice (User)"]
    Eng["Engineering (Team)"]
    Proj["Project Alpha"]
    Doc["Design Doc"]

    Alice -->|member of| Eng
    Eng -->|owns| Proj
    Proj -->|contains| Doc
    Doc -.->|inherits permissions from| Proj
```

تطبّق أدوات مثل [OpenFGA](https://openfga.dev/) وOry Keto هذا النموذج الذي يضع العلاقة أولًا. وReBAC فعّال بشكل خاص مع التطبيقات التعاونية ذات البنى الهرمية — مشاركة المستندات، وإدارة المشاريع، والتسلسلات التنظيمية — حيث لا يكون السؤال «ما الدور الذي يملكه هذا المستخدم؟» بل «ما علاقة هذا المستخدم بهذا المورد؟»

### PBAC: policies as code (PBAC: السياسات كشيفرة)

**التحكّم في الوصول القائم على السياسات** أقلّ نموذجًا وأكثر استراتيجية نشر. فهو يُخرِج منطق authorization إلى محرّك سياسات مركزي — مثل [Open Policy Agent](https://www.openpolicyagent.org/) (OPA) مع Rego، أو [Cedar](https://docs.cedarpolicy.com/) لـ AWS — حيث تُكتب السياسات بلغة تصريحية وتُدار بنظام الإصدارات وتُقيَّم وقت التشغيل.

```rego
# OPA/Rego: allow project deletion only for org admins
package project.authz

default allow := false

allow if {
    input.action == "delete"
    input.user.role == "org_admin"
    input.resource.org_id == input.user.org_id
}
```

ميزة PBAC أنه يفصل السياسة عن شيفرة التطبيق. تستطيع فرق الأمن إدارة السياسات وتدقيقها وتحديثها باستقلال عن دورة إصدار الهندسة. ويصبح محرّك السياسات مصدر الحقيقة الوحيد، وتقيّم كل خدمة — واجهة أمامية وخلفية — مقابل القواعد نفسها.

| النموذج | المفهوم الجوهري | القوة | تحدّي التوسّع |
| --- | --- | --- | --- |
| **RBAC** | مستخدم → دور → صلاحية | البساطة | انفجار الأدوار |
| **ABAC** | خصائص + قواعد | مرونة ديناميكية | تعقيد السياسات |
| **ReBAC** | مخطط علاقات | وصول هرمي | أداء استعلام المخطط |
| **PBAC** | محرّك سياسات خارجي | منفصل وقابل للتدقيق | عبء تشغيلي للمحرّك |

عمليًا، تستخدم معظم الأنظمة المؤسسية مزيجًا هجينًا. يوفّر RBAC البنية الخشنة (مديرون، محرّرون، مشاهدون)، ويتولّى ABAC أو ReBAC السياق الدقيق (وصول محدود بالقسم، مشاركة على مستوى المستند)، ويوفّر PBAC آلية النشر التي تُبقي الأمر كله متسقًا عبر الخدمات.

## Authorization in the frontend (التخويل في الواجهة الأمامية)

يخدم authorization في الواجهة الأمامية غرضين: تحسين تجربة المستخدم بتوجيهه نحو الإجراءات المسموح له بها، وتوفير طبقة دفاع ثانوية قبل أن يصل request إلى server. والقاعدة الحاسمة أن **الواجهة الأمامية ليست أبدًا الحكم النهائي على الوصول**. يجب إعادة التحقّق من كل إجراء من جهة server.

### Route-level guards (حرّاس على مستوى المسار)

أبسط نمط تخويل في الواجهة الأمامية هو منع المستخدمين غير المصرّح لهم من الوصول إلى صفحات معيّنة. وفي React، يبدو هذا عادةً كمكوّن مُغلِّف:

```typescript
function ProtectedRoute({
  children,
  requiredRole,
}: {
  children: React.ReactNode;
  requiredRole: string;
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <LoadingSpinner />;
  if (!user || !user.roles.includes(requiredRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

// Usage
<Route
  path="/admin"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>;
```

*ملاحظة:* ما زال server يفرض هذا. فحارس المسار تحسين لتجربة المستخدم، لا حدّ أمني.

### Component-level conditional rendering (التصيير الشرطي على مستوى المكوّن)

للتحكّم الأدقّ، يمكن لمكوّن واعٍ بالأذونات أن يُظهر عناصر الواجهة أو يخفيها أو يعطّلها بناءً على استحقاقات المستخدم:

```typescript
function Can({
  permission,
  children,
  fallback = null,
}: {
  permission: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const { permissions } = useAuth();
  return permissions.includes(permission) ? children : fallback;
}

// Usage
<Can
  permission="project.delete"
  fallback={
    <Tooltip content="You don't have permission to delete projects">
      <Button disabled>Delete Project</Button>
    </Tooltip>
  }
>
  <Button onClick={handleDelete}>Delete Project</Button>
</Can>;
```

*ملاحظة:* تأتي `permissions` من «ملف تعريف الواجهة» في server — وهو قائمة بالإجراءات المسموح بها تُحسَب عند تسجيل الدخول.

### Synchronizing frontend and backend logic (مزامنة منطق الواجهة الأمامية والخادم)

أكبر صداع في الصيانة هو إبقاء منطق authorization متزامنًا بين الواجهة الأمامية وـ server دون تكراره. وأكثر الاستراتيجيات فعّالية أن يحسب server **ملف تعريف واجهة (UI profile)** — مجموعة الإجراءات المسموح بها — عند مصادقة المستخدم، ويضمّنه في حالة session أو كاستجابة API مخصّصة.

```typescript
// Backend computes the UI profile
async function getUserProfile(userId: string, tenantId: string): Promise<UIProfile> {
  const policies = await policyEngine.evaluate({
    user: userId,
    tenant: tenantId,
  });

  return {
    permissions: policies.allowedActions,
    featureFlags: policies.enabledFeatures,
    uiHints: {
      canDeleteProjects: policies.allowedActions.includes('project.delete'),
      canInviteMembers: policies.allowedActions.includes('member.invite'),
      maxUploadSizeMb: policies.limits.uploadSize,
    },
  };
}
```

*ملاحظة:* تستهلك الواجهة الأمامية هذا الملف، ويفرض server السياسات نفسها في كل طلب API.

تستهلك الواجهة الأمامية هذا الملف لتصيير الواجهة. ويواصل server فرض السياسات نفسها في كل طلب API. ويمنع هذا النهج «مصدر الحقيقة الواحد» الانحراف البطيء حيث تظنّ الواجهة الأمامية أن شيئًا ما مسموح بينما يخالفها server.

### Show, hide, or disable? (إظهار أم إخفاء أم تعطيل؟)

حين تنقص المستخدم صلاحية إجراء ما، أمامك ثلاثة خيارات:

- **إخفاء العنصر كليًا**: واجهة نظيفة، وحمل معرفي أقل، لكن المستخدم قد لا يعلم بوجود الميزة. الأفضل حين تكون الميزة خارج دور المستخدم بالكامل.
- **تعطيل العنصر مع شرح**: يشير إلى أن الميزة موجودة لكنها غير متاحة. الأفضل حين تكون الميزة متاحة في طبقة اشتراك أعلى أو حين لا يتحقق شرط معيّن. ولا غنى عن تلميح أو نص مجاور يشرح *سبب* التعطيل — فزر رمادي بلا شرح محيّر فقط.
- **الإظهار والمنع عند التفاعل**: السماح بالنقر ثم عرض خطأ. هذا خيار خاطئ دائمًا تقريبًا للتخويل (وهو مناسب للتحقّق من الصحة)، لأنه يهدر وقت المستخدم ويخلق إحباطًا.

من منظور إمكانية الوصول، تحتاج العناصر المعطّلة إلى عناية. فقارئات الشاشة كثيرة تتخطّى أزرار `disabled` كليًا، لذا قد لا يعلم مستخدمو التقنيات المساعدة بوجود الميزة إطلاقًا. وقرن عنصر تحكّم معطّل بنص توضيحي مرئي أو مرجع `aria-describedby` يضمن توفّر السياق للجميع.

## Authentication in microfrontend architectures (المصادقة في معماريات الواجهات الأمامية المصغّرة)

حين يتفكّك تطبيق إلى واجهات أمامية مصغّرة منشورة باستقلال، تصبح authentication مسؤولية مشتركة بين غلاف التطبيق والوحدات البعيدة. والخطأ في هذا يعني حالة مصادقة مكرّرة، وحالات تسابق أثناء تحديث token، ومسارات خروج تترك جلسات يتيمة في وحدات فردية.

### The shell owns authentication (الغلاف يملك المصادقة)

النمط الموصى به هو **authentication على مستوى الغلاف**:

```
graph TD
    Shell["Application Shell<br/>(Auth Owner)"]
    BFF["BFF / Auth Server"]
    MFE1["MFE: Dashboard"]
    MFE2["MFE: Settings"]
    MFE3["MFE: Billing"]

    Shell <-->|"Session cookie ↔ Tokens"| BFF
    Shell -->|"Auth context<br/>(user, permissions)"| MFE1
    Shell -->|"Auth context<br/>(user, permissions)"| MFE2
    Shell -->|"Auth context<br/>(user, permissions)"| MFE3
```

يتولّى الغلاف كل مسارات authentication: تسجيل الدخول، وتسجيل الخروج، وتحديث token. ويكشف هوية المستخدم المُصادَق وأذوناته للواجهات المصغّرة المحمّلة عبر آلية سياق مشتركة. ولا تُهيّئ أي واجهة مصغّرة فردية مسارات مصادقتها الخاصة ولا تخزّن رموزها.

يوفّر هذا مصدر حقيقة واحد لحالة authentication، ويمنع تكرار tokens عبر الوحدات، ويمركز منطق تحديث token (فيتجنّب حالات التسابق حيث تحاول وحدات عدة التحديث في الوقت نفسه)، ويضمن أن يُبطل تسجيل الخروج كل شيء دفعة واحدة.

### Distributing auth state to microfrontends (توزيع حالة المصادقة على الواجهات المصغّرة)

توجد آليات عدة لمشاركة حالة authentication عبر حدود الوحدات:

- **React Context**: `<AuthProvider>` في الغلاف يغلّف التطبيق كله ويوفّر خُطّاف `useAuth()` يمكن لأي واجهة مصغّرة استدعاؤه. يعمل هذا جيدًا حين تكون كل الوحدات React، لكنه ينهار في بيئة متعددة الأطر.
- **ناقل أحداث (Event bus)**: تشترك الواجهات المصغّرة في أحداث تغيّر authentication (`user:authenticated`، `user:logout`، `permissions:updated`). محايد إطار العمل ويعمل عبر أي نموذج تركيب.
- **عام يُحقنه الغلاف**: يضبط الغلاف كائنًا عامًّا أو يستخدم النطاق المشترك في Module Federation لتوفير حالة authentication. بسيط لكنه يتطلب انضباطًا لتجنّب القراءات القديمة.
- **API خلفية**: تستدعي كل وحدة باستقلال `/api/auth/me` للحصول على المستخدم الحالي. ويخزّن الـ BFF الاستجابة مؤقتًا لتفادي رحلات ذهاب وإياب زائدة. هذا أكثر الخيارات فصلًا لكنه يُدخل كمونًا.

### Authorization boundaries across modules (حدود التخويل عبر الوحدات)

ينبغي لكل واجهة مصغّرة أن تفحص الأذونات قبل تصيير واجهة محمية، باستخدام سياق authentication المشترك من الغلاف. لكن — وهذا ما تنساه الفرق — يجب أن تتحقّق واجهات API الخلفية خلف كل وحدة من الأذونات *أيضًا*. ففحص الواجهة الأمامية تحسين لتجربة المستخدم؛ وفحص server هو الحدّ الأمني.

يجمع الغلاف عادةً كل الأذونات المتاحة من server ويشاركها، تاركًا لكل وحدة اتخاذ قرارات الظهور المحلية. يُبقي هذا منطق جلب الأذونات في مكان واحد بدل أن تستعلم كل وحدة عن محرّك السياسات باستقلال.

## Multi-tenancy in the frontend (تعدّد المستأجرين في الواجهة الأمامية)

تعدّد المستأجرين — خدمة عملاء متعددين من نسخة تطبيق واحدة — هو الأساس المعماري لبرمجيات B2B كخدمة. وبالنسبة إلى الواجهة الأمامية، فهو يُدخل تعقيدًا في التوجيه والهوية البصرية وعزل البيانات والتخزين المؤقت.

### Tenant resolution (تحديد المستأجر)

تحتاج الواجهة الأمامية إلى معرفة سياق المستأجر الذي يعمل فيه المستخدم الحالي. ويحدث هذا التحديد عادةً في طبقة التوجيه ويتبع أحد ثلاثة أنماط:

```
graph TD
    subgraph "Subdomain"
        URL1["acme.app.com"]
        URL1 --> Resolve1["Tenant: acme"]
    end

    subgraph "Path"
        URL2["app.com/t/acme"]
        URL2 --> Resolve2["Tenant: acme"]
    end

    subgraph "Identity-first"
        URL3["app.com"]
        URL3 --> Login["Login / Org picker"]
        Login --> Resolve3["Tenant: acme"]
    end
```

**نطاق فرعي لكل مستأجر** (`acme.app.com`) يمنح أقوى إحساس بملكية المستأجر ويسمح بشهادات SSL وتهيئات CDN خاصة بالمستأجر. وهو يتطلب أيضًا إدارة DNS بنطاق شامل ويُعقّد تدوير الشهادات.

**مسار لكل مستأجر** (`app.com/t/acme`) أبسط في الإدارة بشهادة SSL واحدة لكنه قد يؤدي إلى توليد معقّد للعناوين النسبية. وإن لم تكن ملفات تعريف ارتباط session محدّدة النطاق بشكل سليم، يوجد خطر تسرّب session عبر المسارات.

**الهوية أولًا / نطاق واحد** (`app.com`) يحدّد المستأجر من بيانات اعتماد تسجيل دخول المستخدم أو من مُنتقي مؤسسة. وهذا شائع في تطبيقات مثل Slack حيث ينتمي المستخدم إلى مساحات عمل متعددة. يغطّي [دليل WorkOS للمعمارية متعددة المستأجرين][11] الأنماط الثلاثة ومقايضاتها.

| النمط | قوة الهوية البصرية | تعقيد الإدارة | عزل الجلسات |
| --- | --- | --- | --- |
| **النطاق الفرعي** | مرتفعة | مرتفع (DNS، الشهادات) | قوي (الأصل) |
| **قائم على المسار** | منخفضة | منخفض | يتطلب عناية |
| **نطاق واحد** | متوسطة | منخفض | يتطلب عناية |

### Tenant-aware theming (السمات الواعية بالمستأجر)

يتوقّع عملاء المؤسسات أن يطابق التطبيق هويتهم البصرية للشركة. وأكثر التنفيذات فعّالية يستخدم خصائص CSS مخصّصة تُحقَن وقت التشغيل من تهيئة المستأجر:

```typescript
async function applyTenantTheme(tenantId: string) {
  const config = await fetch(`/api/tenants/${tenantId}/theme`);
  const theme = await config.json();
  const root = document.documentElement;

  root.style.setProperty('--tenant-primary-color', theme.primaryColor);
  root.style.setProperty('--tenant-accent-color', theme.accentColor);
  root.style.setProperty('--tenant-heading-font', theme.headingFont);
  root.style.setProperty('--tenant-logo-url', `url(${theme.logoUrl})`);
}
```

*ملاحظة:* قاعدة شيفرة واحدة، وهويات بصرية كثيرة. دون حاجة إلى عمليات بناء خاصة بالمستأجر.

```css
.navbar {
  background-color: var(--tenant-primary-color);
  font-family: var(--tenant-heading-font);
}

.logo {
  background-image: var(--tenant-logo-url);
}
```

يتعامل هذا النهج مع السمة كحالة وقت تشغيل لا كتهيئة وقت بناء. فحزمة بناء واحدة تخدم كل مستأجر، والتخصيص البصري مجرد استجابة API أخرى.

### Data isolation in the frontend (عزل البيانات في الواجهة الأمامية)

يُفرض عزل البيانات أساسًا في server — عبر أمن مستوى الصفوف (Row-Level Security)، أو مخططات قواعد بيانات منفصلة، أو قواعد بيانات منفصلة لكل مستأجر. ومهمة الواجهة الأمامية ألا تقوّض ذلك العزل عن غير قصد.

والهموم العملية:

- **يجب أن يتضمّن كل طلب API سياق المستأجر**. وهذا عادةً ادّعاء `tenant_id` في JWT أو ترويسة مستمدّة من session. وإن خرج طلب دون سياق مستأجر، ينبغي أن يرفضه server بدل التخمين.
- **امسح الحالة عند تبديل المستأجر**. حين ينتقل مستخدم بين مؤسسات (في نموذج الهوية أولًا)، يجب أن تُفرِغ الواجهة الأمامية كل البيانات المخزّنة مؤقتًا، وتمسح أي إدارة حالة في الذاكرة (Redux، Zustand، أيًّا كان)، وتعيد جلب كل شيء في سياق المستأجر الجديد. وتسرّب بيانات قديمة من مستأجر سابق إلى العرض الحالي فشل في عزل البيانات.
- **حدّد مفاتيح الذاكرة المؤقتة حسب المستأجر**. يجب أن يضمّ أي تخزين مؤقت من جهة العميل (React Query، SWR، عامل الخدمة) معرّف المستأجر في مفتاح الذاكرة المؤقتة. فإصابة ذاكرة مؤقتة لـ `projects:list` تعيد مشاريع المستأجر ألف حين يكون المستأجر باء نشطًا هي نوع العلة الذي يستحق قناة Slack مخصّصة.

```typescript
// Tenant-scoped cache key pattern
function useTenantQuery<T>(key: string, fetcher: () => Promise<T>) {
  const { tenantId } = useTenant();
  return useQuery({
    queryKey: [tenantId, key],
    queryFn: fetcher,
  });
}
```

*ملاحظة:* معرّف المستأجر جزء من مفتاح الذاكرة المؤقتة. لا إصابات عابرة للمستأجرين.

### Caching and CDN strategies (استراتيجيات التخزين المؤقت وCDN)

يتطلب التخزين المؤقت في بيئة متعددة المستأجرين موازنة الأداء بالعزل. والقواعد مباشرة بمجرد تصنيف الأصول:

| نوع الأصل | استراتيجية التخزين المؤقت | TTL | العزل |
| --- | --- | --- | --- |
| **حزمة التطبيق** | ذاكرة مؤقتة عامة (مُجزَّأة) | طويل (سنة واحدة) | مشترك |
| **تهيئة المستأجر** | ذاكرة مؤقتة خاصة بالمستأجر | قصير (<span dir="ltr">1–5</span> دقائق) | لكل مستأجر |
| **بيانات المستخدم** | بلا تخزين مؤقت (`private`) | لا ينطبق | لكل مستخدم |
| **التسويق العام** | ذاكرة مؤقتة عامة | متوسط (يوم واحد) | مشترك |

الأصول الثابتة مثل حزم JavaScript وCSS والخطوط مشتركة عبر كل المستأجرين ويمكن تخزينها مؤقتًا بقوة بأسماء ملفات مُجزَّأة بالمحتوى. أما الأصول الخاصة بالمستأجر (الشعارات المرفوعة، الأنماط المخصّصة) فينبغي عزلها ببادئة مسار (`cdn.app.com/assets/{tenant-id}/logo.png`) وتخزينها مؤقتًا باستقلال. ويجب أن تستخدم بيانات المستخدم واستجابات API المُصادَقة `Cache-Control: private, no-store`.

بالنسبة إلى التوجيه القائم على النطاقات الفرعية، يجزّئ اسم المضيف ذاكرة CDN المؤقتة طبيعيًا. أما في التوجيه القائم على المسار أو نطاق واحد، فيجب تهيئة CDN لتضمين معرّف المستأجر في مفتاح الذاكرة المؤقتة — وإلا فقد تُقدَّم لوحة تحكم المستأجر ألف من الذاكرة المؤقتة إلى المستأجر باء.

## Organizational ownership (الملكية التنظيمية)

من *يملك* authentication في مؤسسة كبيرة؟ هذا سؤال تنظيمي أكثر منه تقنيًا، لكن الخطأ فيه يخلق احتكاكًا لا يصلحه أي قدر من المعمار الجيد.

عمليًا، تتقاسم ثلاث مجموعات المسؤولية:

- **فريق الهوية** يملك مزوّد الهوية الأساسي (Entra ID، Okta، Auth0)، وبروتوكولات الاتحاد، وسياسات MFA، ودورة حياة بيانات الاعتماد. وهمّه الأمن والامتثال.
- **فريق المنصة** يملك طبقة الـ BFF، وبوابة API، والتوجيه متعدد المستأجرين، وتهيئة CDN. ويوفّر البنية التحتية التي تجعل authentication تعمل عند حدّ التطبيق.
- **فرق الواجهة الأمامية والمنتج** تملك تجلّي authentication في الواجهة: حرّاس المسارات، والتصيير الشرطي، وسمات المستأجر، ومبدّلات المؤسسات. وهدفها استهلاك حالة authentication التي يوفّرها فريقا الهوية والمنصة، لا إعادة اختراعها.

النموذج الذي ينجح هو **الفرض المفصول**: يوفّر فريق الهوية token، ويوفّر فريق المنصة نقطة الفرض (BFF، البوابة)، وتستهلك الواجهة الأمامية الحالة الناتجة. ويعيش منطق authorization في محرّك سياسات يُدار مركزيًا لكن تستهلكه فرق المنتج عبر مكتبات مشتركة. ويلتحق المطوّرون بـ authentication عبر حِزم SDK وواجهات API موثّقة بدل تنفيذ مسارات OAuth من الصفر لكل خدمة جديدة.

المؤسسات التي تتعامل مع إدارة الهوية كخدمة منصة — لا كمشكلة لكل فريق يحلّها باستقلال وبطريقة مختلفة قليلًا — هي التي تعمل فيها authentication فعلًا على نطاق واسع.

[7]: [https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/](https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/) ‘Zanzibar: Google’s Consistent, Global Authorization System’

[11]: [https://workos.com/blog/developers-guide-saas-multi-tenant-architecture](https://workos.com/blog/developers-guide-saas-multi-tenant-architecture) ‘The developer’s guide to SaaS multi-tenant architecture | WorkOS’

---

## TL;DR (الخلاصة السريعة)

### Auth in distributed frontends (المصادقة في الواجهات الأمامية الموزّعة)

> أكثر هَمّ عابر للجوانب صعوبة.

- authentication: *من أنت؟* (OIDC، SAML، OAuth 2.0)
- authorization: *ماذا يمكنك أن تفعل؟* (RBAC، ABAC، ReBAC)

**تحدّي الواجهات الأمامية المصغّرة:**

- تطبيقات متعددة منشورة باستقلال تحتاج مشاركة جلسة واحدة.
- قد تحتاج كل وحدة بعيدة فحوص أذونات مختلفة.
- يجب تنسيق تحديث token — فإن حدّثت وحدة بعيدة، ينبغي ألا تُطلق الأخريات تحديثًا ثانيًا.

---

### The BFF token pattern (نمط رموز BFF)

> تبقى tokens من جهة server. ويحصل المتصفح على ملف تعريف ارتباط جلسة.

```
Browser ←→ BFF (session cookie, httpOnly)
                ├→ Identity Provider (OIDC)
                ├→ API Gateway (access token)
                └→ Downstream Services (forwarded token)
```

- **لا رموز في المتصفح.** لا `localStorage`، ولا `sessionStorage`، ولا ملفات تعريف ارتباط يمكن لـ JavaScript الوصول إليها.
- يحتفظ الـ BFF برمز الوصول ورمز التحديث من جهة server.
- يحصل المتصفح على ملف تعريف ارتباط جلسة `httpOnly` و`Secure` و`SameSite=Strict`.
- يمرّ كل نداء API عبر الـ BFF، الذي يرفق token.

**السبب:** لا يمكن لـ XSS سرقة ما لا تستطيع JavaScript قراءته.

---

### Authorization models (نماذج التخويل)

> اختر النموذج الذي يناسب تعقيدك.

| النموذج | كيف يعمل | جيد لـ |
| --- | --- | --- |
| **RBAC** | مستخدم → دور → صلاحيات | تطبيقات بسيطة، تسلسلات أدوار واضحة |
| **ABAC** | قواعد مبنية على خصائص المستخدم/المورد/البيئة | تعدد المستأجرين، وصول معتمد على السياق |
| **ReBAC** | صلاحيات مبنية على علاقات بين الكيانات | مشاركة المستندات، تسلسلات المؤسسة |
| **PBAC** | محرّك سياسات مركزي (OPA، Cedar) يقيّم القواعد | متطلبات سياسات معقّدة وقابلة للتدقيق |

- إن RBAC نقطة البداية. انتقل إلى ABAC/ReBAC حين لا تكون الأدوار دقيقة بما يكفي.
- **authorization في الواجهة الأمامية لأجل تجربة المستخدم، لا للأمن.** أخفِ الأزرار التي لا يستطيع المستخدم استخدامها، لكن افرض على server.

---

### Session propagation across remotes (انتشار الجلسة عبر الوحدات البعيدة)

> تشترك كل الوحدات البعيدة في جلسة واحدة. وإليك كيف.

- **نشر بأصل واحد:** كل الوحدات البعيدة على النطاق نفسه ← تعمل ملفات تعريف الارتباط طبيعيًا.
- **نشر بأصول متعددة:** يلزم خدمة مصادقة مشتركة أو مُرحّل رموز.

**الأنماط:**

1. **ملف تعريف ارتباط مشترك** — النطاق نفسه، الـ BFF يضبط ملف تعريف الارتباط، وكل الوحدات البعيدة ترثه.
2. **مزوّد سياق authentication** — يصادق التطبيق المضيف ويمرّر session إلى الوحدات البعيدة عبر الخصائص أو مخزن مشترك.
3. **مُرحّل PostMessage** — وحدات بعيدة قائمة على iframe تتواصل بحالة authentication عبر `window.postMessage`.

**تنسيق تحديث tokens:** استخدم قفل تحديث واحد (مثل BroadcastChannel) حتى لا تتسابق وحدات بعيدة عدة لتحديث token نفسه.
