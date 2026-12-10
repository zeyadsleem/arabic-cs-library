---
title: "Cloning the boilerplate"
lang: en
chapter: part1
slug: cloning-the-boilerplate
order: 1
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=281s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=281s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[04:44] have chrome processes. Chrome processes to send users emails about all their overdue tasks and also send them emails

[04:52] about their weekly reports. What how many tasks are completed? how many tasks are overdue etc. Right? So we also have transactional emails and chron based

[05:00] email setups a lot of interesting things to learn and lot of interesting features to build. So let's get started with this

[05:08] project and the reason I built this whole boiler plate I went through the different modules how we connected all

[05:17] the modules together. If you can watch the video in the description about building a production grid boiler plate.

[05:22] The reason I built it was because uh from the next time on uh like for this project, we can just clone the boiler

[05:30] plate and we can get started by building our back end instead of focusing hours on setting the project boiler plate like

[05:38] logging configs and observability and database connections etc. There are lot of components in a typical back end that

[05:46] we do repeatedly. That's why I have put together this boiler plate so that uh I can clone it and get started with all my

[05:54] future projects and you even you can do the same when you are starting either you are following along or you're

[06:00] watching the video and you want to build it on your own at later point of time.

[06:06] That's what I will do uh right now. I'll copy the cloning command and I'll clone it in my local and I'll get started with

[06:14] implementing all the features for our to-do management app. Now going back, let me open the terminal and let's clone

[06:22] it here. Then we'll write the project name. So for this I'm calling this project tasker for managing our tasks.

[06:30] And after the cloning is complete, let's cd into our project with this tasker and open cursor or VS code whatever you're

[06:39] using. Let me zoom in a little bit. I hope it's visible. This is the boiler plate. Uh in the last video I have uh

[06:46] completely explored how we built this backend boiler plate from end to end and also the packages the emails package,

[06:54] the open API package and the zord package. Right? Later on after the video I also pushed a front-end boiler plate

[07:00] which integrates nicely with our back end boiler plate. For example, we have this client which is called API client

[07:07] which takes our contract the open API contract and it consumes it so that we have a type safe client in our front end

[07:16] so that we don't have to manually manage all the URLs all the uh body params the path params query params whatever we'll

[07:23] see how this works in the end of the project but we'll not be building the front end part here okay and this is our backend boiler plate the first thing I
