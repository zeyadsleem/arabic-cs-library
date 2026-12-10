---
title: "Environment configuration"
lang: en
chapter: part1
slug: environment-configuration
order: 3
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=643s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=643s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[10:46] which is still go boiler plate. Let's rename it to tasker. Let's try to run the command again. And we got this huge

[10:55] error which are basically all our validation errors for our config. So if we go inside this file config.go and

[11:03] here we are declaring some strcts for our different different use cases of different different features and we are

[11:10] validating them using required tags using our go validator library. So we have to create av file and provide all

[11:19] these different configs so that we can successfully run our server. And for a couple of them we have to sign up for

[11:27] some services. For example, for getting our secret key, we have to sign up for clerk. For getting recent API key, we have to sign up in resend.

[11:36] For radius, we'll be running a local radius instance for now when we are building our project. But when we deploy

[11:44] our project, we'll be using sealas uh radius database. Same for the database config. We'll be using a local Postgress

[11:52] server while we are developing. But while deploying, we'll be using sealas database provider. For server config, these are mostly static configs like

[12:00] ports and timeout values. Then we have our observability config which will require us to sign up to a new relic

[12:09] account and create a new application there. So those are pretty much all the accounts that we need to create first so that we can populate our envufully

[12:19] start our demo server. Then we'll start building our actual project. We can start with clerk and after signing in

[12:27] can go ahead with your Google account or GitHub account. Here I have already created an app which is called Alfred

[12:35] but let's create a new application and we can name it as task. We'll enable

[12:42] email and Google for now or different different authentication methods that we are allowing our users to use. Then this

[12:49] is the preview of how the authentication screen is going to look like. Let's create the application. After you create the application, you'll get your keys.

[12:59] This clerk publishable key and the clerk secret key. The publishable key will go in your front end where you're going to

[13:08] allow users to authenticate into your application and the secret key is going to go in the back end. Now let's create

[13:16] our NV files in both front end and back end so that we can paste our keys. In front end we'll create a file called env.lo.

[13:26] Sorry it should be local. And the content will be there will be three entries. The first one will be our public key. So let's just copy this part

[13:36] and paste it here. Then our API URL basically the URL where our back end is running and our environment which is

[13:44] local. In production it will be something like broad or in staging it will be like dev etc. Same way let's

[13:52] copy backend key also. And we'll need to create av file. So let's copy our

[13:59] env.ample sample and create a new file called EMBB and paste the sample here

[14:06] first. Now this is our secret key for back end. I'll be deleting all these applications and keys after this video.

[14:15] I'm fine with exposing it. Now this will go inside our secret key for authentication. And we are prefixing all

[14:23] the variables with our app's name so that they don't clash in a server environment. if we are hosting in our

[14:30] custom EC2 instance or something like that right and that is all with clerk

[14:37] after that we'll come back later on to test our o flow but for now that's all we need for our cler integration next
