---
title: "Backend production settings"
lang: en
chapter: part4
slug: backend-production-settings
order: 8
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=1403s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=1403s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[23:29] using our package conf. At this step, instead of getting key value pairs, seala returns us for each prefix. If it

[23:38] is a common prefix, then it returns a map of all those variables. For example, if we go to our env, we have different

[23:45] different prefixes, right? For example, this one all the configs related to database, we are prefixing with

[23:52] database. For this, instead of returning separate variables like database host or database.port, port database dot user

[23:59] which we get in our local right that is not the behavior that happens in production when we deploy our app to ser

[24:06] and that is the reason we are adding a little bit of special handling because it returns us a map a stringified map of

[24:14] all the variables for a certain prefix and that is why we have added an extra step here which goes through that map

[24:23] and it passes each variable and finally after it stores all the variables inside this envir. We loop through all of them

[24:30] and we manually set those variables inside our conf instance. That is an extra thing that we need to add here. So you can take a look at this file which

[24:39] is config.go. This is just looping through the map and since it is a string version of map it is not an actual map.

[24:46] A map in the form of a go data structure. We have to parse it as a string and take out all the values from

[24:54] it. And that map can also have nested maps because in if you go to observability go inside observability

[25:02] config we also have nested config which is logging new relic and health checks that's why inside our maps we'll also get nested maps for that also we are

[25:11] handling it here by looping through all of them and finally collecting them inside envirs and loading them here.

[25:18] That's a couple of extra steps that I have added in this file that you can take a look. And finally for our radius

[25:26] instance in local if you see we have not provided a password for our radius instance. We are just providing host

[25:34] name and port but when we create a radius instance in seala by default it comes with a password that's why we have

[25:43] to take into account the password of the database. That's why I have added another variable which is tasker radius password and we are loading it inside

[25:52] this strct which is radius config and wherever we initialize our radius client with the address we also have to pass

[25:59] the password in local of course it will be an empty string which is not a problem but when we deploy our app to prod the password will be provided and

[26:07] it can take from that and those are pretty much all the changes that I had to do for deploying our application successfully. So with that preparation

[26:16] we can go ahead and start our deployment process. So let's go ahead and create front-end app first. Let's click on
