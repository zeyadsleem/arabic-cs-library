---
title: "Deployment preparation"
lang: en
chapter: part4
slug: deployment-preparation
order: 7
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=1193s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=1193s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[19:57] don't break anything later on. Video over. Great. Now we can start with our

[20:04] deployment. So let's go to seala dashboard. We are going to use seala for deploying our backend front end database

[20:12] radius our chron processes and our object storage. Pretty much our whole infrastructure is going to be on seala.

[20:18] But before that we have to do a few things. The first one is when we deploy our both front end and back end to

[20:25] Savala. They have a set of default configs and since we are using a monor repo our build path our commands

[20:34] everything will be a little bit different. That's why we are providing our own config which is going to get picked up when our applications are

[20:42] getting deployed. For that we need a couple of things. First at the root of our project we need to create a file

[20:49] called nyxpax.comtoml because uh suala uses nixpacks behind the scenes for the default deployment we

[20:57] need to create a override file called nixpacktoml and here we can define a couple of things the first we are saying we need

[21:05] nodejs version 22 and we need bun as our package manager. Next up working directory is / app. This is something

[21:13] that comes with relation to docker. Then these are the commands that we want to run before we start our app. Our front-end app which is first is the bun

[21:22] install using our lock file. And then we want to build these two packages first which is our open API package and our

[21:30] zord package because our front end depends on these two for all the API calls and contracts and schemas. That's

[21:37] why we need to build these first and finally we cd into the front end directory and we run build command so

[21:45] that our front end app which is using wheat with react it gets built and finally we are using our start command

[21:54] to start our front-end server. We are also setting an environment variable which is called production is not important. Now this is for our front

[22:02] end. Similarly, we also need another file with the same name called nixpacks.toml inside our backend folder which is related to deploying our

[22:11] backend application both our API back end and our chron processes. For this we are saying we need go the go runtime.

[22:19] Then we want to run this command first which is go download to download all our packages which is listed inside go which

[22:26] are all of these. Then finally we want to build two applications. Post is our API back end which is /d/tasker

[22:35] which is here and another is our chrome back end which is going to get triggered by a separate process is going to be

[22:43] completely different from our backend process and that is to trigger our chron jobs and finally we want to start our

[22:50] backend service using tasker. Once we build our application since the folder name is tasker this is what the name of

[22:58] the executable will be which is tasker and here we are providing some configs with these two our front end and back end will be able to get deployed

[23:07] successfully. Then one more change that we need to do which we did not cover in the previous videos are inside internal

[23:14] if we go to config after I deployed my back end in seala I noticed a behavior which is when we are loading our configs

[23:21] into our strcts at this step which we have inside our load config function when we call this k.load load which is
