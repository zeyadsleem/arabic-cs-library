---
title: "Secrets, encryption and rotation"
lang: en
chapter: configuration
slug: secrets-and-encryption
order: 59
source: "https://www.youtube.com/watch?v=GR9NtirPXyc&t=1740s"
---

> **Lesson video**
>
> [17. Production-grade Configuration Management](https://www.youtube.com/watch?v=GR9NtirPXyc&t=1740s)
> — from 00:29:00 to 00:36:11 of the recording.

[29:02] changes in our config and that will reflect in the behavior of our application. So if we take an example of our database pool size in your development environment when you are running in your local host you can set your pool size max pool size for 10 and
[29:22] it mostly works fine while you are testing your application while you are developing your application you don't really face any issues because local host these days most people have high-end devices and it can it has a lot capacity for these kinds of things. But
[29:39] on production, you have set the connection pool size to 50 because you have to cater to a large user base and you might get traffic spikes in different different times. So you have to be prepared for that. So you have set a higher database pool size in your
[29:57] production environment. Similarly, in your staging environment, you have set the pool size to two because even though in staging environment, our number one priority is to mirror the functionality and the capabilities of our production environment as much as possible so that we can catch issues earlier. We can
[30:15] understand our production system better. But running a similar system which functions exactly like our production systems will cost the same amount when it comes to our cloud costs and that's not something a lot of teams want. We want to save as much money as possible
[30:34] when we are talking about cloud costs. So in our development environment our another set of priority is minimizing our cloud costs. So database pool size since we already know that a staging environment is usually is used by our developers or our testers. So we can
[30:53] take some decisions like keeping our database pool size to minimum and we can accommodate some kind of delay there but we'll save a lot of money in our cloud costs. And the last thing that we have to talk about when we are talking about
[31:06] config management is security. These are pretty obvious points, but just for the sake of covering all the scope, I'll mention these. Never hardcode your secrets. If you have secrets like your production database URL, the API key of your clerk service or your email delivery service or your payment
[31:30] processing service, you should never hardcode those secrets in your codebase, right? It's pretty obvious. I don't even have to explain why you should not. Second thing is if it's possible always try to go for a cloud secrets management service something like as I showed
[31:49] earlier hashikorp vault or AWS parameter store or Azure key wault or Google secret manager. It's always a good idea to overengineer when it comes to security of your backend application. These services they already handle things like encrypting all your configs when they are stored in their storage.
[32:12] It does not matter where they store your config but whenever they store it they encrypt it and then they store it somewhere in any kind of database or any kind of storage. Similarly, when they are in transition, when you make an API call and you fetch all the configs, they
[32:30] send you the encrypted one and with your private key which is stored in your infra or your GitHub action or your repository secret or your Kubernetes environment there they are decoded and then you use them. So they are encrypted when they are stored and they are also
[32:47] encrypted when they are transferred from one point to another when you are fetching them. Now these are essential security features and when you use a cloud provider like a vault or as parameter store all these things are already taken care of and you don't have
[33:01] to think about these. Third thing is access control. If you have a fairly large developers team you should take some time to strategize who should have access to all your configs following the rule of least privilege. Developers who are working on front end, they should
[33:21] only have access to all the configs that they need for functioning things like the API URL of the back end and different different API keys for front- end integrations etc. And if you have backend engineer, they should only have access to your databases, your radius
[33:41] instance, your elastic search, etc., etc. But something like configs for accessing your cloud instances, your EC2 instances only your DevOps team should have access to those. So following the least privilege principle, you should strategize your access control and you should also have things like rotation
[34:00] periodically. You should rotate all your configs, all your API key secrets, all your JWT secrets and things like these so that they are not very prone to leakage. And the last thing that I want to mention here is validation. Most of the times that I have personally seen,
[34:16] we don't always validate our environment variables or whatever source our configs are coming from. Let's say if we are using env we load all the variables in our environment and we just access it using process env dot whatever the name of the variable is. But one of the key
[34:40] strategies that can help decrease a lot of headache is when you are loading your config which is usually the start before your application starts after it is deployed you should validate all the configs does not matter whatever source they are coming from if they are coming
[34:56] from they are coming from AWS parameter store if they are coming from a file let's say config.l ML file always validate them using a proper validation library. If you have a TypeScript back end then you can use ZOD. If you have Go, you can use Go validator playground
[35:14] library, any kind of validation library that your programming language, your framework offers and properly validate all the variables depending on which ones are mandatory to provide, which ones are optional and you're setting the default in your application code and thinking about all these different
[35:31] scenarios. Always validate your configurations. I have learned this the hard way. It can cause a lot of damage. It can cause a lot of confusion in your production environment because it's not very easy to spot that you have a mandatory environment variable requirement but you were not able to
[35:51] provide it and now your production system is either breaking or behaving in a strange way because it does not have access to a particular environment variable. If you were to take one thing from this video, this is the most important part. Always validate your
[36:09] conflicts. Does not matter where they
