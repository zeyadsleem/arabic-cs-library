---
title: "Use-Case Project: Develop Kubernetes Operator (مشروع حالة استخدام: تطوير Kubernetes Operator)"
lang: ar
source: https://devopsroadmap.io/projects/kubernetes-operator
---
# Use-Case Project: Develop Kubernetes Operator (مشروع حالة استخدام: تطوير Kubernetes Operator)

هذا المشروع تطبيق عملي لما يشرحه [الحاويات - مشغّلات Kubernetes](/book/devops-roadmap/foundations/module-06#65-containers---kubernetes-operators).

## What the project is (ما المشروع)

يأتي Kubernetes بأوليات مدمجة مثل `Pod` و`Deployment` و`ConfigMap`، ودعمه للحالة (Stateful) عام، فيصعب تشغيل التطبيقات التي تحتفظ بحالة والتطبيقات المعقّدة مثل قواعد البيانات والأنظمة الموزّعة دون عمل إضافي كثير.

ونمط التوسّع الذي يعالج ذلك هو **Operator (المشغّل)**: امتداد برمجي لـ Kubernetes يستخدم موارد مخصّصة لإدارة التطبيقات ومكوّناتها، فيجسّد المعرفة المجالية في البرمجيات. وهو في أبسط صوره وحدة تحكّم (controller) تراقب أحداث مورد مخصّص (custom resource) في واجهة Kubernetes البرمجية وتتّخذ إجراءات بناءً على منطقه.

## What you build (ما تبنيه)

- تعريفات الموارد المخصّصة (CRDs) التي توسّع واجهة Kubernetes البرمجية بأنواع موارد جديدة يديرها المشغّل.
- منطق المشغّل الذي يراقب أحداث المورد المخصّص ويتصرّف بحسبها، لا في الإعداد فقط بل في عمليات اليوم الثاني (day-2) مثل النسخ الاحتياطي والترقية.

## Before you start (قبل أن تبدأ)

اقرأ §6.5 كاملًا. وتأمّل مستويات نضج المشغّل الخمسة فيه: التثبيت الأساسي، ثم الترقيات السلسة، ثم دورة الحياة الكاملة، ثم الرؤى العميقة، ثم الطيار الآلي، لأن مستواك المستهدف يحدّد ما تبنيه.
