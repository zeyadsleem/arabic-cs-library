---
title: "Use-Case Project: GitOps Continuous Deployment Automation (مشروع حالة استخدام: أتمتة النشر المستمر بـ GitOps)"
lang: ar
source: https://devopsroadmap.io/projects/deployment-automation
---
# Use-Case Project: GitOps Continuous Deployment Automation (مشروع حالة استخدام: أتمتة النشر المستمر بـ GitOps)

هذا المشروع تطبيق عملي لما يشرحه [النشر المستمر - أساسيات GitOps وArgo CD](/book/devops-roadmap/foundations/module-06#68-continuous-deployment---gitops-and-argo-cd-essentials)، ومقاربة GitOps فيه هي موضوعه لا تفصيلًا جانبيًا.

## What the project is (ما المشروع)

GitOps مقاربة حديثة لإدارة البنية التحتية ونشر التطبيقات بطريقة تصريحية، وتستعمل Git **مصدر حقيقة وحيد** (Single Source of Truth): لا عمل يدوي غير متتبَّع خارج Git، وكل تغيير يُتتبّع عبر Git.

وفي النمط التصريحي (Declarative Style) تُوصَف التهيئات باعتبارها الحالة المرغوبة، ويتولّى النظام، مثل Kubernetes، جعل الحالة الفعلية مطابقة لها.

## What you build (ما تبنيه)

- مستودع Git يحمل التهيئة التصريحية التي تُنشر منها التغييرات، فما ليس فيه لا يُنشر.
- Argo CD يراقب المستودع باستمرار، ويكتشف أي انحراف عن الحالة المرغوبة، ويحاول مواءمة الحالة معها.
- كائن Application في Argo CD يصل ما في المستودع بما يعمل على العنقود.

## Before you start (قبل أن تبدأ)

اقرأ §6.8 كاملًا، ومعه [النشر المستمر - مقدّمة وحلول في السوق](/book/devops-roadmap/foundations/module-06#67-continuous-deployment---introduction-and-solutions-in-the-market) لتفهم نموذج السحب (Pull Model) الذي يعمل به Argo CD، و[إدارة تهيئة Kubernetes](/book/devops-roadmap/foundations/module-05#56-containers---kubernetes-configuration-management) لأن Argo CD ينشر مخططات Helm وموارد Kustomize.
