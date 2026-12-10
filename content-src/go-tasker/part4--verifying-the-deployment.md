---
title: "Verifying the deployment"
lang: en
chapter: part4
slug: verifying-the-deployment
order: 10
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=2043s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=2043s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[34:06] service will be able to talk to our databases because if you go here and if you go to your connection details we

[34:14] have disabled our external connection which means that even if someone over the internet has access to all of these they still cannot not connect to our

[34:22] database. They still cannot access our radius instance because this is an internal connection. So all our database back end and radius instance they are

[34:32] connected internally through docker and kubernetes networking which is not exposed to the outside network the internet. That is one benefit of

[34:40] deploying like this. Great. Our backend deployment is in progress. Meanwhile, we can go and start our front-end deployment and go to web here. And let's

[34:49] add our backend environment variable here. Edit variable is the one we copied. Let's remove the slash. And

[34:57] let's click on save. And going to overview. Let's click on deploy now.

[35:01] Deploy application. And here we don't need to add our connection to our back end. And the reason is our front end

[35:08] will be connecting to our back end over the internet through HTTP. and we are using authentication mechanism like

[35:15] clerk etc etc. So we don't really need to restrict our connection to back end internally. So both our front end and

[35:23] backend services are currently being deployed. So you go to applications you can see that our back end is already

[35:31] deployed. You go to deployments and click on this. You can take a look at the logs. You can see that docker image is pushed successfully. deploying web

[35:39] process config is validated and we can see our application logs here which is

[35:46] not too much but we can actually take a look at our actual logs in our New Relic dashboard since we are forwarding all

[35:54] our production logs to New Relic instance so that we can manage all our logs our traces our metrics everything

[36:01] centrally in one place and to quickly verify that our backend service is deployed and is running we can paste the URL that we got here and click on enter.

[36:11] You can see that we are getting this response which says that our route not found which is actually coming from our back end. But once our front end is

[36:19] deployed we'll be able to test if both front end and back end is working fine or not. Let's see what is the status of front end deploying web app. So let's

[36:28] wait a while until this gets deployed and then we can get started with testing. And after 3 minutes 20 seconds,

[36:35] our front end is also deployed to. So we can actually click on this link and make sure it is running. And we have our page

[36:43] here is our landing page. So let's see if we are able to sign in or not. Let's click on sign in. I'll continue with Google my account. Let's continue. And

[36:52] we are able to see dashboard. So let's see if everything is working fine or not. Everything is empty for now because
