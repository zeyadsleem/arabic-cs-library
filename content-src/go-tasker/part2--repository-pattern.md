---
title: "Repository pattern setup"
lang: en
chapter: part2
slug: repository-pattern
order: 1
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=71s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=71s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[01:19] file called todo. And this will be our to-do repository. And this is what the structure of each time we define a new repository module is going to be.

[01:30] Obviously the first thing that we need to do is define the package name which is going to be repository because that's the name of our folder. After that we

[01:38] need to define a new strct for our to-do repository. This is going to be repository is going to be a str and

[01:46] inside that we'll embed our server instance and inside our server since we are keeping all our database connections our logger our job service our config.

[01:57] So embedding server inside to-do repository is going to give us access to all that so that we don't have to do any

[02:05] kind of global import anything like that and this will be a pointer to server dots server and after this we'll need a

[02:14] initialization method we'll call that new to-do repos and this is going to take an instance of

[02:21] our server since we are following the dependency injection pattern server and it is going to return an instance of

[02:29] to-do repository. This is going to be a function and after this we'll just return an initialized to-do repository

[02:37] which is going to take the server that is passed on and it is going to embed that and return a new strct. This is how

[02:45] we are going to start with every time we begin with a new repository module. And after we do this, we have to go to our

[02:54] repository strct which is going to contain all our repositories so that that can be passed around to different different modules like services. So here

[03:03] we'll write to-do and this will contain an instance of our to-do repository and of course to initialize all the repositories we have to pass them one by

[03:12] one. So what to do? We'll take the new function which is new to repository and we'll pass the instance of the server

[03:19] which is s in this case right it add a comma and now using this repository strct we can pass around our

[03:27] repositories into multiple modules now coming back to our to-do repository the first function that we're going to start with is create a to-do uh that is our
