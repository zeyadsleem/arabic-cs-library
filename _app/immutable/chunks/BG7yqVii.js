const s="crypto-101",a="stream-ciphers",n="شيفرات التيار",t="index",p="شيفرات التيار",e=[{depth:2,id:"شيفرات-التيار",text:"شيفرات التيار"},{depth:3,id:"الفحص-البصري-لتدفق-مشفر",text:"الفحص البصريّ لتدفّق مشفَّر"},{depth:3,id:"هجوم-آلة-التشفير",text:"هجوم آلة التشفير"},{depth:3,id:"فك-تشفير-كتلة-باستعمال-الآلة",text:"فكّ تشفير كتلة باستعمال الآلة"},{depth:3,id:"الخلاصة",text:"الخلاصة"},{depth:3,id:"الحشو-بالأصفار-أو-بايت-حشو-آخر",text:"الحشو بالأصفار (أو بايت حشو آخر)"},{depth:3,id:"حشو-pkcs5pkcs7",text:"حشو PKCS#5/PKCS#7"},{depth:3,id:"فك-تشفير-البايت-الأول",text:"فكّ تشفير البايت الأوّل"},{depth:3,id:"اكتشاف-طول-الحشو",text:"اكتشاف طول الحشو"},{depth:3,id:"فك-تشفير-بايت-واحد",text:"فكّ تشفير بايت واحد"},{depth:3,id:"فك-تشفير-البايتات-التالية",text:"فكّ تشفير البايتات التالية"},{depth:3,id:"نظرة-معمقة-على-rc4",text:"نظرة معمَّقة على RC4"},{depth:3,id:"خوارزمية-جدولة-المفاتيح",text:"خوارزمية جدولة المفاتيح"},{depth:3,id:"المولد-شبه-العشوائي",text:"المولّد شبه العشوائي"},{depth:3,id:"الهجمات",text:"الهجمات"}],m=`<h2 id="شيفرات-التيار">شيفرات التيار</h2>
<h4>الوصف</h4>
<p>شيفرة التيار (stream cipher) هي خوارزمية تشفير بمفتاح متماثل (<code>symmetric-key encryption</code>) تشفّر تدفّقًا من البتّات. وفي الحالة المثلى يمكن أن يكون ذلك التدفّق
طويلًا كما نشاء؛ لكنّ شيفرات التيار في العالم الحقيقي لها حدود، وهي في العادة
كافية بما يكفي ألّا تمثّل مشكلة عملية.</p>
<h4>محاولة ساذجة بشيفرات الكتل</h4>
<p>لنحاول أن نبني شيفرة تيار بالأدوات التي لدينا أصلًا. وبما أنّ لدينا شيفرات كتل،
فإنا نستطيع ببساطة تقسيم تدفّق وارد إلى كتل مختلفة، ثمّ تشفير كلّ كتلة:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.16em" columnalign="center center center center" columnspacing="1em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><munder><mrow><mi mathvariant="monospace">a</mi><mi mathvariant="monospace">b</mi><mi mathvariant="monospace">c</mi><mi mathvariant="monospace">d</mi><mi mathvariant="monospace">e</mi><mi mathvariant="monospace">f</mi><mi mathvariant="monospace">g</mi><mi mathvariant="monospace">h</mi></mrow><mo stretchy="true">⏟</mo></munder></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><munder><mrow><mi mathvariant="monospace">i</mi><mi mathvariant="monospace">j</mi><mi mathvariant="monospace">k</mi><mi mathvariant="monospace">l</mi><mi mathvariant="monospace">m</mi><mi mathvariant="monospace">n</mi><mi mathvariant="monospace">o</mi></mrow><mo stretchy="true">⏟</mo></munder></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><munder><mrow><mi mathvariant="monospace">p</mi><mi mathvariant="monospace">q</mi><mi mathvariant="monospace">r</mi><mi mathvariant="monospace">s</mi><mi mathvariant="monospace">t</mi><mi mathvariant="monospace">u</mi><mi mathvariant="monospace">v</mi><mi mathvariant="monospace">w</mi></mrow><mo stretchy="true">⏟</mo></munder></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mo lspace="0em" rspace="0em">↓</mo></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mo lspace="0em" rspace="0em">↓</mo></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mo lspace="0em" rspace="0em">↓</mo></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mover><mrow><mi mathvariant="monospace">A</mi><mi mathvariant="monospace">P</mi><mi mathvariant="monospace">O</mi><mi mathvariant="monospace">H</mi><mi mathvariant="monospace">G</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">W</mi></mrow><mo stretchy="true">⏞</mo></mover></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mover><mrow><mi mathvariant="monospace">P</mi><mi mathvariant="monospace">V</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">E</mi><mi mathvariant="monospace">H</mi><mi mathvariant="monospace">Q</mi><mi mathvariant="monospace">O</mi><mi mathvariant="monospace">M</mi></mrow><mo stretchy="true">⏞</mo></mover></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mover><mrow><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">E</mi><mi mathvariant="monospace">E</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">S</mi><mi mathvariant="monospace">N</mi><mi mathvariant="monospace">F</mi><mi mathvariant="monospace">M</mi></mrow><mo stretchy="true">⏞</mo></mover></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">
\\begin{matrix}
\\underbrace{\\mathtt{abcdefgh}} &amp; \\underbrace{\\mathtt{ijklmno}} &amp; \\underbrace{\\mathtt{pqrstuvw}} &amp; ...\\\\
\\downarrow &amp; \\downarrow &amp; \\downarrow &amp; \\\\
\\overbrace{\\mathtt{APOHGMMW}} &amp; \\overbrace{\\mathtt{PVMEHQOM}} &amp; \\overbrace{\\mathtt{MEEZSNFM}} &amp; ...
\\end{matrix}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.5293em;vertical-align:-2.0147em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6111em;"><span class="svg-align" style="top:-2.1298em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z"/></svg></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">abcdefgh</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8702em;"><span></span></span></span></span></span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mrel">↓</span></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner mover"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.2591em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">APOHGMMW</span></span></span></span><span class="svg-align" style="top:-3.7111em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z"/></svg></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span><span class="arraycolsep" style="width:0.5em;"></span><span class="arraycolsep" style="width:0.5em;"></span><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6111em;"><span class="svg-align" style="top:-2.1298em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z"/></svg></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">ijklmno</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8702em;"><span></span></span></span></span></span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mrel">↓</span></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner mover"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.2591em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">PVMEHQOM</span></span></span></span><span class="svg-align" style="top:-3.7111em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z"/></svg></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.1389em;"><span></span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span><span class="arraycolsep" style="width:0.5em;"></span><span class="arraycolsep" style="width:0.5em;"></span><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.5536em;"><span class="svg-align" style="top:-2.1298em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z"/></svg></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">pqrstuvw</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8702em;"><span></span></span></span></span></span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mrel">↓</span></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner mover"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.2591em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">MEEZSNFM</span></span></span></span><span class="svg-align" style="top:-3.7111em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z"/></svg></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span><span class="arraycolsep" style="width:0.5em;"></span><span class="arraycolsep" style="width:0.5em;"></span><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mord">...</span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mord">...</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span></span></span></span></span></span></span>
<p>يُسمَّى هذا النظام <code>وضع ECB</code> (<code>ECB mode</code>، أي Electronic Code Book Mode)، وهو إحدى
الطرق العديدة التي يمكن بها استعمال شيفرات الكتل لبناء شيفرات تيار. وللأسف،
فعلى الرغم من شيوعه الواسع في الأنظمة التشفيرية المنزلية، فإنّه يعاني عيوبًا أمنية
بالغة الخطورة. فمثلًا، في وضع ECB، تُسقَط كتل الدخل المتطابقة دائمًا على كتل خرج
متطابقة:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.16em" columnalign="center center center center" columnspacing="1em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><munder><mrow><mi mathvariant="monospace">a</mi><mi mathvariant="monospace">b</mi><mi mathvariant="monospace">c</mi><mi mathvariant="monospace">d</mi><mi mathvariant="monospace">e</mi><mi mathvariant="monospace">f</mi><mi mathvariant="monospace">g</mi><mi mathvariant="monospace">h</mi></mrow><mo stretchy="true">⏟</mo></munder></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><munder><mrow><mi mathvariant="monospace">a</mi><mi mathvariant="monospace">b</mi><mi mathvariant="monospace">c</mi><mi mathvariant="monospace">d</mi><mi mathvariant="monospace">e</mi><mi mathvariant="monospace">f</mi><mi mathvariant="monospace">g</mi><mi mathvariant="monospace">h</mi></mrow><mo stretchy="true">⏟</mo></munder></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><munder><mrow><mi mathvariant="monospace">a</mi><mi mathvariant="monospace">b</mi><mi mathvariant="monospace">c</mi><mi mathvariant="monospace">d</mi><mi mathvariant="monospace">e</mi><mi mathvariant="monospace">f</mi><mi mathvariant="monospace">g</mi><mi mathvariant="monospace">h</mi></mrow><mo stretchy="true">⏟</mo></munder></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mo lspace="0em" rspace="0em">↓</mo></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mo lspace="0em" rspace="0em">↓</mo></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mo lspace="0em" rspace="0em">↓</mo></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mover><mrow><mi mathvariant="monospace">A</mi><mi mathvariant="monospace">P</mi><mi mathvariant="monospace">O</mi><mi mathvariant="monospace">H</mi><mi mathvariant="monospace">G</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">W</mi></mrow><mo stretchy="true">⏞</mo></mover></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mover><mrow><mi mathvariant="monospace">A</mi><mi mathvariant="monospace">P</mi><mi mathvariant="monospace">O</mi><mi mathvariant="monospace">H</mi><mi mathvariant="monospace">G</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">W</mi></mrow><mo stretchy="true">⏞</mo></mover></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mover><mrow><mi mathvariant="monospace">A</mi><mi mathvariant="monospace">P</mi><mi mathvariant="monospace">O</mi><mi mathvariant="monospace">H</mi><mi mathvariant="monospace">G</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">M</mi><mi mathvariant="monospace">W</mi></mrow><mo stretchy="true">⏞</mo></mover></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">
\\begin{matrix}
\\underbrace{\\mathtt{abcdefgh}} &amp; \\underbrace{\\mathtt{abcdefgh}} &amp; \\underbrace{\\mathtt{abcdefgh}} &amp; ...\\\\
\\downarrow &amp; \\downarrow &amp; \\downarrow &amp; \\\\
\\overbrace{\\mathtt{APOHGMMW}} &amp; \\overbrace{\\mathtt{APOHGMMW}} &amp; \\overbrace{\\mathtt{APOHGMMW}} &amp; ...
\\end{matrix}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.5293em;vertical-align:-2.0147em;"></span><span class="mord"><span class="mtable"><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6111em;"><span class="svg-align" style="top:-2.1298em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z"/></svg></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">abcdefgh</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8702em;"><span></span></span></span></span></span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mrel">↓</span></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner mover"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.2591em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">APOHGMMW</span></span></span></span><span class="svg-align" style="top:-3.7111em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z"/></svg></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span><span class="arraycolsep" style="width:0.5em;"></span><span class="arraycolsep" style="width:0.5em;"></span><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6111em;"><span class="svg-align" style="top:-2.1298em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z"/></svg></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">abcdefgh</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8702em;"><span></span></span></span></span></span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mrel">↓</span></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner mover"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.2591em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">APOHGMMW</span></span></span></span><span class="svg-align" style="top:-3.7111em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z"/></svg></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span><span class="arraycolsep" style="width:0.5em;"></span><span class="arraycolsep" style="width:0.5em;"></span><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.6111em;"><span class="svg-align" style="top:-2.1298em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z"/></svg></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">abcdefgh</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8702em;"><span></span></span></span></span></span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mrel">↓</span></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="minner mover"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:1.2591em;"><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathtt">APOHGMMW</span></span></span></span><span class="svg-align" style="top:-3.7111em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z"/></svg></span></span></span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span><span class="arraycolsep" style="width:0.5em;"></span><span class="arraycolsep" style="width:0.5em;"></span><span class="col-align-c"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.5147em;"><span style="top:-4.9338em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mord">...</span></span></span><span style="top:-3.2236em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"></span></span><span style="top:-1.6044em;"><span class="pstrut" style="height:3.2591em;"></span><span class="mord"><span class="mord">...</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.0147em;"><span></span></span></span></span></span></span></span></span></span></span></span>
<p>للوهلة الأولى، قد لا يبدو هذا مشكلة بالغة الخطورة. فبافتراض أنّ شيفرة الكتل آمنة،
فلا يبدو أنّ المهاجم سيكون قادرًا على فكّ تشفير أيّ شيء. وبعد تقسيم تدفّق النصّ
المشفَّر إلى كتل، لن يتمكّن المهاجم إلّا من ملاحظة أنّ كتلة نصّ مشفَّر — وبالتالي كتلة
نصّ صريح — قد تكرّرت.</p>
<p>سنوضّح الآن عيوب <code>وضع ECB</code> الكثيرة بواسطة هجومين. أوّلًا، سنستغلّ الحقيقة القائلة
بأنّ تكرار كتل النصّ الصريح يؤدّي إلى تكرار كتل النصّ المشفَّر، عبر فحص بصريّ لصورة
مشفَّرة. ثمّ سنبيّن أنّ المهاجمين يستطيعون في كثير من الأحيان فكّ تشفير الرسائل
المشفَّرة في <code>وضع ECB</code> عبر التواصل مع الشخص الذي أجرى التشفير.</p>
<h3 id="الفحص-البصري-لتدفق-مشفر">الفحص البصريّ لتدفّق مشفَّر</h3>
<p>لإثبات أنّ هذه مشكلة بالغة الخطورة فعلًا، سنستعمل شيفرة كتل محاكاة بأحجام كتل
متنوّعة ونطبّقها على صورة <sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>. ثمّ نفحص المخرجات المختلفة فحصًا بصريًّا.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-subfig-0-Plaintext.png" alt="صورة النصّ الصريح، 2000 × 1400 بكسل، وعمق ألوان 24 بتًّا." id="fig-ECBDemoPlaintext"></p>
<p>صورة النصّ الصريح، 2000 × 1400 بكسل، وعمق ألوان 24 بتًّا.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-subfig-1-Ciphertext5.png" alt="نصّ مشفَّر بوضع ECB، حجم كتلة 5 بكسلات (120 بتًّا)." id="fig-ECBDemo5px"></p>
<p>نصّ مشفَّر بوضع ECB، حجم كتلة 5 بكسلات (120 بتًّا).</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-subfig-2-Ciphertext30.png" alt="نصّ مشفَّر بوضع ECB، حجم كتلة 30 بكسلًا (720 بتًّا)."></p>
<p>نصّ مشفَّر بوضع ECB، حجم كتلة 30 بكسلًا (720 بتًّا).</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-subfig-3-Ciphertext100.png" alt="نصّ مشفَّر بوضع ECB، حجم كتلة 100 بكسل (2400 بتًّا)."></p>
<p>نصّ مشفَّر بوضع ECB، حجم كتلة 100 بكسل (2400 بتًّا).</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-subfig-4-Ciphertext400.png" alt="نصّ مشفَّر بوضع ECB، حجم كتلة 400 بكسل (9600 بتًّا)."></p>
<p>نصّ مشفَّر بوضع ECB، حجم كتلة 400 بكسل (9600 بتًّا).</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-subfig-5-Random.png" alt="النصّ المشفَّر تحت تشفير مثاليّ." id="fig-ECBDemoIdealizedCiphertext"></p>
<p>النصّ المشفَّر تحت تشفير مثاليّ.</p>
<p>صورة النصّ الصريح مع صور النصّ المشفَّر تحت تشفير مثاليّ وتحت تشفير <code>وضع ECB</code>
بأحجام كتل متنوّعة. ومن الواضح أنّ معلومات عن البنية الكبرى للصورة تتسرّب. ويصبح
هذا الأثر أقلّ وضوحًا مع ازدياد أحجام الكتل، لكنّه لا يصبح كذلك إلّا عند أحجام
كتل أكبر بكثير من أحجام شيفرات الكتل المعتادة. فحجم الكتلة الأوّل
(<code>fig-ECBDemoIdealizedCiphertext</code>، أي حجم كتلة 5 بكسلات أو 120 بتًّا) وحده هو
الحجم الواقعيّ.</p>
<p>لأنّ كتل البكسلات المتطابقة في النصّ الصريح تُسقَط على كتل بكسلات متطابقة في
النصّ المشفَّر، فإنّ البنية العامة للصورة تبقى محفوظة إلى حدٍّ بعيد.</p>
<p>وكما ترى، يبدو الوضع يتحسّن قليلًا مع أحجام الكتل الأكبر، لكنّ المشكلة الجوهريّة
تبقى قائمة: فالبنية الكبرى للصورة تبقى مرئية في جميع أحجام الكتل إلّا في الأكثر
تطرّفًا. وفضلا على ذلك، فإنّ جميع أحجام الكتل هذه إلّا الأصغر منها تكون كبيرة
بشكل غير واقعيّ. وبالنسبة إلى خريطة بتّات غير مضغوطة بثلاث قنوات لونية بعمق 8 بتّات،
يستهلك كلّ بكسل 24 بتًّا للتخزين. وبما أنّ حجم الكتلة في AES هو 128 بتًّا فقط،
فإنّ ذلك يعادل <code>\\frac{128}{24}</code> أي أكثر قليلًا من 5 بكسلات لكلّ كتلة. وهذا عدد
بكسلات لكلّ كتلة أقلّ بكثير من أحجام الكتل الأكبر في المثال. لكنّ AES هي فرس العمل
في شيفرات الكتل الحديثة — ولا يمكن أن تكون هي مصدر الخلل، وليس السبب على الإطلاق هو
نقص حجم الكتلة.</p>
<p>لاحظ أنّ نظام تشفير مثاليّ يبدو كأنه ضجيج عشوائيّ. و«الانّه يشبه الضجيج العشوائيّ»
لا يعني أنّ شيئًا مشفَّر على نحو صحيح: إنّما يعني فقط أنّنا لا نستطيع فحصه بطرق
بسيطة.</p>
<h3 id="هجوم-آلة-التشفير">هجوم آلة التشفير</h3>
<p>في القسم السابق، ركّزنا على كيفية فحص مهاجم لنصّ مشفَّر بـ<code>وضع ECB</code>. ويُسمَّى ذلك
هجومًا <em>خاملًا</em> (passive) على النصّ المشفَّر وحده. وهو خامل لأنّ المهاجم لا يتدخّل
في الاتصالات، وإنّما يفحص النصّ المشفَّر فحسب. أمّا في هذا القسم فندرس هجومًا
مختلفًا، <em>نشطًا</em> (active)، يتبادل فيه المهاجم رسائل مع ضحيّته. وسنرى كيف يتيح
الهجوم النشط للمهاجم فكّ تشفير نصوص مشفَّرة بـ<code>وضع ECB</code>.</p>
<p>ولتحقيق ذلك، نقدّم مفهومًا جديدًا يُسمّى <code>الآلة</code> (oracle). وتُستعمل الآلات
(oracle) المعرَّفة رسميًّا في مجال علوم الحاسوب. ويكفينا لأغراضنا القول إنّ الآلة
تحسب دالة بعينها.</p>
<p>وفي حالتنا، تؤدّي الآلة عملية تشفير بعينها للمهاجم بوصفها <code>آلة تشفير</code> (encryption
oracle). فمعطى بعض البيانات <code>A</code> التي يختارها المهاجم، تشفّر الآلة تلك البيانات يتبعها
لاحقة سرّية <code>S</code>، في <code>وضع ECB</code>. أو، بالرموز:</p>
<pre><code>C = ECB(E_k, A \\| S)
</code></pre>
<p>الاحقة السرّية <code>S</code> خاصة بهذا النظام. وهدف المهاجم هو فكّ تشفيرها. والقدرة على
تشفير رسائل أخرى تتيح، على نحو مفاجئ، للمهاجم فكّ تشفير تلك اللاحقة. وقد تبدو هذه
الآلة مصطنعة، لكنّها شائعة في الممارسة العملية إلى حدٍّ كبير. ومن الأمثلة البسيطة
كعكة (cookie) مشفَّرة بوضع ECB، حيث يستطيع المهاجم التحكّم في البادئة <code>A</code> مثل حقل
اسم أو حقل عنوان بريد إلكترونيّ.</p>
<p>ترى لماذا يهمّ مفهوم الآلة هنا: فلن يكون في مقدور المهاجم حساب <code>C</code> بنفسه، إذ لا
يصل إلى مفتاح التشفير <code>k</code> ولا إلى اللاحقة السرّية <code>S</code>. وهدف الآلة أن تبقى تلك
القيم سرّية، لكنّنا سنرى كيف يتمكّن المهاجم من استعادة اللاحقة السرّية <code>S</code> (وليس
المفتاح <code>k</code>) على أيّ حال. يفعل ذلك بفحص النصّ المشفَّر <code>C</code> لقيم كثيرة مختارة بعناية
من البادئة <code>A</code> التي يختارها المهاجم.</p>
<p>قد يبدو افتراض وصول المهاجم إلى آلة كهذه افتراضًا مصطنعًا. لكن في الممارسة العملية
يمكن خداع كثير من البرمجيات لتتصرّف على هذا النحو. وحتى إن لم يستطع المهاجم التحكّم
في البرمجية الحقيقية بدقّة الاستعلام عن آلة، فإنّه لن يكون مُصطَدًا. فالوقت في صالحه:
لا عليه إلّا أن يقنع البرمجية بأن تعطي الجواب الذي يريده <em>مرّة واحدة</em>. والأنظمة التي
يكون فيها جزء من الرسالة سرّيًا وجزء آخر منها قابلًا للتأثير من المهاجم شائعة
جدًّا، وللأسف فإنّ <code>وضع ECB</code> كذلك شائع جدًّا.</p>
<h3 id="فك-تشفير-كتلة-باستعمال-الآلة">فكّ تشفير كتلة باستعمال الآلة</h3>
<p>يبدأ المهاجم بإرسال نصّ صريح <code>A</code> أقصر ببايت واحد من حجم الكتلة. وهذا يعني أنّ
الكتلة التي ستُشفَّر تتكوّن من تلك البايتات، مضافًا إليها البايت الأوّل من <code>S</code>،
والذي يمكننا تسميته <code>s_0</code>. ويحفظ المهاجم الكتلة المشفَّرة. فهو لا يعرف قيمة
<code>s_0</code>، لكنّه يعرف قيمة الكتلة المشفَّرة الأولى: <code>E_k(A \\| s_0)</code>. وفي الرسم، هذه
هي الكتلة <code>C_{R1}</code>:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-0-RememberFirst.svg" alt="حفظ الكتلة المشفّرة الأولى"></p>
<p>ثمّ يجرّب المهاجم جميع القيم الممكنة للبايت الأخير في كتلة كاملة الحجم. وفي نهاية
الأمر يجد قيمة <code>s_0</code>؛ إذ يكون التخمين صحيحًا لأنّ الكتلة المشفَّرة الناتجة تطابق
الكتلة المشفَّرة <code>C_{R1}</code> التي حُفظت في وقت سابق.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-1-GuessFirst.svg" alt="تخمين البايت الأخير"></p>
<p>ويمكن للمهاجم أن يكرّر هذه الاستراتيجية مع البايت ما قبل الأخير. فيُرسَل نصّ صريح
<code>A</code> أقصر ببايتين من حجم الكتلة. فتشفّر الآلة كتلة أولى تحوي <code>A</code> يتبعها البايتان
الأوّلان من اللاحقة السرّية، أي <code>s_0s_1</code>. ويحفظ المهاجم الكتلة.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-2-RememberSecond.svg" alt="حفظ الكتلة المشفّرة الثانية"></p>
<p>وبما أنّ المهاجم يعرف <code>s_0</code> أصلًا، فإنّ التخمين يبدأ من :math:<code>A \\| s_0</code> متبوعًا
بجميع القيم الممكنة لـ<code>s_1</code>. وفي نهاية المطاف تصحّ تخمينات المهاجم، فتتطابق كتل
النصّ المشفَّر:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-3-GuessSecond.svg" alt="تخمين البايت ما قبل الأخير"></p>
<p>وهكذا يكرّر المهاجم الخطوات حتى يفكّ تشفير كتلة كاملة. وتتيح هذه الاستراتيجية تفريغ
كتلة بالقوة الغاشمة في <code>p \\cdot b</code> محاولة، حيث <code>p</code> هو عدد القيم الممكنة لكلّ بايت
(مثلًا، بالنسبة إلى البايتات ذات الثمانية بتّات فإنّ ذلك <code>2^8 = 256</code>)، و<code>b</code> هو
حجم الكتلة. وهذا الأسلوب المذكور أعلاه أفضل من هجوم القوة الغاشمة المعتاد الذي
يجرّب فيه المهاجم جميع الكتل الممكنة، وهو:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><munder><munder><mrow><mi>p</mi><mo>⋅</mo><mi>p</mi><mo>…</mo><mo>⋅</mo><mi>p</mi></mrow><mo stretchy="true">⏟</mo></munder><mrow><mi>b</mi><mtext> </mtext><mrow><mi mathvariant="normal">p</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">s</mi><mi mathvariant="normal">i</mi><mi mathvariant="normal">t</mi><mi mathvariant="normal">i</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">s</mi></mrow></mrow></munder><mo>=</mo><msup><mi>p</mi><mi>b</mi></msup></mrow><annotation encoding="application/x-tex">
\\underbrace{p \\cdot p \\ldots \\cdot p}_{b \\ \\mathrm{positions}} = p^b
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.1091em;vertical-align:-1.6647em;"></span><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.4445em;"><span style="top:-1.4715em;"><span class="pstrut" style="height:3em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">b</span><span class="mspace mtight"><span class="mtight"> </span></span><span class="mord mtight"><span class="mord mathrm mtight">positions</span></span></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="minner munder"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.4444em;"><span class="svg-align" style="top:-2.1576em;"><span class="pstrut" style="height:3em;"></span><span class="katex-stretchy" style="height:0.548em;min-width:1.6em;"><span class="brace-left" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMinYMin slice"><path d="M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z"/></svg></span><span class="brace-center" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMidYMin slice"><path d="M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z"/></svg></span><span class="brace-right" style="height:0.548em;"><svg xmlns="http://www.w3.org/2000/svg" width="400em" height="0.548em" viewBox="0 0 400000 548" preserveAspectRatio="xMaxYMin slice"><path d="M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z"/></svg></span></span></span><span style="top:-3em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal">p</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="minner">…</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal">p</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.8424em;"><span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.6647em;"><span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:1.0935em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8991em;"><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span></span></span></span></span></span></span></span></span>
<p>وبالنسبة إلى حجم كتلة معتاد قدره 16 بايتًا (أي 128 بتًّا)، فإنّ التفريغ بالقوة
الغاشمة يعني تجريب <code>256^{16}</code> تركيبة. ويبلغ عدد المحاولات عددًا هائلًا من 39 رقمًا.
وهو كبير إلى حدٍّ يجعل تجريب جميع التركيبات مستحيلًا. وآلة التشفير <code>encryption oracle</code> في وضع ECB تتيح للمهاجم فكّ التشفير في <code>256 \\cdot 16 = 4096</code> محاولة على
الأقصى، وهو عدد يمكن إدارته بسهولة أكبر بكثير.</p>
<h3 id="الخلاصة">الخلاصة</h3>
<p>في العالم الحقيقي، تُستعمل شيفرات الكتل في أنظمة تشفّر كميات كبيرة من البيانات في
كلّ وقت. وقد رأينا أنّه عند استعمال <code>وضع ECB</code>، يحلّل المهاجم النصوص المشفَّرة ليعرف
الأنماط المتكرّرة، بل ويفكّ تشفير الرسائل أيضًا إن توفّر له وصول إلى <code>آلة تشفير</code>
(encryption oracle).</p>
<p>وحتى مع استعمالنا شيفرات كتل مثالية ذات خصائص غير واقعية، مثل أحجام كتل تتجاوز
الألف بتّ، يبقى بإمكان المهاجم فكّ تشفير النصوص المشفَّرة. فشيفرات الكتل في العالم
الحقيقي لها قيود أكثر من أمثلتنا المثالية، مثل أحجام كتل أصغر بكثير.</p>
<p>ولم نأخذ بعدُ في الحسبان أيّ نقاط ضعف محتملة في شيفرة الكتل. فليس AES ولا شيفرات
الكتل الاختبارية هي ما يسبّب المشكلة، بل إنّ بناء ECB الذي استعملناه هو السبب. ومن
الواضح أنّنا بحاجة إلى شيء أفضل.</p>
<h4>أوضاع تشغيل شيفرات الكتل</h4>
<p>إنّ إحدى الطرق الشائعة لإنتاج شيفرة تيار هي استعمال شيفرة كتل في تكوين
معيّن. ويتصرّف النظام المركّب وكأنّه <code>شيفرة تيار</code>. وتُسمَّى هذه التكوينات
<code>وضع التشغيل</code> (<code>mode of operation</code>)\\s. وهي ليست خاصّة بشيفرة كتل بعينها.</p>
<p>أمّا <code>وضع ECB</code> الذي رأيناه توًّا، فهو أبسط <code>وضع تشغيل</code> من هذا النوع. وتحمل
الحروف <code>ECB</code> معنى «الكتاب الإلكتروني الشيفري» (electronic code book) <sup class="footnote-ref"><a href="#fn2" id="fnref2">[2]</a></sup>. وللأسباب
التي ناقشناها من قبل، فإنّ <code>وضع ECB</code> غير آمن. ولحسن الحظّ، فهناك خيارات كثيرة أخرى.</p>
<h4>وضع CBC</h4>
<p>يُعدّ <code>وضع CBC</code> (cipher block chaining، أي تسلسل كتل الشيفرة) وضع تشغيل شائعًا. وقد
يتضمّن هذا الوضع إجراء XOR على كتل النصّ الصريح مع كتلة النصّ المشفَّر السابقة قبل
أن تشفّرها شيفرة الكتل.</p>
<p>وبالطبع، تطرح هذه العملية مشكلة مع أوّل كتلة نصّ صريح: فلا توجد كتلة نصّ مشفَّر
سابقة لإجراء XOR معها. وبدلًا من ذلك، نختار متجه تهيئة (IV): وهو كتلة عشوائية
تحلّ محلّ كتلة النصّ المشفَّر «الأولى». وتظهر <code>متجهات التهيئة</code>
(<code>initialization vector</code>)\\s في خوارزميات كثيرة أيضًا. وينبغي أن يكون متجه التهيئة
غير قابل للتنبّؤ، وأن يكون مثاليًّا عشوائيًّا تشفيريًا. ولا يلزم الاحتفاظ بمتجهات
التهيئة سرّية: فغالبًا ما تُضاف مجرّدًا إلى رسائل النصّ المشفَّر وهي نصّ صريح. وقد
يبدو متناقضًا أن يجب ألّا يكون متجه التهيئة قابلًا للتنبّؤ مع ألّا يكون سرّيًا. ومن
المهمّ أن نتذكّر أنّ على المهاجم ألّا يكون قادرًا على التنبّؤ بمتجه تهيئة معيّن
<em>مقدّمًا</em>. وسنوضّح ذلك لاحقًا بهجوم على متجهات تهيئة وضع CBC القابلة للتنبّؤ.</p>
<p>يوضّح المخطّط التالي التشفير في <code>وضع CBC</code>:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-4-Encryption.svg" alt="تشفير وضع CBC"></p>
<p>وفكّ التشفير هو البناء المعكوس. إذ تكون شيفرات الكتل في وضع فكّ التشفير بدلًا من
وضع التشفير:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-5-Decryption.svg" alt="فكّ تشفير وضع CBC"></p>
<p>وفيما أنّ <code>وضع CBC</code> ليس غير آمن بطبيعته (بخلاف <code>وضع ECB</code>)، فإنّ استعماله بعينه في
TLS 1.0 كان غير آمن. وقد أدّى ذلك في النهاية إلى هجوم BEAST، الذي نتناوله بالتفصيل
في قسم SSL/TLS. أمّا الخلاصة فهي أنّ الكتلة المشفَّرة السابقة استُعملت كمتّجه تهيئة
للرسالة التالية، بدلًا من استعمال متجهات تهيئة غير قابلة للتنبّؤ مثل متجهات التهيئة
العشوائية. وللأسف، وجد المهاجمون طريقة لاستغلال هذه الخاصية.</p>
<h4>هجمات على وضع CBC مع متجهات تهيئة قابلة للتنبّؤ</h4>
<p>لنفترض وجود قاعدة بيانات تخزّن معلومات سرّية عن المستخدمين، مثل السجلّات الطبية أو
رواتب الموظفين أو السجلّات الجنائية. ويحمي الخادم هذه المعلومات بتشفيرها بشيفرة كتل
قويّة في <code>وضع CBC</code> بمفتاح ثابت. ولغرض هذا القسم نفترض أنّ الخادم آمن ولا سبيل إلى
تسريب المفتاح.</p>
<p>تنال موري (Mallory) جميع صفوف قاعدة البيانات. ربّما فعلت ذلك عبر هجوم حقن
SQL (SQL injection)، أو ربّما بقليل من الهندسة الاجتماعية (social engineering)
<sup class="footnote-ref"><a href="#fn3" id="fnref3">[3]</a></sup>. المفترض أن يبقى كلّ شيء آمنًا: فمالوري لا تملك إلّا النصوص المشفَّرة، ولا تملك
المفتاح السرّي.</p>
<p>تريد مالوري أن تعرف ما يقوله سجلّ Alice. ولتبسيط الأمر، فلنفترض أنّ هناك كتلة نصّ
مشفَّر واحدة فقط. وهذا يعني أنّ نصّ Alice المشفَّر يتكوّن من متجه تهيئة وكتلة نصّ
مشفَّر واحدة.</p>
<p>ويبقى بإمكان مالوري أن تحاول استعمال التطبيق كمستخدم عادي، أي أنّ التطبيق سيشفّر
بعض البيانات التي تختارها مالوري ويكتبها في قاعدة البيانات. ولنفترض أنّه بسبب خلل في
الخادم تستطيع مالوري التنبّؤ بمتجه التهيئة الذي سيُستعمل لنصّها المشفَّر. ربّما
يستخدم الخادم المتجه نفسه دائمًا للشخص نفسه، أو يستخدم دائمًا متجه تهيئة أصفار
تمامًا، أو…</p>
<p>ويمكن لمالوري أن تبني نصّها الصريح مستعملةً متجه تهيئة Alice الذي تراه <code>IV_A</code>، ومتجه
التهيئة الذي تنبّأت به لنفسها <code>IV_M</code>. وهي تقدّر تخمينًا <code>G</code> لما قد تكون عليه بيانات
Alice. ثمّ تطلب من الخادم أن يشفّر:</p>
<pre><code>P_M = IV_M \\xor IV_A \\xor G
</code></pre>
<p>فيقوم الخادم بأمانة بتشفير تلك الرسالة باستعمال متجه التهيئة التنبّؤي <code>IV_M</code>. وهو
يحسب:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msub><mi>C</mi><mi>M</mi></msub></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>E</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><mi>I</mi><msub><mi>V</mi><mi>M</mi></msub><mo>⊕</mo><msub><mi>P</mi><mi>M</mi></msub><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>E</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><mi>I</mi><msub><mi>V</mi><mi>M</mi></msub><mo>⊕</mo><mo stretchy="false">(</mo><mi>I</mi><msub><mi>V</mi><mi>M</mi></msub><mo>⊕</mo><mi>I</mi><msub><mi>V</mi><mi>A</mi></msub><mo>⊕</mo><mi>G</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>E</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><mi>I</mi><msub><mi>V</mi><mi>A</mi></msub><mo>⊕</mo><mi>G</mi><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">
\\begin{aligned}
C_M &amp; = E(k, IV_M \\xor P_M) \\\\
    &amp; = E(k, IV_M \\xor (IV_M \\xor IV_A \\xor G)) \\\\
    &amp; = E(k, IV_A \\xor G)
\\end{aligned}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.2em;vertical-align:-1.85em;"></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.109em;">M</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0785em;">I</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.2222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.109em;">M</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.109em;">M</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0785em;">I</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.2222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.109em;">M</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0785em;">I</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.2222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.109em;">M</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0785em;">I</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.2222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">A</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal">G</span><span class="mclose">))</span></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0576em;">E</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0785em;">I</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.2222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3283em;"><span style="top:-2.55em;margin-left:-0.2222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">A</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal">G</span><span class="mclose">)</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span></span></span></span></span></span></span>
<p>وهذا النصّ المشفَّر، C\\ <code>M</code>، هو بالضبط كتلة النصّ المشفَّر التي كانت ستحصل عليها Alice
لو كان نصّها الصريح هو G. لذا، فحسب طبيعة البيانات، تكون مالوري قد عرفت ما إذا كان لدى
Alice سجلّ جنائي أم لا، أو ربّما مرضًا محرجًا من نوع ما، أو مشكلة أخرى كانت Alice
تتوقّع حقًّا من الخادم أن يحفظها سرّية.</p>
<p>الدروس المستفادة: لا تجعل متجهات التهيئة قابلة للتنبّؤ. وأيضًا، لا تصنع أنظمتك
التشفيرية بنفسك. ففي نظام آمن، من المرجّح ألّا تكون سجلّات Alice ومالوري مشفَّرة
بالمفتاح نفسه.</p>
<p>هجمات على وضع CBC مع المفتاح بوصفه متجه التهيئة</p>
<h4>هجمات على وضع CBC مع المفتاح بوصفه متجه التهيئة</h4>
<p>تضبط أنظمة CBC كثيرة المفتاح بوصفه <code>متجه التهيئة</code> (<code>initialization vector</code>). ويبدو
هذا فكرةً صالحة: فالطريق إلى ذلك أنّك تحتاج مفتاحًا سرّيًا مشتركًا على أيّ حال.
وهو يؤدّي إلى فائدة أداء جميلة، لأنّ المُرسِل والمستقبِل لا يحتاجان إلى تبادل متجه
التهيئة صراحةً، إذ يعرفان المفتاح (وبالتالي متجه التهيئة) مسبقًا. وإضافةً إلى ذلك،
فالمفتاح غير قابل للتنبّؤ على الإطلاق لأنّه سرّي: فإذا كان قابلًا للتنبّؤ لأمكن
للمهاجم التنبّؤ بالمفتاح مباشرةً، فيكون ذلك مكسبًا له. ومن المناسب تمامًا أنّ تمتلك
شيفرات الكتل كثيرة أحجام كتل مساوية لحجم المفتاح أو أصغر منه، فالمفتاح كبير بما
يكفي.</p>
<p>هذا التكوين غير آمن تمامًا. فإذا أرسلت Alice رسالة إلى Bob، أمكن لمالوري — وهي
خصم نشط يستطيع اعتراض الرسالة وتعديلها — أن تنفّذ هجوم نصّ مشفَّر مختار (chosen
ciphertext attack) لاستعادة المفتاح.</p>
<p>تحوّل Alice نصّها الصريح <code>P</code> إلى ثلاث كتل <code>P_1 P_2 P_3</code> وتشفّره في <code>وضع CBC</code>
بالمفتاح السرّي <code>k</code>، وتستعمل <code>k</code> أيضًا بوصفه متجه التهيئة. فتحصل على نصّ مشفَّر من
ثلاث كتل <code>C = C_1 C_2 C_3</code>، ترسله إلى Bob.</p>
<p>قبل أن تصل الرسالة إلى Bob، تعترضها مالوري. وهي تعدّل الرسالة لتصبح
<code>C^{\\prime} = C_1 Z C_1</code>، حيث <code>Z</code> كتلة مملوءة ببايتات فارغة (بقيمة صفر).</p>
<p>يفكّ Bob تشفير <code>C^{\\prime}</code>، فيحصل على كتل النصّ الصريح الثلاث
<code>P^{\\prime}_1, P^{\\prime}_2, P^{\\prime}_3</code>:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msubsup><mi>P</mi><mn>1</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>D</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><msub><mi>C</mi><mn>1</mn></msub><mo stretchy="false">)</mo><mo>⊕</mo><mi>I</mi><mi>V</mi></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>D</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><msub><mi>C</mi><mn>1</mn></msub><mo stretchy="false">)</mo><mo>⊕</mo><mi>k</mi></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><msub><mi>P</mi><mn>1</mn></msub></mrow></mstyle></mtd></mtr></mtable><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msubsup><mi>P</mi><mn>2</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>D</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><mi>Z</mi><mo stretchy="false">)</mo><mo>⊕</mo><msub><mi>C</mi><mn>1</mn></msub></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>R</mi></mrow></mstyle></mtd></mtr></mtable><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msubsup><mi>P</mi><mn>3</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>D</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><msub><mi>C</mi><mn>1</mn></msub><mo stretchy="false">)</mo><mo>⊕</mo><mi>Z</mi></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mi>D</mi><mo stretchy="false">(</mo><mi>k</mi><mo separator="true">,</mo><msub><mi>C</mi><mn>1</mn></msub><mo stretchy="false">)</mo></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><msub><mi>P</mi><mn>1</mn></msub><mo>⊕</mo><mi>I</mi><mi>V</mi></mrow></mstyle></mtd></mtr></mtable></mrow><annotation encoding="application/x-tex">
\\begin{aligned}
P^{\\prime}_1 &amp; = D(k, C_1) \\xor IV \\\\
             &amp; = D(k, C_1) \\xor k \\\\
             &amp; = P_1
\\end{aligned}

\\begin{aligned}
P^{\\prime}_2 &amp; = D(k, Z) \\xor C_1 \\\\
             &amp; = R
\\end{aligned}

\\begin{aligned}
P^{\\prime}_3 &amp; = D(k, C_1) \\xor Z \\\\
             &amp; = D(k, C_1) \\\\
             &amp; = P_1 \\xor IV
\\end{aligned}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:4.2em;vertical-align:-1.85em;"></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0785em;">I</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span></span></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.6em;"><span style="top:-3.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span></span></span><span style="top:-2.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.1em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.6em;"><span style="top:-3.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0715em;">Z</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span><span style="top:-2.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.1em;"><span></span></span></span></span></span></span></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:2.35em;"><span style="top:-4.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0715em;">Z</span></span></span><span style="top:-3.01em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord mathnormal" style="margin-right:0.0315em;">k</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span></span></span><span style="top:-1.51em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0785em;">I</span><span class="mord mathnormal" style="margin-right:0.2222em;">V</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.85em;"><span></span></span></span></span></span></span></span></span></span></span></span>
<p><code>R</code> ما هي إلّا كتلة عشوائية. وقيمتها لا تهمّ.</p>
<p>في إطار افتراض هجوم النصّ المشفَّر المختار، تستعيد مالوري ذلك النصّ بعد فكّ التشفير.
فهي لا تهتمّ إلّا بالكتلة الأولى (:math:<code>P^{\\prime}_1 = P_1</code>) والكتلة الثالثة
(<code>P^{\\prime}_3 = P_1 \\xor IV</code>). وبإجراء XOR بينهما تجد
<code>(P_1 \\xor IV) \\xor P_1 = IV</code>. لكنّ متجه التهيئة هو المفتاح، لذا فقد استعادت مالوري
المفتاح بنجاح بتعديل رسالة واحدة.</p>
<p>الدرس المستفاد: لا تستعمل المفتاح بوصفه متجه تهيئة. والجزء من المغالطة في المقدّمة
هو افتراضها أنّه يمكن استعمال بيانات سرّية لمتجه التهيئة، لأنّه لم يكن مطلوبًا إلّا
ألّا يكون قابلًا للتنبّؤ. وليس هذا صحيحًا: فـ«سرّي» مجرّد متطلّب مختلف عن «غير
سرّي»، وليس بالضرورة أقوى. وليس من الصواب عمومًا استعمال معلومات سرّية حيث لا
تُشترط، وذلك بالضبط لأنّ الخوارزمية قد تتعامل معها على أنها غير سرّية إن لم يكن
المفترض أن تكون سرّية، كما هو الحال هنا. وهناك فعلًا أنظمة كثيرة يجوز فيها استعمال
سرّ حيث لا يُشترط. وقد تحصل في بعض الحالات على نظام أقوى نتيجةً لذلك، لكنّ النقطة
هي أنّ هذا ليس صحيحًا على نحو عامّ، وإنّما يعتمد على ما تفعله.</p>
<h4>هجمات قلب البتّات في وضع CBC</h4>
<p>يُسمّى أحد الهجمات المثيرة للاهتمام على <code>وضع CBC</code> هجوم قلب البتّات (bit flipping
attack). وباستعمال هجوم قلب بتّات في وضع CBC، يستطيع المهاجمون تعديل النصوص
المشفَّرة في <code>وضع CBC</code> بحيث يكون لها أثر متوقَّع على النصّ الصريح.</p>
<p>قد يبدو هذا تعريفًا غريبًا جدًّا لـ«الهجوم» في أوّل الأمر. فالمهاجم لن يحاول حتى
فكّ تشفير أيّ رسالة، بل سيكتفي بقلب بعض البتّات في نصّ صريح. وسنبيّن أنّه يمكن
للمهاجم أن يحوّل القدرة على قلب بعض البتّات في النصّ الصريح إلى قدرة على جعل
النصّ الصريح يقول <em>ما يشاء بالضبط</em>، ومن ثمّ إنّ ذلك بالطبع قد يؤدّي إلى مشكلات
بالغة الخطورة في الأنظمة الحقيقية.</p>
<p>لنفترض لدينا نصًّا مشفَّرًا بوضع CBC. فقد يكون، على سبيل المثال، كعكة
(cookie). نأخذ كتلة نصّ مشفَّر بعينها، ونقلب بعض البتّات فيها. فماذا يحدث للنصّ
الصريح؟</p>
<p>عنما «نقلب بعض البتّات»، فإنّنا نفعل ذلك بإجراء XOR مع تسلسل من البتّات، سنسمّيه
<code>X</code>. فإذا كان البتّ المقابل في <code>X</code> يساوي 1، فإنّ البتّ يُقلَب؛ وإلّا فسيبقى البتّ
كما هو.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-6-BitFlipping.svg" alt="قلب البتّات في وضع CBC"></p>
<p>وعنما نحاول فكّ تشفير كتلة النصّ المشفَّر ذات البتّات المقلوبة، سنحصل على ترميز
<sup class="footnote-ref"><a href="#fn4" id="fnref4">[4]</a></sup> غير مفهوم. وتذكّر كيف يعمل فكّ التشفير في وضع CBC: فإنّ خرج شيفرة الكتل يُجرى
عليه XOR مع كتلة النصّ المشفَّر السابقة لإنتاج كتلة النصّ الصريح. وبعد أن عُدِّلت
كتلة الدخل المشفَّرة <code>C_i</code>، سيكون خرج شيفرة الكتل كتلة عشوائية لا علاقة لها بشيء،
وبالإحصاء ترميزًا بلا معنى. وبعد إجراء XOR عليها مع كتلة النصّ المشفَّر تلك
السابقة، ستظلّ ترميزًا بلا معنى. ونتيجةً لذلك، تظلّ كتلة النصّ الصريح المنتَجة
ترميزًا بلا معنى. وفي الرسم، هذه الكتلة من النصّ الصريح غير المفهومة هي
<code>P_i^{\\prime}</code>.</p>
<p>لكنّ في الكتلة <em>التي تلي</em> تلك، ستُقلَب البتّات التي قلبناها في النصّ المشفَّر في
النصّ الصريح أيضًا! والسبب هو أنّه في فكّ التشفير بوضعية CBC، تُفكّ تشفير كتل النصّ
المشفَّر بواسطة شيفرة الكتل، ثمّ يُجرى على الناتج XOR مع كتلة النصّ المشفَّر
السابقة. لكنّا عدّلنا كتلة النصّ المشفَّر السابقة بإجراء XOR عليها مع <code>X</code>، لذا
فستُجرى عملية XOR على كتلة النصّ الصريح <code>P_{i + 1}</code> مع <code>X</code> أيضًا. ونتيجةً لذلك،
يسيطر المهاجم تحكّمًا تامًّا على كتلة النصّ الصريح تلك <code>P_{i + 1}</code>، إذ يستطيع
ببساطة قلب البتّات التي لا تساوي القيمة التي يريدها لها.</p>
<p>TODO: أضف الرسم السابق، لكنّ ضع مسار تأثير X على P prime {i + 1} بالأحمر أو ما شابه</p>
<p>قد لا يبدو هذا أمرًا بالغ الأهمية في أوّل الأمر. فإذا كنت لا تعرف بايتات النصّ
الصريح لتلك الكتلة التالية، فلا سبيل إلى معرفة أيّ البتّات ينبغي قلبها للحصول على
النصّ الصريح الذي تريده.</p>
<p>ولتوضيح كيف يمكن للمهاجمين تحويل هذا إلى هجوم عملي، فلنفترض موقعًا يستعمل
الكعكات. فعند تسجيلك، يوضع اسم المستخدم الذي اخترته في كعكة. ويشفّر الموقع الكعكة
ويرسلها إلى متصفّحك. وفي المرة التالية التي يزور فيها متصفّحك الموقع، سيقدّم له
الكعكة المشفَّرة؛ فيفكّ الموقع تشفيرها ويعرف من أنت.</p>
<p>غالبًا ما يستطيع المهاجم التحكّم في جزء على الأقلّ من النصّ الصريح الذي يُشفَّر.
في هذا المثال، اسم المستخدم جزء من النصّ الصريح للكعكة. وبالطبع، يتيح لك الموقع
أن تقدّم أيّ قيمة تريدها لاسم المستخدم عند التسجيل، فيستطيع المهاجم أن يضيف سلسلة
طويلة جدًّا من بايتات <code>Z</code> إلى اسمه. فيقوم الخادم بكلّ سرور بتشفير كعكة كهذه، فيحصل
المهاجم على نصّ مشفَّر يطابق نصًّا صريحًا يحوي عددًا كبيرًا من بايتات <code>Z</code> هذه. ومن
المرجّح أن يكون النصّ الصريح الذي سيُعدَّل جزءًا من ذلك التسلسل من بايتات <code>Z</code>.</p>
<p>قد يمتلك المهاجم بعض البايتات الهدف التي يودّ رؤيتها في النصّ الصريح بعد فكّ التشفير،
مثل <code>;admin=1;</code>. ولأجل معرفة أيّ البايتات ينبغي أن يقلبها (أي قيمة <code>X</code> في الرسم)،
يكفي أن يُجري المهاجم XOR على بايتات الحشو (~ZZZ~…) مع تلك القيمة الهدف. ولأنّ
عمليتي XOR بالقيمة نفسها تُلغي كلّ منهما الأخرى، فإنّ قيمتَي الحشو (~ZZZ~…) ستُلغيان،
فيستطيع المهاجم توقّع ظهور <code>;admin=1;</code> في كتلة النصّ الصريح التالية:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><msubsup><mi>P</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><msub><mi>P</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>⊕</mo><mi>X</mi></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><msub><mi>P</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>⊕</mo><mrow><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi></mrow><mo>⊕</mo><mrow><mo separator="true">;</mo><mi mathvariant="monospace">a</mi><mi mathvariant="monospace">d</mi><mi mathvariant="monospace">m</mi><mi mathvariant="monospace">i</mi><mi mathvariant="monospace">n</mi><mo>=</mo><mn mathvariant="monospace">1</mn><mo separator="true">;</mo></mrow></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mrow><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi></mrow><mo>⊕</mo><mrow><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi><mi mathvariant="monospace">Z</mi></mrow><mo>⊕</mo><mrow><mo separator="true">;</mo><mi mathvariant="monospace">a</mi><mi mathvariant="monospace">d</mi><mi mathvariant="monospace">m</mi><mi mathvariant="monospace">i</mi><mi mathvariant="monospace">n</mi><mo>=</mo><mn mathvariant="monospace">1</mn><mo separator="true">;</mo></mrow></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mrow><mo separator="true">;</mo><mi mathvariant="monospace">a</mi><mi mathvariant="monospace">d</mi><mi mathvariant="monospace">m</mi><mi mathvariant="monospace">i</mi><mi mathvariant="monospace">n</mi><mo>=</mo><mn mathvariant="monospace">1</mn><mo separator="true">;</mo></mrow></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">
\\begin{aligned}
P^{\\prime}_{i + 1}
&amp; = P_{i + 1} \\xor X \\\\
&amp; = P_{i + 1}
  \\xor \\mathtt{ZZZZZZZZZ}
  \\xor \\mathtt{;admin=1;} \\\\
&amp; = \\mathtt{ZZZZZZZZZ}
  \\xor \\mathtt{ZZZZZZZZZ}
  \\xor \\mathtt{;admin=1;} \\\\
&amp; = \\mathtt{;admin=1;} \\\\
\\end{aligned}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:5.7em;vertical-align:-2.6em;"></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:3.1em;"><span style="top:-5.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">i</span><span class="mbin mtight">+</span><span class="mord mtight">1</span></span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.3053em;"><span></span></span></span></span></span></span></span></span><span style="top:-3.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span><span style="top:-2.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span><span style="top:-0.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.6em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:3.1em;"><span style="top:-5.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">i</span><span class="mbin mtight">+</span><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2083em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0785em;">X</span></span></span><span style="top:-3.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.1389em;">P</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.1389em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight">i</span><span class="mbin mtight">+</span><span class="mord mtight">1</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.2083em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathtt">ZZZZZZZZZ</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mpunct">;</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathtt">admin</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathtt">1</span><span class="mpunct">;</span></span></span></span><span style="top:-2.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathtt">ZZZZZZZZZ</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathtt">ZZZZZZZZZ</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mpunct">;</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathtt">admin</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathtt">1</span><span class="mpunct">;</span></span></span></span><span style="top:-0.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mpunct">;</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathtt">admin</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord mathtt">1</span><span class="mpunct">;</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:2.6em;"><span></span></span></span></span></span></span></span></span></span></span></span>
<p>وهذا الهجوم مثال آخر على مبدأ تشفيري مهمّ: التشفير ليس مصادقة! فكبساطة تشفير رسالة
لا تكفي عمليًّا أبدًا. وقد تمنع المهاجم من قراءتها، لكنّ ذلك غالبًا لا يكون ضروريًّا
حتى يتمكّن المهاجم من تعديلها ليقول ما يريد أن يقوله. ويمكن حلّ هذه المشكلة بعينها
عبر المصادقة الآمنة على الرسالة أيضًا. وسنرى في وقت لاحق من الكتاب كيف نفعل ذلك؛
أمّا الآن فمجرد تذكّر أنّنا سنحتاج إلى المصادقة كي ننتج أنظمة تشفير آمنة.</p>
<h4>الحشو</h4>
<p>حتى الآن، افترضنا بكلّ بساطة أنّ جميع الرسائل تصادف أن تناسب نظام شيفرات الكتل
تمامًا، سواء كان CBC أو ECB. وهذا يعني أنّ جميع الرسائل تصادف أن تكون مضاعفات
لحجم الكتلة، وهو 16 بايتًا في شيفرة كتل معتادة مثل AES. وبالطبع، قد تكون الرسائل
الحقيقية بأيّ طول. فنحتاج إلى بعض الآلية لجعلها تناسب. وتُسمَّى هذه العملية حشوًا
(padding).</p>
<p>الحشو بالأصفار (أو بايت حشو آخر)</p>
<h3 id="الحشو-بالأصفار-أو-بايت-حشو-آخر">الحشو بالأصفار (أو بايت حشو آخر)</h3>
<p>إحدى طرق الحشو هي إلحاق قيمة بايت بعينها فقط إلى أن يبلغ النصّ الصريح الطول
المناسب. ولإلغاء الحشو، ما عليك سوى إزالة تلك البايتات. لكن في هذا المخطط خللًا
واضحًا: إذ لا يمكنك إرسال رسائل تنتهي بتلك القيمة البايتية بعينها، وإلّا فلن تستطيع
التمييز بين الحشو والنصّ الفعليّ.</p>
<h3 id="حشو-pkcs5pkcs7">حشو PKCS#5/PKCS#7</h3>
<p>والمخطّط الأفضل، وأكثره شيوعًا بكثير، هو حشو PKCS#5/PKCS#7.</p>
<p>حشو PKCS#5 وPKCS#7 وحشو CMS اللاحق هي جميعها الفكرة نفسها إلى حدٍّ كبير <sup class="footnote-ref"><a href="#fn5" id="fnref5">[5]</a></sup>. خذ
عدد البايتات التي عليك حشوها، واحشوها بذلك العدد من المرّات للبايت ذي تلك القيمة.
فمثلًا، إذا كان حجم الكتلة 8 بايتات، وكانت الكتلة الأخيرة تحوي البايتات الثلاثة
<code>12 34 45</code>، فإنّ الكتلة تصير <code>12 34 45 05 05 05 05 05</code> بعد الحشو.</p>
<p>ولو وقع النصّ الصريح من مضاعفات حجم الكتلة بالضبط، لاستُعملت كتلة كاملة من الحشو.
وإلّا فإنّ المستقبِل سينظر إلى البايت الأخير من النصّ الصريح، ويعتبره طولًا
للحشو، وسيستنتج على الأرجح أنّ الرسالة لم تُحشَ على النحو الصحيح.</p>
<p>وهذا المخطّط موصوف في <code>cms:padding</code>.</p>
<h4>هجمات حشو CBC</h4>
<p>يمكننا تنقيح هجمات قلب البتّات في وضع CBC حتى نخدع المستقبِل على فكّ تشفير رسائل
اختيارية!</p>
<p>وكما ناقشنا توًّا، يشترط <code>وضع CBC</code> حشو الرسالة حتى تصير مضاعفات لحجم الكتلة. فإذا
كان الحشو خاطئًا، فإنّ المستقبِل يرفض الرسالة عادةً ويقول إنّ الحشو غير صالح. ويمكننا
أن نستعمل تلك المعلومة البسيطة عن حشو النصّ الصريح لنُفكّ تشفير الرسالة كاملة بشكل
تكراريّ.</p>
<p>وهذا ما سيفعله المهاجم، كتلة نصّ مشفَّر في كلّ مرّة، بمحاولة الحصول على حشو صالح
يساوي قيمة كتلة نصّ صريح كاملة. وسنرى أنّ هذا يكشف له فكّ تشفير كتلة النصّ المشفَّر
التي يستهدفها تحت شيفرة الكتل. وسنرى أيضًا أنّه يمكن فعل ذلك بكفاءة وبشكل تكراريّ،
مجردًا من ذلك التسرّب القليل من المعلومات عن صحّة الحشو من عدمها.</p>
<p>قد يكون من المفيد أن تضع في ذهنك أنّ هجوم حشو CBC لا يهاجم الحشو الخاص برسالة
معطاة؛ بل إنّ المهاجم <em>يبني</em> حشوات ليُفكّ تشفير رسالة.</p>
<p>ولتنفيذ هذا الهجوم، لا يحتاج المهاجم إلّا أمرين:</p>
<p>#. نصّ مشفَّر هدف يفكّ تشفيره
#. <em>آلة حشو</em> (padding oracle): وهي دالة تأخذ النصوص المشفَّرة وتخبر المهاجم ما إذا
كان الحشو صحيحًا</p>
<p>وكما في <code>آلة التشفير</code> (encryption oracle) الخاصة بوضع ECB، قد يبدو افتراض توفّر
آلة حشو افتراضًا غير واقعيّ إلى حدٍّ كبير. لكنّ الأثر الهائل لهذا الهجوم يثبت
خلاف ذلك. فمدّة طويلة لم تحاول معظم الأنظمة أصلًا إخفاء ما إذا كان الحشو صالحًا أم
لا. وقد ظلّ هذا الهجوم خطيرًا مدّة طويلة بعد اكتشافه أوّل مرّة، لأنّه اتّضح أنّه في
أنظمة كثيرة يصعب على نحوٍ شديد إخفاء صلاحية الحشو فعلًا. وسنتناول هذه المشكلة بمزيد
من التفصيل في هذا الفصل وفي الفصول اللاحقة.</p>
<p>في هذا الفصل، سنفترض استعمال حشو PKCS#5/PKCS#7، إذ إنّ ذلك هو الخيار الأكثر
شيوعًا. والهجوم عامّ بما يكفي ليعمل مع أنواع أخرى من الحشو مع تعديلات طفيفة.</p>
<h3 id="فك-تشفير-البايت-الأول">فكّ تشفير البايت الأوّل</h3>
<p>يملأ المهاجم كتلة ببايتات اعتباطية <code>R = r_1, r_2\\ldots r_b</code>. كما يختار كتلة هدف
<code>C_i</code> من النصّ المشفَّر يودّ فكّ تشفيرها. ثمّ يسأل المهاجم آلة الحشو هل للنصّ
الصريح المقابل لـ<code>R \\| C_i</code> حشو صالح. وبالإحصاء، على الأرجح ألّا يكون لهذا النصّ
الصريح العشوائي حشو صالح: فالاحتمالات في حدود نصف بالمئة. وإذا اتّفق بالصدفة أن
تكون الرسالة تملك حشوًا صالحًا أصلًا، فيمكن للمهاجم ببساطة تخطّي الخطوة التالية.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-7-PaddingAttack.svg" alt="هجوم حشو CBC"></p>
<p>ثمّ يحاول المهاجم تعديل الرسالة بحيث تملك حشوًا صالحًا. ويمكنه فعل ذلك بتعديل
البايت الأخير من النصّ الصريح تعديلًا غير مباشر: فسينتهي ذلك البايت إلى أن يساوي
<code>01</code>، وهو حشو صالح دائمًا. ولتعديل البايت الأخير من كتلة النصّ الصريح، يعدّل
المهاجم البايت الأخير من كتلة النصّ المشفَّر <em>السابقة</em>. وهذا يعمل تمامًا كما كان
يعمل في هجمات قلب البتّات في وضع CBC. تلك الكتلة المشفَّرة السابقة هي الكتلة <code>R</code>،
فالبايت الذي يجري تعديله هو البايت الأخير من <code>R</code>، أي <code>r_b</code>.</p>
<p>يجرّب المهاجم جميع القيم الممكنة لذلك البايت الأخير. وهناك طرق عديدة للقيام بذلك:
الجمع النمطي، أو إجراء XOR معه بقيم من 0 إلى 255 جميعها، أو حتى الاختيار العشوائي؛
والشيء الوحيد الذي يهمّ هو أن يجرّب المهاجمها جميعها. وفي نهاية المطاف، ستُبلّغ آلة
الحشو بأنّ هناك كتلة نصّ مشفَّر <code>R</code> يكون فيها النصّ الصريح المقابل لـ<code>R \\| C_i</code> ذا
حشو صالح.</p>
<h3 id="اكتشاف-طول-الحشو">اكتشاف طول الحشو</h3>
<p>لقد أخبرت آلة الحشو توًّا المهاجم بأنّ قيمة <code>R</code> التي اخترناها تُنتج نصًّا صريحًا
لـ<code>R \\| C_i</code> ذا حشو صالح. وبما أننا نتعامل مع حشو PKCS#5، فهذا يعني أنّ كتلة النصّ
الصريح <code>P_i</code> تنتهي بأحد تسلسلات البايتات التالية:</p>
<ul>
<li><code>01</code></li>
<li><code>02 02</code></li>
<li><code>03 03 03</code></li>
<li>…</li>
</ul>
<p>الخيار الأوّل (<code>01</code>) أرجح بكثير من غيره، لأنّه لا يشترط إلّا أن يملك بايت واحد قيمة
معيّنة. فالمهاجم يعدّل ذلك البايت ليأخذ <em>كلّ</em> القيم الممكنة، لذا من المرجّح جدًّا
أن يصادف <code>01</code>. أمّا خيارات الحشو الصالحة الأخرى فتتطلّب، زيادةً على اشتراط أن يملك
ذلك البايت قيمة معيّنة، بايتًا واحدًا أو أكثر. ولكي يضمن المهاجم رسالة ذات حشو
<code>01</code> صالح، ما عليه إلّا تجريب كلّ بايت ممكن. أما لينتهي به المطاف إلى رسالة ذات حشو
<code>02 02</code> صالح، فعليه أن يجرّب كلّ بايت ممكن <em>وأن</em> يصادف تركيبة من <code>C</code> و<code>R</code> تجعل
النصّ الصريح يحوي <code>02</code> في ذلك الموضع ما قبل الأخير. (بعبارة أخرى: البايت ما قبل
الأخير من فكّ تشفير كتلة النصّ المشفَّر، بعد إجراء XOR عليه مع البايت ما قبل الأخير
من <code>R</code>، يساوي <code>02</code>.)</p>
<p>ولنُفكّ تشفير الرسالة بنجاح، ما زلنا بحاجة إلى معرفة أيّ تلك الخيارات يمثّل قيمة
الحشو الفعلية. ولتحقيق ذلك، نحاول اكتشاف طول الحشو بتعديل البايتات بدءًا من الجهة
اليسرى من <code>P_i</code> إلى أن يصير الحشو غير صالح من جديد. وكما في كلّ شيء آخر في هذا
الهجوم، فإنّنا يعدّلون تلك البايتات في <code>P_i</code> بتعديل البايتات المكافئة لها في كتلتنا
المختارة <code>R</code>. وفي اللحظة التي ينكسر فيها الحشو، تعرف أنّ آخر بايت عدّلته كان جزءًا
من الحشو الصالح، وهذا يخبرك بعدد بايتات الحشو. وبما أنّنا نستعمل حشو PKCS#5، فإنّه
يخبرك أيضًا بقيمتها.</p>
<p>لنوضّح ذلك بمثال. فلنفترض أنّنا وجدنا بنجاح كتلة <code>R</code> بحيث يكون للنصّ الصريح
المقابل لـ<code>R \\| C_i</code> حشو صالح. ولنفترض أنّ ذلك الحشو هو <code>03 03 03</code>. وطبيعيًّا،
لن يعرف المهاجم ذلك؛ فغرض هذه Procedure هو اكتشاف ماهيّة ذلك الحشو. ولنفترض أنّ
حجم الكتلة 8 بايتات. إذًا، نحن (وليس المهاجم) نعرف أنّ <code>P_i</code> هي حاليًّا:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><msub><mi>p</mi><mn>1</mn></msub><msub><mi>p</mi><mn>2</mn></msub><msub><mi>p</mi><mn>3</mn></msub><msub><mi>p</mi><mn>4</mn></msub><mn mathvariant="monospace">030303</mn></mrow><annotation encoding="application/x-tex">
p_0 p_1 p_2 p_3 p_4 \\mathtt{03} \\mathtt{03} \\mathtt{03}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.8055em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathtt">03</span></span><span class="mord"><span class="mord mathtt">03</span></span><span class="mord"><span class="mord mathtt">03</span></span></span></span></span></span>
<p>في تلك المعادلة، <code>p_0 \\ldots</code> هي بعض بايتات النصّ الصريح. ولا يهمّ قيمتها الفعلية:
فالشأن الوحيد الذي يهمّ هو أنّها ليست جزءًا من الحشو. وعنما نعدّل البايت الأوّل من
<code>R</code>، فإنّنا نُحدث تغييرًا في البايت الأوّل من <code>P_i</code>، بحيث يصبح <code>p_0</code> بايتًا آخر
<code>p^{\\prime}_0</code>:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msubsup><mi>p</mi><mn>0</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup><msub><mi>p</mi><mn>1</mn></msub><msub><mi>p</mi><mn>2</mn></msub><msub><mi>p</mi><mn>3</mn></msub><msub><mi>p</mi><mn>4</mn></msub><mn mathvariant="monospace">030303</mn></mrow><annotation encoding="application/x-tex">
p^{\\prime}_0 p_1 p_2 p_3 p_4 \\mathtt{03} \\mathtt{03} \\mathtt{03}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0489em;vertical-align:-0.247em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathtt">03</span></span><span class="mord"><span class="mord mathtt">03</span></span><span class="mord"><span class="mord mathtt">03</span></span></span></span></span></span>
<p>وكما ترى، فإنّ هذا لا يؤثّر في صحّة الحشو. كما أنّه لا يؤثّر في <code>p_1</code> أو <code>p_2</code> أو
<code>p_3</code> أو <code>p_4</code>. لكنّا عنما نواصل تعديل البايتات التالية، سنصطدم في النهاية ببايت
<em>هو</em> جزء من الحشو. فمثلًا، ولنفترض أنّنا نحوّل ذلك <code>03</code> الأوّل إلى <code>02</code> بتعديل <code>R</code>.
فتصير <code>P_i</code> على هذا النحو:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msubsup><mi>p</mi><mn>0</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup><msubsup><mi>p</mi><mn>1</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup><msubsup><mi>p</mi><mn>2</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup><msubsup><mi>p</mi><mn>3</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup><msubsup><mi>p</mi><mn>4</mn><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup><mn mathvariant="monospace">020303</mn></mrow><annotation encoding="application/x-tex">
p^{\\prime}_0 p^{\\prime}_1 p^{\\prime}_2 p^{\\prime}_3 p^{\\prime}_4 \\mathtt{02} \\mathtt{03} \\mathtt{03}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0489em;vertical-align:-0.247em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">0</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight">4</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathtt">02</span></span><span class="mord"><span class="mord mathtt">03</span></span><span class="mord"><span class="mord mathtt">03</span></span></span></span></span></span>
<p>وبما أنّ <code>02 03 03</code> ليس حشو PKCS#5 صالحًا، فإنّ الخادم سيرفض الرسالة. وفي تلك
اللحظة، نعرف أنّه ما إن تعدّل ستّة بايتات حتى ينكسر الحشو. وهذا يعني أنّ البايت
السادس هو البايت الأوّل من الحشو. وبما أنّ طول الكتلة 8 بايتات، فنحن نعرف أنّ الحشو
يتكوّن من البايتات السادس والسابع والثامن. أي إنّ الحشو بطول ثلاثة بايتات، وأنّه في
PKCS#5 يساوي <code>03 03 03</code>.</p>
<p>والمهاجم الذكيّ الذي يحاول تقليل عدد استعلامات الآلة يمكنه أن يستفيد من الحقيقة
القائلة بأنّ الحشو الصالح الأطول يزداد ندرةً تدريجيًا. ويستطيع ذلك بأن يبدأ من
البايت ما قبل الأخير بدلًا من بداية الكتلة. وميزة هذه الطريقة أنّ الحشوات
القصيرة (وهي الأكثر شيوعًا) تُكتشَف أسرع. فمثلًا، إذا كان الحشو هو <code>0x01</code> وبدأ
المهاجم بتعديل البايت ما قبل الأخير، فلا يحتاج إلّا استعلامًا واحدًا ليعرف ما هو
الحشو. فإذا تغيّر البايت ما قبل الأخير إلى أيّ قيمة أخرى وما زال الحشو صالحًا،
فيجب أن يكون الحشو هو <code>0x01</code>. وإذا لم يكن الحشو صالحًا، فيجب ألّا يقلّ الحشو عن
<code>0x02 0x02</code>. عاد المهاجم إذًا إلى الكتلة الأصلية وبدأ يعدّل البايت الثالث من
الخلف. فإذا اجتاز ذلك، فالحشو كان بالفعل <code>0x02 0x02</code>، وإلّا فيجب ألّا يقلّ الحشو
عن <code>0x03 0x03 0x03</code>. وتتكرّر العملية حتى يجد الطول الصحيح. وهذه التقنية أعسر
قليلًا في التطبيق؛ إذ لا يمكنك ببساطة مواصلة تعديل الكتلة نفسها (إن كانت
قابلة للتغيير)، وأنت تنتظر أن تفشل الآلة بدلًا أن تنجح، وهذا قد يكون محيّرًا. لكنّها
مكافئة للتقنية الموصوفة أعلاه، فيما أنّها أسرع ثمنًا بعض التعقيد.</p>
<p>في القسم التالي، سنفترض أنّ الحشو كان <code>01</code> فحسب، إذ إنّ ذلك هو الحالة الأكثر شيوعًا.
فالهجوم لا يتغيّر فعليًّا حسب طول الحشو. فإذا خمّنت بايتات أكثر من الحشو على نحو
صحيح، فإنّ ذلك يعني مجرّدًا أنّ عدد البايتات المتبقّية التي عليك تخمينها يدويًّا أقلّ.
(وستصبح واضحةً تلك الحقيقة بمجرد أن تفهم بقية الهجوم.)</p>
<h3 id="فك-تشفير-بايت-واحد">فكّ تشفير بايت واحد</h3>
<p>في هذه المرحلة، يكون المهاجم قد نجح فعلًا في فكّ تشفير البايت الأخير من كتلة النصّ
المشفَّر الهدف! وفي الحقيقة، لقد فككنا تشفير عدد البايتات الذي يساوي طول الحشو
الصالح؛ ونحن نفترض هنا أسوأ حالة، وهي وجود بايت واحد فقط. كيف ذلك؟ يعرف المهاجم
أنّ البايت الأخير من كتلة النصّ المشفَّر <code>C_i</code> بعد فكّ التشفير (وسنسمّيه ذلك البايت
<code>D(C_i)[b]</code>)، بعد إجراء XOR عليه مع القيمة <code>r_b</code> التي عُثر عليها تكراريًّا، يساوي
<code>01</code>:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>D</mi><mo stretchy="false">(</mo><msub><mi>C</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">[</mo><mi>b</mi><mo stretchy="false">]</mo><mo>⊕</mo><msub><mi>r</mi><mi>b</mi></msub><mo>=</mo><mn mathvariant="monospace">01</mn></mrow><annotation encoding="application/x-tex">
D(C_i)[b] \\xor r_b = \\mathtt{01}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mopen">[</span><span class="mord mathnormal">b</span><span class="mclose">]</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6111em;"></span><span class="mord"><span class="mord mathtt">01</span></span></span></span></span></span>
<p>وبنقل عملية XOR إلى الجهة الأخرى، يحصل المهاجم على:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>D</mi><mo stretchy="false">(</mo><msub><mi>C</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">[</mo><mi>b</mi><mo stretchy="false">]</mo><mo>=</mo><mn mathvariant="monospace">01</mn><mo>⊕</mo><msub><mi>r</mi><mi>b</mi></msub></mrow><annotation encoding="application/x-tex">
D(C_i)[b] = \\mathtt{01} \\xor r_b
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mopen">[</span><span class="mord mathnormal">b</span><span class="mclose">]</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord mathtt">01</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></span>
<p>وهكذا يكون المهاجم قد خدع المستقبِل في إفشاء قيمة البايت الأخير من فكّ تشفير كتلة
<code>C_i</code> بواسطة شيفرة الكتل.</p>
<h3 id="فك-تشفير-البايتات-التالية">فكّ تشفير البايتات التالية</h3>
<p>بعد ذلك، يخدع المهاجم المستقبِل في فكّ تشفير البايت التالي. وتذكّر المعادلة السابقة،
التي استنتجنا فيها أنّ البايت الأخير من النصّ الصريح كان <code>01</code>:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>D</mi><mo stretchy="false">(</mo><msub><mi>C</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">[</mo><mi>b</mi><mo stretchy="false">]</mo><mo>⊕</mo><msub><mi>r</mi><mi>b</mi></msub><mo>=</mo><mn mathvariant="monospace">01</mn></mrow><annotation encoding="application/x-tex">
D(C_i)[b] \\xor r_b = \\mathtt{01}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mopen">[</span><span class="mord mathnormal">b</span><span class="mclose">]</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.5806em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6111em;"></span><span class="mord"><span class="mord mathtt">01</span></span></span></span></span></span>
<p>والآن نودّ أن نجعل ذلك البايت يساوي <code>02</code>، لإنتاج حشو <em>شبه</em> صالح: فالبايت الأخير
سيكون صحيحًا بالنسبة إلى حشو PKCS#5 بطول بايتين (<code>02 02</code>)، لكنّ ذلك البايت ما قبل
الأخير على الأرجح ليس <code>02</code> بعد. ولتحقيق ذلك، نُجري XOR مع <code>01</code> لإلغاء <code>01</code> الموجودة
بالفعل (لأنّ عمليتي XOR بالقيمة نفسها تُلغي كلّ منهما الأخرى)، ثمّ نُجري XOR مع
<code>02</code> للحصول على <code>02</code>:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mtable rowspacing="0.25em" columnalign="right left" columnspacing="0em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mi>D</mi><mo stretchy="false">(</mo><msub><mi>C</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">[</mo><mi>b</mi><mo stretchy="false">]</mo><mo>⊕</mo><msub><mi>r</mi><mi>b</mi></msub><mo>⊕</mo><mn mathvariant="monospace">01</mn><mo>⊕</mo><mn mathvariant="monospace">02</mn></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mn mathvariant="monospace">01</mn><mo>⊕</mo><mn mathvariant="monospace">01</mn><mo>⊕</mo><mn mathvariant="monospace">02</mn></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="true"><mrow><mrow></mrow><mo>=</mo><mn mathvariant="monospace">02</mn></mrow></mstyle></mtd></mtr></mtable><annotation encoding="application/x-tex">
\\begin{aligned}
D(C_i)[b] \\xor r_b \\xor \\mathtt{01} \\xor \\mathtt{02} &amp; = \\mathtt{01} \\xor \\mathtt{01} \\xor \\mathtt{02} \\\\
&amp; = \\mathtt{02}
\\end{aligned}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:2.7em;vertical-align:-1.1em;"></span><span class="mord"><span class="mtable"><span class="col-align-r"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.6em;"><span style="top:-3.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">D</span><span class="mopen">(</span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0715em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mopen">[</span><span class="mord mathnormal">b</span><span class="mclose">]</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathtt">01</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathtt">02</span></span></span></span><span style="top:-2.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.1em;"><span></span></span></span></span></span><span class="col-align-l"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.6em;"><span style="top:-3.76em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathtt">01</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathtt">01</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord"><span class="mord mathtt">02</span></span></span></span><span style="top:-2.26em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord"></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mord"><span class="mord mathtt">02</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:1.1em;"><span></span></span></span></span></span></span></span></span></span></span></span>
<p>إذن، لإنتاج قيمة <code>02</code> في الموضع الأخير من النصّ الصريح بعد فكّ التشفير، يستبدل
المهاجم <code>r_b</code> بـ:</p>
<span class="katex-display"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msubsup><mi>r</mi><mi>b</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msubsup><mo>=</mo><msub><mi>r</mi><mi>b</mi></msub><mo>⊕</mo><mn mathvariant="monospace">01</mn><mo>⊕</mo><mn mathvariant="monospace">02</mn></mrow><annotation encoding="application/x-tex">
r_b^{\\prime} = r_b \\xor \\mathtt{01} \\xor \\mathtt{02}
</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0489em;vertical-align:-0.247em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8019em;"><span style="top:-2.453em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span><span style="top:-3.113em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.247em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.7333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0278em;">r</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3361em;"><span style="top:-2.55em;margin-left:-0.0278em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6944em;vertical-align:-0.0833em;"></span><span class="mord"><span class="mord mathtt">01</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⊕</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.6111em;"></span><span class="mord"><span class="mord mathtt">02</span></span></span></span></span></span>
<p>وهذا يحقّق الهدف من الحشو شبه الصالح. ثمّ يجرّب جميع القيم الممكنة للبايت ما قبل
الأخير (الفهرس <code>b - 1</code>). وفي نهاية المطاف، سيجعل أحدُها الرسالة تملك حشوًا صالحًا.
وبما أنّنا عدّلنا الكتلة العشوائية بحيث يصير البايت الأخير من النصّ الصريح <code>02</code>،
فإنّ البايت الوحيد في الموضع ما قبل الأخير الذي يمكنه أن يُنتج حشوًا صالحًا هو <code>02</code>
أيضًا. وباستعمال الرياضيات نفسها أعلاه، يكون المهاجم قد استعاد البايت ما قبل الأخير.</p>
<p>ثمّ لا يبقى إلّا تكرار العمل. إذ تُعدَّل البايتان الأخيرتان لإنتاج حشو شبه صالح
<code>03 03</code>، ثمّ يُعدَّل البايت الثالث من اليمين حتى يصير الحشو صالحًا، وهكذا. وتكرار
هذا على جميع بايتات الكتلة يعني أنّ المهاجم يستطيع فكّ تشفير الكتلة بأكملها؛ وتكراره
على كتل مختلفة يعني أنّه يستطيع قراءة الرسالة بأكملها.</p>
<p>لقد تبيّن أنّ هذا الهجوم دقيق جدًّا ويصعب إصلاحه. أوّلًا، ينبغي مصادقة الرسائل
إضافةً إلى تشفيرها. وذلك كان سيجعل الرسائل المعدَّلة تُرفض. لكنّ أنظمة كثيرة تفكّ
التشفير (وتزيل الحشو) قبل أن تصادق على الرسالة؛ لذا فقد تسرّبت بالفعل معلومة صحّة
الحشو من عدمها. وسنتناول في وقت لاحق من الكتاب طرائق آمنة لمصادقة الرسائل.</p>
<p>قد تفكّر في التخلّص من رسالة «الحشو غير صالح» وإسقاطها تمامًا؛ أي إعلان أنّ
الرسالة غير صالحة من دون تحديد <em>سبب</em> بطلانها. لكنّ ذلك لا يتبيّن ليكون حلًّا
جزئيًّا إلّا في الأنظمة التي تفكّ التشفير قبل أن تصادق. فتلك الأنظمة ترفض عادةً
الرسائل ذات الحشو غير الصالح <em>أبطأ قليلًا</em> من الرسائل ذات الحشو الصالح. فبعد كلّ
هذا، فهي لم تكن بحاجة إلى إجراء خطوة المصادقة: فإذا كان الحشو غير صالح، لا يمكن أن
تكون الرسالة صالحة إطلاقًا. ويُسمّى الهجوم الذي يسرّب معلومات سرّية عبر فروق التوقيت
<em>هجوم توقيت</em> (timing attack)، وهو حالة خاصة من <em>هجوم قناة جانبية</em>
(side-channel attack): هجمات على التنفيذ العملي لنظام تشفير بدلًا من تمثيله
المجرّد «الكامل». وسنتحدّث عن هذه الأنواع من الهجمات أكثر لاحقًا في الكتاب.</p>
<p>وكان هذا التعارض مستغلًّا على نطاق واسع أيضًا. فبقياس المدة التي يستغرقها
المستقبِل لرفض الرسالة، يستطيع المهاجم أن يعرف ما إذا كان المستقبِل قد أجرى خطوة
المصادقة. وهذا يخبره ما إذا كان الحشو صحيحًا أم لا، ويوفّر له آلة الحشو التي تُكمل
الهجوم.</p>
<p>والدرس الرئيس المستفاد هنا هو أيضًا عدم تصميم أنظمتك التشفيرية بنفسك. والطريقة
الرئيسة لتفادي هذه المشكلة بعينها هي إجراء المصادقة في زمن ثابت (constant time)،
ومصادقة النصّ المشفَّر قبل فكّ تشفيره. وسنتحدّث عن هذا أكثر في فصل لاحق عن مصادقة
الرسائل.</p>
<h4>شيفرات التيار الأصلية</h4>
<p>إضافةً إلى شيفرات الكتل المستعملة في <code>وضع تشغيل</code> (mode of operation) معيّن، هناك
أيضًا خوارزميات «أصلية» (native) لـ<code>شيفرة التيار</code> (stream cipher) مصمَّمة من الأساس
لأن تكون شيفرة تيار.</p>
<p>أكثر أنواع شيفرة التيار شيوعًا هو ما يُسمّى شيفرة تيار <em>متزامنة</em> (synchronous). فهذه
الخوارزميات تنتج تدفّقًا طويلًا من البتّات شبه العشوائية انطلاقًا من مفتاح متماثل
سرّي. ثمّ يُجرى XOR على هذا التدفّق — الذي يُسمّى تدفّق المفاتيح (keystream) — مع
النصّ الصريح لإنتاج النصّ المشفَّر. وفكّ التشفير هو العملية نفسها تمامًا التي تُكرَّر:
فتدفّق المفاتيح يُنتَج من المفتاح، ثمّ يُجرى عليه XOR مع النصّ المشفَّر لإنتاج النصّ
الصريح.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-8-Synchronous.svg" alt="بناء شيفرة التيار المتزامنة"></p>
<p>يمكنك أن ترى كيف يبدو هذا البناء مشابهًا إلى حدٍّ كبير لوسادة المرّة الواحدة، إلّا
أنّ وسادة المرّة الواحدة العشوائية حقًّا قد استُبدلت بشيفرة تيار شبه عشوائية.</p>
<p>وهناك أيضًا شيفرات تيار <em>غير متزامنة</em> (asynchronous) أو <em>ذاتية تزامن</em>
(self-synchronizing)، تُستخدم فيها البتّات المشفَّرة المنتَجة سابقًا لإنتاج بتّ
تدفّق المفاتيح الحالي. ولهذا نتيجة مثيرة: إذ يستطيع المستقبِل في نهاية المطاف أن
يستعيد الحال إذا سقطت بعض البتّات المشفَّرة. ولم يعد هذا يُعدّ خاصية مرغوبة في
الأنظمة التشفيرية الحديثة، والتي تفضّل بدلًا من ذلك إرسال رسائل كاملة ومصادق عليها.
ونتيجةً لذلك، فإنّ هذه الشيفرات نادرة جدًّا، ولا نتحدّث عنها صراحةً في هذا الكتاب.
فكلّما قال أحدهم «شيفرة تيار»، فمن الآمن أن نفترض أنّه يقصد النوع المتزامن.</p>
<p>تاريخيًّا، كان لدى شيفرات التيار الأصلية مشكلاتها. فمثلًا، مسابقة NESSIE الدولية
لبناءات تشفيرية جديدة لم تسفر عن أيّ شيفرات تيار جديدة، لأنّ جميع المشاركين كُسروا
قبل انتهاء المسابقة. أمّا RC4، إحدى أكثر شيفرات التيار الأصلية شيوعًا، فقد كانت
لديها مشاكل معروفة خطيرة لسنوات. وبالمقارنة، تبدو بعض التركيبات المبنية على شيفرات
الكتل خالية من الثغرات.</p>
<p>ولحسن الحظّ، فقد طوّرت مؤخّرًا عدة خوارزميات تشفير جديدة تمنحنا أملًا جديدًا في
الحصول على شيفرات تيار عملية وآمنة وسريعة الأداء.</p>
<h4>RC4</h4>
<p>من بعيد أكثر شيفرة تيار أصلية استعمالًا شائعةً على أجهزة سطح المكتب والهواتف
المحمولة هي RC4.</p>
<p>وتُسمّى RC4 أحيانًا أيضًا ARCFOUR أو ARC4، وهما اختصار لعبارة RC4 «المزعومة»
(alleged). ورغم أنّ شيفرتها المصدرية قد سُرّبت وأنّ تنفيذها معروف الآن على نحو
جيّد، فإنّ RSA Security (الشركة التي كتبت RC4 ولا تزال تحتجز علامة RC4 التجارية)
لم تعترف قطّ بأنّها الخوارزمية الحقيقية.</p>
<p>وقد سرعت شعبيّتها بسرعة لأنّها بسيطة جدًّا وسريعة جدًّا. فهي ليست سهلة التنفيذ
فحسب، بل سهلة التطبيق أيضًا. وبكونها شيفرة تيار متزامنة، فقلّ ما يمكن أن يسوء؛
أمّا مع شيفرة كتلة فينبغي أن تقلق على أمور مثل أوضاع التشغيل والحشو. وبقياس زمنها
بنحو 13.9 دورة لكلّ بايت، فإنّها قابلة للمقارنة مع AES-128 في وضعي CTR
(12.6 دورة لكلّ بايت) وCBC (16.0 دورة لكلّ بايت). وقد ظهرت AES بضع سنوات بعد RC4؛
فعند تصميم RC4 كان تحالف آنذاك هو 3DES، وهي بطيئة إلى حدّ مؤلم بالمقارنة
(134.5 دورة لكلّ بايت في <code>CTR mode</code>). <code>cryptopp:bench</code></p>
<h3 id="نظرة-معمقة-على-rc4">نظرة معمَّقة على RC4</h3>
<p>متقدّم</p>
<p>على الجهة المقابلة، فإنّ RC4 بسيطة إلى حدٍّ مذهل، وقد يستحقّ هذا القسم قراءة سريعة.</p>
<p>وللأسف، فإنّ RC4 مكسورة إلى حدٍّ كبير. ولمعرفة مقدار انهيارها على نحو أفضل، سننظر
في كيفية عمل RC4. ويتطلّب هذا الشرط فهم الجمع النمطي (modular addition)؛ فإن لم تكن
متمكّنًا منه، فقد ترغب في مراجعة :ref:<code>الملحق عن الجمع النمطي &lt;Modular addition&gt;</code>.</p>
<p>يدور كلّ شيء في RC4 حول مصفوفة حالة (state array) وفهرسين داخل تلك المصفوفة. وتتألّف
المصفوفة من 256 بايتًا تشكّل <em>تبديلًا</em> (permutation): أي إنّ جميع قيم الفهارس
الممكنة ترد كلّها مرّة واحدة بالضبط كقيم في المصفوفة. وهذا يعني أنّها تُسقِط كلّ قيمة
بايت ممكنة على كلّ قيمة بايت ممكنة: عادةً على قيمة مختلفة، لكنّها أحيانًا على القيمة
نفسها. ونعرف أنّها تبديل لأنّ <code>S</code> يبدأ بوصفه تبديلًا، وأنّ جميع العمليات التي تعدّل
<code>S</code> تبدّل القيم دائمًا، وهو ما يُبقيه تبديلًا بطبيعة الحال.</p>
<p>تتألف RC4 من مكوّنين رئيسيين يعملان على فهرسين <code>i, j</code> ومصفوفة الحالة <code>S</code>:</p>
<p>#. خوارزمية جدولة المفاتيح (key scheduling algorithm)، التي تنتج مصفوفة حالة
أوّلية <code>S</code> لمفتاح معيّن.
#. المولّد شبه العشوائي (pseudorandom generator)، الذي ينتج بايتات تدفّق المفاتيح
الفعلية من مصفوفة الحالة <code>S</code> التي أنتجتها خوارزمية جدولة المفاتيح. والمولّد
شبه العشوائي نفسه يعدّل مصفوفة الحالة وهو ينتج بايتات تدفّق المفاتيح.</p>
<h3 id="خوارزمية-جدولة-المفاتيح">خوارزمية جدولة المفاتيح</h3>
<p>تبدأ خوارزمية جدولة المفاتيح بـ<em>التبديل الهويّ</em> (identity permutation). أي إنّ كلّ
بايت يُسقَط على نفسه.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-9-IdentityPermutation.svg" alt="التبديل الهويّ في RC4"></p>
<p>ثمّ يُمزج المفتاح في الحالة. ويتم ذلك بجعل الفهرس <code>i</code> يتكرّر على كلّ عنصر
من عناصر الحالة. أمّا الفهرس <code>j</code> فيُعثر عليه بجمع القيمة الحالية لـ<code>j</code> (بدءًا من 0)
مع البايت التالي من المفتاح ومع عنصر الحالة الحالي:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-10-FindIndex.svg" alt="العثور على الفهرس j في RC4"></p>
<p>وبعد العثور على <code>j</code>، تُبدَّل <code>S[i]</code> و<code>S[j]</code>:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-11-Swap.svg" alt="تبديل عنصرَي الحالة في RC4"></p>
<p>وتتكرّر هذه العملية على جميع عناصر <code>S</code>. فإذا نفدت بايتات المفتاح، فإنّك تعيد
البدء من أوّل المفتاح. وهذا يفسّر لماذا تقبل RC4 مفاتيح يتراوح طولها بين 1 و256
بايتًا. وعادةً تُستعمل مفاتيح بطول 128 بتًّا (16 بايتًا)، ما يعني أنّ كلّ بايت في
المفتاح يُستعمل 16 مرّة.</p>
<p>أو، في Python:</p>
<pre><code>from itertools import cycle

def key_schedule(key):
    s = range(256)
    key_bytes = cycle(ord(x) for x in key)

    j = 0
    for i in range(256):
        j = (j + s[i] + next(key_bytes)) % 256
        s[i], s[j] = s[j], s[i]

    return s
</code></pre>
<h3 id="المولد-شبه-العشوائي">المولّد شبه العشوائي</h3>
<p>المولّد شبه العشوائي مسؤول عن إنتاج بايتات شبه عشوائية من الحالة <code>S</code>. وتُشكّل هذه
البايتات تدفّق المفاتيح، ويُجرى عليها XOR مع النصّ الصريح لإنتاج النصّ المشفَّر.
ولكلّ فهرس <code>i</code>، يحسب <code>j = j + S[i]</code> (مع بداية <code>j</code> من 0). ثمّ تُبدَّل <code>S[i]</code> و<code>S[j]</code>:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-12-Swap.svg" alt="تبديل عنصرَي الحالة في المولّد شبه العشوائي"></p>
<p>ولإنتاج بايت الخرج، تُجمع <code>S[i]</code> و<code>S[j]</code> معًا. ويُستعمل مجموعهما فهرسًا في <code>S</code>؛
فتكون القيمة عند <code>S[S[i] + S[j]]</code> هي بايت تدفّق المفاتيح <code>K_i</code>:</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-13-PRNGOutput.svg" alt="إنتاج بايت تدفّق المفاتيح"></p>
<p>ويمكننا التعبير عن ذلك في Python:</p>
<pre><code>def pseudorandom_generator(s):
    j = 0
    for i in cycle(range(256)):
        j = (j + s[i]) % 256
        s[i], s[j] = s[j], s[i]

        k = (s[i] + s[j]) % 256
        yield s[k]
</code></pre>
<h3 id="الهجمات">الهجمات</h3>
<p>متقدّم</p>
<p>قسم الهجمات على RC4 أعقد بكثير من RC4 نفسها، لذا فقد ترغب في تخطّيه حتى وإن قرأت
إلى هذا الحدّ.</p>
<p>وهناك هجمات كثيرة على الأنظمة التشفيرية المستعملة لـ RC4 لا تكون فيها RC4 نفسها
هي المشكلة، بل إنّ سببها أشياء مثل إعادة استعمال المفتاح أو الإخفاق في مصادقة
الرسالة. ولن نتحدّث عن هذه في هذا القسم. فحاليًا لا نتحدّث إلّا عن المشكلات
الخاصة بخوارزمية RC4 نفسها.</p>
<p>وكما يمكن تذكّره حدسيًّا، يتّضح كيف تنتج شيفرة تيار مثالية تدفّقًا من البتّات
العشوائية. فبعد كلّ هذا، لو كان هذا ما تفعله، لكنّا سنقع في وضع مشابه جدًّا لوسادة
المرّة الواحدة.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-14-OTP.svg" alt=""></p>
<p>نظام وسادة المرّة الواحدة.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-15-Synchronous.svg" alt=""></p>
<p>نظام شيفرة تيار متزامنة. لاحظ التشابه مع نظام وسادة المرّة الواحدة. والفرق
الحاسم هو أنّ وسادة المرّة الواحدة <code>k_i</code> عشوائية حقًّا، في حين أنّ تدفّق المفاتيح
<code>K_i</code> شبه عشوائيّ فحسب.</p>
<p>تكون شيفرة التيار مثالية إذا كانت أفضل طريقة لدينا لمهاجمتها هي تجريب جميع المفاتيح،
وهي عمليّة تُسمّى تفريغ المفتاح بالقوة الغاشمة. فإذا كانت هناك طريقة أسهل، مثلًا
عبر انحياز (bias) في بايتات الخرج، فإنّ ذلك خلل في شيفرة التيار.</p>
<p>وعلى مدى تاريخ RC4، وجد الناس انحيازات كثيرة من هذا النوع. وفي منتصف التسعينيات،
لاحظ Andrew Roos خللين من هذا النوع:</p>
<ul>
<li>البايتات الثلاثة الأولى من المفتاح مرتبطة بالبايت الأوّل من تدفّق المفاتيح.</li>
<li>البايتات الأولى القليلة من الحالة مرتبطة بالمفتاح بعلاقة بسيطة (خطّية).</li>
</ul>
<p>بالنسبة إلى شيفرة تيار مثالية، لا ينبغي أن يخبرني البايت الأوّل من تدفّق المفاتيح
شيئًا عن المفتاح. أمّا في RC4، فيخبرني بمعلومات عن البايتات الثلاثة الأولى من
المفتاح. ويبدو الثاني أقلّ خطورة: فبعد كلّ هذا، لا يُفترض بالمهاجم أن يعرف حالة
الشيفرة.</p>
<p>وكما هي الحال دائمًا، لا تسوء الهجمات أبدًا، بل تتحسّن فقط.</p>
<p>أظهر Adi Shamir وItsik Mantin أنّ البايت الثاني الذي تنتجه الشيفرة احتمال أن
يساوي صفرًا <em>بمرّتين</em> أكبر ممّا ينبغي. وأظهر باحثون آخرون انحيازات مماثلة في
البايتات الأولى القليلة من تدفّق المفاتيح. وأطلق ذلك مزيدًا من البحث من قِبل
Mantin وShamir وFluhrer، أظهروا انحيازات كبيرة في البايتات الأولى من تدفّق
المفاتيح. <code>fms:rc4</code> وأظهروا أيضًا أنّ معرفة أجزاء صغيرة حتى من المفتاح تتيح
للمهاجمين إجراء تنبّؤات قوية حول حالة الشيفرة ومخرجاتها. وبخلاف RC4، توفّر معظم
شيفرات التيار الحديثة وسيلة لدمج مفتاح طويل الأمد مع <code>رقم فريد</code> (nonce، أي رقم
يُستعمل مرّة واحدة)، لإنتاج تدفّقات مفاتيح مختلفة متعدّدة من المفتاح طويل الأمد
نفسه. أمّا RC4 وحدها فلا تفعل ذلك. وكان أشيع منهج هو أيضًا أبسطه:
وهو أن ندمج <sup class="footnote-ref"><a href="#fn6" id="fnref6">[6]</a></sup> المفتاح طويل الأمد <code>k</code> مع الرقم الفريد <code>n</code>: <code>k \\| n</code>، مع
الاستفادة من مرونة RC4 في متطلّبات طول المفتاح. وفي هذا السياق، يعني الدمج أنّ بتّات <code>n</code> تُلحق ببتّات <code>k</code>. وقد أدّى هذا المخطّط إلى
تمكين المهاجمين من استعادة أجزاء من المفتاح المدموج، وفي نهاية المطاف من استعادة
المفتاح طويل الأمد ببطء من عدد كبير من الرسائل (نحو <code>2^{24}</code> إلى <code>2^{26}</code>، أي
عشرات الملايين من الرسائل).</p>
<p>وقد تعرّض WEP، وهو معيار لحماية الشبكات اللاسلكية كان شائعًا في ذلك الوقت، لتأثير
هذا الهجوم بشدّة، لأنّه كان يستعمل مخطّط دمج <code>الرقم الفريد</code> البسيط هذا. أمّا
المخطّط الذي يُدمج فيه المفتاح طويل الأمد والرقم الفريد دمجًا آمنًا (مثلًا باستعمال
دالة اشتقاق مفاتيح أو دالة تجزئة تشفيرية) لما كان ليعاني هذا الضعف. ولذلك لم
تتأثّر معايير أخرى كثيرة منها TLS.</p>
<p>ومرةً أخرى، لا تسوء الهجمات بل تتحسّن فقط. وقد أظهر Andreas Klein ارتباطًا أوسع
بين المفتاح وتدفّق المفاتيح. <code>klein:rc4</code> فبدلًا من عشرات الملايين من الرسائل مع
هجمات Fluhrer وMantin وShamir، لم يعد المهاجمون بحاجة إلّا إلى بضع عشرات من الآلاف
من الرسائل لجعل الهجوم عمليًّا. وقد طُبِّق ذلك على WEP بنجاح كبير.</p>
<p>وفي سنة 2013، أنتج فريق من الباحثين في Royal Holloway في لندن تركيبة لهجومين عمليّين
مستقلّين <code>rhul:rc4</code>. وقد أثبتت هذه الهجمات أنّها قاضية على RC4 إلى حدٍّ بعيد: فبينما
كانت نقاط ضعف RC4 معروفة مدّة طويلة، فإنّها جعلت الجميع في نهاية المطاف يدركون
بوضوح أنّه لا ينبغي حقًّا استعمالها بعد اليوم.</p>
<p>يعتمد الهجوم الأوّل على انحيازات البايت المفرد في البايتات الأولى الـ256 من تدفّق
المفاتيح. فبإجراء تحليل إحصائي على تدفّقات المفاتيح التي تنتجها عدّة كبيرة من
المفاتيح، تمكّنوا من تحليل الانحيازات المعروفة أصلًا في بايتات تدفّق المفاتيح
الأولى في RC4 بتفصيل أكبر بكثير.</p>
<p>TODO: أضف رسمًا توضيحيًّا:
http://www.isg.rhul.ac.uk/tls/RC4_keystream_dist_2_45.txt</p>
<p>ويعتمد الهجوم الثاني على انحيازات البايت المزدوج في أيّ موضع من تدفّق المفاتيح. وقد
تبيّن أنّ بايتات تدفّق المفاتيح المتجاورة لها علاقة قابلة للاستغلال، في حين أنّنا
نتوقّع في شيفرة تيار مثالية أن تكون مستقلّة تمامًا.</p>
<p>==================== ========================================= =============================
زوج البايتات          موضع البايت (mod 256) <code>i</code>        الاحتمال
==================== ========================================= =============================
<code>(0, 0)</code>       <code>i = 1</code>                              <code>2^{-16} (1 + 2^{-9})</code>
<code>(0, 0)</code>       <code>i \\not \\in \\{{1, 255}\\}</code>            <code>2^{-16} (1 + 2^{-8})</code>
<code>(0, 1)</code>       <code>i \\not \\in \\{{0, 1}\\}</code>              <code>2^{-16} (1 + 2^{-8})</code>
<code>(0, i + 1)</code>   <code>i \\not \\in \\{{0, 255}\\}</code>            <code>2^{-16} (1 + 2^{-8})</code>
<code>(i + 1, 255)</code> <code>i \\ne 254</code>                          <code>2^{-16} (1 + 2^{-8})</code>
<code>(255, i + 1)</code> <code>i \\not \\in \\{{1, 254}\\}</code>            <code>2^{-16} (1 + 2^{-8})</code>
<code>(255, i + 2)</code> <code>i \\not \\in \\{{0, 253, 254, 255}\\}</code>  <code>2^{-16} (1 + 2^{-8})</code>
<code>(255, 0)</code>     <code>i = 254</code>                            <code>2^{-16} (1 + 2^{-8})</code>
<code>(255, 1)</code>     <code>i = 255</code>                            <code>2^{-16} (1 + 2^{-8})</code>
<code>(255, 2)</code>     <code>i \\in \\{{0, 1}\\}</code>                   <code>2^{-16} (1 + 2^{-8})</code>
<code>(255, 255)</code>   <code>i \\ne 254</code>                          <code>2^{-16} (1 + 2^{-8})</code>
<code>(129, 129)</code>   <code>i = 2</code>                              <code>2^{-16} (1 + 2^{-8})</code>
==================== ========================================= =============================</p>
<p>قد تبدو هذه الجدولة مخيفة بعض الشيء في البداية. فقد يبدو تعبير الاحتمال في العمود
الأخير معقّدًا قليلًا، لكنّ هناك سببًا للتعبير عنها بهذه الطريقة. فلنفترض أنّ RC4 كانت
شيفرة تيار جيّدة، وأنّ جميع القيم ترد بالاحتمال نفسه. عندئذٍ كنتَ تتوقّع أن يكون
احتمال أيّ قيمة بايت بعينها هو <code>2^{-8}</code>، لأنّ هناك <code>2^8</code> من قيم البايتات المختلفة.
وإذا كانت RC4 شيفرة تيار جيّدة، لكان لكلّ من بايتين متجاورين احتمال <code>2^{-8}</code>،
فكان احتمال أيّ زوج من بايتين بعينه هو :math:<code>2^{-8} \\cdot 2^{-8} = 2^{-16}</code>.
ولكّنّ RC4 ليست شيفرة تيار مثالية، فهذه الخصائص غير صحيحة. وبكتابة الاحتمال على
الصيغة <code>2^{-16} (1 + 2^{-k})</code>، يصبح من الأسهل أن ترى مدى ابتعاد RC4 عمّا كنتَ
تتوقّعه من شيفرة تيار مثالية.</p>
<p>فلنحاول أن نقرأ السطر الأوّل من الجدول. فهو يقول إنّ البايت الأوّل <code>i = 1</code> من أيّ
مقطع بطول 256 بايتًا مأخوذ من الشيفرة، إذا كان <code>0</code>، فإنّ البايت الذي يليه يكون
أرجح إلى حدٍّ طفيف (وبوجه الدقّة، بمرّة و<code>2^{-9}</code>) أن يكون 0 مقارنةً بكونه أيّ
عدد آخر. ويمكننا أيضًا أن نرى أنّه عندما يكون أحد بايتات تدفّق المفاتيح <code>255</code>،
يمكننا إجراء عدّة تنبّؤات حول البايت التالي، بحسب موضعه في تدفّق المفاتيح. فهو
أرجح أن يكون <code>0, 1, 2, 255</code>، أو موضعه في تدفّق المفاتيح زائدًا واحدًا أو اثنين.</p>
<p>TODO: بيّن نجاح الهجوم</p>
<p>ومرةً أخرى، لا تسوء الهجمات بل تتحسّن فقط. وقد ركّزت هذه الهجمات في المقام الأوّل
على الشيفرة نفسها، ولم تُحسَّن على نحو كامل لهجمات عملية على خدمات الويب مثلًا. ويمكن
تحسين هذه الهجمات كثيرًا بمعلومة إضافية عن النصّ الصريح الذي تحاول استعادته. فمثلًا،
غالبًا ما تكون كعكات HTTP مرمَّزة بترميز base-64 أو ست عشري.&quot;</p>
<p>ولا مفرّ من ذلك: فنحن بحاجة إلى التوقّف عن استعمال RC4. ولحسن الحظّ، فقد طوّرنا
بدائل آمنة كثيرة. وقد أسهم التقدّم المستمرّ في التحليل التشفيري لـ RC4 في ترسيخ
إحساس بالاستعجال بشأن تحسين البناءات التشفيرية المتاحة عادةً. وقد أدّى هذا، وعلى وجه
الخصوص طوال سنة 2013، إلى تحسينات كبيرة في، مثلًا، تشفير المتصفّحات (وسنتحدّث عن
تشفير المتصفّحات، ولا سيما SSL/TLS، في فصل لاحق).&quot;</p>
<h4>Salsa20</h4>
<p>Salsa20 هي شيفرة تيار (<code>stream cipher</code>) أحدث صمّمها Dan Bernstein. وBernstein معروف
بأنّه كتب كثيرًا من البرمجيات مفتوحة المصدر (في النطاق العامّ)، معظمها إما متّصل
بالأمن مباشرةً أو مبنيّ مع مراعاة أمن المعلومات إلى حدٍّ كبير.</p>
<p>وهناك تنويعتان طفيفتان من Salsa20، تُسمّيان Salsa20/12 وSalsa20/8، وهما الخوارزمية
نفسها إلّا أنّ فيه 12 و8 جولة على التوالي، نزولًا من أصل 20 جولة. وChaCha تعديل آخر
متعامد لشيفرة Salsa20، يحاول زيادة مقدار الانتشار (diffusion) في كلّ جولة مع الحفاظ
على الأداء أو تحسينه. ولا يحمل ChaCha الرقم «20» بعده؛ أمّا الخوارزميات المحدّدة
فتحمل رقمًا بعدها (ChaCha8 وChaCha12 وChaCha20)، وهو يشير إلى عدد الجولات.</p>
<p>الجولات (rounds) هي تكرارات لدالة داخلية. وعادةً يلزم عدد من الجولات كي تعمل
الخوارزمية بفاعلية؛ وغالبًا ما تبدأ الهجمات على نسخ الخوارزميات المخفَّضة
الجولات.
وتعدّ Salsa20 وChaCha من أفضل ما توصّل إليه علم شيفرات التيار الحديثة. ولا توجد
حاليًا هجمات معروفة علنًا على Salsa20 أو ChaCha، ولا على أيّ من تنويعاتهما المخفَّضة
الجولات الموصى بها، تكسر أمانهما العمليّ.</p>
<p>وعائلتا الشيفرة كلتاهما سريعتان إلى حدٍّ لا بأس به. فبالنسبة إلى التدفّقات الطويلة،
تستهلك Salsa20 نحو 4 دورات لكلّ بايت في النسخة الكاملة الجولات، ونحو 3 دورات لكلّ
بايت في نسخة الاثنتي عشرة جولة، ونحو دورتين لكلّ بايت في نسخة الثماني جولات، على
معالجات Intel الحديثة <code>salsa20:speed</code> ومعالجات AMD الحديثة <code>cryptopp:bench</code>. أمّا
ChaCha فأسرع قليلًا أيضًا (على معظم المنصّات). وللمقارنة، فإنّ هذا أسرع بأكثر من
ثلاثة أضعاف من RC4 <sup class="footnote-ref"><a href="#fn7" id="fnref7">[7]</a></sup>، وقرابة ثلاثة أضعاف من AES-CTR بمفتاح 128 بتًّا
عند 12.6 دورة لكلّ بايت، وهو في نطاق AES <code>وضع GCM</code> (<sup class="footnote-ref"><a href="#fn8" id="fnref8">[8]</a></sup>) مع تعليمات
عتاد مخصّصة.</p>
<p>ولدى Salsa20 خاصيتان مثيرتان للاهتمام بصفة خاصة. فأوّلًا، من الممكن «القفز» إلى
نقطة معيّنة في تدفّق المفاتيح من دون حساب جميع البتّات السابقة. وقد يكون ذلك مفيدًا،
مثلًا، إذا شُفِّر ملفّ كبير ورغبت في القدرة على إجراء قراءات عشوائية في منتصف الملفّ.
فبينما تشترط كثير من مخطّطات التشفير فكّ تشفير الملفّ بأسره، فإنّك مع Salsa20 تستطيع
ببساطة انتقاء الجزء الذي تحتاجه. وتُعدّ تركيبة أخرى لها هذه الخاصية <code>وضع تشغيل</code>
(mode of operation) يُسمّى <code>CTR mode</code>، وسنتحدّث عنه لاحقًا.</p>
<p>وهذه القدرة على «القفز» تعني أيضًا أنّ كتل Salsa20 يمكن حسابها بمعزل عن بعضها بعض،
ما يسمح للتشفير أو لفكّ التشفير بالعمل على التوازي، ممّا قد يزيد الأداء على المعالجات
متعدّدة النوى.</p>
<p>وثانيًا، فهي مقاومة لهجمات القنوات الجانبية (side-channel attacks) العديدة. ويتم ذلك
بضمان ألّا تُستعمل مواد المفتاح يومًا ما للاختيار بين مسارات شيفرة مختلفة، وبضمان
أنّ كلّ جولة تتكوّن من عدد ثابت من عمليات ذات زمن ثابت. والنتيجة أنّ كلّ كتلة
تُنتَج بعدد عمليات متطابق تمامًا، بغضّ النظر عمّا إذا كان المفتاح.</p>
<p>وتستند شيفرتا التيار كليهما إلى تصميم ARX. وأحد مزايا شيفرات ARX أنّها بطبيعتها
ذات زمن ثابت. فلا توجد أنماط وصول إلى الذاكرة سرّية قد تسرّب معلومات، كما في AES.
وتؤدّي هذه الشيفرات أداءً جيّدًا على معماريات المعالجات الحديثة من دون الحاجة إلى
تحسينات خاصّة بالشيفرة. فهي تستفيد من تعليمات المتّجهات العامة (generic vector
instructions)، حيث يؤدّي المعالج عمليات متّصلة على قطع متعدّدة من البيانات في
تعليمة واحدة. ونتيجةً لذلك، فإنّ أداء ChaCha20 ينافس أداء AES على معالجات Intel
الحديثة، رغم أنّ للثانية عتادًا مخصّصًا.</p>
<p>وهذا مثال على عملية ARX:</p>
<pre><code>x \\leftarrow x \\xor (y \\madd z) \\lll n
</code></pre>
<p>وللوصول إلى القيمة الجديدة لـ<code>x</code>، نُجري أوّلًا جمعًا نمطيًّا (<code>\\boxplus</code>) بين <code>y</code>
و<code>z</code>، ثمّ نُجري XOR (<code>\\xor</code>) على الناتج مع x، وأخيرًا ندوّر إلى اليسار (<code>\\lll</code>)
بمقدار <code>n</code> بتًّا. وهذه هي العملية الأساسية في جولة Salsa20.</p>
<p>شيفرات التيار الأصلية في مقابل أوضاع التشغيل</p>
<h4>شيفرات التيار الأصلية في مقابل أوضاع التشغيل</h4>
<p>تعدّ بعض النصوص شيفرات التيار الأصلية وحدها هي شيفرات التيار. وهذا الكتاب يركّز على
وظيفة الخوارزمية. وبما أنّ شيفرات الكتل في <code>وضع تشغيل</code> (mode of operation) وشيفرة
التيار الأصلية تأخذ مفتاحًا سرّيًا ويمكن استعمالها لتشفير تدفّق، وأنّ الاثنين
يستطيعان عادةً أن يحلّ كلّ منهما محلّ الآخر في نظام تشفير، فإنّنا نسمّي كليهما
ببساطة <code>شيفرات تيار</code> (stream cipher) وننتهي إلى ذلك.</p>
<p>وسنؤكّد أكثر على الصلة الوثيقة بين الاثنين من خلال <code>CTR mode</code>، وهو <code>وضع تشغيل</code>
ينتج شيفرة تيار متزامنة. وإذا كانت هناك أيضًا أوضاع تشغيل (مثل OFB وCFB) قادرة على
إنتاج شيفرات تيار ذاتية تزامن، فإنّها أقلّ شيوعًا بكثير ولا نتحدّث عنها هنا.</p>
<h4>وضع CTR</h4>
<p>يُعدّ <code>CTR mode</code>، اختصارًا لعبارة counter mode (وضع العدّاد)، <code>وضع تشغيل</code> يعمل بدمج
<code>رقم فريد</code> (nonce) مع عدّاد. ويُزاد العدّاد مع كلّ كتلة، ويُحشو بأصفار بحيث يصير كلّه
بطول حجم الكتلة. ثمّ تُمرَّر السلسلة الناتجة من الدمج على شيفرة كتلة. وتُستعمل
مخرجات شيفرة الكتل عندئذٍ كتدفّق مفاتيح.</p>
<p><img src="/arabic-cs-library/images/crypto-101/stream-ciphers-fig-16-CTR.svg" alt="تشفير وضع CTR"></p>
<p><code>CTR mode</code>: يُشفَّر <code>رقم فريد</code> (nonce) واحد <code>N</code> مع عدّاد <code>i</code> محشو بالأصفار بواسطة
شيفرة الكتل لإنتاج كتلة تدفّق مفاتيح؛ ثمّ يُجرى على هذه الكتلة XOR مع كتلة النصّ
الصريح <code>P_i</code> لإنتاج كتلة النصّ المشفَّر <code>C_i</code>.</p>
<p>يوضّح هذا الرسم كتلة دخل واحدة <code>N \\| 00 \\ldots \\| i</code>، وهي متكوّنة من <code>رقم فريد</code>
(nonce) هو <code>N</code>، ومن قيمة العدّاد الحالية <code>i</code> ومن الحشو، تُشفَّر بواسطة شيفرة الكتل
<code>E</code> باستعمال المفتاح <code>k</code> لإنتاج كتلة تدفّق المفاتيح <code>S_i</code>، ثمّ يُجرى عليها XOR مع
كتلة النصّ الصريح <code>P_i</code> لإنتاج كتلة النصّ المشفَّر <code>C_i</code>.</p>
<p>ومن الواضح أنّه لفكّ التشفير نفعل الشيء نفسه تمامًا، لأنّ إجراء XOR على بتّ بالقيمة
نفسها مرّتين يُنتج دائمًا البتّ الأصلي: <code>p_i \\xor s_i \\xor s_i = p_i</code>. ونتيجةً لذلك،
فإنّ تشفير CTR وفكّ تشفيره هما الشيء نفسه: في الحالتين تنتج تدفّق المفاتيح، ثمّ تُجري
XOR على النصّ الصريح أو النصّ المشفَّر للحصول على الآخر.</p>
<p>كي يكون <code>CTR mode</code> آمنًا، من الضروري ألّا تُعاد استعمال <code>الأرقام الفريدة</code> (nonces).
فإذا أُعيد استعمالها، فإنّ تدفّق المفاتيح كلّه سيتكرّر، ما يتيح للمهاجم تنفيذ هجمات
الوسادات متعدّدة المرّات.</p>
<p>وهذا يختلف عن <code>متجه التهيئة</code> (initialization vector) مثل المستعمل في CBC. فمتجه التهيئة
يجب ألّا يكون قابلًا للتنبّؤ. أمّا قدرة المهاجم على التنبّؤ برقم فريد (nonce) في وضع
CTR فليست مهمّة إلى هذا الحدّ: فدون المفتاح السرّي لا يعرف على أيّ حال ما سيكون عليه
مخرج شيفرة الكتل (أي السلسلة في تدفّق المفاتيح).</p>
<p>وكما في Salsa20، تمتلك <code>CTR mode</code> الخاصية المثيرة بأنّك تستطيع القفز بسهولة إلى أيّ
نقطة في تدفّق المفاتيح: يكفي أن تزيد العدّاد إلى تلك النقطة. ويشرح
<code>فقرة Salsa20 عن هذا الموضوع &lt;keystream jump&gt;</code> لماذا قد يكون ذلك مفيدًا.</p>
<p>وثمّة خاصية أخرى مثيرة: بما أنّ أيّ كتلة في تدفّق المفاتيح يمكن حسابها بمعزل تامّ عن
أيّ كتلة أخرى، فإنّ التشفير وفكّ التشفير كليهما سهلان جدًّا في الحساب على التوازي.</p>
<h4>هجمات قلب البتّات في شيفرات التيار</h4>
<p>شيفرات التيار المتزامنة (synchronous)، مثل شيفرات التيار الأصلية أو شيفرة كتلة في
<code>CTR mode</code>، معرَّضة أيضًا لهجوم قلب البتّات. وهو مشابه لهجمات قلب البتّات في وضع
CBC من حيث أنّ المهاجم يقلب عدة بتّات في النصّ المشفَّر، فيؤدّي ذلك إلى قلب بعض
البتّات في النصّ الصريح.</p>
<p>وهذا الهجوم في الواقع أسهل بكثير تنفيذه على <code>شيفرات التيار</code> (stream cipher) ممّا هو
عليه في <code>وضع CBC</code>. فأوّلًا، البتّ المقلوب في النصّ المشفَّر يؤدّي إلى قلب البتّ نفسه
في النصّ الصريح، لا إلى البتّ المقابل في الكتلة التالية. وإضافةً إلى ذلك، فإنّه لا
يؤثّر إلّا في ذلك البتّ؛ إذ إنّ النصّ الصريح للكتلة المعدَّلة يختلط في هجمات قلب
البتّات في وضع CBC. وأخيرًا، بما أنّ المهاجم يعدّل تسلسل بايتات لا تسلسل كتل، فإنّ
الهجمات لا تحدّها حدود حجم الكتلة المحدّد. فعلى سبيل المثال، في هجمات قلب البتّات
في وضع CBC يستطيع المهاجم تعديل كتلة واحدة، لكنّه لا يستطيع تعديل الكتلة المجاورة.</p>
<p>TODO: أضف رسمًا توضيحيًّا</p>
<p>وهذا مثال آخر على لماذا يجب أن تمشي المصادقة مع التشفير جنبًا إلى جنب. فإذا صُدِّقت
الرسالة على نحو صحيح، استطاع المستقبِل ببساطة رفض الرسائل المعدَّلة، وضاع أثر
الهجوم.</p>
<h4>أوضاع التشغيل المصادِقة</h4>
<p>هناك أوضاع تشغيل أخرى توفّر المصادقة والتشفير معًا في آنٍ واحد. وبما أنّنا لم
نتحدّث عن المصادقة البتّة حتى الآن، فسننتاولها لاحقًا.</p>
<h4>المشكلات المتبقّية</h4>
<p>لدينا الآن أدوات تشفّر تدفّقات كبيرة من البيانات باستعمال مفتاح صغير. لكنّنا لم
نتحدّث فعليًّا بعد عن كيفية الاتفاق على ذلك المفتاح. وكما أُشير في فصل سابق، فإنّ
التواصل بين <code>n</code> من الناس يتطلّب <code>\\frac{n(n-1)}{2}</code> من عمليات تبادل المفاتيح. وينمو
عدد عمليات تبادل المفاتيح بسرعة تقارب مربّع عدد الناس <em>squared</em>. وبينما صار المفتاح
المراد تبادله أصغر بكثير ممّا كان عليه مع وسادات المرّة الواحدة، فإنّ المشكلة
الجوهريّة المتمثّلة في العدد المستحيل من عمليات تبادل المفاتيح لم تُحلّ بعد. وسنعالج
هذه المشكلة في القسم التالي، حيث سننظر في بروتوكولات تبادل المفاتيح: وهي بروتوكولات
تسمح لنا بالاتفاق على مفتاح سرّي عبر وسيط غير آمن.</p>
<p>وإضافةً إلى ذلك، رأينا أنّ التشفير وحده لا يكفي لتوفير الأمن: فبدون مصادقة، يكون من
السهل على المهاجمين تعديل الرسالة، بل وفي أنظمة معيبة كثيرة حتّى فكّ تشفيرها. وفي
فصل قادم، سنتحدّث عن كيفية <em>مصادقة</em> الرسائل لمنع المهاجمين من تعديلها.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>هذا العرض التوضيحي بعينه لا يعمل إلّا على خرائط البتّات غير المضغوطة. أمّا الوسائط الأخرى فالأثر ليس أقلّ ضررًا بكثير: إنّه أقلّ ظهورًا فحسب. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn2" class="footnote-item"><p>تُمثَّل أوضاع التشغيل تقليديًّا بثلاثة أحرف (acronym). <a href="#fnref2" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn3" class="footnote-item"><p>الهندسة الاجتماعية تعني خداع الناس للقيام بأشياء لا ينبغي أن يفعلوها، مثل تسليم مفاتيح سرّية أو تنفيذ عمليات معيّنة. وهي عادةً أكثر وسيلة فاعلية لكسر الأنظمة التشفيرية الآمنة. <a href="#fnref3" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn4" class="footnote-item"><p>عذرًا على التورية. <a href="#fnref4" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn5" class="footnote-item"><p>من الناحية الفنية، لا يُعرَّف حشو PKCS#5 إلّا لأحجام كتل مقدارها 8 بايتات، لكنّ الفكرة تعمَّم بسهولة واضحة، وهي كذلك المصطلح الأكثر استعمالًا. <a href="#fnref5" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn6" class="footnote-item"><p>نستعمل هنا <code>\\|</code> معامِلا للدمج. وتشمل الرموز الأخرى الشائعة للدمج <code>+</code> (في بعض لغات البرمجة، مثل Python) و⋅ (في اللغات الصورية). <a href="#fnref6" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn7" class="footnote-item"><p>لا تذكر الاختبارات المقتبَسة RC4 وإنّما MARC4، وهو اختصار لعبارة «RC4 المزعومة المعدَّلة» (modified alleged RC4). ويشرح قسم RC4 لماذا هي «مزعومة»، و«معدَّلة» تعني أنّها تتخلّص من أوّل 256 بايت بسبب نقطة ضعف في RC4. <a href="#fnref7" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn8" class="footnote-item"><p><code>وضع GCM</code> (<code>GCM mode</code>) هو وضع تشفير مصادق، وسنراه بمزيد من التفصيل في فصل لاحق. <a href="#fnref8" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,l={book:s,chapter:a,chapterTitle:n,slug:t,title:p,headings:e,html:m};export{s as book,a as chapter,n as chapterTitle,l as default,e as headings,m as html,t as slug,p as title};
