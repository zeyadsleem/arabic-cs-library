---
title: "17. Appendix 2: Using Unix (17. الملحق 2: استخدام Unix)"
lang: ar
source: https://diveintosystems.org/book/Appendix2/index.html
---

يقدّم هذا الملحق نظرة عامة على استخدام command line Unix وبعض commands وأدوات Unix المفيدة. وتركيزنا على Linux، الذي يمثّل واجهة command line لمجموعة أوسع من أنظمة تشغيل Unix. وقد تكون بين تنفيذات Unix المختلفة فروق طفيفة، لكن كل ما نعرضه هنا تقريبًا متماثل عبر تنفيذات Unix المختلفة. وتهدف تغطيتنا إلى تقديم مقدمة لهذه الموضوعات، مع إحالتك إلى تغطية أكثر تقدمًا وعمقًا في مواضع أخرى. وتشمل الموضوعات التي نغطيها ما يلي:

- file systems Unix واستخدام command line Unix (تشمل الأوامر: `ls` و`pwd` و`mkdir` و`cp` و`mv` و`rm` و`rmdir` و`cat` و`echo` و`wc` و`touch`).
- دليل Unix وقراءة صفحات man في Unix (`man` و`apropos`).
- الوصول عن بُعد إلى أنظمة Unix (`ssh` و`scp`).
- محررات النصوص في Unix مع بعض المعلومات عن تعلّم المحرر `vim` (و`vi`).
- استخدام `make` وكتابة Makefiles.
- بعض ميزات وأدوات command line المتقدمة، ومنها: البحث في الـ files والمجلدات: `grep` و`find`.
- التحكم في الـ processes وتشغيلها (`ps` و`&` و`fg` و`bg` و`CNTRL-Z` و`kill` و`history` و`time`).
- archive files (`tar`) وضغط الـ files (`gzip` و`bzip2`).
- file permissions (`chmod` و`ls -l`).
- إعادة توجيه الإدخال/الإخراج (`, 2>, &>, >>`) والـ pipes (`|`).
- dot files، و`.bashrc`، و variables environment
- كتابة سكربتات shell Bash البسيطة واستخدامها.
- أدوات للحصول على معلومات عن حالة النظام (`top` و`/proc`).

توفّر أنظمة Unix **واجهة command line** ليتفاعل المستخدمون مع النظام. وعندما يسجّل مستخدم الدخول إلى نظام Unix، فإنه يتفاعل مع **shell (برنامج صدفة)** يعمل في نافذة طرفية. وتقرأ **shell (برنامج صدفة)** الـ commands التي يُدخلها المستخدم وتنفّذ الإجراء المطلوب. ومن أمثلة programs الـ shell `bash` و`zsh`. وتعرض الـ shell مطالبة (مثل `$`) ويكتب المستخدم أمرًا ينفّذه program الـ shell. وقد يكون القراء (خصوصًا من يعرفون Python) ملمّين بحلقة القراءة-التقييم-الطباعة (REPL)، وهي بيئة شبيهة بالـ shell تُنفَّذ في سياق لغة برمجة. ومثل REPL، تقرأ واجهة command line الـ shell أمرًا وتقيّمه وتطبع النتائج ثم تعود إلى مطالبة الـ shell، في حلقة. وخلافًا لـREPL، تتيح واجهة command line الـ shell للمستخدمين الوصول إلى واجهة نظام التشغيل وتشغيل مجموعة متنوعة من الـ programs المختلفة. فمثلًا، سيخبرك **command (الأمر)** `whoami` باسم المستخدم لديك:

```bash
$ whoami
myusername
```

يخزّن file system Unix الـ programs والـ files الأخرى. ويكتب المستخدمون commands عند مطالبة الـ shell لتشغيل الـ programs والتنقل في file system Unix ومعالجة الـ files.

ولكثير من الـ commands **command line options (خيارات سطر أوامر)** تحدّد خيارات مختلفة أو سلوكيات معيّنة للأمر. كما تأخذ commands كثيرة **command line arguments (وسائط سطر أوامر)** تُستخدم لتحديد هدف **process (العملية)**. فمثلًا، `cp` هو command النسخ الذي ينسخ ملفًا إلى آخر. ويأخذ وسيطي command line، هما اسم **file (الملف)** المصدر المراد نسخه واسم الـ file الهدف الذي سيحتوي النسخة.

### 17.1.1. Unix File System (17.1.1. نظام ملفات Unix) {#_unix_file_system}

يتكوّن file system Unix من files وdirectories. ويخزّن الـ file data مثل code الـ programs المصدرية و data إدخال الـ programs وملاحظات المحاضرات و code الـ files التنفيذية الثنائية. وتخزّن الـ directories الـ files والـ directories الفرعية وتُستخدم لتنظيم مجموعة الـ files المخزّنة في file system.

