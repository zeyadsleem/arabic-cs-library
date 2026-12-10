---
title: "Project overview"
lang: en
chapter: part1
slug: index
order: 0
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=0s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=0s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[00:00] In this series, for the next few videos, we are going to build a task manager,

[00:06] kind of a to-do management app. Now, it sounds a little too basic and there are

[00:13] already a lot of tutorials covering this kind of projects like basic CRUD API

[00:19] etc. But we are going to do this project a little differently because in the last video we built a production grade go

[00:29] boiler plate. I have pushed the GitHub repository here and this boiler plate has a go back end and a react front end.

[00:38] And in the back end we are trying to cover as many production use cases as possible. things like uh logging,

[00:45] monitoring, observability, transactional emails and background jobs using radius and authentication middleares, advanced

[00:54] database query patterns, config management, clean error handling and a lot of other patterns. On top of that, we have built this codebase as a

[01:03] monorreo and we have first class tooling support for TypeScript based tools.

[01:09] Tools like TS rest for our open API generation. By the time we finish this project, we'll have this very clean open

[01:18] API interface where we can test our APIs and a lot of other features that a typical production grade backend has.

[01:26] And that's why I think this project uh is very different from all the other existing projects in YouTube which shows

[01:33] you how to create a to-do management app basic CRUD app. But we'll try to cover all the other stuff surrounding a basic

[01:42] CRUD app which makes a project which you can call production grid. And next we built this boiler plate in the last

[01:50] video but we did not really see how all the different modules all the different features come together how they actually work why we did certain things the way

[01:59] we did it and because of that I thought of starting with a project which does not go too heavy on the business side on

[02:08] the business logic so that we can build something we build something useful we build something robust enough but the

[02:16] business logic is light enough and relatable enough that we understand our project structure better. We understand

[02:23] our boiler plate better how everything comes together so that from the next video we can pick up some advanced SAS

[02:30] backend or any complicated project once we have internalized all the different modules of this boiler plate. So what

[02:38] does this project have? This is the landing page. It a typical landing page of a to-do management app. And we have authentication using clerk. We can sign

[02:47] in with Google. After sign in, we'll land in the dashboard. And here we can see all our statistics. How many tasks

[02:55] we have created, how many tasks are active, how many are overdue, how many are completed. We can see all our created categories and all our created

[03:03] tasks. Here, if you go to view all, we'll land here, which is the to-dos page. And we can edit a particular

[03:12] created task. We can edit the name, description. We can change the status, change the priority and the category. We

[03:19] can also add files. For example, let's say we can upload the file. And then once the file is uploaded, we can click

[03:27] on it and view the file. Right? So that's about todos. We also have categories. We can create categories. We

[03:34] can see all the created categories. We can create a new category which will have a name, description and color. Also support for custom colors. Then we can

[03:43] also create a new task which will have a title, description. We can choose the priority, category, what is the due date of the task and we can add additional

[03:51] files. The files will be uploaded to S3 or at least an S3 compatible object storage. We'll be using Savala object

[03:58] storage for this project with an which is an S3 compatible object storage and behind the scenes it uses Cloudflare R2.

[04:06] Then we also have settings page which provides some features to manage your user account. And we will not be

[04:15] building the front end of this project in this series. We will just be focusing on the back end side. I'll go through

[04:22] all the modules step by step in the back end. But uh by the time I finish this project, I'll also add the front- end

[04:30] code in the repository since it is a monor repo and you can test it out in your own local. You can change things

[04:36] and you can enhance it or modify whatever you want. On top of all the features that we saw just now, we also
