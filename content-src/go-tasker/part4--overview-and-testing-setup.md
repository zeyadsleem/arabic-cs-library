---
title: "Overview and testing setup"
lang: en
chapter: part4
slug: overview-and-testing-setup
order: 1
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=16s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=16s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[00:22] integration tests, which means we will be setting up Docker containers for our repository layer. And we are going to

[00:29] test all our repository methods that we have defined. And for that I am going to write all the tests for to-do

[00:37] repository. And I'll leave the rest of the repository for comment and the category repository up to you. So you

[00:44] can take a look at the pattern that we are following in the to-do repository tests and you can write your own tests by following that. After that we'll go

[00:53] ahead and deploy our application using seala using the database offering the

[00:59] radius and chron processes and object storage everything that we have set up so far and one more thing is I have gone

[01:09] ahead and set up a front-end application for our tasker back end so that we can

[01:15] take a look at how the whole client interaction would work even though we'll not be following how to build the front

[01:22] end step by step which you can take a look at the codebase and figure it out yourself since it's a backend focused project. Let me just start the dev

[01:31] server and we can take a look at how the front end looks like so far. Right. Once we run bundde dev it starts all servers
