---
title: "Project goal and overview"
lang: en
chapter: go
slug: boilerplate-overview
video: E4CSP_KixPM
start: 0
end: 601
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=0s"
---

[0:00] In this video, we are going to build a boiler plate for a go based back end and
[0:08] we'll try to make it production grade and by production grade I mean we'll try to include all the modules that a
[0:18] serious or a production grade backend usually implements and we'll implement all of those and by boilerplate I mean
[0:27] we will do this one time all the setups all the project setups, for example, the config setups, the logging setups, all
[0:35] the things that show up in every single project. We'll build all of those.
[0:41] That's called a boiler plate. We'll build all of those and we'll create a GitHub repo and I'll push it there. And
[0:48] from the next time on we'll when we start building projects we will use the boiler plate and that will be our
[0:56] starting point. Instead of doing the whole project setup for every project we'll establish the starting point in
[1:04] this video and that will significantly speed up all our future videos. Now the
[1:11] topics that we will be covering is something that I have mentioned in my back end from first principles playlist.
[1:20] This is the back end from first principles playlist. This is a separate playlist from this one the go based. And
[1:27] here in the backend playlist we talk about all the theoretical concepts that a backend engineer should know to work
[1:34] on a serious production grade project. A backend project. The aim is to implement all those concepts uh in this boiler
[1:42] plate. For example, the routing layer, the serialization and deserialization layer, the authentication,
[1:49] authorization, the validation transformations, middlewares, the request context, handlers, services,
[1:58] repository layers, the logging, monitoring, observability, graceful shutdown, and a lot of things. pretty
[2:06] much all the things that you will need if you are working from a project which is like a small scale or a medium scale
[2:15] or a large scale. This is a very good starting point that we are going to establish today. And coming back to our
[2:22] text stack, the major text stack for the backend framework that we are going to use is echo. Now again I have brought up
[2:30] this point a lot of times in especially the go videos that in the go community there is a lot of push to use standard
[2:39] library for everything and that's how I started creating this boiler plate using
[2:46] standard library and that module was complete there was a lot of extra code and I did not feel like explaining all
[2:54] that code to a beginner I did not have enough justifications for that echo as a framework is pretty lightweight as
[3:01] compared to something like jin is another framework and it does not try to abstract away a lot of things just routing layer and some parts of the
[3:10] validation layer and it reduces a lot of code that way so I feel using a framework like echo makes a lot of sense
[3:19] especially if you're starting out and even if you're not starting out you are an experienced engineer there is nothing wrong with going with a framework like
[3:26] echo this is going to be the framework that we use. The second thing, the second major thing is going to be the database driver. We'll be using PGX.
[3:37] This is a Postgress driver. Uh by the way, we'll be using Postgress as a database. Of course, there are lot of
[3:44] choices for other database. We could go with MongoDB, MySQL, etc. etc. But Postgress is something which is pretty
[3:51] versatile and I've been using it for years and it makes a lot of sense for most kind of projects. We'll be using
[3:59] Postgres as a database and PGX as the database driver. We will not be using any kind of OMS. We will write raw SQL
[4:08] but I'll show that writing raw SQL is not that bad especially with our whole PGX base setup. And next up for logging
[4:18] we will be using zerologg zero log is a logging library even though in the
[4:24] modern go versions we have slog which is a native standard library replacement for all these other logging libraries
[4:33] but logging libraries like zerologg or zap or logus these have been around for a long time and because of that there
[4:42] are a lot of integrations with other tools in the ecosystem. system very good integrations for example zero log and pgx has a very good integration for
[4:51] logging our database based metrics traces and any kind of debugging data and in the same way zero log also has
[4:59] good integration with the observability framework that we'll be using which is new relic so using a separate logging
[5:07] library makes a lot of sense even though standard library is more than capable but because of the ecosystem benefits
[5:14] we'll be going with zero log For validations, we'll be using validator playground. This library, this has very
[5:22] good utility functions for doing some common validations across our handler
[5:29] layer. Again, even though we can write the validation logic ourself, but that does not really make any sense. We
[5:35] already have tried and tested libraries which have been around for a lot of times. So we'll be going with this
[5:42] library for our validation needs. For config management, we'll be using this library called conf, which is a
[5:50] lightweight alternative to something like Viper. If you search for Viper, this is a very good config management
[5:58] library in the Go ecosystem, but it is also pretty heavy in my opinion because it provides a lot of flexibility, a lot
[6:07] of features, a lot of integrations with other tools and most of the time we don't really need that. Especially if you are working in application code,
[6:16] creating your own back end application, something lightweight makes more sense as compared to something like Viper. But
[6:23] if you're building something heavier let's say a library or a application with a lot of integrations things like
[6:30] that then you can consider Viper but for our use case something like conf makes a lot of sense and the reason for using a
[6:40] library for config management is they provide a lot of nice utilities for merging different different configs with
[6:48] priorities and prefixes etc etc. So again reducing a lot of code that we'll have to write ourself but it's not a
[6:57] very critical part even though it is a critical part but it is not a part which we will be dealing with on a day-to-day
[7:04] basis or every day that's why delegating this whole code to an external library makes a lot of sense. Same way if you
[7:11] apply the logic for OMS, ORMS also provide a lot of abstractions. But the reason we are not going with OMS is because dealing with databases, writing
[7:20] queries and dealing with data is something which you will do 90% of the time as a backend engineer as compared
[7:28] to dealing with configs, dealing with validations, dealing with these JSON parsing, JSON sending all these logic.
[7:35] This is one time. You write it once and maybe if you find a bug in the future about any of these modules, you make a
[7:42] change here and there, but that's all about it. You don't really deal with all these modules on a day-to-day basis. But
[7:49] data, databases, queries, etc. You work with it all the time. That's why we're not abstracting that part of our project
[7:58] to a library. We are writing the queries ourself. That's at least my reasoning behind whether to choose a library or
[8:06] whether to go with our own implementation. Now moving on for database migrations, we will be using this library called turn is pretty
[8:15] lightweight one or two files. This comes from the same creator who has created PGX. So they have very good integration
[8:25] even though you can go with other migration libraries like goose and golang migrator. There are other libraries and pretty much all of them do
[8:33] the same thing and there are no issues since it comes from the same creator. I went with turn. Then for our tests we
[8:42] will be using testify. This library provides a lot of useful functions when we are writing our tests. We will be
[8:50] writing tests uh at least some kind of unit integration tests for our application. So we'll be using this one
[8:58] for a lot of useful functions and we will also use test containers. This is another library which is very useful if
[9:07] you are running integration tests against your database. So instead of mocking I'm not a big fan of mocking services especially mocking databases.
[9:17] It's pretty useless in my opinion.
[9:20] Mocking has its place but for a backend application where databases are pretty much the major part of your
[9:28] functionality mocking databases is not the way we should be going around. So we'll be using this library called test containers which abstracts on top of
[9:37] docker. So when we actually want to test our repository functions, our databases, queries, etc., etc. using this library,
[9:46] it will spin up new docker containers and it'll provide a lot of utility functions to close the container, to start new containers and provide a lot
[9:54] of pre-filled data. That's pretty much all our text stack for the whole boiler plate. Let's get started with our boiler
