---
title: "API testing and docs"
lang: en
chapter: part1
slug: api-testing-and-docs
order: 7
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=1349s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=1349s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[22:35] that it is not able to ping to this particular database. The database named Tasker. For that, we actually have to create a database named Tasker. And I am

[22:44] using this database management software which is called table plus. It has a very neat user interface and it works in

[22:53] pretty much all the operating systems, Windows, Linux or Mac. You can explore that but you can of course go with other

[22:59] solutions like PG admin or whatever that you're used to right let me connect to my host which is the proxmox instance

[23:08] and here I'll create a new database these are the existing databases I'll create a new one and I'll name it as cluster let's connect to that since we

[23:17] have not created any tables or any functions or any kind of migrations this will be currently empty but we'll come back to it after we have created some

[23:26] data We have created some tables and we can see what are the populated data here. Now going back if we try to run

[23:34] our server you can see that connected to database our background job server has started. We are using async Q. If you have referred to the boiler plates video

[23:43] we are using the library async Q to run our background job processing server and this is coming from async Q. And finally

[23:51] our log that our server has started in the port 8080. Now if we try to go to our API docs, this is our open API

[24:00] testing platform. We are using a service called scalar and it provides a very nice user interface for testing our APIs

[24:07] as compared to swagger UI is a more famous option but scalar provides a modern UI using an open API document

[24:15] that we have generated. So our server is running and if we try to run our health check. Let's try to test this endpoint.

[24:24] And if we try to send this, we get this response back. The environment is local.

[24:29] Status is healthy. This is the current time stamp of the server. This is our database health. Response time is 6

[24:36] milliseconds. Database is healthy. Same for our radius. The response time is 4 milliseconds. And radius instance is also healthy. So our server is running.

[24:44] Our database is running and our radius instance is running fine and our server is successfully able to connect to our database and radius instance. With that

[24:53] amount of setup, I think we are ready to get started with our backend implementation. Now, as I've mentioned, we are building this to-do management

[25:02] application and I have already shown what are the different different features that we'll have in this. So the

[25:09] first thing that while building your back end application the first thing that you think about is what are the different features what are the different modules that you are

[25:16] providing. So from our demo we have seen that we have a couple of to-dos and the to-dos will have a couple of fields

[25:25] fields like priority name description and the due date. Similarly we have categories we can create categories

[25:32] fetch all categories and we can link to-dos with categories and similarly we'll have attachments. We'll come to the attachments later on once we have a

[25:40] basic to-do system ready. So that's all the basic features that we need for this backend system. The first thing that we'll do is design our database schema.
