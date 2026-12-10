---
title: "Cleanup, timeouts and the second signal"
lang: en
chapter: graceful-shutdown
slug: cleanup-and-timeouts
order: 67
source: "https://www.youtube.com/watch?v=6rfBgphiCWM&t=1740s"
---

> **Lesson video**
>
> [19. Graceful Shutdown](https://www.youtube.com/watch?v=6rfBgphiCWM&t=1740s)
> — from 00:29:00 to 00:35:52 of the recording.

[29:01] backend was dealing with they either have to be committed or rolled back explicitly by your application. If you don't then those transactions might get into an inconsistent state which might lead to things like deadlocks or data corruption and all different kinds of issues. Right? These these are things
[29:20] that we mean when we say resource cleanup file handles, database connections, network connections etc. And one thing to keep in mind is when we are cleaning up after our resources in our whole graceful shutdown workflow, we want to clean up resources in the reverse order of the way we acquired
[29:40] them. So let's say here you established a radius connection, then you established your DB connection and whatever. So when you are giving up your resources, you should go the reverse order. And why do we need to do this? So that we can prevent situations where we
[29:56] are not cleaning up a resource. We are not cleaning up an operation which depends on the previous operation. Right? That's the reason we clean up the resources in the reverse order of the way we acquired. Right? That is another thing that you have to keep in mind when
[30:12] you are implementing your graceful shutdown. I know that we typically avoid looking at code in this particular series. But just to give you some kind of context, you don't have to understand this code. I just want to show a pretty practical and realistic example so that
[30:27] we don't have just a very hollow understanding of the graceful shutdown procedure. Now we'll quickly just go through the whole thing that we just discussed. But this time we'll just look at the code. Now as I said the first thing that you do is we want to register
[30:40] some kind of handler which will wait for some kind of signals. So this is what we are doing. Again this is a golang code. You don't have to understand it. You just follow the narrative and that's more than enough. Now here at this step
[30:53] we are registering a handler during using some kind of context which is a golang concept but we are waiting for interrupts from our operating system. And if we receive an interrupt we call this function which is a shutdown function which is a graceful shutdown
[31:08] function. And what do we mean by gracefully shutdown? Let's go inside this. What do we see first? What we are doing? We are shutting down our HTTP server. Since this is a back end application, the core part of this is the HTTP engine. The first thing that
[31:21] we're doing is we are calling a method which is provided by our frameworks. Typically, whatever framework, whatever library that you are using for your HTTP server, they provide you with some kind of function so that when you call it, they internally the library internally
[31:36] stops receiving additional connections and cleans up and finishes whatever the existing connection it has. Then this function finishes. Then what we doing? we are closing our database. Same way the database also it stops receiving additional queries, additional transactions and it finishes the existing ones and it gives up whatever
[31:54] handle it has, whatever database connections it has. As you already know the way our backend and our database connect is through TCP through TCP connections. You can imagine this is our app, this is our back end and this is our database right kind of database. The
[32:13] way these can connect is through TCP. This is the TCP protocol. So for our back end to connect to our database, it has to have a TCP connection which is an active connection running. That's the only way our back end can connect to our
[32:30] database. It can communicate with our database. Of course when we are talking about pooling database pooling we have a number of these connections active with our database and we use a particular connection from this pool of connections to communicate with our database. When we want to close the database
[32:48] connections the database first has to stop accepting new queries using these connections using these paths. It will finish whatever existing queries existing transaction that is already processing. Then we'll start closing all these paths one by one. That is exactly what we mean by cleaning up our database
[33:07] resources and in the end we are also cleaning up our background job processing server which is using radius. So internally this function also closes our radius connection and after all this we have successfully gracefully shut down. So if you want to take a look at
[33:23] this, let's say, let me just clear this and let's start our server first task run and let me press Ctrl C which will send an interrupt signal to our back end. Then it can initiate the graceful shutdown procedure. So I pressed Ctrl C. It took some time since there are no
[33:45] in-flight requests. This is a pretty locally run back end. It was able to shut down instantly but it still we saw that it still took around 1 second of time before it could properly shut down. So if you look at the logs we can see
[34:00] that for starting our server we the logs were connected to the database starting our background job server and finally we started our server. This was our start log up to this point. All of this were our start logs. Then at this point as you can see the control C here when we
[34:18] pressed our control C the first thing that we did is we closed our database connection closed our database connection we stop our background job processing server all these logs are coming from async Q which is the background job processing library that we we are using so when it received the
[34:34] shutdown signal when we called the method which shuts down all the radius connections whatever that it internally does it also logged some messages like starting gracefully shutdown waiting for all workers to finish all workers have finished and exiting and finally we log a message that the server has exited
[34:53] properly and that's how we stop our server so this whole workflow is called the process life cycle starting and the running phase and the stopping phase and this part is called the graceful shutdown procedure this is very important especially when we are deploying our applications when we don't
[35:11] want to risk corrupting our inflight requests and corrupting our workflows, any kind of workflows and providing a very good a very delightful user experience to our customers to our users. So that's pretty much all you need to understand about graceful shutdown. You don't really have to
[35:28] understand the code because most probably you'll be using some kind of library some kind of framework can be nodej can be go it can be rust and python and most of the frameworks they have these code available which you can just copy and paste for implementing the
[35:42] graceful shutdown workflow. But it is important that you understand what exactly happens when you do gracefully shutdown and why it is important. That's
