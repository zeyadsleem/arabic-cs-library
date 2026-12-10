const s="go-tasker",a="part4",n="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",t="frontend-feature-demonstration",l="استعراض الميزات في الواجهة",p=[{depth:2,id:"من-الواجهة-لا-من-scalar",text:"من الواجهة لا من Scalar"},{depth:2,id:"المرفقات-في-الواجهة",text:"المرفقات في الواجهة"},{depth:2,id:"ما-يختبر-عمليا",text:"ما يُختبر عمليًا"},{depth:2,id:"المراجع",text:"المراجع"}],e=`<h2 id="من-الواجهة-لا-من-scalar">من الواجهة لا من Scalar</h2>
<p>كل ما بُني حتى الآن اختُبر في Scalar بنداءات مباشرة. الآن يُختبر كما يفعل المستخدم: تسجيل دخول بـ Google عبر Clerk، ثم لوحة إحصاءات تعرض عدد المهام المنشأة والنشطة والمتأخرة والمكتملة، ثم صفحة المهام.</p>
<p>وما يستحقّ التوقّف أن كل الأرقام في اللوحة تأتي من استعلام الإحصاءات الذي كتبناه في المستودع، وكل صفّ في القائمة من استعلام القائمة المصفّحة. الواجهة لا تحسب شيئًا بنفسها.</p>
<h2 id="المرفقات-في-الواجهة">المرفقات في الواجهة</h2>
<p>هذا هو المكوّن الذي يعرض مرفقات مهمة:</p>
<pre><code class="language-tsx"><span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">TodoAttachments</span>(<span class="hljs-params">{
  todoId,
  attachments,
  disabled = <span class="hljs-literal">false</span>,
}: <span class="hljs-title class_">TodoAttachmentsProps</span></span>) {
  <span class="hljs-keyword">const</span> deleteAttachment = <span class="hljs-title function_">useDeleteTodoAttachment</span>();
  <span class="hljs-keyword">const</span> getPresignedUrl = <span class="hljs-title function_">useGetTodoAttachmentPresignedUrl</span>();

  <span class="hljs-keyword">const</span> <span class="hljs-title function_">handleDownload</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params">
    <span class="hljs-attr">attachment</span>: <span class="hljs-title class_">TGetTodoByIdResponse</span>[<span class="hljs-string">&quot;attachments&quot;</span>][<span class="hljs-built_in">number</span>],
  </span>) =&gt; {
    <span class="hljs-keyword">try</span> {
      <span class="hljs-keyword">const</span> result = <span class="hljs-keyword">await</span> getPresignedUrl.<span class="hljs-title function_">mutateAsync</span>({
        todoId,
        <span class="hljs-attr">attachmentId</span>: attachment.<span class="hljs-property">id</span>,
      });

      <span class="hljs-comment">// Open the presigned URL in a new tab to trigger download</span>
      <span class="hljs-variable language_">window</span>.<span class="hljs-title function_">open</span>(result.<span class="hljs-property">url</span>, <span class="hljs-string">&quot;_blank&quot;</span>);
    } <span class="hljs-keyword">catch</span> (error) {
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">&quot;Failed to download attachment:&quot;</span>, error);
    }
  };

  <span class="hljs-keyword">const</span> <span class="hljs-title function_">handleDelete</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params"><span class="hljs-attr">attachmentId</span>: <span class="hljs-built_in">string</span>, <span class="hljs-attr">attachmentName</span>: <span class="hljs-built_in">string</span></span>) =&gt; {
    <span class="hljs-keyword">if</span> (!<span class="hljs-title function_">confirm</span>(<span class="hljs-string">\`Are you sure you want to delete &quot;<span class="hljs-subst">\${attachmentName}</span>&quot;?\`</span>)) {
      <span class="hljs-keyword">return</span>;
    }

    <span class="hljs-keyword">try</span> {
      <span class="hljs-keyword">await</span> deleteAttachment.<span class="hljs-title function_">mutateAsync</span>({
        todoId,
        attachmentId,
      });
      toast.<span class="hljs-title function_">success</span>(<span class="hljs-string">&quot;Attachment deleted successfully&quot;</span>);
    } <span class="hljs-keyword">catch</span> (error) {
      <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">&quot;Failed to delete attachment:&quot;</span>, error);
    }
  };

  <span class="hljs-keyword">if</span> (attachments.<span class="hljs-property">length</span> === <span class="hljs-number">0</span>) {
    <span class="hljs-keyword">return</span> <span class="hljs-literal">null</span>;
  }

  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;space-y-2&quot;</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">h4</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;text-sm font-medium&quot;</span>&gt;</span>
        Current Attachments ({attachments.length})
      <span class="hljs-tag">&lt;/<span class="hljs-name">h4</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;space-y-2 max-h-48 overflow-y-auto&quot;</span>&gt;</span>
        {attachments.map((attachment) =&gt; (
          <span class="hljs-tag">&lt;<span class="hljs-name">div</span>
            <span class="hljs-attr">key</span>=<span class="hljs-string">{attachment.id}</span>
            <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors&quot;</span>
          &gt;</span>
            <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;flex items-center gap-3 min-w-0 flex-1&quot;</span>&gt;</span>
              <span class="hljs-tag">&lt;<span class="hljs-name">FileText</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;h-5 w-5 text-muted-foreground flex-shrink-0&quot;</span> /&gt;</span>
              <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;min-w-0 flex-1&quot;</span>&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">p</span>
                  <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;text-sm font-medium truncate&quot;</span>
                  <span class="hljs-attr">title</span>=<span class="hljs-string">{attachment.name}</span>
                &gt;</span>
                  {attachment.name}
                <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;text-xs text-muted-foreground&quot;</span>&gt;</span>
                  {attachment.fileSize
                    ? formatFileSize(attachment.fileSize)
                    : &quot;Unknown size&quot;}
                  {attachment.mimeType &amp;&amp;
                    \` • \${attachment.mimeType.split(&quot;/&quot;)[1].toUpperCase()}\`}
                <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
              <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
            <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
            <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;flex items-center gap-1&quot;</span>&gt;</span>
              <span class="hljs-tag">&lt;<span class="hljs-name">Button</span>
                <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;button&quot;</span>
                <span class="hljs-attr">variant</span>=<span class="hljs-string">&quot;ghost&quot;</span>
                <span class="hljs-attr">size</span>=<span class="hljs-string">&quot;sm&quot;</span>
                <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> handleDownload(attachment)}
                disabled={disabled || getPresignedUrl.isPending}
                title=&quot;Download attachment&quot;
              &gt;
                <span class="hljs-tag">&lt;<span class="hljs-name">Download</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;h-4 w-4&quot;</span> /&gt;</span>
              <span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span>
              <span class="hljs-tag">&lt;<span class="hljs-name">Button</span>
                <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;button&quot;</span>
                <span class="hljs-attr">variant</span>=<span class="hljs-string">&quot;ghost&quot;</span>
                <span class="hljs-attr">size</span>=<span class="hljs-string">&quot;sm&quot;</span>
                <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> handleDelete(attachment.id, attachment.name)}
                disabled={disabled || deleteAttachment.isPending}
                className=&quot;text-destructive hover:text-destructive&quot;
                title=&quot;Delete attachment&quot;
              &gt;
                <span class="hljs-tag">&lt;<span class="hljs-name">Trash2</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;h-4 w-4&quot;</span> /&gt;</span>
              <span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span>
            <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
          <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
        ))}
      <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
  );
}
</code></pre>
<p>اقرأ التنزيل: <code>getPresignedUrl.mutateAsync(...)</code> تطلب الرابط من الخادم، ثم <code>window.open(result.url, &quot;_blank&quot;)</code> تفتحه في تبويب جديد.</p>
<p>هذا هو معنى الرابط الموقّع في الطرف الآخر من المشروع: المتصفّح لا يطلب الملف من خادمنا أبدًا، بل من التخزين مباشرةً بالرابط الموقّع. ولو كان التنزيل يمرّ عبر الخادم، لكان كل تنزيل يستهلك ذاكرة وعرض نطاق عندنا.</p>
<p>ولاحظ <code>useDeleteTodoAttachment</code> و<code>useGetTodoAttachmentPresignedUrl</code>: كل عملية نقطة من العقد، مغلّفة في خطّاف واحد. المكوّن لا يعرف عناوين ولا رؤوسًا.</p>
<h2 id="ما-يختبر-عمليا">ما يُختبر عمليًا</h2>
<p>المهمة تُنشأ من النموذج بمرفق، ثم يُنزّل المرفق ويُفتح، ثم يُحرَّر التعليق ويُحذف، ثم يُجرَّب البحث والترشيح بالحالة والأولوية. كل ذلك عبر الواجهة، وكل ذلك يعمل على الخادم نفسه الذي اختبرناه في Scalar.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=111s">فيديو الفصل: استعراض الميزات في الواجهة</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Frontend feature demonstration» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