وfile system Unix منظّم في بنية شجرية هرمية، بدليل واحد في الأعلى (`/`) يُسمى الدليل الجذر. وتحته بعض الـ directories الرئيسية التي تحمل محتوى النظام. ومن الأمثلة عليها `bin` الذي يخزّن programs النظام التي يمكن تشغيلها من command line Unix، و`lib` الذي يخزّن code مكتبات النظام، و`home` الذي يخزّن الدليل الرئيسي لكل مستخدم ليخزّن فيه ملفاته الخاصة. ويعرض [الشكل 1](#FigUnixFS) مثالًا على بنية directories file system Unix، مع دليلي `home` للمستخدمين `sam` و`sarita`.

![file system Unix بالدليل الجذر في الأعلى، مع directories فرعية نموذجية هي bin وhome وlib، ودليلَين فرعيَّين نموذجيَّين تحت home هما sam وsarita.](https://diveintosystems.org/images/dive-into-systems/c17-appendix-2-0-unixfs1.webp){#FigUnixFS} الشكل 1. file system Unix منظّم كهرمية يكون الدليل الجذر في أعلاها، وتُرتَّب الـ directories الفرعية والـ files تحته.

لاحظ أن `/` هو الدليل الأعلى مستوى، وله عدة directories فرعية **تابعة**، منها `bin` و`lib` و`home`. ولكل دليل عدا الدليل الجذر دليل **أب** فريد؛ والدليل الجذر هو الوحيد الذي ليس له دليل أب.

ولكل مستخدم في النظام دليله الرئيسي الخاص، وهو دليل فرعي في `/home`. ويحمل الدليل الرئيسي لكل مستخدم الاسم نفسه الذي يحمله اسم المستخدم. وفي الشكل نعرض بعض الـ directories الرئيسية كمثال. ولكل دليل عدا `/` دليل أب واحد بالضبط. فمثلًا، `home` هو الدليل الأب لـ`sarita`، و`/` هو الدليل الأب لـ`home`. ويُعرَّف كل دليل بـ**pathname (اسم مسار)** فريد يبدأ من الدليل الجذر. فمثلًا، `/home/sarita` هو اسم path الدليل الرئيسي للمستخدم `sarita`: يبدأ اسم الـ path من الدليل الجذر `/`، ثم يتبع الدليل الفرعي `home` في `/`، وأخيرًا الدليل الفرعي `sarita` في `home`.

وعند تسجيلك الدخول إلى نظام Unix لأول مرة أو بدء program shell جديد، تبدأ في دليلك الرئيسي. ويطبع الـ command `pwd` (طباعة دليل العمل) الدليل الذي أنت فيه حاليًا، مع عرض اسم مساره الكامل بدءًا من الدليل الجذر `/`. فمثلًا، هذه هي المخرجات عندما يسجّل المستخدم `sarita` الدخول ويكتب `pwd`:

```bash
$ pwd
/home/sarita
```

وعندما يسجّل المستخدم `sam` الدخول ويكتب `pwd`، تكون المخرجات:

```bash
$ pwd
/home/sam
```

### 17.1.2. File System Commands (17.1.2. أوامر نظام الملفات) {#_file_system_commands}

تتيح commands Unix للمستخدمين التنقل في بنية أدلتها، وإنشاء الـ files والـ directories وحذفها، وسرد محتويات دليل، ومعرفة الدليل الذي هم فيه حاليًا. وجميع الإجراءات نسبية إلى دليل العمل الحالي. فمثلًا، إذا أنشأ مستخدم ملفًا جديدًا، يُنشأ الـ file في دليل العمل الحالي للمستخدم.

ويغيّر الـ command `cd` (تغيير الدليل) دليل العمل الحالي (أو ينتقل إلى دليل مختلف). ويسرد الـ command `ls` (سرد) محتويات الدليل الحالي. ويُستخدم الـ command `mkdir` لإنشاء دليل جديد.

فمثلًا، لإنشاء دليل فرعي اسمه `unix_notes` في دليلها الرئيسي، وللانتقال إلى ذلك الدليل، ستكتب `sarita` ما يلي:

```bash
$ mkdir unix_notes  # make a new directory named unix_notes
$ ls                # list contents of current directory
 unix_notes/
$ cd unix_notes     # move into the new directory
$ pwd               # print current working directory
/home/sarita/unix_notes
```

وتوجد طرق كثيرة لإنشاء files جديدة. وغالبًا ما ينشئ المستخدمون files جديدة باستخدام program محرر. وثمة طريقة أقل شيوعًا لإنشاء file فارغ جديد هي استخدام الـ command `touch`:

```bash
$ touch basics
$ ls
 basics
```

ولأننا لا نعرف بعد أي program محرر، يمكننا إضافة بعض المحتوى إلى الـ file باستخدام الـ command `echo` وإلحاق خرجه بملف `basics` (`>>` تلحق خرج echo بالملف المحدّد، وهو `basics` في هذا المثال). فمثلًا:

```bash
$ echo "ls: list directory contents" >> basics
$ echo "cd: change directory" >> basics
$ echo "pwd: print working directory" >> basics
```

ويُفرغ الـ command `cat` محتويات file إلى الطرفية. ولمعرفة محتويات `basic` بعد تشغيل commands `echo` أعلاه:

```bash
$ cat basics
ls: list directory contents
cd: change directory
pwd: print working directory
```

**ملاحظة — أسماء الـ files في Unix**

> لاحظ أن أسماء الـ files والـ directories في Unix حساسة لحالة الأحرف، فمثلًا `basics` و`Basics` اسمان لملفين مختلفين.
>
> كما أنه رغم أن أسماء الـ files قد تحتوي محارف مسافة، يجب تحديدها باستخدام محرف الهروب قبل محرف المسافة (فمثلًا `hello\ there` هي طريقة تسمية الملف "hello there"). ونتيجة لذلك، لا ينشئ مستخدمو Unix عادةً files تحتوي محارف مسافة في أسمائها. وبدلًا من ذلك، يستخدم المستخدمون `_` أو `-` في المواضع التي يريدون فيها مسافة في الاسم (مثل `hello_there`).

ويعدّ الـ command `wc` عدد الكلمات والأسطر والبايتات في file. فمثلًا، لرؤية هذه المعلومات للملف الذي أنشأناه للتو، شغّل:

```bash
$ wc basics
 3      11      78 basics
```

وينظّم مستخدمو Unix عادةً دليلهم الرئيسي كمجموعة من الـ directories تُخزَّن تحتها directories فرعية وfiles مترابطة. فمثلًا، سيستخدم المستخدم `sam` الـ command `mkdir` لإنشاء ثلاثة directories فرعية في دليله الرئيسي، واحد لأعمال الدراسة وواحد للمشاريع وواحد للمراسلات الشخصية:

```bash
$ mkdir classes
$ mkdir projects
$ mkdir letters

$ ls
classes/    letters/   projects/
```

ولأن هذا المستخدم يدرس مقرر CS31، فهو يريد إنشاء دليل فرعي تحت دليله الفرعي `classes` لجميع أعماله في هذا المقرر. ولفعل ذلك سيقوم بما يلي:

```bash
$ cd classes
$ pwd
/home/sam/classes
$ mkdir CS31
$ ls
CS31/
$ cd CS31
$ pwd
/home/sam/classes/CS31
```

ويعرض [الشكل 2](#FigUnixFSSam) شكل file system بعد أن يشغّل `sam` جميع commands `mkdir`.

![file system Unix بعد أن ينشئ sam الـ directories الفرعية classes وletters وprojects، وينشئ دليلاً فرعياً باسم CS31 تحت classes.](https://diveintosystems.org/images/dive-into-systems/c17-appendix-2-1-unixfs2.webp){#FigUnixFSSam} الشكل 2. تنظيم file system Unix بعد أن ينشئ المستخدم sam بعض الـ directories الفرعية.

والآن يمكن لـ`sam` الانتقال إلى دليله CS31 عندما يعمل على دروس مقرر CS31، وإنشاء المزيد من الـ directories الفرعية والـ files في هذا الدليل:

```bash
$ cd CS31
$ pwd
/home/sam/classes/CS31
```

#### File Pathnames and Navigating the File System (أسماء مسارات الملفات والتنقل في نظام الملفات) {#_file_pathnames_and_navigating_the_file_system}

كما رأينا، يُستخدم الـ command `cd` للتنقل في file system، ويسرد `ls` محتويات دليل.

ويأخذ كلٌّ من `cd` و`ls` وسيط command line واحدًا يحدّد الدليل المراد الانتقال إليه أو سرد محتوياته على الترتيب. وهناك طريقتان لتسمية موقع دليل لينتقل إليه `cd`. إحداهما سرد الدليل بـ**اسم مساره المطلق**، أي اسمه بدءًا من الدليل الجذر (`/`)، والأخرى سرده بـ**اسم مساره النسبي**، أي اسمه من دليل العمل الحالي.

ويمكنك أيضًا تشغيل `cd` و`ls` دون وسيط اسم path. فتشغيل `cd` وحده سيعيدك إلى بيتك (دليلك الرئيسي)، وتشغيل `ls` وحده يسرد محتويات دليل العمل الحالي. وفيما يلي بعض الأمثلة التي جرّبها المستخدم `sam`:

```bash
$ cd /home/sam/classes/CS31   # cd with absolute path name
$ pwd
/home/sam/classes/CS31

$ cd                          # cd with no path name  (go home)
$ pwd
/home/sam/

$ ls                          # ls with no path name (list in current directory)
classes/    letters/   projects/

$ cd classes/CS31        # cd with relative path name
$ pwd
/home/sam/classes/CS31

$ ls classes/            # ls with relative path name
CS31/

$ cd /                   # cd with absolute path name (go to root directory)
$ pwd
/
```

وغالبًا ما يستخدم المستخدمون الـ path النسبي لأنه أقصر في الكتابة عادةً (فهم ينتقلون غالبًا قرب مكانهم الحالي).

ويحتوي كل دليل على مدخلين مخفيين يساعدان على التنقل في الـ directories بأمر cd: `.` اسم آخر للدليل الحالي، و`..` اسم آخر للدليل الأب للدليل الحالي. ويمكنك رؤية هذين الملفين مدرجين إذا استخدمت خيار command line `-a` مع `ls`:

```bash
$ pwd
/home/sam/classes/CS31
$ ls -a
.   ..
```

ويمكن استخدامهما في أسماء الـ paths النسبية والمطلقة معًا، لتحديد الدليل الحالي أو دليل الأب. واستخدام `..` في اسم path يعني الصعود دليلًا واحدًا.

```bash
$ pwd
/home/sam/classes/CS31

$ cd ..                 # move up one directory to parent directory
$ pwd
/home/sam/classes

$ cd /bin/../home/sam   # go to sam's home directory in an unusual way
$ pwd
/home/sam

$ cd ./classes/./..     # a wacky example of not going anywhere
$ pwd
/home/sam
```

وأخيرًا، `~` اختصار للـ directories في `/home`. وعند استخدامها وحدها، تكون `~` اختصارًا للدليل الرئيسي للمستخدم. وعند دمجها مع اسم مستخدم آخر، تشير `~` إلى الدليل الرئيسي لذلك المستخدم الآخر. وفيما يلي بعض الأمثلة التي شغّلها المستخدم `sam`:

```bash
$ cd ~/       # cd into home directory
$ pwd
/home/sam/

$ ls ~/
classes/    letters/   projects/

$ ls ~sarita/
unix_notes/

$ cd ~sartita/
$ pwd
/home/sarita
```

**ملاحظة — عن المثال السابق**

> في كثير من الأحيان يضبط مدير النظام صلاحيات افتراضية للـ files والـ directories في `home/` تمنع المستخدمين من رؤية الـ directories الرئيسية والـ files الخاصة ببعضهم. وفي نظام كهذا، قد لا يتسنى لـSam الانتقال بـ `cd` إلى الدليل الرئيسي لـSarita، أو سرد ملفاتها بـ `ls` كما يفعل في هذا المثال.

#### Copying and Moving Files (نسخ الملفات ونقلها) {#_copying_and_moving_files}

ينسخ الـ command `cp` ملفًا (أو دليلًا) إلى آخر، وينقل الـ command `mv` ملفًا (أو دليلًا) من دليل إلى آخر، أو يعيد تسمية file. ويأخذ هذان الأمران وسيطي command line، هما المصدر والهدف.

وفيما يلي بعض الأمثلة؛

```bash
$ cd unix_notes
$ cp basics test   # copy the basics file to a new file named test
$ ls
basics test

$ mv test ../blah  # move the test file one directory up and renames it to blah
$ ls
basics

$ cd ../
$ ls
blah   unix_notes/

$ cp -r unix_notes notes_copy  # recursively copy all contents of
                               # of unix_notes directory to new directory
                               # named notes_copy
$ cd notes_copy
$ pwd
/home/sarita/notes_copy
$ls
basics

$ cp basics ../.    # copy basics up a directory to file with same name (/.)
$ cd
$ pwd
/home/sarita/
$ ls
basics unix_notes
```

#### Removing Files and Directories (إزالة الملفات والأدلة) {#_removing_files_and_directories}

أحيانًا تريد إزالة files وdirectories. ويُستخدم الـ command `rm` لإزالة file، ويُستخدم `rmdir` لإزالة دليل. ويأخذ كلاهما اسم الـ file أو الدليل المراد إزالته. ولكل منهما خيارات command line تحدّد سلوك الإزالة.

**تحذير — إزالة الـ files دون خيار command line `-i`**

> يحذف الـ command `rm` افتراضيًا الـ file حذفًا نهائيًا. فهو لا ينقله إلى سلة محذوفات كما قد تفعل حذف الـ files في بعض أنظمة التشغيل الأخرى. لذلك ينبغي استخدام `rm` بحذر. وأحيانًا يضبط مدير النظام `rm` ليستخدم خياره `-i` تلقائيًا بشكل افتراضي، بحيث يطبع `rm` أولًا مطالبة لإعطاء المستخدم فرصة إدخال `n` قبل إزالة الـ file (وإذا أدخل المستخدم `y` أو `Y` في المطالبة فسيُزال الملف، وأي إجابة أخرى فلن يُزال).
>
> وفي الأنظمة التي لا يكون فيها `rm` مضبوطًا لتشغيل `rm -i` افتراضيًا، يضيف المستخدمون غالبًا هذه الميزة إلى file تهيئة الـ shell لديهم. ونناقش files تهيئة Bash بمزيد من التفصيل في القسم 17.6.

فمثلًا (لاحظ أنه إذا لم يكن نظامك مضبوطًا بحيث يستخدم `rm` الخيار `-i` افتراضيًا، فستكتب `rm -i` لترى السلوك نفسه).

```bash
$ ls
 basics
$ rm basics
  rm: remove regular file basics? y
$ ls
```

وبشكل افتراضي، لا يزيل `rmdir` إلا الـ directories الفارغة، وهي ميزة تمنع المستخدم من إزالة محتوى لم يكن يقصد إزالته عن غير قصد، بإجباره على إزالة جميع محتويات الدليل صراحةً قبل إزالة الدليل. وفيما يلي بعض الأمثلة على استدعاءات من المستخدم `sam`:

```bash
$ cd
$ pwd
/home/sam
$ ls
classes/    letters/   projects/
$ rmdir letters
$ ls
classes/    projects/

$ rmdir classes
rmdir: failed to remove classes: Directory not empty
$ ls
classes/    projects/
```

ويمكن للمستخدم إزالة محتويات دليل إزالة تعاودية باستخدام `rm -r`، كما يمكنه إزالة الـ files قسرًا (بإلغاء كل المطالبات قبل إزالة الملفات) بإضافة الخيار `-f` أيضًا: `rm -rf`.

**تحذير — كن حذرًا جدًا مع خياري command line `-f` و`-r`**

> ينبغي توخي الحذر الشديد عند استخدام `-f` مع `rm`، لأن سلوك المطالبة في `rm -i` غالبًا ما يمنع الإزالة العرضية للـ files؛ فإذا شغّلت `rm -rf` فقد تُزيل دليلًا كاملًا من الـ files إزالة تعاودية عن غير قصد. ولهذا، من الأفضل تجنّب استخدام خياري command line هذين. غير أنهما مفيدان عند حذف عدد كبير من الـ files والـ directories الفرعية. وفي الحالات التي تريد فيها استخدام هذين الخيارين، من الممارسات الجيدة أن تتأكد أولًا من أنك في الدليل الصحيح (بتشغيل `ls` و`pwd`) قبل تشغيل `rm -rf`.

### 17.1.3. Basic Commands Summary (17.1.3. ملخص الأوامر الأساسية) {#_basic_commands_summary}

وفيما يلي ملخص لبعض commands UNIX التي نوقشت في هذا القسم، مع أمثلة:

`pwd` — طباعة دليل العمل: يطبع اسم الـ path الكامل للدليل الحالي (cwd).

`cd <pathname>` — تغيير الدليل: يغيّر الدليل الحالي ليكون الدليل المحدّد بـ `<pathname>`. ويمكن أن يكون اسم الـ path نسبيًا إلى دليل العمل الحالي أو مسارًا مطلقًا من `/`.

للانتقال إلى الدليل `sub1` من الدليل الحالي:

```bash
cd sub1
```

للانتقال إلى الدليل `/home/sam` بغض النظر عن الدليل الحالي:

```bash
cd /home/
```

للتغيير إلى الدليل الأب للدليل الحالي (أي الصعود مستوى واحدًا في هرمية نظام الملفات):

```bash
cd ..
```

للتغيير إلى دليل "البيت" الخاص بك:

```
cd
```

`ls` — السرد: يسرد الـ files والـ directories في الدليل الحالي.

`ls <pathname>` — السرد: يسرد الـ files والـ directories في الدليل المحدّد باسم الـ path `<pathname>`.

لسرد محتويات الدليل الرئيسي للمستخدم `sam`:

```
ls /home/sam
```

`mv <p1> <p2>` — النقل: ينقل/يعيد تسمية الـ file المحدّد باسم الـ path `<p1>` إلى `<p2>`.

لإعادة تسمية `oldfile` إلى `newfile`

```
mv oldfile newfile
```

لنقل `newfile` إلى الدليل الفرعي `sub1`:

```
mv newfile sub1/
```

لإعادة تسمية الدليل `sub1` إلى `sub2`:

```
mv sub1 sub2
```

`cp <p1> <p2>` — النسخ: أنشئ نسخة جديدة من الـ file المحدّد باسم الـ path `<p1>` وسمِّ النسخة الجديدة `<p2>`.

لنسخ `oldfile` إلى `newfile` (يبقى `oldfile` موجودًا):

```
cp oldfile newfile
```

لنسخ `oldfile` دليلًا إلى الأعلى إلى file اسمه `oldfile` أيضًا (يوجد في الدليل الحالي والدليل الأب ملف اسمه `oldfile`، ومحتواهما متطابق إلى أن يُعدَّل أحد الملفين):

```
cp oldfile ../.
```

`rm <pathname>` — الإزالة: احذف الـ file المحدّد بـ `<pathname>`.

لحذف file اسمه `temp` في دليلي الرئيسي:

```
rm ~/temp
```

`mkdir <dir>` — إنشاء دليل: أنشئ دليلًا جديدًا اسمه `<dir>`.

لإنشاء دليل جديد اسمه `test` في الدليل الحالي:

```
mkdir test
```

لإنشاء دليل جديد اسمه `private` في دليلي الرئيسي:

```
mkdir ~/private
```

`rmdir <dir>` — إزالة دليل: احذف الدليل المحدّد باسم الـ path `<dir>` (يجب أن يكون فارغًا).

لإزالة دليل اسمه `private` في دليلي الرئيسي:

```
rmdir ~/private
```

`wc <file>` — عدّ الكلمات: اسرد عدد البايتات والكلمات والأسطر في file.

`touch <file>` — إنشاء file فارغ جديد باسم `<file>`.

لإنشاء file فارغ جديد اسمه `my_notes` في الدليل الحالي:

```
touch my_notes
```

`cat <file>` — اطبع محتويات `<file>` إلى الطرفية.

لطباعة محتويات file `basics`:

```
cat basics
```

`less <file>` — اطبع محتويات `<file>` إلى الطرفية، صفحة واحدة في المرة، مع التوقف عند كل صفحة. وينتقل مفتاح المسافة إلى الصفحة التالية.

لطباعة محتويات file `basics` صفحة واحدة في المرة:

```
less basics
```

`more <file>` — مبرّد صفحات آخر (مثل `less`) لعرض الـ files صفحة واحدة في المرة.

### 17.1.4. References (17.1.4. المراجع) {#_references}

لمزيد من المعلومات انظر:

- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org
- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.

توفّر صفحات دليل Unix توثيقًا لـ commands Unix مثل `ls` أو `rm`، ولنداءات النظام، ودوال المكتبات. ويمكنك قراءة صفحات الدليل باستخدام command Unix المسمّى `man`. ويمكن استخدام الـ command `apropos` للبحث عن commands Unix ودوال المكتبات المتعلقة بموضوع يوفّره نمط بحث يُعطى كوسيط سطر أوامره. كما تتوفر كثير من صفحات دليل Unix ومكتبة C على الإنترنت أيضًا، مثلًا على [kernel.org](https://www.kernel.org/doc/man-pages/).

وينقسم دليل Unix إلى عدة أقسام. والأقسام الثلاثة الأولى هي الأكثر استخدامًا.

1. القسم 1 للـ commands التي يمكنك إدخالها على command line (مثل `ls`).
2. القسم 2 لنداءات نظام Unix التي يمكنك استدعاؤها من code الـ program (مثل `fork`).
3. القسم 3 لدوال المكتبات التي يمكنك استدعاؤها من code برنامجك (مثل دوال مكتبة C كـ`printf`).

شغّل الـ command `man` لعرض صفحة الدليل التي تحتوي توثيقًا عن command أو دالة. وتُفتح صفحة الدليل في program اسمه `less`. ويمكنك الخروج من `less` بكتابة `q`، أو النزول صفحة كاملة بكتابة مفتاح المسافة، أو الصعود والنزول سطرًا واحدًا في المرة بمفاتيح الأسهم. ويمكنك أيضًا البحث عن محتوى باستخدام صيغة `/` المشابهة للبحث في Vim.

لعرض صفحة دليل الـ command `ls`، شغّل:

```bash
$ man ls
```

وأحيانًا يُستخدم الاسم نفسه لأمر ودالة. وفي هذه الحالة يمكنك الحصول على صفحة الدليل الصحيحة بتحديد الجزء من الدليل الذي تحتويه. فمثلًا، للحصول على صفحة دليل نداء النظام `write`، الذي يظهر في القسم 2 من الدليل، اكتب:

```bash
$ man 2 write
```

ويمكنك أيضًا قراءة صفحة دليل `man` لمعرفة المزيد عنه:

```bash
$ man man
```

### 17.2.1. Reading man pages (17.2.1. قراءة صفحات man) {#_reading_man_pages}

قد لا يكون من الواضح تمامًا كيفية قراءة صفحة دليل، فلننظر إلى مثال على صفحة دليل `toupper`:

```bash
$ man toupper
```

وتبدو صفحة دليل دالة المكتبة `toupper` شبيهة بما يلي:

```
TOUPPER(3)          Linux Programmer's Manual          TOUPPER(3)

NAME
       toupper, tolower - convert letter to upper or lower case

SYNOPSIS
       #include  <ctype.h>

       int toupper (int c);
       int tolower (int c);

DESCRIPTION
       toupper()  converts  the letter c to upper case, if possible.

       tolower() converts the letter c to lower case,  if  possible.

       If  c is not an unsigned char value, or EOF, the behavior
       of these functions is undefined.

RETURN VALUE
       The value returned is that of the converted letter,  or  c
       if the conversion was not possible.

CONFORMING TO
       ANSI C, BSD 4.3

BUGS
       The  details of what constitutes an uppercase or lowercase
       letter depend on the current  locale.   For  example,
       the default C locale does not know about umlauts, so
       no conversion is done for them.
       In some non-English locales, there are lowercase letters
       with  no  corresponding  uppercase  equivalent; the German
       sharp s is one example.

SEE ALSO
       isalpha(3), setlocale(3), locale(7)

GNU                   1993-04-04                 TOUPPER(3)
```

يقول السطر الأول، `TOUPPER(3)`، إن صفحة دليل `toupper` في القسم 3 من الدليل.

وتعطي أجزاء NAME وDESCRIPTION وRETURN VALUE أوصافًا قصيرة وطويلة لما تفعله الدالة، وما معاملاتها، وما تعيده:

```
NAME
       toupper, tolower - convert letter to upper or lower case

DESCRIPTION
       toupper()  converts  the letter c to upper case, if possible.

RETURN VALUE
       The value returned is that of the converted letter,
       or  c if the conversion was not possible.
```

ويشير جزء SYNOPSIS إلى ما إذا كانت هناك حاجة إلى تضمين أي files ترويسة لاستخدام هذه الدالة، وإلى ما إذا كان من الضروري ربط أي مكتبات صراحةً لترجمة file تنفيذي. كما يسرد النموذج الأولي الكامل للدالة:

```
SYNOPSIS
       #include < ctype.h >

       int toupper (int c);
```

ويشير الملخص إلى أنه لاستدعاء `toupper` يجب أن يتضمّن file `.c` العبارة `#include `، وأنه لا حاجة إلى ربط أي مكتبة صراحةً بـ program يستدعي هذه الدالة.

ويسرد جزء SEE ALSO دوال أخرى مرتبطة. ويمكنك بعد ذلك تشغيل `man` عليها لمعرفة المزيد عنها (مثل `man isalpha`).

```
SEE ALSO
       isalpha(3), setlocale(3), locale(7)
```

وتتضمّن صفحات الدليل أحيانًا أمثلة على كيفية استدعاء الدالة.

### 17.2.2. apropos (17.2.2. الأمر apropos) {#_apropos}

أحيانًا لا تعرف اسم دالة أو command تريد استخدامه. ويبحث الـ command `apropos` في أوصاف صفحات دليل Unix عن كلمات مفتاحية تطابق نمط البحث الذي تسرده كخيار command line، ويسرد الـ commands/الدوال التي يرى أنها مطابقات مناسبة. فمثلًا، إذا أردت معرفة اسم دالة للحصول على دليل العمل الحالي، لكنك لا تتذكر اسم الدالة، يمكنك سؤال apropos:

```bash
$ apropos "current working directory"
get_current_dir_name (3) - Get current working directory
getcwd (3)               - Get current working directory
getwd (3)                - Get current working directory
```

ثم يمكنك قراءة بعض صفحات الدليل الخاصة بالنتائج لمعرفة أيّها تريد:

```bash
$ man 3 getcwd
```

### 17.2.3. References (17.2.3. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحات الدليل: `man man` و`man apropos`
- [kernel.org](https://www.kernel.org/doc/man-pages/) النسخة على الإنترنت من صفحات دليل Linux.

غالبًا ما يريد المستخدمون تسجيل الدخول عن بُعد إلى أجهزة Unix أو نسخ الـ files من جهاز إلى آخر. وSecure Shell (SSH) مفيد لتسجيل الدخول عن بُعد إلى جهاز Unix من جهاز آخر يعمل بـUnix أو بنظام تشغيل آخر مثل Windows وMacOS. وSecure Copy (SCP) مفيد لنسخ الـ files من نظام إلى آخر.

### 17.3.1. Remote Login (17.3.1. تسجيل الدخول عن بُعد) {#_remote_login}

يمكنك تسجيل الدخول إلى جهاز Unix بعيد باستخدام الـ command `ssh`. ويوفّر `ssh` تواصلًا مشفّرًا بين الجهاز المضيف الذي تشغّل منه `ssh` والجهاز البعيد الذي اتصلت به.

وللدخول عبر SSH إلى جهاز بعيد، اسرد اسم المستخدم على الجهاز البعيد متبوعًا باسم المضيف على الإنترنت للجهاز. فمثلًا، إذا أرادت Sarita تسجيل الدخول عن بُعد إلى حسابها `sarita` على الجهاز `cs87` في شبكة `cs.college.edu` من حاسوبها المحمول، فستُدخل الـ command التالي (لتوضيح أي جهاز ينفّذ كلًّا من هذه الأوامر، فإن المطالبة `laptop$` هي مطالبة الصدفة على حاسوب Sarita المحمول، والمطالبة `cs87$` هي مطالبة الصدفة على الجهاز البعيد).

```
laptop$ ssh sarita@cs87.cs.college.edu
```

وإذا نجح الاتصال، سيطلب خادم ssh العامل على الجهاز البعيد من المستخدم إدخال كلمة مروره على ذلك الجهاز. وبعد نجاح تسجيل الدخول عن بُعد، يبدأ `ssh` shell Unix على الجهاز البعيد يستطيع المستخدم من خلالها الوصول إلى الـ files وتشغيل التطبيقات على النظام البعيد.

```
laptop$ ssh sarita@cs87.cs.college.edu
sarita@cs.college.edu's password:
cs87$
```

#### Remotely connecting with SSH from non-Unix OSs (الاتصال عن بُعد بـSSH من أنظمة تشغيل غير Unix) {#_remotely_connecting_with_ssh_from_non_unix_oss}

للدخول بـ`ssh` إلى نظام Unix من نظام غير Unix قد تحتاج أولًا إلى تثبيت عميل SSH على جهازك، لكنه مرجّح أن يكون مثبّتًا بالفعل. ثم تحتاج إلى نافذة طرفية لتشغيل `ssh`. وعلى MacOS، افتح تطبيق الطرفية واستخدمه. وعلى أجهزة Windows، يمكنك إما استخدام PowerShell وإما تثبيت [Putty](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html) واستخدامه.

### 17.3.2. Remote File Copy (17.3.2. نسخ الملفات عن بُعد) {#_remote_file_copy}

إذا أردت نقل الـ files إلى جهاز على نظام بعيد أو منه، يمكنك استخدام `scp` (النسخ الآمن). ويبدو الـ command `scp` شبيهًا جدًا بالـ command `cp` إلا أن أحد الطرفين، المصدر أو الهدف، يُحدَّد كاسم path على جهاز بعيد. ومثل `ssh`، يتطلب `scp` من المستخدم كتابة كلمة مرور المستخدم على الجهاز البعيد للسماح بالوصول إلى الـ files المنسوخة إليه أو منه على النظام البعيد. وإذا نجح `scp`، فإنه يعرض بعض الإحصاءات عن الـ file المنسوخ، منها حجم الـ file بالبايتات ومتوسط معدل النقل وزمن النقل الإجمالي.

فمثلًا، لنسخ الـ file المسمّى `prog.c` من جهازك الرئيسي إلى المستخدم `sam` على الجهاز `cs87.cs.college.edu`، ستكتب:

```
# scp prog.c into home directory on cs87.cs.college.edu
laptop$ scp prog.c sam@cs87.cs.college.edu:.
sam@cs.college.edu's password:
prog.c                  100%  282    56.4KB/s   00:00

# scp prog.c into CS31 subdirectory on cs87.cs.college.edu
laptop$ scp prog.c you@cslab.cs.college.edu:./CS31/.
sam@cs.college.edu's password:
prog.c                  100%  282    56.4KB/s   00:00
```

ويمكنك أيضًا نسخ الـ files من جهاز بعيد إلى جهاز محلي باستخدام اسم الـ path البعيد كوسيط command line المصدر لـ`scp`. فمثلًا، لنسخ file بعيد `unix_notes/basics` من files المستخدم `sarita` على النظام البعيد إلى الدليل الحالي على جهازك الرئيسي، نفّذ:

```
laptop$ scp sarita@cs87.cs.college.edu:./unix_notes/basics ./
sarita@cs.college.edu's password:
basics                  100%   78   86.3KB/s   00:00
```

وإذا أردت نقل files كثيرة، فمن المفيد أن تحزمها أولًا في file أرشيف واحد. ثم تنسخ file الأرشيف، وتفكّ ضغطه للحصول على مجموعة الـ files. علاوة على ذلك، سيقلل ضغط الـ file قبل النقل من زمن النقل الإجمالي. وأداة `tar` إحدى طرق حزم الـ files وفكّها، و`gzip` و`bzip2` مثالان على أدوات ضغط الـ files. انظر [القسم 17.8.1](#_file_compression) لمزيد من المعلومات عن استخدام `tar` وضغط الـ files.

إنشاء مفاتيح SSH

للاتصال عن بُعد بجهاز Linux، لا تحتاج إلى إنشاء مفاتيح ssh؛ فـssh يستخدم افتراضيًا اسم المستخدم وكلمة المرور لديك على النظام البعيد الذي تتصل به للمصادقة. غير أن بعض المواقع، مثل GitHub، قد تتطلب منك رفع مفتاح ssh العام الخاص بك إلى خادم الويب الخاص بها للوصول إلى بعض مواردها. ويستخدم `ssh` تشفير المفتاح العام-الخاص لتشفير الـ data المراد إرسالها بأمان عبر اتصال شبكي. ويُعرف نوع التشفير الذي يستخدمه ssh بالتشفير غير المتماثل، حيث يُستخدم مفتاحك الخاص على جهازك المضيف (العميل) لتشفير الـ data الصادرة المرسلة عبر الشبكة إلى خادم، ويستخدم الخادم مفتاحك العام لفكّ تشفير رسالتك. ويشفّر الخادم ردّه باستخدام مفتاحك العام قبل إرساله إليك عبر الشبكة، وعندما يستقبل عميل ssh الرسالة، تُفكّ شفرتها باستخدام مفتاحك الخاص. وللحصول على ذلك، تحتاج أولًا إلى إنشاء زوج مفاتيح ssh العام والخاص، ثم رفع مفتاحك العام إلى الخادم (وإبقاء مفتاحك الخاص سريًا على جهاز العميل لديك).

ولإنشاء مفتاح ssh، شغّل `ssh-keygen -t rsa`. وسيطالبك بموقع المفتاح، وهو افتراضيًا في دليلك `~/.ssh`، ويطلب منك إدخال عبارة المرور لمفتاح ssh الذي تُنشئه:

```bash
$ ssh-keygen -t rsa
Generating public/private rsa key pair.
...
```

وإذا نجحت الـ process، ينشئ ذلك ملفين جديدين في دليلك `~/.ssh`:

- `id_rsa`: مفتاحك الخاص (لا تشاركه)
- `id_rsa.pub`: مفتاحك العام (الذي يمكنك رفعه إلى خواديم الويب)

ويمكنك بعد ذلك نسخ محتويات ملفك `id_rsa.pub` ولصقها في خادم الويب الذي يتطلبها.

ويمكنك أيضًا استخدام هذه الطريقة لرفع مفتاحك العام إلى مضيفات بعيدة للاتصال باستخدام عبارة مرور مفتاحك بدلًا من كلمة مرورك.

### 17.3.3. References (17.3.3. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحات الدليل (مثل `man ssh`)
- [أساسيات ssh](https://linuxhandbook.com/ssh-basics/) من linuxhandbook.com
- [Putty](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html)
- [VNC Viewer](https://www.realvnc.com/en/connect/download/viewer/)

عادةً ما تُثبَّت على أنظمة Unix عدة programs تحرير مختلفة لإنشاء files النصوص وتحريرها. وتُستخدم files النصوص عادةً لـ code الـ programs المصدرية و data الـ programs والتوثيق. ولا يفسّر Unix لواحق الـ files على أنها تعني شيئًا عن محتوى الـ file. غير أن المستخدمين يستخدمون عادةً اصطلاحات تسمية للواحق في كثير من ملفاتهم. فمثلًا، اللاحقة `.c` هي اصطلاح التسمية لـ files code C المصدرية (مثل `myprog.c`)، واللاحقة `.h` هي اصطلاح التسمية لـ files ترويسة C (مثل `stdio.h`).

ومع أنه ليس مهمًا تعلّم كل program محرر، ينبغي للمستخدمين تعلّم واحد على الأقل لإنشاء الـ files وتحريرها على أنظمة Unix.

ويُعدّ Vim (vi improved) وEmacs مثالين على المحررات المتاحة على معظم الأنظمة، ويكون vim (أو vi) متاحًا دائمًا على كل نظام Unix. ولهذين المحررين واجهة نصية لا واجهة رسومية (وإن كان لكل منهما نسخ بواجهة رسومية أيضًا). وبشكل عام، تتطلب المحررات النصية جهدًا أكبر قليلًا في تعلّم استخدامها مقارنة بالمحررات الرسومية التي تستخدم القوائم وواجهات التأشير والنقر. غير أن المحررات النصية تستهلك عادةً موارد حاسوبية أقل للتشغيل، وهي مفيدة بشكل خاص عند الاتصال عن بُعد بأنظمة تريد تحرير files عليها.

وتوجد موارد على الإنترنت كثيرة لتعلّم Vim وEmacs معًا. وليس مهمًا تعلّم كليهما، وتوجد آراء قوية حول أيّهما أفضل ([https://en.wikipedia.org/wiki/Editor_war](https://en.wikipedia.org/wiki/Editor_war)). غير أنه بما أن Vim (أو vi) متاح على كل نظام Unix، فإننا نعرض تفاصيل أكثر قليلًا عن أساسيات محرر vim وكيفية تعلّم استخدام Vim (وvi). كما نضمّن بعض المعلومات عن أساسيات Emacs وNano، مع مزيد من المراجع للثلاثة جميعًا.

### 17.4.1. The Vim Editor (17.4.1. محرر Vim) {#_the_vim_editor}

محرر `vim` (و`vi`) هو المحرر الأوسع توفرًا على أنظمة Unix. وهو محرر نصوص فعّال وخفيف وقوي، ويسهل استخدامه بعد تعلّم بعض الـ commands الأساسية التي يمكنك تعلّمها بخوض الدرس التعليمي `vimtutor`. ويكون `vim` مفيدًا بشكل خاص عند العمل عن بُعد عبر اتصال ssh. كما أن له ميزات متقدمة كثيرة وهو قابل للتهيئة بدرجة كبيرة عبر إعدادات في file التهيئة `.vimrc`.

وليس ضروريًا تعلّم كل ميزات vim؛ فبعض الـ commands الأساسية ستُطلقك مع `vim` وتتيح لك أداء معظم مهام التحرير.

ويعمل Vim في نمطين:

1. **insert mode (نمط الإدراج)**: تُفسَّر ضغطات المفاتيح كإدراجات في محتوى الـ file عند موضع المؤشر.
2. **command or escape mode (نمط الأوامر أو الهروب)**: تُفسَّر ضغطات المفاتيح كـ commands vim تتيح للمستخدم أشياء مثل الحفظ أو الخروج أو البحث أو نقل موضع المؤشر في الـ file.

وللتبديل من نمط *الإدراج* إلى نمط *الـ commands*، اضغط المفتاح `ESC`.

وتوجد طرق كثيرة للتبديل من نمط *الـ commands* إلى نمط *الإدراج*. وإحدى الطرق ضغط المفتاح `i`. ومن أفضل طرق تعلّم `vim` استخدام `vimtutor`، وهو الدرس التعليمي لـVim.

#### vimtutor (برنامج vimtutor) {#_vimtutor}

أفضل طريقة لتعلّم محرر vim هي تشغيل `vimtutor`:

```bash
$  vimtutor
```

وللبدء في vim، نوصيك بالتركيز على أقسام `vimtutor` المدرجة أدناه (تغطي الأقسام الأخرى ميزات أكثر غموضًا لا حاجة إليها). ويستغرق خوض جميع هذه الدروس نحو 20 دقيقة.

- الدرس 1 كاملًا (التنقل، x، i، A، :wq)
- الدرس 2.6 (dd)
- الدرس 2.7 (التراجع)
- الدرس 3.1 (p) والدرس 3.2 (r)
- الدرس 4.1 (G) والدرس 4.2 (البحث)
- الدرس 6.2 (a) والدرس 6.3 ( R ) والدرس 6.4 (y وp)

#### Vim Command Reference (مرجع أوامر Vim) {#_vim_command_reference}

وفيما يلي قائمة بـ commands vim الشائعة. وقد يفيدك الرجوع إليها أثناء تعلّم `vim`.

- التبديل بين الأنماط: `i` التبديل إلى نمط الإدراج: ما تكتبه يظهر في الـ file عند المؤشر. `ESC` التبديل إلى نمط الـ commands: ما تكتبه يُفسَّر كـ commands vim
- commands التنقل: `k` نقل المؤشر سطرًا إلى الأعلى (يمكن استخدام مفاتيح الأسهم أيضًا). `j` نقل المؤشر سطرًا إلى الأسفل. `l` نقل المؤشر محرفًا إلى اليمين. `h` نقل المؤشر محرفًا إلى اليسار. `CTRL-u` نقل المؤشر صفحة إلى الأعلى. `CTRL-f` نقل المؤشر صفحة إلى الأسفل. `SHFT-g` نقل المؤشر إلى نهاية الـ file. `:` نقل المؤشر إلى بداية السطر رقم `<num>` (مثل `:1` ينقل المؤشر إلى بداية الـ file
- commands الحفظ والخروج: `:w` حفظ التغييرات (كتابة) في الـ file. `:q` الخروج من vim. `:q!` الخروج دون حفظ التغييرات
- commands التبديل إلى نمط الإدراج: `i` إدراج: ما تكتبه يظهر عند المؤشر. `a` إلحاق: ما تكتبه يظهر بعد المؤشر. `o` فتح: يبدأ سطرًا جديدًا في الـ file أسفل المؤشر. `O` فتح: يبدأ سطرًا جديدًا في الـ file أعلى المؤشر
- commands النسخ واللصق والحذف: `yy` نسخ السطر الحالي (السطر الذي عليه المؤشر). `yy` نسخ `<num>` من الأسطر بدءًا من السطر الذي عليه المؤشر (مثل `8yy` ينسخ 8 أسطر). `p` لصق ما نُسخ بعد السطر الذي عليه المؤشر. `P` لصق ما نُسخ قبل السطر الذي عليه المؤشر. `x` إزالة المحرف عند المؤشر. `x` إزالة `<num>` من المحارف بدءًا من المحرف عند المؤشر (مثل `4x` يزيل 4 محارف). `dd` حذف السطر الحالي (وسيلصقه p عائدًا). `dd` حذف `<num>` من الأسطر بدءًا من السطر الذي عليه المؤشر. `:u` التراجع عن الإجراء، ويمكن التراجع مرات عدة. `:redo` إعادة الإجراء الذي تُراجع عنه، ويمكن الإعادة بقدر ما تراجعت
- commands البحث والاستبدال: `/` البحث عن `<pattern>` في الـ file، فيجد أول ظهور من موضع المؤشر (مثل `/hello` يبحث عن hello في الملف). `n` العثور على الظهور التالي لنمط البحث متقدمًا. `N` العثور على الظهور التالي لنمط البحث متراجعًا. `:s//` استبدال الظهور التالي لـ `<pattern>` بـ `<replacement>`. `:s///g` `/g`: استبدال كل ظهورات `<pattern>` بـ `<replacement>`
- commands التحديد المرئي: `SHIFT-v` تحديد السطر مرئيًا (استخدم مفاتيح الأسهم لتحديد أسطر أكثر). `=` إعادة تنسيق النص المحدّد مرئيًا (إزاحة تلقائية لشيفرة C!). `gq` إعادة تنسيق النص المحدّد مرئيًا بحد أقصى 80 محرفًا لطول السطر
- commands متنوعة: `:set number` إظهار أرقام الأسطر. `:set nonumber` عدم إظهار أرقام الأسطر. `J` ضم السطر أسفل المؤشر بالسطر الذي عليه المؤشر. `:help ` توثيق مساعدة عن command vim محدّد، و`:q` للخروج من توثيق المساعدة (مثل `help v_`) معلومات مساعدة التحديد المرئي. استخدم `<tab>` (`: help v_`) للتنقل بين مساعدات commands التحديد المرئي المختلفة

#### Configuring vim (تهيئة vim) {#_configuring_vim}

واختياريًا، يمكنك تهيئة vim بكل الطرق. ومع أنك غير ملزم بتهيئة vim لاستخدامه، فقد يفيدك تخصيص نظام الألوان أو ضبط بعض الإعدادات الأخرى.

أضف في دليلك الرئيسي file تهيئة لـvim اسمه `.vimrc`. وعند البدء، يفحص `vim` هذا الـ file لضبط خيارات تهيئة مختلفة لجلسة vim، بما فيها ضبط نظام ألوان وحجم نافذة افتراضي.

شغّل `ls -a` في دليلك الرئيسي لسرد جميع dot files لديك ولمعرفة ما إذا كان file `.vimrc` موجودًا بالفعل:

```bash
$ cd
$ ls -a ~/       # ~/ is shorthand for /home/you/
```

وإذا كان file `.vimrc` موجودًا، يمكنك فتحه في vim وتحريره كأي file آخر:

```bash
$ vim  .vimrc
```

وإذا لم يكن موجودًا، يمكنك إنشاء `.vimrc` في دليلك الرئيسي ونسخ file `.vimrc` نموذجي موجود لصديق أو تجده على الإنترنت إليه. فمثلًا:

```bash
$ pwd
/home/sarita/
$ vim  .vimrc
```

وتوجد موارد على الإنترنت كثيرة بمعلومات عن تهيئة إعدادات vim.

### 17.4.2. The Emacs Editor (17.4.2. محرر Emacs) {#_the_emacs_editor}

Emacs محرر آخر متاح دائمًا تقريبًا على أنظمة Unix. وليس ضروريًا تعلّم واستخدام كلٍّ من Vim وEmacs، لكن من المفيد معرفة أحدهما، وربما معرفة أساسيات قليلة عن الآخر (على الأقل كيفية الخروج من كل منهما).

وخلافًا لـVim، فإن Emacs محرر أحادي النمط، أي أنه يعمل في نمط إدراج واحد تُصدر فيه الـ commands، مثل حفظ الـ file، عبر تركيبات مفاتيح خاصة مع المفاتيح `CTRL` و`ALT` و`SHIFT`. والمقايضة الرئيسية بين Vim وEmacs أن لـEmacs تسلسلات مفاتيح أكثر تعقيدًا من Vim للـ commands، لكنه لا يملك النمطين الذين يحتاج المستخدم إلى التبديل بينهما كما في Vim. وEmacs مثل سكين الجيش السويسري في أنه يملك تشكيلة غنية من وحدات الماكرو والـ commands التي يمكن استخدامها لمجموعة واسعة من المهام (بما فيها ميزات لا تُستخدم شائعةً). ولهذا السبب، لا يُثبَّت Emacs عادةً على الأنظمة محدودة الـ memory لأنه يتطلب memory أكثر من تطبيق مثل Vim عادةً.

ولبدء emacs، شغّله من command line على الـ file الذي تريد تحريره. فمثلًا، لتحرير `myprog.c` في emacs:

```bash
$ emacs myprog.c
```

وعندما يكتب المستخدم ضغطات مفاتيح عادية، تُضاف المحارف المُدخَلة إلى الـ file بعد المؤشر.

#### Emacs Command Reference (مرجع أوامر Emacs) {#_emacs_command_reference}

وفيما يلي قائمة بـ commands Emacs الشائعة. وقد يفيدك الرجوع إليها أثناء تعلّم Emacs.

- التحكم في الـ files (وهي تتضمن تسلسلات متعددة): `CTRL-x CTRL-s` أي استمر في الضغط على المفتاح `CTRL` واكتب `x` ثم `s`. `CTRL-x CTRL-s` حفظ تعديلات الـ file. `CTRL-x CTRL-c` الخروج من Emacs
- تحريك المؤشر: `CTRL-n` تحريك المؤشر سطرًا إلى الأمام. `CTRL-p` تحريك المؤشر سطرًا إلى الخلف. `CTRL-b` تحريك المؤشر محرفًا إلى الخلف. `CTRL-f` تحريك المؤشر محرفًا إلى الأمام
- حذف المحتوى: `CTRL-d` يحذف محرفًا. `CTRL-k` يحذف سطرًا.
- نسخ المحتوى: `CTRL-k` نسخ سطر. `CTRL-y` لصق
- البحث: `CTRL-s` البحث عن نمط
- commands متنوعة: `CTRL-g` الخروج من تسلسل commands emacs (مفيد إذا كتبت شيئًا خاطئًا). `CTRL-x-0` إغلاق نافذة المخزن الحالية. `CTRL-x-1` إغلاق كل المخازن الأخرى عدا الحالي. `CTRL-x-2` فتح نافذة مخزن أسفل. `CTRL-x-3` فتح نافذة مخزن إلى اليمين. `CTRL-x-o` التبديل إلى مخزن آخر. `ESC-x` الدخول إلى النمط الفوقي (في توثيق Emacs وفي هذا الجدول لاحقًا يُرمز إليه بـ`M-x`). `M-x goto-line n` الانتقال إلى السطر n في الـ file. `M-x linum-mode` تشغيل ترقيم الأسطر. `M-x ansi-term` فتح shell bash في المخزن الحالي

ومثل Vim، يملك Emacs مجموعة غنية من الـ commands التي تدعم مهام التحرير المعقّدة. وهو أيضًا قابل للتهيئة عبر file تهيئة، `~/.emacsrc`، يمكنك فيه تخصيص وظائف emacs ومظهره.

### 17.4.3. The Nano Editor (17.4.3. محرر Nano) {#_the_nano_editor}

Nano محرر نصوص آخر مفيد لإجراء تعديلات أصغر على الـ files — فهو سهل الاستخدام، لكنه يفتقر إلى بعض ميزات Emacs وVim التي تجعلهما مفيدين لمهام تحرير أكبر وأكثر تعقيدًا. كما أن Nano محرر أحادي النمط مثل Emacs يستخدم تركيبات مفاتيح خاصة لـ commands مثل تحريك المؤشر أو حفظ الـ file.

ويُشغَّل Nano على نحو مشابه لـVim وEmacs؛ لفتح file للتحرير اكتب `nano` والـ file المراد تحريره على command line:

```bash
$ nano myprog.c
```

وعند تشغيلك `nano`، يسرد بعض أوامره الأكثر شيوعًا في الأسفل. وفي سرده، تعني `M-` عادةً مفتاح `ALT` (الفوقي) زائد مفتاح آخر، و`C-` هو المفتاح `CTRL`. وبشكل عام، تسلسلات التحكم بالـ commands في nano أبسط من نظيراتها في emacs. فمثلًا، يُستخدم `CTRL-x` للخروج من nano.

### 17.4.4. Setting your default editor (17.4.4. ضبط المحرر الافتراضي) {#_setting_your_default_editor}

program المحرر الافتراضي لديك هو الذي تفتحه تلقائيًا programs أخرى تبدأ جلسة تحرير لبعض وظائفها. فمثلًا، تبدأ برمجيات التحكم في الإصدارات مثل Git محررًا لإضافة تعليقات إلى إيداع (commit). ويمكنك رؤية محرر النصوص الافتراضي لديك على أنظمة Linux بطباعة متغيري environment `EDITOR` و`VISUAL`:

```bash
$ echo $EDITOR
nano
$ echo $VISUAL
nano
```

ولضبط محررك الافتراضي، أضف تعريفات هذين المتغيرين البيئيين أو عدّلها في file `.bashrc` لديك، ثم شغّل `source ~/.bashrc` لرؤية التغييرات. وهذا مثال على ضبط كليهما على `vim`:

```bash
$ vim ~/.bashrc

  export EDITOR=vim
  export VISUAL=vim

$ source ~/.bashrc
$ echo $EDITOR
vim
$ echo $VISUAL
vim
```

وفي [قسم dot files](https://diveintosystems.org/book/Appendix2/dotfiles.html#DotFiles) نتحدث عن variables environment و`.bashrc` بمزيد من التفصيل.

### 17.4.5. References (17.4.5. المراجع) {#_references}

توجد موارد كثيرة على الويب لتعلّم Vim أو Emacs أو Nano، منها عدة مقاطع فيديو تعليمية. وهذه مجرد بعض الروابط إلى مراجع ودروس تعليمية:

- [ورقة مرجعية سريعة لـVim](https://www.cs.cmu.edu/~15131/f17/topics/vim/vim-cheatsheet.pdf) من CMU
- [توثيق Vim](https://www.vim.org/docs.php) من vim.org
- [ورقة مرجعية سريعة لـGNU Emacs](https://www.gnu.org/software/emacs/refcards/pdf/refcard.pdf) من gnu.org
- [توثيق محرر Nano](https://www.nano-editor.org/docs.php) من nano-editor.org

نناقش في هذا القسم الـ command `make` وMakefiles. ونعرض بعض الأمثلة بدءًا من file Makefile بسيط وصولًا إلى file Makefile أكثر تعقيدًا وأكثر عمومية ([القسم 17.5.10](#SampleMakefile)) يُعدّ نقطة بداية جيدة لمعظم الاستخدامات. ولمزيد من المعلومات عن كتابة Makefiles انظر [دليل GNU Make](https://www.gnu.org/software/make/manual/).

### 17.5.1. About make (17.5.1. عن make) {#_about_make}

تُبسّط أداة Unix المسمّاة `make` ترجمة الـ programs. ويكتب المستخدم (أو برنامج) file Makefile بالقواعد المراد تنفيذها. ويشغّل المستخدم `make` فحسب، فيقرأ program `make` القواعد من file `Makefile` التي تخبره كيف يترجم برنامجًا.

ومن فوائد `make` أنه يستطيع تنفيذ commands معقّدة لبناء الـ files التنفيذية بمجرد كتابة `make` بدلًا من اضطرار المستخدم إلى كتابة commands `gcc` طويلة للبناء في كل مرة. وغالبًا ما تُقسَّم الـ programs الأكبر إلى وحدات منفصلة تتكوّن من files `.c` و`.h` متعددة. وقد تربط أيضًا مكتبات متعددة، أو تخزّن files الترويسة والمكتبات في مواقع غير قياسية. وكل هذا يجعل الترجمة أكثر تعقيدًا، وسطر command `gcc` أطول وأكثر تعقيدًا. وفي هذه الحالات، تكون كتابة سطر command `gcc` الكامل يدويًا عند مطالبة الـ shell مستهلكة للوقت وعرضة للخطأ معًا. فمثلًا، هذا سطر command `gcc` طويل سيكون مملًا لكتابته يدويًا:

```
gcc -Wall -g  -I../includes -I. -o mycc emitter.c init.c lexer.c symbol.c parser.c ast.c error.c symbol_table.c codegen.c emitcode.c main.c -L../libs -lmylib -lpthread
```

وباستخدام `make`، يكتب المستخدم `make` ببساطة لتنفيذ الـ commands المدرجة في file Makefile.

وثمة فائدة أخرى لـ `make` هي أنه يعيد بناء ما يحتاج إلى إعادة بناء فقط — أي files الكائنات والـ files التنفيذية التي تعتمد على files عُدِّلت منذ آخر مرة بُنيت فيها فقط. وبالنسبة للـ programs الكبيرة، قد تستغرق ترجمة كل شيء من الصفر وقتًا طويلًا جدًا، لذا يمكن أن يوفّر `make` وقت ترجمة كبيرًا بإعادة بناء ما يحتاج إلى إعادة بناء فقط.

ويكتب المستخدم عادةً file Makefile بالقواعد التي ينفّذها `make`. وتوجد أيضًا programs، مثل CMake وGNU Autotools، تولّد Makefiles. وتُستخدم هذه عادةً لبناء البرمجيات الكبيرة ولدعم الترجمة بسهولة عبر أنظمة مختلفة، بما في ذلك العثور على المترجمات والبرمجيات الأخرى والمكتبات وfiles الترويسة اللازمة على نظام معيّن.

### 17.5.2. Using make (17.5.2. استخدام make) {#_using_make}

وخطوات استخدام `make` هي:

أنشئ file Makefile يسرد قواعد بناء الـ file التنفيذي. وينبغي أن يُسمّى الـ file افتراضيًا 'Makefile'. ولا يلزم فعل ذلك إلا مرة واحدة، إلا عند إضافة وحدات جديدة (ملفات .c أو .h) إلى الـ program، فحينئذٍ يجب تحديث file Makefile لإضافة تبعيات الوحدات الجديدة إلى القواعد القائمة أو لإضافة قواعد جديدة تشملها في الترجمة.

بعد تحرير file/files الـ program، أعد بناء الـ file التنفيذي بكتابة make:

```bash
$ make
```

ويمكن تنفيذ قاعدة محدّدة في file Makefile بكتابة:

```bash
$ make target_label
```

فمثلًا، لتنفيذ الـ command `rm` لإزالة جميع الـ files المبنية في file Makefile المثال المدرج أدناه، اكتب:

```bash
$ make clean
```

### 17.5.3. Creating a Makefile (17.5.3. إنشاء Makefile) {#_creating_a_makefile}

يبدأ file Makefile عادةً ببعض تعريفات الـ variables التي تتبعها مجموعة من القواعد (أو مدخلات الأهداف) لبناء أهداف محدّدة (عادةً لبناء ملفات ‎.o والملفات التنفيذية). وتتكوّن كل قاعدة من وسم هدف ومجموعة من الـ commands المرتبطة به (تُسمى أحيانًا وصفات recipes) التي تُشغَّل للهدف. وفيما يلي الصيغة العامة للقاعدة:

```
# comment
# (note: the <tab> in the command line is necessary for make to work)
target:  dependency1 dependency2 ...
      <tab> command
```

وهذا مثال:

```python
# target entry to build program executable from program.o
# and util.o object files
#
program: program.o util.o
	gcc -o program program.o util.o
```

**تحذير — make ومحارف المسافات البيضاء**

> `make` دقيق جدًا بشأن محارف المسافات البيضاء. فمثلًا، علامة `<tab>` في السطر الذي يسبق جزء الـ command في مدخل هدف Makefile مهمة جدًا ليفسّر `make` مدخل الهدف تفسيرًا صحيحًا وينفّذ جزء الـ command. فإذا استخدمت مثلًا محارف مسافة بدلًا من `<tab>`، فلن يفسّر `make` مدخل الهدف تفسيرًا صحيحًا ولن يشغّل أمره المرتبط.

### 17.5.4. A Simple Makefile (17.5.4. ملف Makefile بسيط) {#simplemakefile}

وهذا مثال على file Makefile بسيط يبني ملفًا تنفيذيًا من file .c واحد اسمه `myprog.c`:

```python
# build an executable named myprog from myprog.c
all: myprog.c
	gcc -g -Wall -o myprog myprog.c

clean:
	rm myprog
```

تؤدي كتابة `make` إلى تشغيل الـ command المرتبط بوسم الهدف `all` لتنفيذ `gcc -g -Wall -o myprog myprog.c` إذا كان تاريخ تعديل الـ file `myprog.c` أحدث من تاريخ تعديل الـ file `myprog` أو إذا لم يكن `myprog` موجودًا. لاحظ أن الاسم `all` ليس خاصًا، فـ`make` يختار افتراضيًا أول وسم هدف في file Makefile لتنفيذه. ولتنفيذ قاعدة محدّدة غير الأولى المدرجة في file Makefile، اسرد اسم الهدف على سطر command `make`. فمثلًا، يشغّل `make clean` الـ command `rm myprog` لإزالة الـ file التنفيذي المبني سابقًا `myprog`.

وفي [القسم 17.5.8](#genericsimple) نوضّح كيفية استخدام variables Makefile لكتابة نسخ أكثر عمومية من file Makefile هذا — نسخة يمكن نسخها وتعديلها تعديلًا بسيطًا لإنشاء file Makefile جديد لبناء program مختلف.

### 17.5.5. A Makefile for multiple source files (17.5.5. ملف Makefile لملفات مصدر متعددة) {#simplemulti}

وفيما يلي مثال على file Makefile لبناء file تنفيذي من عدة files `.c` و`.h`. وهو يترجم أولًا كل `.c` إلى file `.o`، ثم يربط files `.o` والمكتبات معًا لبناء الـ file التنفيذي. ولأنه يسرد التبعيات لكل file `.o`، فإذا عُدّل file `.c` واحد فلن يلزم إعادة بناء سوى file `.o` واحد (الذي يعتمد على ملف `.c` المعدّل)، ولا يعيد بناء جميع files `.o`. وهذه ميزة جيدة بشكل خاص تسرّع زمن الترجمة للـ programs الأكبر المكوّنة من files `.c` كثيرة.

```python
# Example Makefile for a program with many .c modules
# make: build count executable program
# make clean: clean-up all built files

all: count

# To create the executable file count we need the object files
# countwords.o, counter.o, and scanner.o:
count: countwords.o counter.o scanner.o
	gcc -g -Wall -o count countwords.o counter.o scanner.o

# To create the object file countwords.o, we need the source
# files countwords.c, scanner.h, and counter.h:
countwords.o: countwords.c scanner.h counter.h
	gcc -g -Wall -c countwords.c

# To create the object file counter.o, we need the source files
# counter.c and counter.h:
counter.o: counter.c counter.h
	gcc -g -Wall -c counter.c

# To create the object file scanner.o, we need the source files
# scanner.c and scanner.h:
scanner.o: scanner.c scanner.h
	gcc -g -Wall -c scanner.c

# To start over from scratch, type 'make clean'.  This
# removes the executable file, as well as old .o object
# files and *~ backup files:
clean:
	rm -f count *.o *~
```

وبعد تشغيل `make` المرة الأولى، إذا عُدّل file `counter.c`، فلن تُنفَّذ في تشغيل `make` التالي سوى هاتين القاعدتين (بسبب تبعيتهما على `counter.c` أو `counter.o`):

```
counter.o: counter.c counter.h
	gcc -g -Wall -c counter.c

count: countwords.o counter.o scanner.o
	gcc -g -Wall -o count countwords.o counter.o scanner.o
```

وفي [القسم 17.5.9](#genericmulti) و[القسم 17.5.10](#SampleMakefile) نوضّح كيفية استخدام variables Makefile وقواعد Makefile الضمنية وتوليد التبعيات التلقائي لكتابة نسخ أكثر عمومية من file Makefile. وملف Makefile في [القسم 17.5.10](#SampleMakefile) file عام جيد للتطبيقات المبنية من files `.c` و`.h` كثيرة، والتي قد تُبنى بـ files ترويسة أو مكتبات مخزّنة في مواقع غير قياسية.

### 17.5.6. make Errors (17.5.6. أخطاء make) {#_make_errors}

تنبع أخطاء `make` عمومًا من أحد سببين. الأول أخطاء في صياغة file Makefile نفسه، والثاني أخطاء ترجمة إما بسبب قواعد مفقودة في file Makefile وإما بسبب أخطاء في الـ program نفسه. وقد يكون من الصعب أحيانًا عند استخدام `make` تحديد ما إذا كنت تحتاج إلى إصلاح file Makefile أم برنامجك.

وستُبلَّغ أخطاء صياغة Makefile مع رقم السطر في file Makefile الذي وقع فيه الخطأ لمساعدتك على تتبّع مشكلة الصياغة. غير أن هناك بعض الأخطاء الشائعة التي يصعب رؤيتها لأنها متعلقة بأخطاء في استخدام محارف المسافات البيضاء. ومن أمثلة هذا النوع مثالان:

استخدام محارف مسافة بدلًا من `<tab>` في بداية جزء الـ command في مدخل هدف. فمثلًا، إذا كانت هناك محارف مسافة في بداية السطر الثاني من مدخل الهدف هذا بدلًا من محرف `<tab>`، فلا يستطيع `make` تفسير هذه القاعدة تفسيرًا صحيحًا:

```
all: myprog.c
     $(CC) $(CFLAGS) $(INCLUDES) -o myprog myprog.c
```

وجود مسافات زائدة في نهاية بادئة اسم file يوسّعه file Makefile في مواضع أخرى بإضافة لواحق مختلفة إليه. فمثلًا:

```
TARGET = myprog
SRC = $(TARGET).c
```

فإذا كانت هناك مسافة بيضاء زائدة بعد `myprog`، فبدلًا من أن يكون `SRC` هو `myprog.c` سيكون شيئًا مثل `myprog .c`، وهو اسم file غير صالح.

وإذا كان الخطأ في الترجمة أو الربط، فقد يكون بسبب أخطاء في file Makefile أو بسبب خطأ في برنامجك. ومن الأمثلة على أخطاء Makefile التي تسبب أخطاء ترجمة أو ربط: قاعدة مفقودة لترجمة file `.o`؛ أو تبعيات مفقودة لا تفرض إعادة الترجمة؛ أو ربط صريح مفقود لمكتبة لازمة؛ أو paths تضمين مفقودة (`-I` أو `-L`) لمواقع files الترويسة والمكتبات اللازمة لترجمة الـ program. وكثير من هذه الأخطاء سيظهر كأخطاء `gcc`، لكنها تتطلب إصلاحات في file Makefile لا في code الـ program.

ومن النصائح التي تساعدك على تحديد ما إذا كان يجب إصلاح file Makefile أو الـ code المصدرية أو كليهما:

- كخطوة أولى لمعرفة ما إذا كانت لديك تبعية مفقودة، شغّل `make clean` ثم `make` لإعادة بناء كل شيء من الصفر. فإذا نجحت الـ process، فهناك تبعية مفقودة في file Makefile.
- إذا لم تجد file `.o` تحتاج إلى ربطه، فالمشكلة أنك تحتاج إلى إضافة قاعدة لبنائه (وربما تحديث تعريف `SRCS` ليشمل هذا الملف الجديد).
- إذا وقع خطأ بأن المترجم لا يستطيع العثور على file `.h`، فهذا يدل على أنك تحتاج إلى تحديث variable `INCLUDES` بإضافة `<path>` بالصيغة `-I[path to include directory]` لإخبار make بمكان العثور عليها.
- وبالمثل، إذا وقعت أخطاء بأن المترجم لا يستطيع العثور على المكتبات (وهي تظهر كأخطاء غير معرّفة أثناء مرحلة الترجمة النهائية، أي الربط)، فتحتاج إلى تحديث تعريفات `LIBDIR` أو `LIBS` لتشمل paths المكتبات (`-L`) أو إلى إضافة أي مكتبات مفقودة تحتاج إلى الربط (`-l`) إلى command line.
- وفي بعض الحالات التي يكون فيها الخطأ في file مصدري بلغة C، مثل `#include` مفقودة، قد يلزم تحديث file المصدر C وملف Makefile معًا لإصلاح الخطأ. فمثلًا، إضافة `#include` إلى file مصدري بلغة C قد تتطلب أيضًا تحديث path التضمين (`-I`)، وفي بعض الحالات أيضًا path مكتبة (`-L`) وربطًا صريحًا لمكتبة (`-l`) في file Makefile.

### 17.5.7. Parallel make (17.5.7. make المتوازي) {#_parallel_make}

بالنسبة للـ programs الكبيرة المكوّنة من files `.c` و`.h` كثيرة، قد تستغرق الترجمة وقتًا طويلًا. وقد يكون كثير من الوقت ناتجًا عن ترجمة file `.o` من كل file `.c`. وترجمة كل `.o` مستقلة عن ترجمة files `.o` الأخرى، لذا يُعدّ ذلك هدفًا جيدًا للتوازي حيث يمكن لخيوط أو processes متعددة أن تترجم في الوقت نفسه file `.c` مختلفًا بالتوازي. واستخدام خيار command line `-j[num]` مع `make` يخبره بتشغيل ما يصل إلى `num` من المهام في المرة، أو تنفيذ `num` من الوصفات المختلفة بالتوازي في الوقت نفسه.

فمثلًا، لجعل `make` متوازيًا بحيث ينفّذ 12 وصفة في المرة اكتب:

```
make -j12
```

وعلى جهاز فيه 12 نواة أو أكثر، سيعمل هذا أسرع بنحو اثنتي عشرة مرة من `make`.

### 17.5.8. Advanced: A Generic Simple Makefile (17.5.8. متقدم: ملف Makefile بسيط عام) {#genericsimple}

يمكننا إعادة كتابة file Makefile البسيط من [القسم 17.5.4](#simplemakefile) لجعله أكثر عمومية. وملف Makefile العام هو file يسهل تحريره لاستخدامه في program آخر (فالمستخدمون عادةً يبدؤون ملف Makefile جديدًا بنسخة من ملف موجود ثم يعدّلونها، بدلًا من كتابة ملف من الصفر في كل مرة). ويستبدل file Makefile الأكثر عمومية هذا أسماء files التطبيق المحدّدة في القواعد بـ variables Makefile، فيصبح القاعدة عامة لأي program. وصياغة تعريف variables Makefile هي ` = `. فمثلًا:

```
# define CC to be the name of the compiler
CC = gcc
```

وبعد تعريفه، يمكن استخدام variable Makefile لاحقًا في file Makefile بصيغة `$(variable_name)`. فمثلًا:

```
# use the value of CC in a target entry:
all:
    $(CC) -o myprog myprog.c
```

وفيما يلي مثال على نسخة أكثر عمومية قليلًا من file Makefile البسيط أعلاه لبناء file تنفيذي من file .c واحد. وتحدّد هذه النسخة الأكثر عمومية من file Makefile البسيط variables تشير إلى المترجم المستخدم (`CC`)، ولواحق المترجم المراد تمريرها (`CFLAGS`)، واسم file المصدر `.c` (`SRCS`)، واسم الـ file التنفيذي للـ program المراد بناؤه (`TARGET`). و variable `RM` variable Makefile مدمج معرّف ليكون الـ command `rm`. ويمكنك تغيير قيمة أي variable مدمج بإعادة تعريفه ليكون شيئًا آخر في file Makefile.

وباستخدام variables Makefile، تكون النتيجة أن كل شيء في file Makefile بدءًا من `all:` عام وسيعمل مع أي program. ولا يلزم تغيير سوى المتغيرين `SRCS` و`TARGET` لبناء program مختلف.

```
# define the compiler: gcc for C programs
CC = gcc

# define the compiler flags:
#  -g    adds debugging information to the executable file
#  -Wall turns on most, but not all, compiler warnings
CFLAGS  = -g -Wall

# source file (could actually list multiple .c files here)
SRCS = myprog.c

# define the executable file (assume source is same name):
TARGET = myprog

# this is generic:
all: $(TARGET)

$(TARGET): $(SRCS)
	$(CC) $(CFLAGS) -o $(TARGET) $(SRCS)

clean:
	$(RM) $(TARGET)
```

ويمكن استخدام file Makefile هذا أيضًا لبناء file تنفيذي من أكثر من file مصدر `.c` واحد بمجرد تعريف `SRCS` ليسرد كل file `c`. فمثلًا، إذا بُني الـ file التنفيذي من ملفي مصدر `myprog.c` و`util.c`، فعرّف `SRCS` ليكون:

```
SRCS = myprog.c util.c
```

ومن الأمور الجديرة بالملاحظة في file Makefile هذا أنه يعيد دائمًا ترجمة الـ file التنفيذي من جميع files المصدر المدرجة في `SRCS` إذا عُدّل أي منها (بسبب هذه التبعية: `$(TARGET): $(SRCS)`). وبالنسبة للـ programs الصغيرة، التي قد تتكوّن من file `.c` واحد أو بضعة files فقط، قد يكون ذلك مقبولًا. غير أننا نستطيع تعديل file Makefile ليعيد بناء الأجزاء التي تحتاج إلى إعادة بناء فقط عند تعديل file مصدر. ونفعل ذلك بإضافة قواعد لترجمة files الكائنات (`.o`) من كل file `.c`، ثم لبناء الـ file التنفيذي بربط files `.o` (وأي مكتبات) في الـ file التنفيذي.

### 17.5.9. Advanced: A Generic Makefile for Multiple Files (17.5.9. متقدم: ملف Makefile عام لملفات متعددة) {#genericmulti}

يمكننا إعادة كتابة file Makefile من [القسم 17.5.5](#simplemulti) الذي ترجم ملفًا تنفيذيًا من files مصدر متعددة كملف Makefile أكثر عمومية بالاستفادة من variables Makefile وقواعد استبدال الأنماط.

لاحظ أن قواعد بناء files `.o` من `.c` في file Makefile الأصلي (في [القسم 17.5.5](#simplemulti)) متشابهة كلها عدا أسماء الـ files المحدّدة. وسيكون جميلًا لو أمكن تبسيط ذلك بقاعدة أكثر عمومية لبناء `.o` من files `.c`.

وإحدى طرق فعل ذلك استخدام قاعدة استبدال نمط تُفعَّل لأي file `.o` يُبنى من file `.c`. وفيما يلي مثال على قاعدة كهذه. وهي تستخدم المتغيرين التلقائيين في Makefile: `$<` لاسم تبعية القاعدة (ملف مصدر `.c`) و`$@` للملف الهدف (ملف الكائن `.o`). انظر دليل gnu make لمزيد من المعلومات عن الـ variables التلقائية.

```python
# This is a pattern replacement rule for building .o files from their
# associated .c files.  It uses automatic variables:
#   $<  the name of the first dependency of the rule (a .c file)
#   $@  the name of the target of the rule (a .o file)
%.o : %.c
        $(CC) $(CFLAGS) -c $< -o $@
```

وهذه قاعدة أقصر بكثير، وقاعدة عامة، ستعمل مع أي file Makefile للغة C.

غير أننا نستطيع فعل ما هو أفضل من ذلك! فبما أن ترجمة `.o` من file `.c` نمط بناء شائع جدًا، فإن make يملك قاعدة ضمنية لبناء files `.o` من files `.c`. وإذا أردنا استخدام هذه القاعدة الضمنية، فلا نضيف أي قاعدة لبناء files .o من files .c إلى file makefile لدينا. والقاعدة الضمنية هي التالية:

```python
# make's implicit rule for building .o files from .c:
%.o : %.c
	$(CC) $(CPPFLAGS) $(CFLAGS) -c $< -o $@
```

وتستخدم القاعدة الضمنية بعض variables makefile التي لها قيم افتراضية، لكن يمكن أيضًا إعادة تعريفها في file Makefile (وهو ما يحدث عادةً):

- `CC`: يعرّف المترجم (يعرّف ملف Makefile لدينا `CC` ليكون `gcc`)
- `CFLAGS`: يعرّف لواحق المترجم (يعرّف ملف Makefile لدينا هذه اللواحق لتكون `-g -Wall`، وهي تضيف معلومات التصحيح وتشغّل جميع التحذيرات).
- `CPPFLAGS`: يعرّف لواحق المعالج الأولي (preprocessor) (ولا يعرّف ملف Makefile لدينا أيًّا منها). والمعالج الأولي هو الجزء الأول من المترجم الذي يعمل. وهو يوسّع أي شيء يبدأ بـ`#`، مثل `#include`. وإليك مزيدًا من المعلومات عن [مراحل الترجمة](https://diveintosystems.org/book/C2-C_depth/advanced_libraries.html#_compilation_steps_).

ولأن لدينا قاعدة لبناء `$(TARGET)` لها تبعية `$(OBJS)`، فسيبحث `make` عن قاعدة لبناء files الكائنات (`.o`) من files المصدر (ملفات `.c`)، فإن لم يجد واحدة في file Makefile استخدم قاعدته الضمنية. وإذا كفت القاعدة الضمنية، فلا حاجة إلى تضمين أي قاعدة لبناء files الكائنات في file Makefile لدينا! بل نعرّف فقط variables makefile التي تستخدمها (أو نستخدم تعريفاتها الافتراضية). وإذا لم تعجبنا القاعدة الضمنية، فيجب أن نتجاوزها بقاعدتنا الخاصة.

وفيما يلي نسخة من file Makefile تستخدم القاعدة الضمنية لبناء files `.o` (ولاحظ أن كل شيء في ملف Makefile بدءًا من `OBJS =` عام!):

```python
# Example Makefile using make's implicit .c:.o rule
#   make: build count executable program
#   make clean: clean-up all built files

# define the compiler
CC = gcc

# define compiler flags
CFLAGS  = -g -Wall

# define the executable file
TARGET = count

# define source files
SRCS = countwords.c counter.c scanner.c

# define the object files
# This uses Suffix Replacement within a macro:
#   $(name:str1=str2): for each word in 'name' replace 'str1' with 'str2'
# Here replace the suffix .c of all words in the macro SRCS with .o suffix
#
OBJS = $(SRCS:.c=.o)

# typing 'make' will invoke the first target entry in the file
all: $(TARGET)

# To create the executable file count we need the object files
# countwords.o, counter.o, and scanner.o:
#
$(TARGET): $(OBJS)
	$(CC) $(CFLAGS) -o $(TARGET) $(OBJS)

# using implicit rule to build .o files from .c!

# clean up built files
clean:
	$(RM) -f $(TARGET) *.o *~
```

وهذا file Makefile قصير وعام. غير أن فيه مشكلة خفية واحدة لا نواجهها في النسخة الأطول الأقل عمومية: فقد فقدنا تبعيات files الترويسة على files الكائنات، أي أن المستخدم إذا حدّث file ترويسة وكتب `make` فلن يُعاد بناء الـ file التنفيذي وfiles .o، لكننا نريد إعادة بنائها. ولإصلاح هذه المشكلة، يمكننا إضافة تبعيات إضافية إلى file Makefile لـ `TARGET` و`OBJS` أو لـ files كائنات فردية:

```
# define a variable to be the set of header files
HDRS = scanner.h counter.h

# add a dependency to this rule:
$(TARGET): $(OBJS)  $(HDRS)

# add a generic dependency on all $(OBJS)
# (note: no command part to this rule, it is just defining a dependency):
$(OBJS): $(HDRS) $(SRCS)
```

ويبدو file makefile الناتج كالتالي:

```
# Example Makefile with implicit .c:.o rule and header file dependencies
# make: build count executable program
# make clean: clean-up all built files

# define the compiler
CC = gcc

# define compiler flags
CFLAGS  = -g -Wall

# define source files
SRCS = countwords.c counter.c scanner.c

# define the object files
# This uses Suffix Replacement within a macro:
#   $(name:str1=str2): for each word in 'name' replace 'str1' with 'str2'
# Here replace the suffix .c of all words in the macro SRCS with .o suffix
#
OBJS = $(SRCS:.c=.o)

# define the header files
HDRS = scanner.h counter.h

# define the executable file
TARGET = count

# typing 'make' will invoke the first target entry in the file
all: $(TARGET)

# To create the executable file count we need the object files
# countwords.o, counter.o, and scanner.o:
#
$(TARGET): $(OBJS) $(HDRS)
	$(CC) $(CFLAGS) -o $(TARGET) $(OBJS)

$(OBJS): $(HDRS) $(SRCS)

# clean up built files
clean:
	$(RM) -f $(TARGET) *.o *~
```

وبإضافة تبعيات files .h، ستؤدي التغييرات في أي file .c أو .h إلى إعادة بناء files .o والـ files التنفيذية. غير أن في هذا الحل خللًا خفيًا واحدًا. فالمشكلة في التبعية العامة للكائنات على جميع المصادر والترويسات، ما يعني أن بعض files .o ستُعاد بناؤها بلا داعٍ عند تحديث file .h أو .c معيّن. فمثلًا، سيُعاد بناء `scanner.o` إذا حُدّث `counter.h`، لكنه لا يحتاج إلى ذلك. والحل هو تعداد التبعيات المحدّدة لكل file .o في file Makefile تعدادًا أكثر صراحةً، فتصبح التبعيات أقل عمومية وأكثر تخصّصًا لكل file `.o`. فمثلًا، استبدل `$(OBJS): $(HDRS) $(SRCS)` في file Makefile أعلاه بـ:

```
count.o: count.c count.h
scanner.o: scanner.c scanner.h
countwords.o: countwords.c scanner.h counter.h
```

وإضافة هذه التبعيات المحدّدة تجعل file Makefile أقل عمومية، لكنها تتجنّب الترجمة غير الضرورية التي يسببها الحل الأكثر عمومية `$(OBJS): $(HDRS) $(SRCS)`. وبالنسبة للـ programs الصغيرة قد يكون الحل الأكثر عمومية مقبولًا، لكن بالنسبة للـ programs الأكبر فإن تعداد التبعيات بعناية لكل file .o مهم لتجنّب كثير من إعادة الترجمة غير الضرورية، وكذلك لضمان إعادة بناء file .o عند تعديل file يعتمد عليه.

ولهذا السبب، توجد طرق لتوليد مجموعة كاملة من التبعيات تلقائيًا لكل file .o (ولكل ملف تنفيذي). ويكاد يكون استخدام أدوات توليد التبعيات التلقائي ضروريًا لـ Makefiles الخاصة ببناء programs من files مصدر وترويسة كثيرة، لضمان الترجمة الصحيحة عند تعديل file. ومن هذه الأدوات `makedepend`، الذي يفحص files .c و.h ويضيف التبعيات إلى نهاية file Makefile. وهناك طريقة أخرى هي استخدام راية المعالج الأولي `-MD` (توليد التبعيات) في gcc لتوليد files التبعية (`.d`) وتضمين هذه الـ files في file Makefile.

### 17.5.10. Advanced: A Generic Featureful Makefile (17.5.10. متقدم: ملف Makefile عام غني بالميزات) {#SampleMakefile}

آخر مثال على file makefile لدينا هو file makefile عام متعدد الأغراض يتضمّن مجموعة أكثر اكتمالًا من variables Makefile الشائعة الاستخدام لترجمة programs C، كما يوضّح بعض الصياغة والميزات الأكثر تقدمًا، وتحديدًا:

- الربط بالمكتبات (`-l`)
- تعريف paths الربط والتضمين (`-L` و`-I`) للعثور على files المكتبات والترويسة غير الموجودة في المواقع الافتراضية.
- التوليد التلقائي لقواعد تبعيات الـ files (`-MD`) وتضمينها في file makefile (`include`).

وهذا أيضًا مثال جيد على [file Makefile](https://diveintosystems.org/book/Appendix2/_attachments/Makefile.txt) لنسخه وتحريره لاستخدامك الخاص

وبشكل عام، تُربط مكتبات كثيرة بـ programs C ربطًا ضمنيًا، لكن بعض المكتبات الأخرى تحتاج أحيانًا إلى ربط صريح باستخدام راية المترجم `-l`. ويبحث مترجم `gcc` في المواقع الافتراضية عن code المكتبات، لكن بالنسبة للمكتبات غير الموجودة في تلك المواقع، يجب تضمين path ربط صراحةً في سطر command `gcc`. وتُضاف هذه إلى file makefile باستخدام `-L`. وبالمثل، قد تقع files الترويسة أيضًا في مواقع غير قياسية، وحينئذٍ يحتاج file Makefile إلى تحديد تعريف path files التضمين للموقع الذي يحتويها. وتُعطى paths التضمين باستخدام `-I`.

وأخيرًا، بالنسبة لـ program فيه files `.c` و`.h` متعددة، من المفيد توليد التبعيات تلقائيًا. وفي هذا المثال نستخدم راية المعالج الأولي `-MD` (توليد التبعيات) في `gcc` (المضافة إلى تعريف `CPPFLAGS`). وهي تنشئ files تبعية (`.d`) مرتبطة بكل file `.o` أثناء مرحلة المعالجة الأولية للترجمة (المرحلة الأولى). ثم تُضمَّن files التبعية هذه في file Makefile (`include`). وتوجد تبعية ضمنية لـ files `.d` على files `.c`، فإذا عُدّل file `.c` أُعيد توليد ملفي `.o` و`.d` الخاصين به. كما تُستخدم الراية `-MP` عادةً مع الراية `-MD`، وهي تكبح الأخطاء إذا أُعيدت تسمية files الترويسة.

وإليك file Makefile الناتج، وهو file makefile عام جيد لنسخه وتعديله لاستخدامك الخاص:

```python
# Example Makefile to copy and edit for your own use
#   make: build .d, .o, and executable target
#   make clean: remove built files

# define compiler
CC = gcc

# define compiler flags
CFLAGS = -Wall -g

# define include paths:
#  define any non-default paths to header files (.h) used by this program
#  (default location, /usr/include/, is searched by gcc last)
INCLUDES =  -I../includes -I.

# define preprocessor flags
# -MD and -MP flags create dependency files (.d) for all SRCS
CPPFLAGS = -MD -MP $(INCLUDES)

# library paths
#  define any non-default paths to where libraries used by the program may be
#  (default location, /usr/lib/, is searched by gcc last)
LFLAGS = -L../lib -L/home/newhall/lib

# define libraries to link into executable
#    -lm: std math library in /usr/lib (named libm.so or libm.a)
#    -lmylib: is a library not in standard location, so -L paths
#             are used to find it (named libmylib.so or libmylib.a)
LIBS = -lm -lmylib

# set of source files
#  (\ is the line continuation character)
SRCS =  emitter.c init.c lexer.c  symbol.c parser.c ast.c  \
        error.c symbol_table.c codegen.c emitcode.c main.c

# set of object files
#  obtained from SRCS using suffix replacement rule
OBJS = $(SRCS:.c=.o)

# executable file name
TARGET = mycc

# .PHONY tells make that these targets are not file names but
#   the target labels for a set of commands to run when `make [target label]`
#   is invoked (e.g., `make clean` executes a `rm` command)
#
.PHONY: clean

# the rest of this is generic and should not need to be edited:
all:    $(TARGET)

$(TARGET):  $(OBJS)
	$(CC) $(CPPFLAGS) $(CFLAGS) $(INCLUDES) -o $(TARGET) $(OBJS) $(LFLAGS) $(LIBS)

# just use make's built-in rule (.c.o:) to build .o from .c files!

clean:
        $(RM) *.o *~ $(TARGET) *.d

# include the dependency files here
#   this uses a suffix replacement within a macro $(name:string1=string2):
#     (for each word in 'name' replace 'string1' with 'string2')
#     here we replace the suffix .c with .d for every name in SRCS
#
#   the '-' before 'include' suppresses error messages when a .d file
#     doesn't already exist
-include $(SRCS:%.c=%.d)
```

ويعرّف الـ variable **`INCLUDES`** الـ paths المراد البحث فيها للعثور على files `.h` اللازمة لترجمة files `.c` إلى `.o` لأي `.h`. ولا حاجة إلى تحديد الـ path إلا إذا لم تكن files `.h` في دليل العمل الحالي أو في مواقع يفحصها `gcc` افتراضيًا.

وأثناء مرحلة الربط من الترجمة، يربط المترجم مكتبة الرياضيات `-lm` ومكتبة محلية `-lmylib` يعرّفها الـ variable **`LIBS`** ويجدها وفق تعريفات path المكتبات في الـ variable **`LFLAGS`** التي تحدّد الـ paths المراد البحث فيها. ولا حاجة إلى تحديد الـ path إلا في الحالات التي لا يكون فيها file المكتبة في مواقع يبحث فيها `gcc` تلقائيًا بشكل افتراضي.

وتشغيل `make` باستخدام file makefile هذا سيولّد أولًا files `.d` لكل file `.c` لأننا نعرّف `CPPFLAGS` لتضمّن **`-MD`**، أي توليد files تبعية make. وإذا شغّلت `ls` فسترى files `.d` هذه:

```bash
$ make
$ ls
Makefile ast.c ast.d ast.o codegen.c codegen.d codegen.o ...
```

وتُضمَّن files التبعية في file Makefile في السطر الأخير:

```
-include $(SRCS:%.c=%d)
```

ويستخدم هذا قاعدة استبدال لاحقة (`SRC:%.c=%d`) لتحديد تضمين كل file `.d`، وتكبح `-` قبل `include` رسائل الخطأ إذا لم يكن file `.d` موجودًا بالفعل. ولمزيد من التفاصيل، انظر [توليد تبعيات makefile تلقائيًا](http://www.microhowto.info/howto/automatically_generate_makefile_dependencies.html) من microHOWTO.

ويستخدم file Makefile هذا أيضًا قاعدة make المدمجة لبناء files `.o` من files `.c`:

```
.c.o:
    $(CC) $(CPPFLAGS) $(CFLAGS) $(INCLUDES) -c $<  -o $@
```

ولأننا ضبطنا `CPPFLAGS` لتشمل `INCLUDES` وكذلك خيارات الـ commands اللازمة لإنشاء files التبعية `.d`، يمكننا استخدام القاعدة المدمجة.

ولو لم نضف `INCLUDES` إلى `CPPFLAGS`، لأمكننا تجاوز القاعدة المدمجة في file Makefile بقاعدتنا الخاصة (وأحيانًا يلزم تجاوز أمر مدمج كهذا، لكن هذا ليس مثالًا على ذلك):

```
...
INCLUDES = -I../includes/ -I.
CPPFLAGS = -MD -MP
...
# override built-in command with our version:
.c.o:
        $(CC) $(CPPFLAGS) $(CFLAGS) $(INCLUDES) -c $<  -o $@
```

### 17.5.11. Advanced: Makefile Generators (17.5.11. متقدم: مولّدات Makefile) {#_advanced_makefile_generators}

بالنسبة للـ programs الضخمة جدًا، وخصوصًا للبرمجيات التي قد تُثبَّت على أنظمة مختلفة، فإن استخدام program يولّد file Makefile لنظام معيّن يجعل إدارة أهداف البناء المختلفة أسهل بكثير. ويُعدّ GNU Automake (جزء من مكتبة GNU Autotools) وCMake مثالين على programs توليد Makefiles. وكلاهما يأخذ مواصفات المستخدم في file تهيئة للعثور على المكتبات وإنشاء التبعيات على أنظمة محدّدة، ويولّد Makefiles تلقائيًا لذلك النظام. ولا نناقش أيًّا منهما هنا، لكن قسم المراجع لدينا يحتوي روابط لمزيد من المعلومات عن كليهما.

### 17.5.12. References (17.5.12. المراجع) {#_references}

وفيما يلي بعض المراجع لاستخدام make وكتابة Makefiles:

- [دليل GNU Make](https://www.gnu.org/software/make/manual/) من gnu.org.
- [توليد تبعيات makefile تلقائيًا](http://www.microhowto.info/howto/automatically_generate_makefile_dependencies.html) من microHOWTO
- [فهم لواحق Makefile واستخدامها](https://earthly.dev/blog/make-flags/) بقلم Aniket Bhattacharyea

- [GNU Automake](https://www.gnu.org/software/automake/) من gnu.org.
- [CMake](https://cmake.org/) من cmake.org.

من المهام الشائعة البحث عن files محدّدة أو عن محتوى محدّد داخل files. والـ command `find` مفيد للعثور على file أو دليل يحمل اسمه نمطًا معيّنًا، بينما الـ command `grep` مفيد للبحث عن نمط معيّن داخل file أو مجموعة files.

### 17.6.1. The find Command (17.6.1. الأمر find) {#_the_find_command}

ينفّذ الـ command `find` بحثًا تعاوديًا في file system (من نقطة بداية معيّنة في بنية الأدلة) للعثور على أي files. وعند تشغيله بخيار command line `-name `، يبحث `find` عن جميع الـ files (والأدلة) التي يطابق اسمها نمط البحث المعطى. ونمط البحث تعبير نمطي (regular expression) يشمل محارف حرفية ومحارف خاصة أو أنماطًا فرعية تحدّد أنماطًا عامة. ومن المحارف الخاصة الشائعة في التعبيرات النمطية `*`. وتعني "طابق مع صفر أو أكثر من أي محرف". لذا في نمط البحث `"hello*"`، تطابق `hello1` و`hellothere` و`hello_123_XYZ` النمط جميعًا. وفيما يلي بعض الأمثلة على الـ command `find` للعثور على الـ files:

```bash
$ find ./ -name dog.c    # from current directory (./) find all files named dog.c
$ find ./ -name "*.c"    # from ./ find all files that end with .c
$ find ./ -name "temp*"  # from ./ find all files that that start with temp
```

وتوجد خيارات command line أخرى كثيرة للأمر `find` تتيح للمستخدمين ضبط سلوك بحثه بطرق مختلفة. انظر صفحة دليله لمزيد من المعلومات.

### 17.6.2. The grep Command (17.6.2. الأمر grep) {#_the_grep_command}

يعثر الـ command `grep` على أنماط داخل file أو داخل مجموعة files. ويمكنه ترشيح الـ data من مصدر إلى هدف بناءً على مطابقة الأنماط. ويأخذ الـ command `grep` وسيطي command line، هما تعبير نمطي لنمط البحث، وملف (أو مجموعة ملفات) للبحث فيه عن الأنماط المطابقة. ويُخرج كل سطر في الـ file (أو مجموعة الملفات) فيه ظهور مطابق للنمط. ومثل `find`، يملك `grep` أيضًا خيارات command line كثيرة لتخصيص بحثه. وفيما يلي بعض الأمثلة على الـ command `grep` للعثور على أنماط في file (أو ملفات). ومن الـ files المستخدمة في هذه الأمثلة file `temp` الذي محتواه التالي:

```
hello
Hello
hiHelo
hello there
hello There
Meow
Mellow
```

للبحث عن جميع ظهورات `"hello"` في file `temp`:

```bash
$ grep hello temp
hello
hello there
hello There
```

للبحث عن ظهورات `"hello there"` في file `temp`. في هذا المثال، بما أن نمط البحث يحتوي محارف مسافة، يجب أن يكون النمط داخل علامتي اقتباس مزدوجتين.

```bash
$ grep "hello there" temp
hello there
```

لتضمين أرقام أسطر الـ file مع المطابقات (خيار سطر الأوامر `-n`) وتجاهل حالة الأحرف في النمط (خيار سطر الأوامر `-i`):

```bash
$ grep -n -i "hello there" temp
4:hello there
5:hello There
```

للبحث عن جميع الأنماط التي فيها أي محرف أبجدي كبير (`[A-Z]`) متبوعًا بـ`el`:

```bash
$ grep "[A-Z]el" temp
Hello
hiHelo
Mellow
```

للبحث عن جميع الكلمات التي تبدأ بـ(`\b` يطابق حدّ كلمة) أي محرف أبجدي كبير (`[A-Z]`) متبوعًا بـ`el`:

```bash
$ grep "\b[A-Z]el" temp
Hello
Mellow
```

للبحث عن جميع الأنماط التي فيها أي محرف أبجدي كبير (`[A-Z]`) متبوعًا بصفر أو أكثر (`*`) من محارف `e`:

```bash
$  grep "[A-Z]e*" temp
Hello
hiHelo
hello There
Meow
Mellow
```

لاحظ أن `hello There` مطابقة لأنها تحتوي محرفًا كبيرًا هو `T` متبوعًا بصفر من محارف `e`.

للبحث عن جميع الأنماط التي فيها أي محرف أبجدي كبير (`[A-Z]`) متبوعًا بـ`el` متبوعًا بصفر أو أكثر (`*`) من محارف `l` الإضافية متبوعًا بـ`o`:

```bash
$  grep "[A-Z]ell*o" temp
Hello
hiHelo
Mellow
```

للبحث عن `main` في جميع الـ files المنتهية بـ`.c`:

```bash
$ grep main *.c
function.c:int main(void) {
hello.c:int main(void) {
string.c:int main(void) {
structfunc.c:int main(void) {
types_scanf.c:int main(void) {
```

للبحث عن `main` في جميع الـ files المنتهية بـ`.c`، مع سرد اسم الـ file (`-H`) ورقم السطر (`-n`) لجميع المطابقات:

```bash
$ grep -H -n main *.c
function.c:21:int main(void) {
hello.c:13:int main(void) {
string.c:11:int main(void) {
structfunc.c:17:int main(void) {
types_scanf.c:13:int main(void) {
```

للبحث تعاوديًا (`-r`) عن hello في جميع الـ files بدءًا من الدليل الفرعي `CS31`:

```bash
$ grep -r hello  ~/cs31
```

وتوجد خيارات command line كثيرة لـ`grep` لضبط بحثه بطرق مختلفة.

### 17.6.3. References (17.6.3. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحات الدليل لهذه الـ commands (مثل `man grep`)
- [معلومات مستخدم grep](https://www.gnu.org/savannah-checkouts/gnu/grep/manual/grep.html) من gnu.org
- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org
- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.

يخضع كل file (ودليل) في Unix لمجموعة من الصلاحيات تحدّد حقوق الوصول إليه. والصلاحيات المرتبطة بملف هي:

- `r`: صلاحية القراءة من الـ file أو الدليل
- `w`: صلاحية الكتابة في الـ file أو الدليل
- `x`: صلاحية التنفيذ للملف أو الدليل (وبالنسبة للدليل، يعني ذلك أنه يمكنك الانتقال إليه بـ`cd`، وبالنسبة للملف يعني أنه يمكنك تنفيذه على command line (مثل `./filename`). ويضبط المترجم تلقائيًا الـ file التنفيذي الهدف بصلاحية `x` للمالك.

كما تحدّد صلاحيات كل file ثلاث مجموعات من المستخدمين: مستخدم/مالك الـ file (`u`)؛ والمستخدمون في المجموعة نفسها التي ينتمي إليها الـ file (`g`)؛ والآخرون (`o`) أو كل من عداهم. وبتغيير صلاحيات الـ file، يمكنك حماية الـ files أو مشاركتها بطرق مختلفة مع هذه المجموعات المختلفة من المستخدمين. فمثلًا، يمكن ضبط صلاحيات الـ file لتمنح المالك صلاحيتي القراءة والكتابة، والمستخدمين في مجموعة الـ file صلاحية القراءة، وكل من عداهم لا صلاحية قراءة ولا كتابة.

ولسرد file permissions مع الـ files والـ directories، استخدم خيار command line `-l` مع `ls`:

```sh
$ls -l
drwx------ 3 sam users 4096 Mar 26 12:49 classes/
drwx------ 2 sam users 4096 Mar 26 12:54 letters/
-rw-r----- 1 sam pals    78 Mar 26 12:51 notes
drwx------ 2 sam users 4096 Mar 26 12:48 projects/
```

وتكون مخرجات `ls -l` بالصيغة التالية (مع عرض سرد `notes` كمثال):

```
type   permissions  links  owner  group  size  modification date   name
       u   g   o
 -    rw- r-- ---    1     sam    pals   78    Mar 26 12:51       notes
 d    rwx --- ---    3     sam    users 4096   Mar 26 12:49       classes/
```

يكون `type` مساويًا `d` للـ directories و`-` للـ files العادية. وتأتي قوائم صلاحيات الـ file في ثلاث مجموعات من `rwx` تحدّد صلاحيات مستخدم/مالك الـ file (`u`) والمجموعة (`g`) والآخرين (`o`). فمثلًا، تعني `-rw-r-----` المرتبطة بملف `notes` أن مالك الـ file `sam` يملك صلاحيتي القراءة والكتابة على الـ file (`rw-`)، وأن مجموعة الـ file `pals` تملك صلاحية القراءة فقط (`r--`)، وأن الآخرين لا يملكون أي صلاحيات للوصول إلى الـ file (`---`). وتُظهر الحقول الأخرى في السرد اسم مستخدم مالك الـ file (`sam`)، واسم مجموعة الـ file (`pals`)، وحجم الـ file بالبايتات (`78`)، وآخر وقت عُدّل فيه الـ file (`Mar 26 12:51`)، واسم الـ file (`notes`). كما يُسرد عدد الروابط الصلبة إلى الـ file (`1`)، وهو عدد الأسماء في بنية الـ directories التي تشير إلى هذا الـ file نفسه.

وسرد `classes` هو `drwx------`، ما يعني أن `classes` دليل، وأن مالك الـ file `sam` يملك صلاحيات القراءة والكتابة والتنفيذ (`rwx`)، وأن مجموعة الدليل (`users`) والآخرين لا يملكون أي صلاحيات وصول (`---`). وبعبارة أخرى، هذا دليل خاص بالمستخدم `sam`؛ فلا يمكن لأي أحد آخر الوصول إليه. ونلاحظ أن الدليل يجب أن تكون صلاحية التنفيذ (`x`) مضبوطة فيه للانتقال إليه بـ `cd`. وللـ directories أحجام روابط أكبر من `1` لأن اسم الدليل (مثل `classes`) والاسم `./` داخل الدليل (والاسم `../` في أي من أدلته الفرعية) يشيران إلى الدليل نفسه. ولأن `classes` فيه دليل فرعي واحد هو `CS31`، فإن قيمة رابطه `3`.

### 17.7.1. chmod (17.7.1. الأمر chmod) {#_chmod}

يغيّر الـ command `chmod` صلاحيات file أو دليل. ويأخذ وسائط command line تحدّد كيفية تغيير الصلاحيات لمجموعات المستخدمين الثلاث المرتبطة بكل file: المستخدم/المالك، والمجموعة، والآخرون.

وإحدى طرق تشغيل `chmod` إعطاء رقم من ثلاثة أرقام كوسيط command line يرمّز كيفية ضبط الصلاحيات. ويحدّد الرقم الأول صلاحيات مستخدم/مالك الـ file، ويحدّد الرقم الثاني صلاحيات مجموعة الـ file، والثالث جميع المستخدمين الآخرين. فمثلًا، يجعل `chmod 700 letters` الدليل `letters` خاصًا؛ فـ`7` تضبط صلاحيات المستخدم على `rwx`، و`0` تضبط الصلاحيات على `---` للمجموعة والآخرين.

ولفهم معنى الأرقام، تأمّل كل رقم ممثّلًا كعدد ثنائي من ثلاث بتات، حيث تعني `1` منح الصلاحية وتعني `0` عدم منحها للمجموعة `rwx`. ويعرض [الجدول 1](#TabPermEncodings) بعض الأمثلة. <span class="content-anchor" id="TabPermEncodings"></span>

| الرقم | الثنائي | الصلاحية |
| --- | --- | --- |
| `7` | `111` | ضبط صلاحيات rwx |
| `5` | `101` | ضبط صلاحيات r وx فقط |
| `4` | `100` | ضبط صلاحية r فقط |
| `6` | `110` | ضبط صلاحيات rw فقط |
| `0` | `000` | إلغاء جميع الصلاحيات…لا وصول |

فمثلًا، إذا أراد `sam` منح صلاحية القراءة لملف `notes` لجميع المستخدمين الآخرين ومنح نفسه صلاحيتي القراءة والكتابة، فسيشغّل الـ command التالي:

```sh
$ chmod 644 notes
$ ls -l
drwx------ 3 sam users  4096 Mar 26 12:49 classes/
drwx------ 2 sam users  4096 Mar 26 12:54 letters/
-rw-r--r-- 1 sam pals     78 Mar 26 12:51 notes
drwx------ 2 sam users  4096 Mar 26 12:48 projects/
```

تضبط `644` صلاحيات `notes` على `-rw-r—​r--`: فـ`6` تمنح مالك الـ file وصول `rw-`؛ و`4` تمنح مجموعة الـ file وصول `r--`؛ و`4` تمنح الآخرين وصول `r--`.

ويمكن للأمر `chmod` أيضًا استخدام صيغة الضبط `[u,g,o][+,-][permissions]`. فمثلًا، إذا أراد `sam` منح مجموعة `users` صلاحية الكتابة على دليل `projects`، يمكنه تحديد هذه الصلاحية بـ`g+w` (إضافة صلاحية الكتابة للمجموعة)، وإذا أراد إزالة صلاحية القراءة من `notes` عن الآخرين، يمكنه تحديد `o-r` (إزالة صلاحية القراءة من الجميع):

```sh
$ chmod g+w projects
$ chmod o-r notes
$ ls -l
drwx------ 3 sam users 4096 Mar 26 12:49 classes/
drwx------ 2 sam users 4096 Mar 26 12:54 letters/
-rw-r----- 1 sam pals    78 Mar 26 12:51 notes
drwx-w---- 2 sam users  4096 Mar 26 12:48 projects/
```

وعندما يدرك أن منح مجموعة `users` صلاحية الكتابة على دليل `projects` كان فكرة سيئة، يمكنه إزالتها باستخدام `g-w`:

```sh
$ chmod g-w projects
$ ls -l projects
drwx------ 2 sam users  4096 Mar 26 12:48 projects/
```

وللأمر `chmod` خيارات command line أخرى، منها راية تعاودية لتغيير الصلاحيات تعاوديًا على محتويات دليل فرعي كامل. انظر صفحة الدليل لمزيد من التفاصيل.

كما يدعم Linux **access control lists, ACLs (قوائم التحكم في الوصول)**، التي تتيح ربط مجموعة أغنى بكثير من الصلاحيات بالـ files والـ directories. وتحتوي صفحة دليل `getfacl` و`setfacl` على معلومات عن قوائم ACL، لكن تفاصيلها تتجاوز نطاق تغطيتنا.

### 17.7.2. chgrp (17.7.2. الأمر chgrp) {#_chgrp}

يمكن استخدام الـ command `chgrp` لتغيير المجموعة المرتبطة بملف أو دليل. وغالبًا ما تحتاج مجموعات Unix إلى إنشاء من مدير نظام يملك صلاحية الجذر على النظام (فمستخدم الجذر هو حساب المستخدم الفائق في Unix الذي يملك حقوق وصول إلى نظام الملفات لا يملكها المستخدم العادي).

وإذا كان المستخدم `sam` جزءًا من مجموعة اسمها `proj3` مع مستخدمين آخرين، فيمكن لـ`sam` تغيير المجموعة وضبط الصلاحيات على دليلهم `projects` لمنح هذه المجموعة فقط حقوقًا مرتفعة على الدليل. فمثلًا:

```sh
$ chgrp proj3 projects  # change the projects directory's group to proj3
$ ls -l
drwx------ 3 sam users  4096 Mar 26 12:49 classes/
drwx------ 2 sam users  4096 Mar 26 12:54 letters/
-rw-r----- 1 sam pals     78 Mar 26 12:51 notes
drwx------ 2 sam proj3 4096 Mar 26 12:48 projects/

$ chmod 750 projects    # give proj3 group members r and x access to directory
$ ls -l
drwx------ 3 sam users  4096 Mar 26 12:49 classes/
drwx------ 2 sam users  4096 Mar 26 12:54 letters/
-rw-r----- 1 sam pals     78 Mar 26 12:51 notes
drwxr-x--- 2 sam proj3 4096 Mar 26 12:48 projects/
```

وبالمثل، يغيّر الـ command `chown` مالك file، لكنك تحتاج إلى صلاحيات الجذر لتشغيله.

**ملاحظة — ضبط مجموعة الـ file والصلاحيات الافتراضية**

> لكل مستخدم صلاحيات افتراضية ومجموعة افتراضية ستُرتبط تلقائيًا بجميع الـ files والـ directories الجديدة التي ينشئها المستخدم. ويمكن تعديل كلٍّ منهما في file تهيئة الـ shell لديك (مثل `.bashrc`). انظر [القسم 17.14](https://diveintosystems.org/book/Appendix2/dotfiles.html#DotFiles) لمزيد من المعلومات عن dot files.
>
> مجموعتك الافتراضية محدّدة في variable بيئة الـ shell المسمّى `GROUP`. ويمكنك سرد قيمته باستخدام `echo $GROUP`:
>
> ```sh
> $ echo $GROUP
> GROUP=users
> ```
>
> وصلاحيات ملفك الافتراضية تُهيَّأ من إعداد `umask` في file `.bashrc` لديك. ويمكنك سرد قيمته باستخدام `umask`:
>
> ```sh
> $ umask
> 77
> ```
>
> و`umask` بقيمة `77` (أو `077`) تجعل جميع ملفاتي وأدلتي خاصة (فهي تضبط صلاحيات المجموعة والآخرين على 00 أو `------`). ويمكنك اعتبار ترميز umask شبيهًا نوعًا ما بعكس ترميز chmod (فمثلًا `7` تزيل جميع الصلاحيات (`rwx`) في `umask` لكنها تمنحها كلها في chmod).

### 17.7.3. References (17.7.3. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحات الدليل لهذه الـ commands (مثل `man chmod`)
- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org
- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.

تُستخدم أداة `tar` (أرشيف الشريط) لحزم مجموعة files في file واحد (**ملف أرشيف** أو **ملف tar**). ويُستخدم الـ command `tar` أيضًا لاستخراج الـ files من file tar. ويحتوي file الأرشيف (أو ملف tar) على جميع data الـ files التي يتكوّن منها file tar بالإضافة إلى data وصفية إضافية تصف محتوياته. والـ data الوصفية ضرورية لـ`tar` لاستخراج الـ file أو الـ files الفردية من file tar.

وغالبًا ما تُستخدم files tar لتوزيع مجموعة files أو نقل مجموعة files من جهاز إلى آخر. وقد تُستخدم أيضًا لتخزين نسخ احتياطية من مجموعات files (أرشيفات الملفات). فمثلًا، إذا أراد مستخدم نقل مجموعة files من نظام إلى آخر، فسيشغّل أولًا `tar` بخيار command line `-c` لإنشاء file tar واحد يحتوي جميع الـ files، ثم ينسخ file tar الناتج بـ`scp` إلى الجهاز البعيد. وعلى الجهاز البعيد سيشغّل بعد ذلك `tar` بالخيار `-x` لاستخراج الـ files من file tar.

وللأمر `tar` خيارات command line كثيرة لضبط سلوكه بطرق مختلفة. ويسرد [الجدول 1](#TabTarCmdline) بعض الأمثلة. <span class="content-anchor" id="TabTarCmdline"></span>

| الخيار | الوصف |
| --- | --- |
| `-c` | إنشاء file tar من مجموعة files |
| `-x` | استخراج file tar (فكّ الأرشيف) |
| `-t` | سرد محتويات file tar |
| `-v` | النمط المطوّل، يطبع معلومات أثناء تشغيل الـ command |
| `-f ` | يحدّد اسم file tar |

ولإنشاء file tar تحتاج إلى استخدام `-c`، وتحديد اسم file output tar بالخيار `-f`، ثم إعطاء قائمة الـ files (والأدلة) المراد تضمينها في file tar (وستُضمَّن محتويات الدليل كاملة).

وهذا مثال على كيفية إنشاء file tar من ثلاثة files عادية (`main.c` و`process.c` و`Makefile`) ومحتويات دليل (`inputfiles/`):

```bash
$ tar -c -v -f mytarfile.tar  main.c process.c Makefile intputfiles/
```

و`-v` هو خيار command line المطوّل. وهو يسرد بعض المعلومات عن الـ files التي يجري أرشفتها أثناء تنفيذ tar.

ويمكن أيضًا تحديد خيارات command line `tar` بصياغة بديلة أكثر إحكامًا (وهي تُستخدم غالبًا في أمثلة `tar` التي تراها):

```bash
$ tar -cvf mytarfile.tar  main.c process.c Makefile intputfiles/

$ tar cvf mytarfile.tar  main.c process.c Makefile intputfiles/
```

وبدلًا من ذلك، يمكنك إنشاء دليل ونسخ الـ files التي تريد أرشفتها إليه، وتوليد file tar من ذلك الدليل. فمثلًا:

```bash
$ mkdir mytardir
$ cp *.c mytardir/.
$ cp -r inputfiles mytardir/.
$ tar cvf mytarfile.tar mytardir
```

ولسرد الـ files في file tar، استخدم خيار command line `-t`:

```bash
$ tar -tvf mytarfile.tar
```

ولاستخراج الـ files من file tar، استخدم خيار command line `-x`:

```bash
$ tar xvf mytarfile.tar
```

### 17.8.1. file compression (17.8.1. ضغط الملفات) {#_file_compression}

كثيرًا ما يُستخدم ضغط الـ files مع `tar` لتقليل حجم file tar. وهذا مفيد لتقليل مساحة التخزين المطلوبة لملف tar، وكذلك لتقليل كمية الـ data المرسلة عبر الشبكة عند نسخ file tar إلى جهاز بعيد باستخدام `scp`. ويُستخدم `gzip` و`gunzip` لضغط file وفكّ ضغطه بضغط gzip، ويُستخدم `bzip2` و`bunzip2` لضغط file وفكّ ضغطه بضغط bzip. وفيما يلي بعض الاستدعاءات النموذجية:

```bash
$ ls -l
-rw-r--r-- 1 sarita users 40840 Apr 12 16:55 file

$ gzip file        # compress using gzip
$ ls -l
-rw-r--r-- 1 sarita users 13258 Apr 12 16:55 file.gz

$ gunzip file.gz   # uncompress a gziped file
$ ls -l
-rw-r--r-- 1 sarita users 40840 Apr 12 16:55 file

$ bzip2 file        # compress using bzip2
$ ls -l
-rw-r--r-- 1 sarita users 12568 Apr 12 16:55 file.bz2

$ bunzip2 file.bz2   # uncompress a bzip2ed file
$ ls -l
-rw-r--r-- 1 sarita users 40840 Apr 12 16:55 file
```

#### tar and file compression (tar وضغط الـ files) {#_tar_and_file_compression}

غالبًا ما يُستخدم ضغط الـ files على files tar. ويمكن للمستخدم تشغيل أدوات ضغط الـ files على file tar بعد أن ينشئه `tar`، وتشغيل أدوات فكّ الضغط على file tar قبل تشغيل `tar` لاستخراج الـ files منه. غير أنه بما أن ضغط الـ files يُستخدم كثيرًا مع files tar، فإن لـ`tar` خيارات command line لإنشاء files tar مضغوطة (واستخراج الملفات من ملفات tar مضغوطة) باستخدام خوارزميات ضغط مختلفة (فمثلًا `-j` يستخدم `bzip2`، و`-z` يستخدم gzip).

وفيما يلي بعض الأمثلة على ضغط file tar في خطوة واحدة باستخدام الخيار `-z` لـgzip أو الخيار `-j` لـbzip مع `tar`:

```bash
# use -z option to compress tar file using gzip:
$ tar -czvf myproj.tar.gz myproj/
$ ls
  myproj/ myproj.tar.gz

# or use -j option to compress tar file using bzip2:
$ tar -cjvf myproj.tar.bz2 myproj/
$ ls
  myproj/ myproj.tar.bz2
```

وبدلًا من ذلك، إليك مثال على فصل إنشاء file tar وضغطه إلى خطوتين (إنشاء file tar، ثم الضغط باستخدام `gzip` (أو `bzip2`):

```bash
$ tar cvf myproj.tar myproj/   # create a tar file from myproj
$ ls
  myproj/ myproj.tar

$ gzip myproj.tar     # gzip the tar file
$ ls
  myproj/ myproj.tar.gz

# OR could use bzip
$ bzip2 myproj.tar     # bzip the tar file
$ ls
  myproj/ myproj.tar.bz2
```

ويمكنك أيضًا استخدام الطريقة أحادية الخطوة أو ثنائية الخطوة لاستخراج الـ files من file tar مضغوط. فمثلًا، هذه هي طريقة الخطوة الواحدة (`-z` تحدّد فكّ ضغط الملف أولًا باستخدام gzip):

```bash
$ tar -xzvf myproj.tar.gz
$ ls
  myproj/ myproj.tar.gz
```

وبدلًا من ذلك، هذه هي الطريقة ثنائية الخطوة لاستخراج الـ files من file tar مضغوط (فكّ الضغط أولًا بـgunzip أو bunzip2، ثم فكّ الأرشيف):

```bash
$ ls
  myproj.tar.gz
$ gunzip myproj.tar.gz
$ ls
  myproj.tar
$ tar -xvf myproj.tar
$ ls
  myproj/ myproj.tar

# or using bunzip2 for bzip'ed file
$ ls
  myproj.tar.bz2
$ bunzip myproj.tar.bz2
$ ls
  myproj.tar
$ tar -xvf myproj.tar
$ ls
  myproj/ myproj.tar
```

### 17.8.2. putting it all together (17.8.2. جمع كل ذلك معًا) {#_putting_it_all_together}

وفيما يلي مثال على استخدام `tar` لنقل محتويات دليل من جهاز (`laptop`) إلى جهاز بعيد (`ada.cs.college.edu`). ويستخدم الـ command `scp` لنسخ الـ file عن بُعد بين الجهازين (انظر [القسم 17.3](https://diveintosystems.org/book/Appendix2/ssh_scp.html#_remote_access) لمزيد من المعلومات عن `scp`).

أولًا، ينشئ المستخدم file tar المضغوط على `laptop` (ملاحظة: نعرض الطريقة ثنائية الخطوة لإنشاء ملف tar وضغطه لنُظهر سرد الملفات في ملف tar، لكن يمكن أيضًا إنشاء ملف tar المضغوط في خطوة واحدة باستخدام خيارات سطر الأوامر `-cjvf`):

```python
laptop$  ls myproj/
  Makefile input1.txt input2.txt main.c mux.c mux.h

laptop$  tar -cvf myproj.tar myproj/   # create a tar file from myproj
laptop$  ls
  myproj/ myproj.tar

laptop$  tar -tf myproj.tar            # list tar file contents
   myproj/
   myproj/Makefile
   myproj/input1.txt
   myproj/input2.txt
   myproj/main.c
   myproj/mux.c
   myproj/mux.h

laptop$ gzip myproj.tar              # compress the file
```

ثم ينسخون file tar الواحد إلى الجهاز البعيد بـscp:

```
laptop$ scp myproj.tar sam@ada.cs.college.edu:.   # scp single tar file
  sam@ada.cs.college.edu's password:
```

ثم يمكن للمستخدم الدخول إلى الجهاز البعيد بـ`ssh`، وفكّ أرشيف file `myproj.tar` لاستخراج الـ files:

```
laptop$ ssh sam@ada.cs.college.edu
  sam@ada.cs.college.edu's password:

ada$ ls
 classes/ letters/  myproj.tar projects/

ada$ tar -xjvf myproj.tar          # extract contents of tar file

ada$ ls
 classes/ letters/  myproj/  myproj.tar projects/
```

وإذا أراد المستخدم فكّ أرشيف الدليل في مكان غير دليله الرئيسي، فيمكنه استخدام `mv` لنقل الدليل إلى حيث يريد (أو كان يمكنه أيضًا نقل ملف tar إلى حيث يريده قبل فكّ أرشيفه). فمثلًا، لنقله كدليل فرعي تحت دليل `project`:

```
ada$ ls
   classes/ letters/  myproj/  myproj.tar projects/
ada$ mv myproj project/.
ada$ ls
   classes/ letters/  myproj.tar projects/
ada$ cd project
ada$ ls
   myproj/
```

وغالبًا ما يزيل المستخدم file `.tar` بعد فكّ أرشيف file tar:

```
rm myproj.tar
ls
```

### 17.8.3. References (17.8.3. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحات الدليل لهذه الـ commands (مثل `man tar` و`man gunzip`)
- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org
- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.

عندما تشغّل برنامجًا أو أمرًا عند مطالبة الـ shell، تنشئ الـ shell عادةً process جديدة ستشغّل الـ program أو الـ command (والعملية هي تجريد نظام التشغيل لبرنامج قيد التنفيذ). وهناك بعض **commands الـ shell المدمجة** التي تنفّذها process الـ shell نفسها (مثل `cd`)، لكن معظمها يعمل كـ processes منفصلة. انظر [الفصل 13: نظام التشغيل](https://diveintosystems.org/book/C13-OS/index.html#_the_operating_system) لمزيد من المعلومات عن الـ processes.

وتدعم shell Unix ميزات **التحكم في الـ processes**، وهي طرق لتحديد كيفية تشغيل الـ shell لـ program، وطرق للتفاعل مع الـ process أثناء تشغيلها.

### 17.9.1. Running in the foreground and background (17.9.1. التشغيل في المقدمة والخلفية) {#_running_in_the_foreground_and_background}

عند تشغيل program عند مطالبة الـ shell، فإنه **يعمل في المقدمة** افتراضيًا، أي أن الـ program يعمل حتى الاكتمال قبل أن يعمل program الـ shell مرة أخرى ويطبع المطالبة التالية. غير أنه يمكن أيضًا **تشغيل الـ programs في الخلفية**، أي أن الـ shell تبدأ تشغيل الـ program لكنها لا تنتظر اكتماله قبل طباعة المطالبة التالية؛ وهذا يتيح للمستخدم إدخال command آخر بينما لا يزال الـ program قيد التشغيل. ولإخبار الـ shell بتشغيل program في الخلفية، يضيف المستخدم `&` في نهاية سطر الـ command. فمثلًا، هكذا تخبر الـ shell بتشغيل program `a.out` في الخلفية:

```bash
$ ./a.out &
$
```

ويمكن استخدام الـ command `ps` لسرد جميع الـ programs العاملة في الـ shell. فمثلًا، هنا نبدأ تشغيل برنامجي `a.out` في الخلفية، ثم نكتب `ps`:

```bash
$ ./a.out &
$ ./a.out &
$ ps
    PID TTY          TIME CMD
 2729   pts/72    0:03.91 bash
 3582   pts/72    0:00.00 ./a.out
 3583   pts/72    0:00.00 ./a.out
 3584   pts/72    0:00.00 ps
```

في مخرجات المثال، يمكنك رؤية عمليتي `a.out` تعملان بالإضافة إلى process shell Bash وprocess `ps`. ويُسرد مع كل process **process id (معرّف العملية)**، وهو معرّف فريد يحتفظ به نظام التشغيل لكل process (أي أن معرّف عملية `bash` هو `2729`، ومعرّفا العمليتين المشغّلتين لبرنامج `a.out` هما `3582` و`3583`).

ويمكن نقل process تعمل في الخلفية إلى المقدمة باستخدام الـ command `fg`:

```bash
$ ./a.out &     # run a.out in the background
$ ps
    PID TTY          TIME CMD
 2729   pts/72    0:03.91 bash
 3584   pts/72    0:00.00 ./a.out

$ fg           # move a.out to the foreground (the shell waits for it to exit)

$ ps           # run ps at the shell prompt (a.out has exited)
    PID TTY          TIME CMD
 2729   pts/72    0:03.91 bash
```

وبكتابة `CTRL-Z` يمكن مقاطعة process تعمل في المقدمة وتعليقها، أي إيقاف تنفيذها مؤقتًا (فهي لا تعمل). ويؤدي ذلك إلى أن تعمل الـ shell مرة أخرى وتطبع مطالبة الـ shell. وإذا كتب المستخدم `bg`، تواصل الـ process المعلّقة العمل، لكنها تعمل الآن في الخلفية. وإذا كتب المستخدم `fg`، تواصل الـ process المعلّقة العمل في المقدمة مرة أخرى. وفيما يلي بعض الأمثلة:

```bash
$ ./a.out     # run a.out in the foreground
              # type CTRL-Z to suspend a.out
[1]  Stopped                 ./a.out

$ ps
    PID TTY          TIME CMD
 2729   pts/72    0:03.91 bash
 3588   pts/72    0:00.00 ./a.out

$ bg         # unsuspend a.out and run in background

$ ps
    PID TTY          TIME CMD
 2729   pts/72    0:03.91 bash
 3588   pts/72    0:00.00 ./a.out

$ fg        # run backgrounded process in the foreground
```

### 17.9.2. Killing a running processes (17.9.2. إنهاء العمليات قيد التشغيل) {#_killing_a_running_processes}

يُستخدم الأمران `kill` و`pkill` لإرسال إشارة من process الـ shell إلى processes أخرى. والإشارات طريقة يمكن لـ process أن تُخطر بها process أخرى بفعل شيء ما. وتُفعِّل كل إشارة سلوكًا افتراضيًا، والخروج أو التجاهل خياران افتراضيان شائعان (انظر [الفصل 13: نظام التشغيل](https://diveintosystems.org/book/C13-OS/index.html#_the_operating_system) لمزيد من المعلومات عن الإشارات).

ويأخذ الـ command `kill` معرّف الـ process (PID) للـ process المراد إرسال الإشارة إليها، ويأخذ الـ command `pkill` اسم الـ command أو الـ file التنفيذي المراد إرسال الإشارة إليه (`pkill` يرسل الإشارة إلى جميع العمليات العاملة بالاسم المحدّد التي يملكها المستخدم الذي يشغّل `pkill`). ويأخذ كلٌّ من `kill` و`pkill` وسيط command line اختياريًا يحدّد الإشارة المعيّنة المراد إرسالها إلى الـ process. وبدون تحديد الإشارة المعيّنة، يُرسل كلاهما افتراضيًا إشارة إنهاء (`SIGTERM`) إلى الـ process أو الـ processes المحدّدة.

ومن الاستخدامات الشائعة لهذين الأمرين إرسال إشارة إلى process تخبرها بالخروج (ومن هنا جاء اسم `kill` غير المحظوظ). لاحظ أن process تعمل في المقدمة يمكن إنهاؤها أيضًا بكتابة `CTRL-C`، ما يرسل إلى الـ process العاملة في المقدمة إشارة `SIGINT` التي تخبر الـ process افتراضيًا بالخروج.

وهذا مثال على استدعاء `pkill` لإنهاء جميع processes `a.out`:

```bash
$ ps
    PID TTY          TIME CMD
3032597 pts/72   00:00:00 bash
3033074 pts/72   00:00:04 a.out
3033076 pts/72   00:00:03 a.out
3033089 pts/72   00:00:02 a.out
3033105 pts/72   00:00:00 ps

$ pkill a.out
[1]   Terminated              ./a.out
[2]-  Terminated              ./a.out
[3]+  Terminated              ./a.out

$ ps
    PID TTY          TIME CMD
3032597 pts/72   00:00:00 bash
3033128 pts/72   00:00:00 ps
```

وهذا مثال على استدعاء `kill` لإنهاء process `a.out` معيّنة بمعرّفها (العملية الثانية في سرد `ps` الأول):

```bash
$ ps
    PID TTY          TIME CMD
3032597 pts/72   00:00:00 bash
3033870 pts/72   00:00:03 a.out
3033883 pts/72   00:00:02 a.out
3033886 pts/72   00:00:01 a.out
3033897 pts/72   00:00:00 ps

$ kill 3033883
[2]-  Terminated              ./a.out

$ ps
    PID TTY          TIME CMD
3032597 pts/72   00:00:00 bash
3033870 pts/72   00:00:18 a.out
3033886 pts/72   00:00:16 a.out
3033974 pts/72   00:00:00 ps
```

لاحظ أن `kill` أنهى فقط الـ process المعيّنة ذات قيمة المعرّف المطابقة، لا كل process تشغّل الـ program نفسه (`a.out`).

وفي هذين المثالين، لا نحدّد الإشارة المراد إرسالها. وبدون أي خيارات command line اختيارية، يرسل `kill` و`pkill` إلى الـ process إشارة الإنهاء (`SIGTERM` أو رقم الإشارة `15`). ويخبر `SIGTERM` افتراضيًا الـ process المُشار إليها بالخروج. وأحيانًا سترى استدعاءات لـ `kill` و`pkill` تتضمّن رقم إشارة مختلفًا. وفي هذه الحالة يُحدَّد رقم الإشارة كوسيط command line (`-N`). فمثلًا، كان يمكننا تضمين رقم الإشارة `-9` لإرسال إشارة `SIGKILL` إليهما (وهي طريقة أخرى لإخبار عملية بالخروج):

```bash
$ pkill -9 a.out
$ kill -9 3033883
```

وبشكل عام، يمكن استخدام هذين الأمرين لإرسال أي إشارة إلى عملية. فمثلًا، لإرسال إشارة `SIGALRM` إلى عملية (وهي رقم الإشارة `14`)، يمكنك فعل هذا:

```bash
$ kill -14 3033883
```

وإذا لم يكن للعملية معالج إشارة لإشارة `SIGALRM`، فالسلوك الافتراضي هو تجاهل إشارة `SIGALRM` فحسب.

وتسرد صفحة دليل `signal` الحد الأدنى من الإشارات (وأرقامها) المعرّفة في النظام: `man 7 signal`.

### 17.9.3. References (17.9.3. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحات الدليل لهذه الأوامر (مثل `man ps` و`man pkill` و`man 7 signal`)
- [أكثر أوامر Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org
- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.

غالبًا ما يريد المستخدمون جمع معلومات توقيت عن برامجهم. فمثلًا، قد يريد مستخدم قياس ما إذا كان تغيير في برنامج يحسّن أداءه. والأمر `time` إحدى طرق جمع معلومات التوقيت عن عملية. ويأخذ وسيط سطر أوامر هو سطر الأمر التنفيذي للبرنامج أو الأمر المراد توقيته، ويُخرج معلومات توقيت تنفيذ البرنامج أو الأمر. وهذا مثال على توقيت تشغيل الملف التنفيذي للبرنامج `gol` الذي يأخذ وسيطي سطر أوامر (`oscillator_500_500.txt` و`0`):

```bash
$ time ./gol oscillator_500_500.txt 0
real	0m3.814s
user	0m3.725s
sys	0m0.016s
```

وتُعطى مخرجات التوقيت كثلاث قيم زمنية مختلفة: `real` هو زمن التنفيذ الإجمالي، ويُشار إليه أحيانًا بالزمن الجداري لأنه يقابل الزمن من البداية إلى الاكتمال كما لو كان المرء يقيس زمن التشغيل بساعة؛ و`user` هو الجزء من الزمن الإجمالي الذي قضته العملية في التنفيذ في نمط المستخدم؛ و`sys` هو الجزء من الزمن الذي قضته العملية في التنفيذ في نمط النظام (انظر [الفصل 13: نظام التشغيل](https://diveintosystems.org/book/C13-OS/index.html#_the_operating_system) لمزيد من المعلومات عن نمطي المستخدم والنظام). لاحظ أن زمن `user` زائد زمن `sys` لا يساوي زمن `real`. والسبب أن العملية تكون أثناء جزء من زمن تنفيذها الإجمالي محجوبة في انتظار أحداث معيّنة مثل الإدخال/الإخراج أو انتظار دورها لتُجدولها نظام التشغيل لتسير على نواة CPU. وعندما تكون العملية محجوبة، فإنها لا تجمع زمن `user` ولا `sys`، لكنها تجمع زمن `real` فعلًا.

وفي هذا المثال، تقضي عملية `gol` الموقوتة معظم وقتها في العمل على نواة CPU (فزمن `user + sys` لديها يكاد يكون كل زمن `real`). وبالنسبة للتطبيقات التي تنفّذ إدخال/إخراج كثيرًا، قد يكون زمن `user + sys` أقل بكثير من زمن `real`.

وغالبًا ما يُستخدم الخيار `-p` مع الأمر `time`. فهو يعرض مخرجات التوقيت بصيغة متوافقة مع معيار POSIX، بحيث يعرض كل نظام نتائج التوقيت بالصيغة نفسها عند تشغيل `time` بالخيار `-p`. وهذا مفيد بشكل خاص لكتابة برامج تنفّذ معالجة لاحقة لمخرجات `time` (مثل حساب المتوسط على مجموعة تشغيلات موقوتة للبرنامج) وتعمل بشكل مطابق عبر الأنظمة.

### 17.10.1. References (17.10.1. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحة دليل `time`: `man 1 time`
- [أكثر أوامر Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org
- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.

يسرد الأمر `history` السجل الحديث للأوامر التي شغّلتها الصدفة. وقد يكون من المفيد أحيانًا للمستخدم رؤية الأوامر التي شُغّلت في الماضي. فمثلًا، لتذكّر وسائط سطر الأوامر المعيّنة التي استخدموها مع برنامج. كما يتيح للمستخدم إعادة تنفيذ الأوامر بترميز اختصاري خاص لإعادة تشغيل أمر معيّن من سجل الصدفة.

وهذا مثال على تشغيل الأمر `history`:

```bash
$ history
    35	8:17	ls
    36	8:17	cd classes/CS31
    37  8:17    echo "hi Sam"
    38	8:17	./a.out infile.txt outfile.txt &
    39	8:18	./a.out &
    40	8:18	ps
    41	8:18	pkill a.out
    42	8:18	ps
    43	8:18	history
```

يعرض هذا المثال سلسلة من بضعة أوامر شُغّلت في سجل الصدفة الحديث. ومع كل أمر في السجل رقم يدل على موضعه في السجل والوقت الذي بدأ فيه الأمر. وكان آخر أمر شُغّل هو الأمر رقم 43، `history`. ولإعادة تشغيل أمر من السجل، يمكنك استخدام `!` متبوعة برقم الأمر، وتعيد `!!` تشغيل الأمر السابق الأحدث مرة أخرى. وهذا مفيد بشكل خاص لإعادة تشغيل الأوامر التي لها قائمة طويلة من وسائط سطر الأوامر بسهولة. فمثلًا، لإعادة تشغيل الأمر `37` من السجل (`echo "hi Sam"`)، يحتاج المستخدم فقط إلى كتابة `!37` عند مطالبة الصدفة:

```bash
$ !37
hi Sam
$ history
    35	8:17	ls
    36	8:17	cd classes/CS31
    37  8:17    echo "hi Sam"
    38	8:17	./a.out infile.txt outfile.txt &
    39	8:18	./a.out &
    40	8:18	ps
    41	8:18	pkill a.out
    42	8:18	ps
    43	8:18	history
    44  8:20    echo "hi Sam"
    45	8:20	history
```

لاحظ أن `!37` لا يظهر في السجل، لكن رقم الأمر `44` من السجل يسرد سطر الأمر نفسه الذي يسرده سطر الأمر `37`، وهو الذي أُعيد تشغيله بإدخال `37!`.

### 17.11.1. References (17.11.1. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحة دليل history: `man history`
- [أكثر أوامر Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org
- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.

تبدأ كل عملية بثلاثة تدفقات ملفات مفتوحة: **standard in (الإدخال القياسي، stdin)**، و**standard out (الإخراج القياسي، stdout)**، و**standard error (الخطأ القياسي، stderr)**. وإلى جانب توفير واجهة ملفات للوصول إلى الملفات المخزّنة، يوفّر Unix واجهة ملفات لجميع التجريدات التي ينفّذها، بما فيها الأجهزة مثل الطرفية أو لوحة المفاتيح. وتدفق الملف stdin هو المكان الذي يُقرأ منه إدخال العملية، وstdout وstderr هما المكان الذي يُكتب فيه خرج العملية وخرج أخطائها. ويقرأ stdin افتراضيًا من لوحة المفاتيح، ويكتب stdout وstderr إلى الطرفية. غير أنه يمكنك تغيير مصدر stdin وstdout وstderr لبرنامج أو جهة إعادة توجيهها باستخدام **I/O redirection (إعادة توجيه الإدخال/الإخراج)**.

ولكل من stdin وstdout وstderr **file descriptor (واصف ملف)** مرتبط به. وواصف الملف قيمة صحيحة موجبة تشير إلى ملف مفتوح. وينفّذ Unix واجهة ملفات لأشياء كثيرة ليست ملفات وأدلة عادية. ومن الأمثلة على ذلك واجهة ملفات للأجهزة مثل لوحة المفاتيح أو الطرفية. وعندما تبدأ عملية جديدة، فإنها تبدأ بثلاثة "ملفات" مفتوحة تقابل stdin وstdout وstderr بواصفات الملفات 0 و1 و2 على الترتيب. وتحدّد قيم واصفات الملفات هذه أيًّا من stdin وstdout وstderr يُعاد توجيهه عند التنفيذ على سطر الأوامر:

- `
- `>` أو `1>` يعيدان توجيه stdout
- `2>` يعيد توجيه stderr.

ويمكن دمج هذه المعاملات في command لإعادة توجيه واحد أو أكثر من stdin وstdout وstderr إلى file، مع الكتابة فوق محتواه. وتوفّر الـ shell أيضًا ترميزًا اختصاريًا لدمج إعادة توجيه stdout وstderr في file واحد، ولإلحاق الـ output بملف موجود:

- `&>` يعيد توجيه stdin وstdout إلى الـ file نفسه. لاحظ أن `&>[outfile]` يكافئ `1> [outfile] 2>&1`، الذي يعيد توجيه stdout إلى `outfile` ويعيد توجيه stderr إلى stdout.
- `>>` يلحق stdout بملف.

وفيما يلي بعض الأمثلة:

لإعادة توجيه stdout إلى files أخرى باستخدام `>` أو `1>` (نستخدم `wc` للتحقق من أن الملفين بالحجم نفسه، و`diff` لرؤية أنهما متطابقان بعد استدعاء `cat`):

```bash
$ wc quote
  4  26 160 quote

$ cat quote
The function of education is to teach one
to think intensively and to think critically.
Intelligence plus character - that is the
goal of true education.

$ cat quote > another        # >: redirect cat's stdout to file "another"

$ wc another
  4  26 160 another

$ cat quote 1> yetanother    # 1>: redirect cat's stdout to a file (same as >)

$ diff -s another yetanother # check to see that both files are identical
```

لإعادة توجيه stdin من file باستخدام `<`:

```bash
$ wc < quote                # <: redirect wc's stdin from "quote" file
  4  26 160 quote
```

لإعادة توجيه stderr إلى file باستخدام `2>`:

```bash
$ cat blah
cat: blah: No such file or directory

$ cat blah 2> error_out     # 2>: redirect stderr to a file "error_out"
$ wc error_out
 1  7 37 error_out
```

لإلحاق stdout الخاص بالـ program بملف باستخدام `>>`:

```bash
$ echo "Again:" >> another  # append echo's output to file "another"
$  wc another
  5  27 167 another

$ sort quote >> another     # append sort's output to file "another"

$ wc another
  9  53 327 another

$ cat another
The function of education is to teach one
to think intensively and to think critically.
Intelligence plus character - that is the
goal of true education.
Again:
Intelligence plus character - that is the
The function of education is to teach one
goal of true education.
to think intensively and to think critically.
```

لإعادة توجيه stdout وstderr معًا إلى الـ file نفسه باستخدام `&>` (في هذا المثال لا يوجد الملف `blah`، لذا سيكتب `cat` رسالة خطأ إلى stderr، والملف `quote` موجود، لذا سيُخرج `cat` محتواه إلى stdout):

```bash
$ cat blah quote &> err_out

$ cat err_out
cat: blah: No such file or directory
The function of education is to teach one
to think intensively and to think critically.
Intelligence plus character - that is the
goal of true education.
```

لإعادة توجيه الثلاثة من files مختلفة (في هذا المثال، لا يوجد خرج stderr، لذا ينبغي أن يكون ملف `grep_error` فارغًا بعد هذا الاستدعاء):

```bash
grep teach < another 1> grep_out 2> grep_error

$ cat grep_out
The function of education is to teach one
The function of education is to teach one

$ cat grep_err
$
```

### 17.12.1. References (17.12.1. المراجع) {#_references}

لمزيد من المعلومات:

- [إعادة التوجيه](https://www.gnu.org/software/bash/manual/html_node/Redirections.html) من [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.
- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org

تتيح الـ pipes للمستخدم ربط سلسلة من الـ commands في سطر command واحد. و**الـ pipe (|)** يعيد توجيه stdout الخاص بالـ command المدرج قبل الـ pipe (`|`) إلى stdin الخاص بالـ command المدرج بعد الـ pipe:

```bash
$ cmd1 | cmd2            # cmd1's stdout is cmd2's stdin
```

```bash
$ cat quote
The function of education is to teach one
to think intensively and to think critically.
Intelligence plus character - that is the
goal of true education.

$ cat quote | grep th   # pipe stdout of cat into stdin of grep
                        # (find all lines containing "th")
to think intensively and to think critically.
Intelligence plus character - that is the

$ cat quote | wc        # pipe stdout of cat into stdin of wc
  4      26     160

$ ls
  another
  quote
$ ls | wc               # pipe ls output to wc
  2       2      14     # (number of lines, words, and chars in ls output)
```

ويمكن استخدام pipes متعددة في سطر الـ command نفسه لربط stdout في stdin لسلسلة من الـ commands:

```
cmd one | cmd two | ... | cmd n
```

وفيما يلي مثال على سطر command بأنبوبين. وفي هذا المثال، يُوجَّه stdout الخاص بـ`cat` عبر pipe إلى stdin الخاص بـ`grep th`، ويُوجَّه stdout الخاص بـ`grep th` عبر pipe إلى إدخال `wc`:

```bash
$ cat quote | grep th | wc   # number of lines, words, chars in the
  2      14      93          # lines of quote file that contain "th"
```

وهذه مخرجات الـ pipe الأول في الـ command أعلاه، وهي تعرض output `grep th` الذي يُوجَّه عبر pipe إلى stdin الخاص بـ`wc` في الـ pipe الثاني:

```bash
$ cat quote | grep th
to think intensively and to think critically.
Intelligence plus character - that is the
```

قد ترى أحيانًا الـ command `xargs` مستخدمًا في command line مع pipes. وينفّذ الـ command `xargs ` الـ command `cmd` على كل قيمة تُمرَّر إليه على stdin. ولا نغطي `xargs` بالتفصيل، بل نوضّح ما يفعله مقارنةً بمثال `ls | wc` المعروض أعلاه.

يوضّح المثال أدناه الفرق بين `wc` و`xargs wc` كأمر بعد pipe (`ls | wc` يشغّل `wc` على خرج `ls`، بينما `ls | xargs wc` يشغّل `wc` على كل ملف يسرده `ls`):

```bash
$ ls
  another
  quote
$ ls | wc            # lines, words, chars in ls output
  2       2      14

$ ls | xargs wc      # lines, words, chars in each file listed by ls
  9  53 327 another
  4  26 160 quote
 13  79 487 total
```

### 17.13.1. References (17.13.1. المراجع) {#_references}

لمزيد من المعلومات انظر:

- [خطوط الـ pipes](https://www.gnu.org/software/bash/manual/html_node/Pipelines.html) من [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.
- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org

يوجد في file system Unix عدد من dot files وdirectories النقطة. و**dot files** files يبدأ اسمها بمحرف `.`. وهذه الـ files مخفية عادةً لأن الـ command `ls` لا يسردها افتراضيًا. ولعرض هذه الـ files المخفية، استخدم وسيط command line `-a` مع `ls`. فمثلًا:

```bash
$ ls
unix_notes/

$ ls -a
  .   ..    .bashrc   .vimrc    .xsession  /unix_notes
```

يوجد دائمًا دليلا نقطة في كل دليل: `.` اسم مستعار للدليل نفسه، و`..` اسم مستعار لدليل أبيه. وكما رأينا في [القسم 17.1](https://diveintosystems.org/book/Appendix2/cmdln_basics.html#_unix_command_line_and_the_unix_file_system)، كثيرًا ما يُستخدم `.` و`..` في أسماء الـ paths النسبية. فمثلًا، من الاستخدامات الشائعة لـ`..` الصعود دليلًا واحدًا (لتغيير دليل العمل الحالي ليكون دليل أب الدليل الحالي):

```bash
$ cd ..
```

ويظهر المدخل `.` أيضًا كثيرًا في الـ commands التي تشغّل ملفًا تنفيذيًا من الدليل الحالي بسبق الـ command بـ`./`. فمثلًا، لتشغيل `a.out` في دليل العمل الحالي، سيكتب المستخدم ما يلي:

```bash
$ ./a.out
```

وكثير من dot files files تهيئة (أو أدلة ملفات تهيئة) لتطبيقات مختلفة. وتحتوي dot files هذه خيارات خاصة بالتطبيق يمكنها تغيير سلوك التطبيق. ويقيّم program محتوى file النقطة الخاص به عند أول بدء لتشغيله لتهيئة سلوكه. ويمكن للمستخدم تحرير كثير من dot files هذه لتخصيص سلوك الـ programs التي يشغّلها. وفيما يلي بعض الأمثلة على هذه الأنواع من dot files:

- `.bashrc`: file تهيئة لـ program shell bash، لضبط variables environment وتعريف الأسماء المستعارة للـ commands…​
- `.vimrc`: تهيئة لمحرر vim، لتعريف نظام الألوان والإبراز والترميز…​
- `.xsession`: # file تهيئة لمديري X Windows الذين يبدأ تشغيلهم بعد تسجيل الدخول في طرفية. لضبط لون الخلفية وتعريف بعض السلوك الافتراضي وبدء بعض التطبيقات وبدء مدير نوافذ معيّن (وله ملفات تهيئة نقطية خاصة به)

### 17.14.1. The .bashrc File (17.14.1. ملف .bashrc) {#bashrc}

تحتوي files تهيئة shell Unix (مثل `.bashrc` لصدفة Bash) مدخلات تغيّر سلوك الـ shell. وعادةً يعدّ مدير النظام file `.bashrc` افتراضيًا للنظام. غير أن المستخدمين الأفراد غالبًا ما يريدون تخصيص shell لهم أكثر، ويمكنهم فعل ذلك بتحرير `.bashrc` في دليلهم الرئيسي.

**ملاحظة**

> تقرأ الـ shell file `.bashrc` عند أول بدء لتشغيلها. ولذلك لا تسري التغييرات على file `.bashrc` إلا إذا شغّل المستخدم `source .bashrc` أو أعاد تشغيل `bash`.

ومن التغييرين الشائعين اللذين يجريهما المستخدمون تغيير تعريف variables بيئة الـ shell وإضافة أسماء مستعارة للـ commands (اختصارات المستخدم للأوامر التي يشغّلها كثيرًا). وتُستخدم **variables بيئة الـ shell** لتحدّد الـ shell كيفية عمل بعض ميزات الـ shell. ولسرد جميع variables environment، استخدم الـ command `env`، أو اسرد قيمة variable بيئة معيّن باستخدام `echo $env_var_name`. فمثلًا:

```bash
$ echo $GROUP    # list your default unix file group
users

$env             # list value of all env vars (a lot)
SHELL=/bin/bash
GROUP=users
...
PATH=/usr/bin:/usr/local/bin:/bin
...
```

و variable environment `PATH` مثير للاهتمام بشكل خاص — فهو يسرد مجموعة الـ directories التي تبحث فيها الـ shell (بالترتيب) عن الـ programs عندما يُدخل المستخدم أمرًا عند مطالبة الـ shell. فمثلًا، بالنظر إلى تعريف `PATH` المعروض أعلاه، إذا أدخل مستخدم الـ command `ls`، فستبحث الـ shell أولًا عنه في دليل `/usr/bin` (تبحث الصدفة عن ملف تنفيذي اسمه `ls`) وتشغّله إن وجدته. وإذا لم يُوجد `ls` في `/usr/bin`، فستبحث الـ shell تاليًا في `/usr/local/bin`، وإن لم يُوجد بحثت تاليًا في `/bin`، وإن لم يُوجد بعد ذلك طبعت الـ shell رسالة خطأ تقول إن الـ command `ls` غير موجود. و variable environment `PATH` هو السبب في أن المستخدمين لا يحتاجون إلى سرد اسم الـ path الكامل للـ commands الشائعة، مثل `ls`، عند تشغيلها!

ولأنه قد توجد نسخ متعددة من الـ program نفسه في مواقع مختلفة، فإن ترتيب أسماء الـ directories في `$PATH` يحدّد أيّها يُشغَّل. ويمكن للمستخدم رؤية أي نسخة من program يشغّلها باستخدام الـ command `which`. فمثلًا:

```bash
$ which ls
/usr/bin/ls
```

ويمكن للمستخدمين أيضًا إعادة تعريف `PATH` في files `.bashrc` لديهم لتغيير ترتيب الـ paths التي تبحث فيها Bash أو لإضافة paths بحث إضافية. فمثلًا، إذا أنشأت Sarita programs أدوات خاصة بها تشغّلها كثيرًا، فقد تريد وضعها في دليل اسمه `mybin` في دليلها الرئيسي ثم تحديث variable بيئة `PATH` ليشمل هذا الدليل لتشغيلها دون سرد اسم مسارها الكامل في كل مرة. ويمكنها فعل ذلك بتعديل التعريف الموجود لـ`PATH` في file `bashrc` لديها أو بإضافة تعريف إضافي لـ`PATH` كالتالي:

```
PATH=$PATH:/home/sarita/mybin
```

ويضيف هذا التعريف دليلها `mybin` إلى نهاية variable بيئة `PATH` الموجود لديها (يضبط `PATH` على القيمة الحالية لـ`PATH` مع مسار آخر اسمه `/home/sarita/mybin`).

وعندما تبدأ Sarita shell Bash جديدة، أو إذا كتبت `source ~/.bashrc` في shell Bash قيد التشغيل، سيُحدَّث مسارها ليشمل `/home/sarita/mybin/`.

ومن التعديلات الشائعة الأخرى على file `.bashrc` إضافة أسماء مستعارة مختصرة لـ commands تُكتب كثيرًا أو لـ commands تضمن تشغيلها دائمًا بخيارات command line معيّنة. ومن الأمثلة الشائعة جعل الـ command `rm -i` اسمًا مستعارًا لـ `rm`. وهذا يضمن أنه كلما أُدخل الـ command `rm` على command line، شغّلت الـ shell فعليًا `rm -i`، الذي يطلب من المستخدم تأكيد رغبته الحقيقية في حذف الـ file قبل إزالته. وهكذا تضيف هذا الاسم المستعار لـ `rm` في file `.bashrc`:

```
alias rm="rm -i"      # add alias for rm to double check
```

وبالمثل، إذا كان Sam يشغّل الـ command `cd ~/classes/CS31/` كثيرًا، فقد يريد إضافة اسم مستعار مختصر في Bash لهذا الـ command في file `.bashrc` لديه هكذا:

```
alias gt31="cd ~/classes/CS31"  # goto (cd) into my CS31 directory
```

ثم يمكن لـSam البدء باستخدام هذين الاسمين المستعارين الجديدين. فمثلًا:

```bash
$ source ~/.bashrc    # source: make bash re-evaluate .bashrc file

$ rm notes            # rm is now an alias for rm -i
rm: remove regular file 'notes'? n
$ ls
classes/  letters/  notes  projects/

$ rm notes
rm: remove regular file 'notes'? y
$ ls
classes/  letters/  projects/

$ gt31
$ pwd
/home/sam/classes/CS31
```

### 17.14.2. References (17.14.2. المراجع) {#_references}

لمزيد من المعلومات انظر:

- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.
- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org

غالبًا ما تُستخدم سكربتات الـ shell لتجميع مجموعة من الـ commands التي ينبغي أن تُنفَّذ معًا. و**shell script (سكربت الصدفة)** file نصي تنفيذي يتكوّن من تتابع من commands الـ shell التي تنفّذ تلك الـ commands بالترتيب عند تشغيلها. وللصدفات أيضًا تراكيب لغوية مثل الحلقات والتعبيرات الشرطية يمكن استخدامها لإنشاء سكربتات معقّدة غنية بالميزات. ويمكن استخدام تراكيب البرمجة الصدفية هذه أيضًا على command line وفي سكربتات الـ shell. وفيما يلي نعرض بعض الأمثلة على البرمجة بـ shell Bash. وللصدفات الأخرى (مثل `zsh` و`sh` و`tcsh`) صياغة لغة برمجة صدفية خاصة بها، لكنها توفّر جميعًا وظائف مشابهة.

يبدأ السطر الأول من سكربت Bash بتعليق خاص `#` متبوعًا بعلامة تعجّب `!` وpath الـ program الذي ينفّذ محتويات file السكربت. وفيما يلي مثال على سكربت Bash بسيط، [simplescript.sh](https://diveintosystems.org/book/Appendix2/_attachments/simplescript.sh) (لاحظ أن سكربتات الصدفة تُسمّى حسب الاصطلاح بلاحقة `.sh`).

```bash
#!/bin/bash
pwd
whoami
date
```

وقبل أن يمكن تشغيل file `simplescript.sh`، يجب منحه صلاحية التنفيذ. ويمكن للمستخدم التحقق من صلاحياته بتشغيل `ls -l` وضبط صلاحية التنفيذ باستخدام `chmod` إذا لم تكن مضبوطة. فمثلًا:

```bash
$ ls -l simplescript.sh
-rw------- 1 sam users 31 Mar 28 18:26 simplescript.sh

$ chmod u+x simplescript.sh

$ ls -l simplescript.sh
-rwx------ 1 sam users 31 Mar 28 18:26 simplescript.sh
```

وبعد تمييزه كملف تنفيذي، يمكن تشغيل السكربت على command line كأي file تنفيذي، وسينفّذ تسلسل الـ commands المدرج في السكربت بالترتيب:

```bash
$ ./simplescript.sh
/home/sam/
sam
Tue 28 Mar 2023 06:27:38 PM EDT
```

وتدعم programs shell Unix تراكيب لغوية مثل التكرار (أي حلقات for وwhile) والتعبيرات الشرطية (أي if-else). ومع أنه يمكن استخدام هذه التراكيب على command line، فإنها تُستخدم أكثر في سكربتات الـ shell لتحديد بنية تنفيذ أكثر تعقيدًا. ويمكن لسكربتات الـ shell أيضًا استخدام وسائط command line والـ variables، وهي تساعد السكربت على العمل بقيم إدخال مختلفة.

وفيما يلي مثالان على سكربتات shell Bash تستخدمان بعض هذه الميزات الأكثر تقدمًا. الأول، [runsh.sh](https://diveintosystems.org/book/Appendix2/_attachments/run.sh)، سكربت يعيد بعض التشغيلات الموقوتة لـ program. وفي هذا المثال، يُعطى اسم الـ file التنفيذي وعدد التشغيلات المراد تكرارها كوسائط command line للسكربت. كما يوضّح هذا المثال كيفية اختبار بعض القيود على وسائط command line. وهنا يكون وسيط command line الخاص بالـ program التنفيذي مطلوبًا لتشغيل السكربت، لكن عدد التشغيلات المراد تكرارها وسيط command line اختياري (يستخدم السكربت قيمة افتراضية مقدارها 5 عندما يشغّل المستخدم السكربت دون تحديد خيار سطر الأوامر هذا). ويستخدم السكربت التركيب `if-elif` لاختبار خيارات command line. كما يعرض مثالًا على حلقة `for` تُستخدم لتكرار عدد التشغيلات الذي يحدّده المستدعي.

```bash
#!/bin/bash

# this script performs a number of timed runs of a
# program given as a required command line argument
# the number of runs is an optional cmdln arg

# script variable N for the number of runs
# assigning N default value of 5
N=5

# get command line arguments
#  1: name of program is required
#  2: number of runs is optional
# $@ is the array of command line args (like argv)
# $# is the number of command line args (like argc)

# get the program executable name
# note: space between "[ $" and between "0 ]" is important!
if [[ $# -eq 0 ]]
then
  echo "Error, usage: ./run.sh ./a.out [num times]"
  exit 1
else
  PROG=$1
fi

# if they gave the optional cmdln arg, set N to it
if [[ $# -gt 1 ]]
then
  N=$2
fi

# it's useful to output some info about what is run:
echo "running $PROG $N times: "
date
echo "======================= "

# do N timed runs of PROG:
for((n=1; n <= $N; n++))
do
echo " "
echo "run $n:"
time $PROG
done
```

وهناك أمور قليلة جديرة بالملاحظة في هذا السكربت. أولًا، لا توجد أنواع في سكربتات Bash، لذا يعود إلى المستخدم استخدام القيم استخدامًا مناسبًا بناءً على أنواعها الضمنية.

ثانيًا، لاحظ أن variables shell Bash تُضبط بالمعامل `=` وتُشار إلى قيمها بـ`$var_name`:

```
N=5      # set N to 5
n <= $N  # use value of N
```

ثالثًا، لاحظ صياغة الوصول إلى وسائط command line في سكربت Bash:

- `$@` هي مصفوفة وسائط command line، وهي مشابهة لـ`argv` في C.
- `$#` هو عدد وسائط command line، وهو مشابه لـ`argc` في C إلا أن اسم file سكربت Bash لا يُحتسب واحدًا من الوسائط (أي أن سكربت Bash مشغّلًا بلا وسائط سطر أوامر تكون قيمة `$#` لديه `0`، بينما برنامج C مشغّل بلا وسائط سطر أوامر تكون قيمة `argc` لديه 1).

رابعًا، لاحظ صياغة `if-else` وصيغتها العامة:

```bash
if [[ cond ]]
then
   # if true stmts
else
   # if false stmts
fi
```

تستخدم Bash الكلمات `then` و`else` و`fi` للدلالة على بداية كتلة if وبداية كتلة else ونهاية عبارة if-else. ويُستخدم الرمزان `[[` و`]]` للدلالة على العبارة الشرطية، ومحارف المسافة بينهما وبين الشرط مهمة جدًا (فبدونها لن تفسّر Bash هذه العبارة تفسيرًا صحيحًا). وصياغة المعاملات الشرطية هي: `-gt` تمثّل أكبر من، و`-lt` تمثّل أصغر من، و`-eq` تمثّل يساوي، وغيرها يستخدم ترميزًا مشابهًا.

وأخيرًا، لاحظ أن صياغة حلقة `for` مشابهة لحلقات `for` في C، حيث يُرمز إلى جسم حلقة for بالكلمتين `do` و`done` ويحتوي جزأي `init; cond; step` داخل قوسين مزدوجين. وهذه هي الصيغة العامة لهذا النوع من حلقات `for` في Bash (ولـBash في الواقع أكثر من صيغة واحدة لحلقة `for`):

```bash
for ((init; cond; step))
do
  # for loop body statements
done
```

وفيما يلي بعض التشغيلات النموذجية لسكربت `run.sh`:

```bash
$ ./run.sh
Error, usage: ./run.sh ./a.out [num times]

$ ./run.sh ./myprog 2
running ./myprog 2 times:
Wed Mar 29 11:34:34 AM EDT 2023
=======================

run 1:
myprog result = 300000

real	0m0.060s
user	0m0.003s
sys	0m0.006s

run 2:
myprog result = 300000

real	0m0.059s
user	0m0.003s
sys	0m0.006s

$ ./run.sh ./myprog
running ./myprog 5 times:
Wed Mar 29 11:34:37 AM EDT 2023
=======================

run 1:
myprog result = 300000

real	0m0.057s
user	0m0.008s
sys	0m0.000s

run 2:
myprog result = 300000

real	0m0.057s
user	0m0.004s
sys	0m0.004s

run 3:
myprog result = 300000

real	0m0.057s
user	0m0.010s
sys	0m0.000s

run 4:
myprog result = 300000

real	0m0.056s
user	0m0.009s
sys	0m0.000s

run 5:
myprog result = 300000

real	0m0.055s
user	0m0.004s
sys	0m0.004s
```

وغالبًا عند استخدام سكربتات مثل `run.sh` تنتج مخرجات كثيرة، يكون من المفيد حفظ المخرجات في file يمكن فحصه بعد الاكتمال. وإحدى طرق فعل ذلك استخدام [إعادة توجيه الإدخال/الإخراج](https://diveintosystems.org/book/Appendix2/ioredirect.html#ioredirect) لإعادة توجيه output السكربت إلى file. وفيما يلي مثال على تشغيل سكربت `run.sh` بخياري command line `./myprog` و`10` مع إعادة توجيه خرجه من stderr وstdout إلى file اسمه `results`:

```bash
$ ./run.sh ./myprog 10 &> results
```

وإلى جانب دعم صياغة مشابهة لحلقة `for` في C، تدعم Bash صياغة حلقة `for` للتكرار عبر مجموعة من العناصر. ويحتوي سكربت Bash المسمّى [forloops.sh](https://diveintosystems.org/book/Appendix2/_attachments/forloops.sh) (المدرج أدناه) بعض الأمثلة على هذا النوع من حلقات `for`، مع عرض طرق مختلفة للحصول على مجموعة العناصر المراد التكرار عبرها.

```bash
#!/bin/bash

echo "for loop over set of values"
# iterate over a set of given values
# repeats once for each element in the list
for i in cat dog bunny
  do
    echo "next animal is: $i"
  done

echo

echo "for loop over sequence"
# {1..5} is the set of values in the sequence: 1,2,3,4,5
# this iterates over "infilei" where i: 1,2,3,4,5
for i in infile{1..5}
  do
    echo "next file is: $i"
  done

echo

echo "for loop over set created with ls"
# this iterates over all the files in a subdirectory named input
# $(ls input/): creates a set of value that are all the file
# and directory names in the input/ subdirectory
for i in $(ls input/)
  do
    echo "next input/ file is: $i"
  done
```

وعند التشغيل، تكون المخرجات:

```bash
$ ./forloops.sh

for loop over set of values
next animal is: cat
next animal is: dog
next animal is: bunny

for loop over sequence
next file is: infile1
next file is: infile2
next file is: infile3
next file is: infile4
next file is: infile5

for loop over set created with ls
next input/ file is: albums
next input/ file is: artists
next input/ file is: bands
next input/ file is: songs
```

وبشكل عام، فإن دمج commands Unix مع تراكيب لغة shell Bash مثل الحلقات والتعبيرات الشرطية وcommand line والـ variables يتيح للمستخدم كتابة سكربتات shell قوية لتنفيذ إجراءات معقّدة. وقد عرضنا أمثلة قليلة فقط في هذا القسم. انظر دليل برمجة shell Bash لمزيد من المعلومات.

### 17.15.1. References (17.15.1. المراجع) {#_references}

لمزيد من المعلومات انظر:

- [دليل Bash المرجعي](https://www.gnu.org/software/bash/manual/html_node/index.html) من gnu.org.
- [دليل Bash للمبتدئين](https://tldp.org/LDP/Bash-Beginners-Guide/html/) بقلم Machtelt Garrels
- [دليل سكربتات Bash المتقدم](https://tldp.org/LDP/abs/html/) بقلم Mendel Cooper
- [أكثر commands Unix استخدامًا](https://www.cheat-sheets.org/project/tldr/command/special-most-used-linux-commands/) من cheat-sheets.org

توجد أدوات كثيرة للحصول على معلومات عن حالة النظام: يوفّر `top` و`htop` معلومات ملخّصة ديناميكية عن موارد النظام واستخدامها، مثل استخدام CPU والـ memory؛ ويحتوي نظاما الـ files الزائفان `/proc` و`/sys` معلومات مفصّلة عن الحالة الحالية للنظام (وتوجد أيضًا أوامر مثل `lscpu` و`lsmem` و`lsgpu` تعرض بعض المعلومات من `/proc` و`/sys` بصيغة أسهل قراءة).

### 17.16.1. top and htop (17.16.1. top وhtop) {#_top_and_htop}

يوفر تشغيل `top` أو `htop` على command line معلومات ملخّصة ديناميكية عن حالة النظام. وكتابة `q` تخرج من `top` و`htop`. ويعرض كلاهما معلومات استخدام الـ memory وCPU، لكن `htop` يعرض بعض إحصاءات الاستخدام بشكل أكثر رسمية من `top`، وخصوصًا عرض استخدام الـ memory واستخدام CPU لكل نواة كرسم بياني. كما يسرد كلاهما افتراضيًا معلومات عن المهام التي تستخدم أكبر وقت CPU حاليًا. والمهمة (task) هو المصطلح العام في Linux لـ process أو خيط. وتُحدَّث هذه الأدوات كل ثانية أثناء عملها، فتعرض التغييرات في data استخدام النظام الملخّصة. لاحظ أنه مع تحديث العرض كل ثانية، سيتغير ترتيب الـ processes أثناء تنفيذها حسب مقدار وقت CPU الذي تستخدمه. وكلا الأداتين قابل للتهيئة بدرجة كبيرة لعرض معلومات مختلفة عن الـ processes وحالة النظام.

ويعرض [الشكل 1](#FigHOP) لقطة شاشة نموذجية من `htop`.

![مخرجات نموذجية من htop تُظهر الاستخدام الحالي للنوى الـ12 من المعالج، واستخدام الـ memory، ومعلومات عن الـ processes الأعلى استهلاكاً للمعالج.](https://diveintosystems.org/images/dive-into-systems/c17-appendix-2-0-htop.webp){#FigHOP} الشكل 1. لقطة شاشة نموذجية من htop).

وفي أعلى الشاشة تمامًا، يعرض `htop` استخدام CPU الحالي لكل نواة من النوى الـ12 في هذا النظام كرسم بياني للاستخدام مُعلَّم بالنسب المئوية، يليه استخدام الـ memory الحالي (`Mem`)، ومعلومات ملخّصة عن متوسط حِمل CPU (`Load average`)، والعدد الإجمالي للمهام (`Tasks`) والخيوط (`thr`) العاملة في النظام، ومعلومات عن استخدام قسم المبادلة (`Swp`). وتحتها سرد للمهام التي تستخدم أكبر وقت CPU في النظام. لاحظ أن المهام الخمس الأولى المدرجة في [الشكل 1](#FigHOP) processes تشغّل program الحلقة اللانهائية `a.out`، لذا فهي تستهلك وقت CPU كثيرًا كما هو متوقع. وفي أسفل الشاشة مفاتيح وظائف لتغيير الـ data المعروضة بطرق مختلفة.

ويعرض program `top` data شبيهة جدًا بـ`htop` (لكن دون العروض الرسومية في الأعلى)، ويوفّر بالمثل واجهة لتغيير الـ data المعروضة بطرق مختلفة أثناء عمله. فمثلًا، يمكن للمستخدمين رؤية استخدام CPU لكل نواة في `top` بضغط مفتاح "1".

وإلى جانب كونهما قابلين للتهيئة بدرجة كبيرة عند التشغيل، فإن لـ`top` و`htop` عددًا كبيرًا من خيارات command line لتهيئة ما يعرضانه وكيفية عرضه. فمثلًا، لا يعرض `top` افتراضيًا إحصاءات لكل خيط (بل لكل عملية فقط)، لكنه سيفعل ذلك عند تشغيله بخيار command line `-H`.

### 17.16.2. /proc and /sys (17.16.2. ‏/proc و/sys) {#_proc_and_sys}

`/proc` و`/sys` نظاما files زائفان يوفّران الوصول إلى معلومات نظام التشغيل عن الـ processes العاملة في النظام وإلى معلومات عن حالة النظام وموارده (مثل الأجهزة والنواقل والذاكرة والمعالج). و**file system الزائف** يشبه file system ويمكن التفاعل معه عبر واجهة file system، لكنه لا يخزّن data files فعلًا. وبدلًا من ذلك، يمكن للمستخدم عبر files زائفة في `/proc` و`/sys` التفاعل مع نظام التشغيل؛ فالقراءة من files زائفة في `/proc` و`/sys` (مثل `cat /proc/filename`) طريقة للحصول على معلومات عن حالة النظام من نظام التشغيل. ويمكن أيضًا الكتابة في بعض الـ files في `/proc` و`/sys`، وقد يحفّز ذلك نظام التشغيل على تغيير سياسة أو تغيير الحالة المرتبطة بـ process أو مورد معيّن في النظام. فمثلًا، قد يكتب مصحّح أخطاء مثل GDB في file `/proc` مرتبط بالـ process التي يصحّحها لضبط نقطة توقف، أو قد يقرأ من file `/proc` لفحص المحتوى الحالي لـ memory مكدّسها.

وفيما يلي بعض الأمثلة على نوع المعلومات التي يمكن الحصول عليها بالقراءة من files في `/proc`. وفي قسمنا عن [التخزين المؤقت على المعالجات متعددة الأنوية](https://diveintosystems.org/book/C11-MemHierarchy/coherency.html#_looking_ahead_caching_on_multicore_processors) نعرض بعض الأمثلة على كيفية الحصول على معلومات عن ذاكرات CPU المؤقتة من files في `/sys`.

ولكل process عاملة في النظام دليل فرعي في `/proc` يحمل اسمه معرّف عمليتها ويحتوي كثيرًا من الـ files الزائفة التي هي واجهات لحالة الـ process ووضعها. فمثلًا، لنفترض أننا نريد الحصول على بعض المعلومات من `/proc` عن process `a.out` العاملة في الخلفية هكذا:

```bash
$ ./a.out &
```

نحصل أولًا على معرّف عمليتها بتشغيل الـ command `ps`:

```bash
$ ps
    PID TTY          TIME CMD
 246477 pts/0    00:00:00 bash
 246541 pts/0    00:01:59 a.out
 246879 pts/0    00:00:00 ps
```

ثم يمكننا استخدام commands file system للحصول على معلومات عن program `a.out` العامل باستخدام معرّف عمليته `246541` (ولاحظ أنه لا يمكنك الوصول إلا إلى الأدلة الفرعية في `/proc` المرتبطة بعمليات تملكها). فمثلًا:

```bash
$ ls /proc/246541/         # list all pseudo files for this process

$ cat /proc/246541/comm    # list its executable file name
$ cat /proc/246541/status  # list its status information
```

ويسرد الـ file الزائف `status` معلومات كثيرة، منها ما يلي:

```
State: R (running)  # its state: running, blocked, exited, ...
VmStk: 132 kB       # size of its stack (in its virtual memory (Vm))
nonvoluntary_ctxt_switches:  59593   # context switches due to OS CPU scheduling
```

program `a.out` المثال هذا يحتوي حلقة لا نهائية؛ وبينما يواصل العمل، يزداد عدد تبديلات السياق، وستكون حالته دائمًا `R` (أي قيد التشغيل)، حتى يُنهى بـ`CTRL-C`.

ويمكن أيضًا استخدام الـ files الزائفة في `/proc` (وفي `/sys`) للحصول على معلومات من نظام التشغيل عن موارد النظام عمومًا. وفيما يلي بعض الأمثلة على الحصول على معلومات من `/proc` (وفي فصل هرمية الـ memory نعرض مثالًا على الحصول على [التخزين المؤقت على المعالجات متعددة الأنوية](https://diveintosystems.org/book/C11-MemHierarchy/coherency.html#_looking_ahead_caching_on_multicore_processors) من `/sys`):

```
cat /proc/meminfo    # info about system memory and its current use
cat /proc/cpuinfo    # info about each hyperthreaded core
cat /proc/swaps      # info about swap partitions and their use
cat /proc/stat       # lots of system statistics
```

ويوفّر Linux أدوات تلخّص بعض المعلومات في `/proc` و`/sys` بصيغة غالبًا ما تكون أسهل قراءة من المخرجات الناتجة عن القراءة المباشرة من files `/proc` و`/sys`. ويُعدّ `lshw` و`lscpu` و`lsgpu` أمثلة على commands تسرد معلومات عن عتاد النظام وCPU وأجهزة GPU في الجهاز.

فمثلًا، لمعرفة عدد الأنوية الفيزيائية في جهاز ما يمكن للمستخدم تشغيل `lscpu`:

```
CPU(s):                          32
On-line CPU(s) list:             0-31
Thread(s) per core:              2
Core(s) per socket:              8
Socket(s):                       2
```

وتُظهر المخرجات أن في الجهاز 16 نواة فيزيائية إجمالًا (مقبسان/شريحتان، و8 أنوية لكل مقبس/شريحة). كما تُظهر أن كل نواة ثنائية الخيوط الفائقة (2 `Thread(s) per core`)، لجعل الجهاز ذي 16 نواة يبدو لنظام التشغيل جهازًا ذا 32 نواة. ويرجى ملاحظة أن معماريات Intel الأحدث تُدخل أنوية P وأنوية E. وفي هذه المعماريات، قد يكون العدد الإجمالي لـCPU المسرودة أعلى من عدد الأنوية الفيزيائية مضروبًا في عدد المقابس والخيوط العتادية. انظر [الفصل 14](https://diveintosystems.org/book/C14-SharedMemory/index.html#_leveraging_shared_memory_in_the_multicore_era) لمزيد من المعلومات.

### 17.16.3. References (17.16.3. المراجع) {#_references}

لمزيد من المعلومات انظر:

- صفحات الدليل: `man 5 proc` و`man 5 sysfs` و`man lscpu` وman `lsmem`
- [أدوات فحص حالة النظام](https://www.cs.swarthmore.edu/~newhall/unixhelp/os_stats.php)
- [بعض المعلومات عن /proc](https://tldp.org/LDP/Linux-Filesystem-Hierarchy/html/proc.html) من The Linux Documentation Project
- [شرح /proc/stat](https://www.linuxhowtos.org/System/procstat.htm) من linuxhowtos.org
