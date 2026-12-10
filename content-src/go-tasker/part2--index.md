---
title: "Project overview"
lang: en
chapter: part2
slug: index
order: 0
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=0s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=0s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[00:00] In this series, we are building a production grade task management application. And in the previous video, we finished with our database migrations

[00:09] and our models to map our database tables to our go data structures and also all the DTOs basically data

[00:17] transfer objects. all the data that we are going to receive from the client and our outputs. All the data type that we are going to send the client to. And

[00:26] with that we can move on to our repository methods which is basically going to deal with writing our database

[00:34] queries. After that we can move on to our service layer which will integrate different different repository methods

[00:40] to perform some business logic and in the end we'll finish our handler logic which is going to deal with all the HTTP

[00:48] semantics and after that we'll move on to our routes defining all the endpoints for our handlers and with that we'll be

[00:56] done with our to-do module from the backend side and we'll also define all the zord schemas and the open API

[01:03] contracts so so that we can test our APIs in a interactive API testing platform which is scalar. All right. So

[01:10] let's get started with the repository methods. The first thing I'll go inside the repository folder and create a new
