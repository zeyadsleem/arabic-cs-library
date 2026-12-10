---
title: "Job queue and workers"
lang: en
chapter: part3
slug: job-queue-and-workers
order: 6
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=2280s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=2280s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[38:06] actually going to execute this task. For now we just pushed this task into our queue. But we also need handlers. The

[38:14] consumers basically who are going to take this task out of this skew and they are going to execute it. And we keep those inside our handlers go file. So

[38:22] let's minimize this which is already implemented. The first task that we need to create is handle reminder email task.

[38:29] The first email type and this is what the function is going to look like. Uh we create a new function called handle reminder email task. We take the context

[38:37] and a task type is of asyncq task and return an optional error. Then we unmarshall whatever the JSON bytes that

[38:46] we get from that task into a variable which is of this truck. Basically in the previous step where we are pushing the task into the queue we are marshalling

[38:54] it but when we are trying to execute this particular task we need to marshall it so that we can access the different

[39:00] fields using our gostruct we add a very comprehensive log for debugging purposes then we move on the first thing that we

[39:09] need to do is we need to fetch the email of the user using the user ID that we got from this task for that we need to

[39:17] access our o service so first Let's go to job.go and here we need to add two things. First is our o service and second is our email client of course.

[39:29] Now o service it is going to be an interface in case we change our authentication provider later on. So this interface is going to have one

[39:37] method which is get user email and that is going to return a string and an optional error and it will take a user

[39:45] ID and a context. We also need a way to set this o service here. So for this we'll add a new receiver method for set

[39:53] o service which is going to take the pointer to the job service and embed this o service into the job service. Now

[40:00] going back that we had reached here at this point using this method get user email we will be able to get the email

[40:09] of the user but before that we actually need to implement the get user email method on our o service but we'll come

[40:16] back to that later on. First let's go through this handler. After fetching the email of the user we reach here and this is a switch statement because a reminder

[40:25] email task can be of two types. One is a due date reminder and then is an overdue notification. So depending on what

[40:33] exactly is the task type we need to send different different data inside it. So for inside email client we need to add

[40:40] two methods here. One is for sending due date reminder and another one for sending overdue notification. So let's go to our email client. Let's populate

[40:49] these fields. We first we need to add different different templates that we created which are going to be these three. Then let's go to emails. We need

[40:57] to add different different methods to send different different types of emails. For that, let's add them here.

[41:03] After adding all the templates that we created in our React email package, we need to add the identifiers here. Then post that we need to add a couple of

[41:11] functions here for sending due date reminder email, overdue notification email or weekly report email. And all the functions pretty much do the same

[41:19] thing. they construct a map for all the template data that the email needs to send to the user and they pass that particular map into this send email

[41:28] function. The same thing for this function and same thing for this function. After we define all these functions in our email client, we come back to our job processing handler.

[41:36] Depending on the type of the task, we trigger that particular method from our email client. If there are any errors, we return from that point otherwise we

[41:44] log it and return null. So our handle reminder email task is successful. And the last handler that we need is handling our weekly report email and

[41:53] this will also follow the same structure. We unmarshall whatever the data that we need from our cube. Then we log a comprehensive log for debugging

[42:02] purpose. Then we get the email of the user using our o service. Then we send the weekly report email using this email

[42:10] client method. If we encounter any error, we log it. Otherwise, it's successful. And that's pretty much all about the job handlers that we need to

[42:18] add here. We added a receiver method that we can call this set o service on our job service. So we actually need to

[42:26] call this somewhere. So we can do that in our services.go file. And here after initializing our o service we can call

[42:34] this method on top of our job service we are calling this method is set o service which is giving a type error. Here we go

[42:42] here. I think there must be some kind of error. Okay, I got it. This error is because o service that we currently

[42:50] have, it does not really implement the get user email method. So we actually need to implement it to satisfy the

[42:59] interface. So if we go to our o service, we don't really have any receiver method. So let's add the get user email

[43:07] method here. We need to import this cler user. Let's add it in the end. And what we are doing here, we are taking the

[43:15] context and the ID of the user and we are just calling clerk's API which is clerk user.get and we pass the user ID

[43:22] and using that we are extracting the email address and we are returning it.

[43:26] Now if you go here the error should be gone because we now have a method called get user email. Great. Now in our job

[43:34] all the handlers are present but these are still not used yet. So if we go back

[43:41] and in our job, we actually need to initialize our handlers here using our Mox handler funk. So let's add the two

[43:49] types of handler that we just created, which is one is handle reminder email task and the second one is handle email task. And if you come here, it is now

[43:58] pretty much complete. Great. Now that our email templates are ready, our background job processing modules are

[44:05] ready, the final piece of this module is the chrome process. And the way we are going to deploy our chrome processes is

[44:13] going to be through Savala. They have a dedicated feature for deploying your crown modules, how to trigger them, how

[44:20] often trigger them, etc., etc. So the actual code for triggering our crowns or crown jobs will not be in our codebase.

[44:28] It will be in our infrastructure level when we deploy our application. But the executables the functions or the modules

[44:36] that is going to get triggered that part we have to write and then we'll provide the address of that module to our infra

[44:44] where we are going to deploy and it is going to hit that particular function in that particular interval to trigger this

[44:51] chron process. So that is the final piece that we have to write now which is the chron module. For this, let's create

[44:58] a new folder inside our internal called chron. The first thing that we have to keep here is the whole chron job strct.
