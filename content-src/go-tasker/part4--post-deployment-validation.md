---
title: "Post-deployment validation"
lang: en
chapter: part4
slug: post-deployment-validation
order: 11
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=2215s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=2215s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[36:59] we don't really have any data. Let's first create a new category. Name it as travel description, some description.

[37:08] Click some random color and click on create character. And the category is created successfully. Who to do then and

[37:15] create a new task let's call it task one. Description priority let's keep as low. Category will be travel and due

[37:24] date something like 13th August. And let's also test whether we are able to upload our files or not. Let

[37:32] me select some PDF which is this. And click on create task. And the task is created here. The priority is low. The

[37:40] category is travel is the due date. And it says that it has one attachment. And if we click on edit and if we click on

[37:48] the download icon here, we can actually access the file because we have set up our presended URL flow, right? And we

[37:55] can also edit our task. Can make the description updated. Right? That's also fine. Let's create a new task. Task two

[38:03] description. Description. For this, let's create the priority as high category. Let's leave it as empty. And let's select the due date. No files. And

[38:13] after this, we can let's say complete the task two. And this is completed. It shows the strike mark. And if we go to

[38:21] our dashboard now, we can see that we have totally two tasks and one of them is completed. Zero active, zero overdue

[38:30] and these are all the categories that we have. All right. So with that I think all our functionality is working fine.

[38:36] We can also test our comment flow. Go to comments and let's say random comment and the comment is added. Second

[38:45] comment. The comments are also working fine. And if we want to take a look at the data, we can go here, go to our

[38:52] dashboard, go to databases and select tasker pg. And if we click on studio, we

[38:59] can actually explore tables that are created and all the data inside them. If we select to-do categories, we can see

[39:06] that we have one category and the name is travel. Right? So inside civil dashboard you can also access your

[39:15] databases. You can modify things, you can add things and update things etc etc. Now let's do one thing. Let's also

[39:22] test our chrome flow. So for that we have to go to our tasker API application and let's click on create chron. The
