---
title: "Cron module setup"
lang: en
chapter: part3
slug: cron-module-setup
order: 7
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=2700s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=2700s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[45:08] This is going to contain pretty much all the different types of services. For that, let's create a file called base.go. The package name is chron. And

[45:16] we are going to create a strct called the job context. And this is what it's going to look like. Has a couple of fields. One is an instance of our

[45:25] config, an instance of our server, an ACQ client because this chron command or

[45:31] this chron job is going to in turn trigger our background job processing server. It is going to push tasks into our queue but it won't actually send the

[45:40] emails. The email sending part that is going to happen through our radius q through using asyncq and our background job processing consumers. Then an

[45:49] instance of our repositories and our log service. We are doing this because our backend service which is going to run

[45:56] our API that is completely different from our chron job. This is a completely different standalone module which is the

[46:05] chron command or chron executables which has nothing to do with our API server and that's why we also have to embed

[46:12] pretty much all the services all the instances that this executable needs inside this strct. After this we need a

[46:20] initializer function for this which is going to look like this. The name is new job context and it is going to return an instance of the job context and

[46:28] somewhere here it is calling the init job client to initialize our clients for our chron jobs. For that we have to

[46:36] create a function which is going to be here is called init job client which is basically creating a radius config and

[46:44] creating a new asyncq client and returning that client for our background job processing. Then we'll also need a

[46:52] method so that we can gracefully shut down this chron job. And here we are just closing our database pool our

[47:00] radius instance our background job client and our log service. After this we can go through this initializer

[47:08] function where we are loading our config. We are initializing our log service which is a zero log service.

[47:14] Then our new relic service and then we are creating our new database instance with pooling and our radius client and

[47:22] we are passing all of that into our server strct. Then we are also initializing our background job processing client through this function

[47:29] that we declared here. Finally we are creating our repositories by passing the server instance and then in the end we

[47:36] are returning our instance of job context with config server our background job processing client our repositories and our log service. Then

[47:45] comes the interesting part. So in our chron process we are going to define different kinds of chron jobs and all of

[47:52] them will have certain kinds of characteristics. To cover all of them without repeating our code, we can

[47:59] create an interface which is called the job interface and it will have three different methods. One is name, second

[48:06] is description and a method for actually running that particular job. It will take a context and take an instance of job context which is this particular

[48:15] strct that we are returning and then it will return an optional error which is actually going to run our prawn job.

[48:22] Next we define a strct which is called job runner which has two fields. One for our job which is the actual chron job.

[48:29] Then our job context which has all the required fields like server our config our logger service and our repositories.

[48:36] And to initialize this new job runner we create a new function which takes a job and returns a instance of a job runner

[48:44] by initializing a new job context. And finally we need a method to actually run the chron jobs. And that's going to be

[48:52] this run method. First we are closing our context when this function returns.

[48:58] Then we are logging that we are starting our chron job. We are creating a new context. And then we are actually calling our run function of our chron

[49:07] job. If there are any errors we log the error and return it. Otherwise we say chron job completed and return null. And that's the base setup that we need.

[49:15] After this we can go ahead and create our chron jobs. This is going to be V9 com.

[49:25] For that we'll create a new file called jobs. Here we'll define all our chron jobs. So let's define them one by one.

[49:33] The package will be chron. And the first job will be our due date reminder job.

[49:38] For that we'll define a new strct which is an empty str. But since we have defined an interface here which is here.

[49:46] So that strct will have all three methods so that we can finally consider it as a job runner since it has all

[49:54] three methods. Now from here we need to define the method name, the method description and the method run which is actually going to execute the chron job.
