---
title: "One codebase, declared dependencies"
lang: en
chapter: twelve-factor
slug: codebase-and-dependencies
order: 113
source: "https://www.youtube.com/watch?v=2_fcv3-XfN4&t=900s"
---

> **Lesson video**
>
> [28. The Twelve-Factor App](https://www.youtube.com/watch?v=2_fcv3-XfN4&t=900s)
> — from 00:15:00 to 00:31:40 of the recording.

[15:02] So with that. the factor one which is one code base tracked in revision control and many deploys there
[15:11] are two parts here first one code base tracked in revision control which is the one that is very obvious today Because we cannot imagine our development workflow without a tool
[15:24] like Git and GitHub, Bitbucket, GitLab, whatever that you're using as a service. But Git is the tool that pretty much all of us depend on every single day, every single
[15:37] hour of every single day. But it was important to write it down. It was important to document it. in 2011 so you have to think about the situation about the scenarios during those times
[15:50] because a lot of the production servers that were written during those times they still were just a folder on someone's computer or a zip file with a name like final v2 really
[16:04] final zip So it was important to make this a rule so that people would treat it as a
[16:11] standard and not keep their code in a folder and zip their teammates through email. The second one is the not so obvious idea, which is called many deploys. A deploy, that is the terminology here, basically means one running instance of your application, of your service.
[16:29] Production is a deploy. Staging is a deploy. And similarly, these days we also have some advanced workflows like a separate exclusive deploy per a PR. But primarily speaking, a lot of teams still follow production and staging. But the idea is same code base, different deploys.
[16:49] And what exactly makes them different? It's not the code. It's never the code. Even though there are scenarios where the production is running an older commit as compared
[17:01] to the staging, which is already running the latest version of the code, that can happen. But the point here is all the commits are in the same repository. They are not separate code bases. but something here has to differ between production and staging it cannot be code so
[17:20] what exactly is it that has to be different because in your production it talks to a real database while in local development we start local containers of docker postgres
[17:33] so that our backend can talk to that And the code that we are running in our local and the code that is running in production, they are still the same. So the thing that makes them different is config. That's the part that makes every deploy different.
[17:52] So code is one thing which is shared by every single deploy. But config is the one that is unique to each deploy. Let's say your applications repository is at commit number 100. and let's say your production instance that is currently live on internet that is running
[18:12] the commit 97 because we deployed let's say last friday which was three days ago similarly the staging instance which is only accessible to your internal team that is running the
[18:25] commit number 99 why because we are still testing the code that is going to get released tomorrow But your laptop runs the commit 100. Plus the two commits that you have not pushed yet. So four different deploys but one codebase. Now what happens on the deployment day?
[18:44] Staging moves to 100. Then production moves to 100. Nothing about the deploys themselves changed except which commit of the same repository each one is running at one point. So the takeaway here is if you cannot describe your environment as a commit, as the same
[19:05] code base at these commits, then the pattern is going wrong somewhere and you are going to face issues in the future. The factor also talks about two boundaries. which are if your system is multiple code bases that is not considered an application that is a distributed system made of different applications and each one of those applications
[19:30] should follow the 12 factors on their own similarly if two applications share the same
[19:38] code not in the sense from the same source by code sharing but by copy paste then that
[19:45] is also a violation because shared code should get refactored into some kind of library
[19:52] and it should be used through a dependency manager which is a point from factor 2 but worth a mention here So where does it stand in 2026? The one place where it gets argued a lot is monorepos, which is a very popular architecture
[20:10] these days because many companies, they keep a lot of apps in one repositories.
[20:17] and a lot of people interpret this factor as monorepos being an anti-pattern which i
[20:25] do not agree because if you look at the definition again which says a code base is a repo repository or any set of repositories which shares a root commit And the way to
[20:38] test it is one to one between the code base and the app. So as far as this factor is concerned about, if a monorepo builds five different apps,
[20:49] then it is the same as five different code bases which happen to live in the same repository. But each one of them have their own 12 factors. What it actually restricts, what it actually considers as a bad pattern is same app existing
[21:06] in two places. Not the other way around. Which means the copy-paste sharing of code. That is the anti-pattern here. Then comes factor 2. Explicitly declare and isolate dependencies. Two important words there. Declare and isolate. Declaration means that somewhere in your repository there is a file which lists completely
[21:30] and accurately every library that your app depends on. That your app needs to run. your environment and we already know these files not from a rule but by how we work so
[21:44] if you work in node.js then the file is package.json if you work with go the file is
[21:52] go.mod If you work with Python, then it can be something like requirements.txt or pyproject.depending
[21:59] on which tool you are using. If you are in Ruby, then it can be a gem file. What problem does it solve? If you don't have this file, which we also call as a manifest file, then let's say talking
[22:15] about your local environment, if you get a new laptop or a new teammate joins your team, and if they want to set up your whole application if they want to run it then they have to dig through the whole code base they have to read every single import statement and
[22:32] they have to guess which versions it should run and the versions themselves have clashings between them a lot of issues can easily become a two to three days of constant setup
[22:46] operation But if you have this file, if you have this manifest file, which lists all the dependencies with the right versions, the pinned versions, then setting up the whole machine to start your instance is just one command, which automatically pulls, downloads all the packages, installs it and gets your app running.
[23:08] in the 2011 version it mentions the popular manifest files of those times which is gem
[23:15] file because ruby on rails was very popular during that time so a gem file with bundle
[23:22] install And these days the idea has become even stronger because we not only have these manifest files, which are package.json, go.mod, etc. We also have log files to exactly pin the versions, not just have a range of versions. So we have package.log.json, go.sumfile and so on.
[23:44] Why? Because... The manifest file, something like package.json or go.mod, it does not say precisely which
[23:55] version of the package it wants. It says it roughly needs a list of these packages. But if you have a log file, then it pins the exact version of every library. And every libraries, libraries. Which means the libraries, your libraries also depend on to run themselves.
[24:16] So even if you run your application, which has a manifest file and a log file, after months or years, it is still going to pull and run the same versions. Now comes the second part of that phrase, which is isolation. Let's say we are talking about Python here.
[24:33] And we have a popular library called requests in Python. for making HTTP related operations. Your manifest says, your requirement.dxt says that it needs the requests library version 2. But your app runs against the systems install python where some other tool has already
[24:53] installed requests version 1. And when you try to import it, the import statement finds the systems copy first. So even though you had the manifest, you still did not achieve your expected result. Your app still ran something else than what you expected. So basically, declaration and isolation themselves still break.
[25:19] If you just declare but do not isolate, you cannot expect it to work everywhere. Similarly, if you just isolate but there is no declaration, then you are going to spend your days and weeks trying to reproduce the same version, which you might or might not
[25:35] achieve. Declaration is something that is still very natural because it is part of our workflow. Without it, we cannot start working. or function in our day to day. But isolation is something that is very easy to forget which states that nothing should leak from the machine because declaring just your dependencies is pretty useless if your
[25:58] application ignores it and just uses whatever is installed and available in your system. For example, in the 2011 text, they mentioned for Ruby, it should be bundle exec and
[26:12] for Python, it should be virtualenv so that you achieve isolation. And they only see your declared dependencies. Similarly, they also talk about vendoring tools, which means let's say you have an app that resizes images, a backend app or service. And it uses shell commands to use whatever image magic binary version that your system
[26:37] has, which is a very popular binary to resize images. and on your laptop which is let's say a mac os and you used homebrew to install your
[26:49] packages so homebrew installed image magic version 7 where the main binary is called
[26:56] magic but on the ubuntu server apt installed image magic version 6. where the binary is called convert which has a different set of defaults so the same set of code the same snippet of code it uses shell command on both the machines but they
[27:15] both do different operations because they are two separate programs since version 6 and
[27:22] version 7 since they are major versions they will have a lot of breaking changes a lot of different behaviors Now comes the modern rewriting which is one of the biggest turn
[27:35] of behavior when it comes to the tech ecosystem which is containers. So containers completely change the power and scope of this factor because if you take
[27:47] a docker image then it not just freezes your libraries but it also freezes your operating system. and your system tools and the runtime itself so that is the peak of declaration and isolation
[28:02] that you can ever achieve this is why people say that docker practically solved this factor now comes factor 3 which says that store config in the environment One of the
[28:15] most quoted and most argued topic in the ecosystem. But first, what exactly counts as config? Config is basically everything that is likely, which we have already discussed when we were talking about deploys. So config is something which is likely to be different between different deploys.
[28:39] For example, if we talk about the database connection, the database URL, then when it is running in your laptop, it is connected to your local host, to a database which is
[28:51] running in a container inside Docker. But in production, it is connected to, let's say, Amazon RDS through some kind of internal connection, VPC and all that stuff. But the point is the URL itself is different in both these environments. Similarly, if you use an email provider, then in development you might use something
[29:11] like a sandbox API so that the emails go from some kind of test email.
[29:18] If we look at object storage, if you are using S3, then in local you might use a locally running Minio instance, while in production you would use an actual AWS S3 instance. For Redis, same, in local you would use a container, in production an actual Redis instance.
[29:36] So in all of this, the only thing that is changing is the config. Now comes the question, why keep these parts outside of your code? And how do you actually decide whether these parts should be part of your code base, should be part of your logic, or it should be in your config?
[29:55] And if you go through the document, the factors document, they give a very interesting test, very useful test, which says... Can you open source your code base, your production code base, your internal code base of your company right now at this moment without compromising a single credential?
[30:15] It's not asking, will you do it? It's asking, can you do it? Given a challenge, even for a minute, let's say. So you can take that question and you can apply it on your code base and see what is the answer. If the answer is no, then some kind of config is sitting inside your code, which it should
[30:35] not be. Okay, now that part is decided that config should live outside the code. But where exactly outside? And the factor says that environment variables. and it gives a few reasons first because environment variables are very easy to change
[30:55] between different deploys without you touching a file second they cannot be checked into
[31:03] the repository code itself by accident which is exactly how credentials get leaked every single day. And on top of that environment variables are a standard that is part of the operating system itself. They are not something which is affected by any programming language or any framework.
[31:25] so the same mechanism that you have for environment variables it will work for a go program a node.js program or a rust program a python program or even a very simple bash script
[31:38] as compared to the alternatives that were existing in those times for example java had
