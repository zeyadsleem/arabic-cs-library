---
title: "Deploying on Sevalla"
lang: en
chapter: part4
slug: deploying-on-sevalla
order: 9
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=1580s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=1580s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[26:23] create an app. And here uh we'll choose git repository since we have our code in git. For now I'm going with public

[26:30] repository since this is just for the demo.

[26:33] when you deploy if your application is private then you can select private repository and you can give your permission and you can deploy your app

[26:42] so that the next time you push something to your repo your apps are automatically deployed but for now I'll be going with

[26:49] public repository the repository URL will be tasker github.com tasker paste it here the branch we'll keep as main

[26:58] application name we can call as task Tasker front or tasker web and location

[27:06] we'll choose Mumbai but depending on where you are you can choose the location and then resource I'll go with the cheapest one and let's click on

[27:14] create after our front-end application is created one thing we have to change is the environment variables so let's

[27:24] click on add environment variables we'll see import env projects personal tasker apps front end And I'll select my

[27:33] env.lo. And here publishable key is fine. And API URL this we have to change but we don't have our back end created

[27:42] yet. So we'll have to come back to it later. Then this should be production.

[27:47] One thing you have to keep in mind is you should not leave double quotes here.

[27:51] So make sure you remove those. And let's click on save. After this let's create our backend first. Then we'll come back

[27:58] and provide our back end URL inside a front- end environment variable. First let's copy our front end URL that we can provide it in our backend course config

[28:08] to allow this origin. We click copy and go to our dashboard again. Applications and add application. Similarly, I'll

[28:15] select public repository. Then our GitHub repo branch is main name is Tasker API. Location is again Mumbai for me and resource is the cheapest one.

[28:27] Let's click on create. After this is created, one thing we have to change is go to settings and then build and from

[28:35] update build settings. The path we have to change to / apps/backend because that's where our back end lives

[28:44] and that is where we have created our nixpextoml file. Let's click on update and finally

[28:51] let's go to environment variables and click on add environment variable and we'll click import and we'll import

[28:58] whatever environment variable that we had in our local then we can edit the values and select the env file and these

[29:06] are all the variables let's just go through all of them and let's see what all we have to change env let's make this production port

[29:14] 808008008008008008008008008008000 is fine read timeout right timeout idle timeout is fine allowed origins. We have to paste whatever that we copied from front end

[29:22] URL here of the slash and database host for this. This is our local. So we'll have to actually create a database and

[29:30] provide that here. So let me create the database in a new tab. Let's go to databases and create a database.

[29:38] Postgress will be our database. Version 17 is fine. Database name we'll make as tasker. Database user password is fine.

[29:46] And then the name of this instance will be task Eg location again Mumbai.

[29:52] Resource again the cheapest one will work. Let's click on create. And after this is successfully created we'll get

[29:59] all these configs and we can paste that here. So first let's copy the host and paste it inside database host. Next up port is 5432. That is the default port.

[30:10] That is fine. Database is tasker. That is also fine. Then we'll copy the user.

[30:15] This will be the user and the password and we'll paste the password here.

[30:20] Database name is tasker is fine. SSL mode we can keep as disabled. Open connection idle connection max light time max idle time these are fine. clerk

[30:28] or secret key that's also fine. But one thing you can keep in mind is if you go to your clerk dashboard when you are

[30:35] actually going to production when you're deploying your app uh and you're expecting real user traffic you have to actually go here and create a production

[30:44] instance using clerk and you have to provide those keys whatever keys that you get here you go to API keys you have to provide those keys which will say PK

[30:54] live and here also the secret key will also say live but here we are still using our dev secret key and our dev

[31:02] publishable key because when you go to production you'll actually have to provide your domains etc to clerk and since we are not creating our own

[31:11] domains here we are just using whatever default domains all assigns us we'll be using our dev environment for our cler but when you are going to prod you can

[31:20] replace that with your broad keys all right recent API key is fine we can keep whatever we have here radius we'll now

[31:28] have to create a radius instance. Let's go to our seellar dashboard. Databases and add database. We'll select radius

[31:35] version 17 is fine. Database name, let's make this tasker. Database password. The default one is fine. Name of the

[31:43] instance will be location, I'll select Mumbai. And by default, the cheapest one is fine. Then click on create. And now

[31:51] we'll need three things. Host and the port and password. So first let's copy the host. And in the radius address, you

[32:00] can keep the port. The port is the default port which is fine. But in the first part before the colon, we can

[32:07] paste our host. And then let's also copy the password of radius and paste that here. Then this part is fine because at

[32:16] the start of the series we created an object storage instance in seal. If we go here the dashboard, if you go to

[32:23] object storage, we already have a object storage a bucket named tasker. So we can keep that that is fine. If you want you

[32:31] can keep another bucket for your pod instance but that depends on you. And that will take care of access key ID, secret access key, upload bucket and endpoint URL. These are all fine.

[32:42] Service name, this is for our observability config. Service name is tasker. It's fine. Environment we'll

[32:49] make as production. Logging level this should be info and logging format now should be JSON since we are going to

[32:56] prod license key we can keep the same one. Log forwarding is enabled.

[33:00] Distributed tracing is enabled. Debug logging is false and health checks is enabled and we are checking database and

[33:07] radius. Okay with that everything looks pretty good. Let's click on save here.

[33:13] Right now let's come to overview. With this we can start our deployment for our back end now. So let's click on deploy

[33:21] now and deploy application and let's copy our backend URL so that we can provide it as our front-end environment variable because that front end needs to

[33:30] communicate to front end. But before that we have to add our connection to our database and our radius instance

[33:36] because seala internally uses Kubernetes and other form of networking behind the scenes. Since we are using internal

[33:43] networking so that our API service and our database and radius can talk to each other that's why we have to manually add

[33:51] the connection here. Let's select PG first add connection and similarly let's also add our radius instance and with

[33:58] that we have connected a database instance and our radius instance to our API service and with this only our API
