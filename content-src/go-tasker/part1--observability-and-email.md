---
title: "Observability and email"
lang: en
chapter: part1
slug: observability-and-email
order: 4
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=885s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=885s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[14:45] we'll need our new reel license key for our logging monitoring and observability setup so I'll just sign up with Google

[14:54] and create an account using my Google account oh I accidentally went with sign in. It should be sign up. Select our

[15:02] Google account. And you can choose your region. Let's go with United States.

[15:07] After signing up, you will land in your dashboard. And the thing that we need is a license key. So let's select go. And here we will have to create a new key.

[15:20] And after this, you have to copy this key since it will be only available one time. So let's copy this and let's go to

[15:29] our app observability and our license key. Let's paste it here. Okay. Now going back. We don't need a user key now. Right. So we can close this now.

[15:40] Let's just crossverify if we have the key here. So this is the key that we created for ingesting data into our New Relic instance. And that's all we need.

[15:50] We can come back to this later. And when we click on APM and services, we'll find the name of our service here which is

[15:58] tasker. Once we start ingesting data into our application, we'll test that part at the end of our project. But for

[16:05] now, that's all we need. Now let's go to recent. We need resend for sending emails to our users. Go to sign in and let's log in with Google an account.

[16:17] Continue. After signing in into recent, you'll land in your dashboard. And since I had already uh used this account, I

[16:26] have some reports available. But for you, it will be blank. And you can go to here at the API key section. I have this

[16:35] key already created. So you can just go ahead and create a new key. Let's name it tasker permission. Let's give full

[16:42] permission and click on add. And let's copy this. Going back. Where is the recent key? All right, let's paste it

[16:49] here now. All right, that's all we need for our recent integration. Then we'll need access to an object storage. So
