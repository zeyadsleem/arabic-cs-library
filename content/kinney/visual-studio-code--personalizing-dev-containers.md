---
title: "Personalizing Your Container Environment (تخصيص بيئة حاويتك)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/personalizing-dev-containers"
---

ملفات `dotfiles` هي ملفات إعدادات (تبدأ غالبًا بنقطة، ومن هنا جاءت التسمية) تتحكّم في سلوك بيئات الأوامر والمحرّرات وأدوات أخرى، وتوجد عادةً في دليلك الرئيسي (مثل `.bashrc` و`.zshrc` و`.vimrc` و`.gitconfig`).

تتيح لك حاويات التطوير **تثبيت ملفات dotfiles من جهازك المضيف داخل حاويتك** بسهولة، مما يمكّنك من تخصيص بيئة حاويتك بأسماء الأوامر المستعارة (aliases) المألوفة لديك، وإعدادات المحرّر، وإعدادات Git، وغيرها.

## Using dotfiles with Dev Containers (استخدام ملفات dotfiles مع حاويات التطوير)

### Specify `dotfiles` in `devcontainer.json` (تحديد `dotfiles` في `devcontainer.json`)

أضف خاصية `dotfiles` إلى إعداد `devcontainer.json` لديك.

```json
{
  "dotfiles": {
    "repository": "https://github.com/your-username/dotfiles",

    "targetPath": "~",

    "installCommand": "install.sh"
  }
}
```

- **`repository` (مطلوب):** عنوان URL الخاص بمستودع dotfiles لديك (وعادةً على GitHub أو GitLab أو غيرهما). وينبغي أن يكون مستودع Git عامًا أو خاصًا يضمّ ملفات dotfiles الخاصة بك.
- **`targetPath` (اختياري، الافتراضي: `~`):** المسار داخل الحاوية الذي ينبغي استنساخ مستودع dotfiles فيه. وقيمته الافتراضية الدليل الرئيسي (`~`).
- **`installCommand` (اختياري):** سكربت داخل مستودع dotfiles لديك ينبغي تنفيذه *بعد* الاستنساخ لتثبيت ملفات dotfiles في الحاوية أو ضبطها. ويُستخدم هذا السكربت غالبًا (مثل `install.sh` و`install.bash`) لإنشاء روابط رمزية (symbolic links)، وإعداد تكوينات الأوامر، وغير ذلك.

### Create a dotfiles Repository (أنشئ مستودعًا لملفات dotfiles)

إن لم يكن لديك واحد بالفعل، فأنشئ مستودع Git لتخزين ملفات dotfiles الخاصة بك. ونظّم ملفات dotfiles داخل المستودع حسب حاجتك. وضمّن سكربت `install.sh` (أو ما يشبهه) إذا احتجت إلى منطق تثبيت مخصّص.

## Example dotfiles Repository Structure (Simplified) (مثال على بنية مستودع dotfiles (مبسّط))

```
dotfiles-repository/
  ├── .bashrc
  ├── .gitconfig
  ├── .vimrc
  └── install.sh
```

## Example `install.sh` script (مثال على سكربت `install.sh`)

```bash
#!/bin/bash

# Create symlinks for bash configuration
ln -sf "$DOTFILES_REPOSITORY/.bashrc" "$HOME/.bashrc"

# Create symlinks for Git configuration
ln -sf "$DOTFILES_REPOSITORY/.gitconfig" "$HOME/.gitconfig"

# Create symlinks for Vim configuration
ln -sf "$DOTFILES_REPOSITORY/.vimrc" "$HOME/.vimrc"

echo "Dotfiles installation complete!"
```

## Benefits of Using dotfiles (فوائد استخدام ملفات dotfiles)

- **بيئة حاوية مخصّصة:** اجلب بيئة الأوامر المألوفة لديك وإعدادات المحرّر والأدوات إلى حاويات تطويرك.
- **الاتساق بين البيئات:** حافظ على تجربة تطوير متّسقة بين الأجهزة المختلفة وحاويات التطوير.
- **تحكّم في الإصدارات للإعدادات:** تخضع ملفات dotfiles لديك للتحكّم في الإصدارات في مستودعك، مما يسهّل إدارة إعداداتك الشخصية وتحديثها.
- **قابلية النقل:** انقل بيئة تطويرك المخصّصة بسهولة إلى حاويات تطوير جديدة أو حتى إلى أنظمة أخرى.3

## Features: Advanced Dev Container Capabilities (الميزات: قدرات متقدّمة لحاويات التطوير)

توفّر حاويات التطوير مجموعة من الميزات المتقدّمة التي تعزّز المرونة والتكامل أكثر.

### Bind Mounts (عمليات التثبيت المباشر (Bind Mounts))

- **المفهوم:** تتيح لك عمليات التثبيت المباشر تثبيت دليل أو ملف من جهازك المضيف داخل الحاوية مباشرة. وهكذا يُثبَّت مجلد مشروعك داخل الحاوية افتراضيًا، مما يتيح تحرير الملفات بسلاسة.
- **عمليات تثبيت مباشر مخصّصة:** يمكنك تعريف عمليات تثبيت إضافية في `devcontainer.json` باستخدام خاصية `mounts` (أو `dockerComposeFile` عند استخدام Docker Compose، وسنراه لاحقًا).

```json
{
  "mounts": [
    "source=${localWorkspaceFolder}/data,target=/container/data,type=bind,consistency=cached"
  ]
}
```

- **`source`:** المسار على الجهاز المضيف. و`${localWorkspaceFolder}` متغيّر يمثّل مجلد مشروعك.
- **`target`:** المسار داخل الحاوية الذي ينبغي تثبيت مسار المضيف فيه.
- **`type`:** يُضبط على `bind` لعمليات التثبيت المباشر.
- **`consistency`:** اختياري. و`cached` يمكن أن يحسّن الأداء.
- **حالات الاستخدام:**
- **تثبيت أدلة البيانات:** ثبّت أدلة بيانات محلية داخل الحاوية لمعالجة البيانات أو تحليلها.
- **مشاركة ملفات الإعدادات:** ثبّت ملفات إعدادات من مضيفك داخل الحاوية.
- **الوصول إلى موارد نظام المضيف (استخدمه بحذر):** ثبّت أدلة المضيف مثل `/var/run/docker.sock` للسماح للحاويات بالتفاعل مع خفّي Docker على المضيف (متقدّم، فاستخدمه بحذر لأسباب أمنية).

### Port Forwarding (تحويل المنافذ)

- **تناولناه سابقًا في `devcontainer.json`:** تتيح لك خاصية `forwardPorts` تحويل منافذ من الحاوية إلى مضيفك.
- **تحويل المنافذ الديناميكي:** تكتشف إضافة Dev Containers في Visual Studio Code تلقائيًا المنافذ التي تكشفها التطبيقات العاملة في الحاوية وتعرض عليك تحويلها. وسترى إشعارًا عندما يبدأ تطبيق يعمل داخل الحاوية الاستماع على منفذ ما.
