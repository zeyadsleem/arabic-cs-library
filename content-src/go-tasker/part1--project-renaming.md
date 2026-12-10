---
title: "Project renaming and setup"
lang: en
chapter: part1
slug: project-renaming
order: 2
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=451s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=451s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[07:32] want to do is let me run on install so that we install all our TypeScript packages that are in the packages folder

[07:39] and in the front end folder so that while developing we don't get any type errors and such install that will create a node modules here and after that let

[07:48] me also run so that uh it builds a couple of things and we don't get type errors while we are developing after

[07:57] that we have to rename stuff since we have named the project boiler plate here So everywhere if we search for the

[08:04] string boiler plate plate we'll see it everywhere because that's the name of our boiler plate project and what we

[08:12] want to do we want to change the name boiler plate to tasker because that's the current name of our project. So let

[08:20] me just do a universal replace. We'll select all the strings with the name boiler plate with and replace them with

[08:28] the name tasker and hoping it does not break anything. Right. So, let me just clear up this readme file since that was

[08:37] applicable for the boiler plate. And we'll keep this blank and we can refill it later on. Once we have replaced the

[08:45] small case boiler plate, let's just also look for the upperase boiler plate in case there are any. And it did find a

[08:54] couple of instances where we are using the uppercase boiler plate.

[08:59] Let's just replace that with uppercase tasker. Great. Now, how about this? I think this tasker replace that also.

[09:09] Okay, I think with that we have all the instances of boilerplate replaced with tasker. We have an error here. This

[09:17] tasker open API contacts. Let's check the package.json of this. Uh this is

[09:24] correctly resolved. I think uh the replacing messed up this part the package.json. So this should be / zord

[09:33] here. Let's also check the zord package if the package json is fine there. And the package dojson of our front end.

[09:42] This looks fine. And let's run one install once so that it can resolve all

[09:49] the renamed folders and files. Taskor not found. The name is fine to visual

[09:57] Zord. This looks fine. And inside open API. This also looks fine. So let's just go ahead and run a cleanup once so that

[10:06] we don't have any residue of the previous package names. For that we run bun cleaning. That will clean up all the

[10:13] node modules and ts config caches. And from the root also we can delete the

[10:20] burn.log file. Okay. After this, let's run one install again. And after that, if you run our development server,

[10:27] everything should be running fine. And we have renamed our project to task.

[10:31] Okay. And if we go inside back end and go inside apps/backend

[10:39] and try to run our server, I think we have to rename. We got this error because we have not renamed our folder
