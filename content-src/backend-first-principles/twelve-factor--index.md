---
title: "The contract your backend already signed"
lang: en
chapter: twelve-factor
slug: index
order: 112
source: "https://www.youtube.com/watch?v=2_fcv3-XfN4&t=0s"
---

> **Lesson video**
>
> [28. The Twelve-Factor App](https://www.youtube.com/watch?v=2_fcv3-XfN4&t=0s)
> — from 00:00:00 to 00:15:00 of the recording.

[00:00] So far in this playlist, I have taken a lot of decisions and prescribed a lot of ways
[00:08] of how a backend or an application should be built. And I have never really stopped to defend them. For example, why configuration goes in environment variables, why the server binds a
[00:23] port. why logs go to the standard output why processes have to be stateless and why when you
[00:33] kill a process nothing should be lost a lot of these decisions in a lot of videos so
[00:40] today now that we are approaching the end of the playlist I want to show where a lot of those decisions are coming from. And a one line answer to that is it's called a 12 factor app. It's basically 12 rules that was written in sometime 2011 by the people who are running
[01:02] one of the first cloud platforms, which is Heroku. To summarize it in two sentences, a 12-factor app is a contract between your application,
[01:13] your backend and the platform that runs your application. It states what must be true about your app so that any machine, any platform and any
[01:24] new teammate of yours can run it, they can scale it and they can update it without any kind of surprises. Every platform that you will ever deploy to today, They assume, they expect that you
[01:39] follow all these rules directly or indirectly. For example, it all started with Heroku. They started expecting, assuming it first. Why? Because they wrote it. They wrote the original 12-factor app document. Then Docker also assumes it. Kubernetes also assumes it. Render, Railway, Fly, Cloud Run, App Runner, Vercel, Netlify, does not matter what cloud
[02:06] platform that you're using today. They all, in some parts, they assume that you follow these rules. And some of these rules have become so common as a standard practice of our development that... People don't really refer to the original source like tell factor app when they are following
[02:26] these practices. They just know that these are the rules that you are supposed to follow. This is part of your development, which is a good thing. It's a good thing because it has become such a standard that you don't need to remember that it is a rule.
[02:40] It's just how things work. so for example when a platform says that we inject configuration through the environment or when they say write your logs to the standard output so that we can collect them all of these things that is coming from these thread rules or the source document if you
[02:59] follow these rules these 12 factors then every one of those platforms operating in every one of those platforms becomes very easy because instead of fighting with them for all these standards you are already sticking to the standards which they expect in the first place this video is partly a history lesson but it is also a map of the contract that
[03:25] you are already following but we are just giving it a name giving it a concrete presence so that you have a better mental model of thinking about the whole architecture so before we start we need to define the scope as usual this document this 12 factors app document
[03:44] This is about apps that run as a service. For example, web apps, APIs or anything deployed somewhere that can be reached over a
[03:55] network by the internet. And it can be in any language. It can use any database or any kind of queue. It does not matter. Things like desktop software or mobile apps. Those are out of scope for this video because this is primarily about backend which are
[04:15] primarily services. The list of the 12 factors. They are mostly about the interface between the application and the platform it is running on. They are not a list of everything that is good in your software. For example, principles like DRY, which means do not repeat yourself or KISS, which means
[04:40] keep it stupid and simple, something like that. They are not the factors. Similarly, we will not make this video about Kubernetes operations or microservice architecture.
[04:53] None of that. we will stay focused on the topic itself, which is understanding 12 factors themselves, without going too deep into any of the branches of that. Now coming back to who exactly wrote this document and why you should take them seriously. This document was written in 2011 when Heroku, one of the first and most famous cloud
[05:17] deployment platform as a service platforms. They were around three years old at that point. By the way, platform as a service. means that you give the platform your code and they take care of the rest, which means
[05:33] taking that code and building that code, preparing your environment, your configuration,
[05:40] your connections to your database, your networking needs, everything, until your application
[05:47] is live on the internet. It is reachable by anyone who types the domain name. That is what a platform as a service does for you. And since they were in that business, in the cloud platform business, they were in a very good situation or in a very good place to notice all these patterns and document
[06:07] them so that the rest of the industry can also benefit from the same patterns. The Heroku team, they probably have watched hundreds and thousands of apps and code bases
[06:20] getting deployed, scaled, breaking in production and getting corrupted across a lot of
[06:27] languages and a lot of frameworks. That is exactly the kind of visibility that they got, which enabled them to write such
[06:38] an impactful standard, such an impactful document that we are still talking about after all these years. So Adam Wiggins, one of the Heroku's co-founders, he wrote all those patterns as 12 factors
[06:54] and published them at 12factor.net in 2011. now to understand why this document needs to exist or needed to exist at that time you
[07:05] have to remember what deploying an application, deploying any kind of service was like
[07:12] at that time. Some of you were probably around that time. Most of us, including me, we were not developers at that time. So we can only read from people's experiences. So this is what it looked like. Anyone who wanted to deploy their app over the internet, This is what they had to go
[07:35] through. They had to rent a server. Or even worse, they had a physical machine in their offices. Because even though AWS existed back then, it was not as common as of a standard that
[07:51] it is today. Cloud was not as of a standard. People still operated from their local servers. Servers that were actually physically present in their premises. So they either rented a server through some vService, whatever was popular during that time, which did not have all these features that we have today.
[08:15] Or they had a physical machine somewhere in their premises. Then someone would install the operating system by hand, something like Ubuntu or whatever Linux operating system they wanted to host their server in. then they would have to install the language runtime by hand because whatever language
[08:36] they have written their service in whether it is java or go or python the operating system
[08:43] would have to have that runtime to run the service Then the database has to be installed and some other supporting libraries. Then the application itself would have to be copied into the machine, sometimes using
[08:59] FTP, which is called File Transfer Protocol, which is very famous for any kind of development
[09:06] work during that time. Then people would edit some kind of config file on the server itself manually. using a protocol like ssh every server that was built like this people would call these as snowflake why because all of them were unique they were hand built and they were impossible
[09:28] to reproduce because all of that was done manually step by step by some engineer so if
[09:35] some other engineer tries to reproduce the same steps even through a documented manual
[09:42] there is a very high chance that something will go wrong or something will go different in any of those steps if you are trying to execute all those operations by hand. And even after doing all this, if the machine dies for some reason, then you will have
[09:57] to again start from scratch, either from memory or if you have documented it, then the
[10:04] manual. Similarly, if someone hired a new developer into their team, then just getting started with the code base with the running app with an instance of the app running on their laptop it used to take days and even after that the instance that was running in their
[10:22] laptop that did not match what was running in production and that is where this famous phrase called it works on my machine got popular and people used to schedule their time
[10:36] for any kind of deployment work by freezing any other work that any of the team members were doing. And this document, the 12 factors document, it has a name for things like this, for an
[10:50] app that is built and operated like this. It is called software erosion. Erosion basically means that the app eventually and slowly it stops working even though
[11:02] no one else changed any code. Why for example imagine scenarios like the operating system gets patched with a new release
[11:12] after you update your Linux distribution whatever you are using. or maybe the same server is hosting two different apps and the other app updated a library
[11:24] which started affecting or breaking the second app or if the person who installed or
[11:31] maintained all these complex infrastructure they leave the company and they did not really
[11:38] document every single step or every single change that they did on the app and on the
[11:45] infrastructure which is very much possible. It is impossible to track down every single change that you're making, especially if you're making it manually. So all in all, these 12 factors are your defenses so that your software, your application,
[12:01] your infrastructure is not exposed to erosion. One note before we start with the 12 factors in the whole video is... for 13 years this document was frozen in the footer you can see that it says last updated
[12:16] 2017 and that update itself was also very small and while the document was frozen a lot
[12:24] of changes happened in the developer ecosystem a lot of technologies were introduced and got popular things like containers kubernetes serverless and managed cloud infrastructure everywhere So in November 2024, Heroku, which today is owned by Salesforce, they open
[12:44] sourced this document. They moved this document into a public repo under a neutral organization and they wrote
[12:52] a governance document. and they invited maintainers from other companies including from aws and google cloud
[13:01] so that the whole community can revise it and improve it and bring it to today's standards
[13:08] this is wish from heroku on stage at cubecon november 2024 announcing the same thing the 12 factor app is now an open source project and the community is invited to revise it And that revision is happening right now in public on a branch called Next.
[13:25] It still keeps all the 12 names and all the 12 one-line motos, but it rewrites every
[13:32] factor into a numbered list of principles and separating the timeless principles from
[13:40] the 2011 era and the modern principles, which is more applicable to today's applications.
[13:47] As of today, the day I am recording this, the live site still shows the classic 2011 text and the rewrite is still unmerged and still a working draft. So that's why for every factor. I will talk about the original 2011 text first because that's where it all started.
[14:09] And then we will also see what the community's rewrite is changing about it. What is more relevant in the modern times so that we get the history and also the modernized version of the same principles. So what is the plan for this whole video?
[14:26] We walk through all the factors, all the 12 factors one by one. And for each one, we'll see what it says in plain words, what exact problem that it was
[14:37] trying to fix, and where have we already seen this pattern in this playlist.
[14:44] And after that, what exactly the rewrite changes in that. We will also see what are the factors that aged well, that are still relevant and what aged badly, which means that it does not apply to a lot of things today.
