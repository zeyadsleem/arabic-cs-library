---
title: "16 Generating Functions (الدوال المولِّدة)"
lang: ar
source: https://courses.csail.mit.edu/6.042/spring18/mcs.pdf
---

# 16 Generating Functions (الدوال المولِّدة)

تُعدّ الدوال المولِّدة واحدة من أكثر الاختراعات إثارةً للدهشة ونفعًا في الرياضيات المتقطّعة. وبتعبير تقريبي، تحوّل الدوال المولِّدة مسائلَ عن المتتاليات إلى مسائل عن الجبر. وهذا أمر رائع لأن لدينا أكوامًا من القواعد الجبرية. وبفضل الدوال المولِّدة نستطيع أن نردّ المسائل المتعلّقة بالمتتاليات إلى التحقّق من خواصّ تعبيرات جبرية، وهذا ما سيتيح لنا استخدامها في حلّ شتّى مسائل العدّ.

وهناك أصناف عدّة من الدوال المولِّدة، كالعادية والأُسّية وديريكليه، تظهر بانتظام في الرياضيات التوافقية. وإضافةً إلى ذلك، فإن تحويلات Z، وهي وثيقة الصلة بالدوال المولِّدة العادية، مهمّة في نظرية التحكّم وفي معالجة الإشارات. لكن الدوال المولِّدة العادية تكفي لإظهار قوة الفكرة، لذا سنقتصر عليها. فمن الآن فصاعدًا سيعني مصطلح «دالة مولِّدة» النوع العادي، وسنقدّم لمحةً عن هذا الموضوع الواسع بأن نُظهر كيف يمكن استخدام الدوال المولِّدة لحلّ أنواع معيّنة من مسائل العدّ، وكيف يمكن استخدامها لإيجاد صيغ بسيطة لدوالّ تعاودية خطية.

## Chapter Contents (محتوى الفصل)

- [المتسلسلات اللانهائية](/book/mathematics-for-cs/ch16-generating-functions/sec-infinite-series)
- [العدّ بالدوال المولِّدة](/book/mathematics-for-cs/ch16-generating-functions/sec-counting-with-generating-functions)
- [الكسور الجزئية](/book/mathematics-for-cs/ch16-generating-functions/sec-partial-fractions)
- [حلّ التعاودات الخطية](/book/mathematics-for-cs/ch16-generating-functions/sec-solving-linear-recurrences)
- [متسلسلات القوى الصورية](/book/mathematics-for-cs/ch16-generating-functions/sec-formal-power-series)
- [المراجع](/book/mathematics-for-cs/ch16-generating-functions/sec-references)
