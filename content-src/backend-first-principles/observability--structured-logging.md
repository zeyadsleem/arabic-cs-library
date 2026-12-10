---
title: "Structured logs along the request lifecycle"
lang: en
chapter: observability
slug: structured-logging
order: 62
source: "https://www.youtube.com/watch?v=5PEuwgLOQQM&t=1440s"
---

> **Lesson video**
>
> [18. Logging, Monitoring and Observability](https://www.youtube.com/watch?v=5PEuwgLOQQM&t=1440s)
> — from 00:24:00 to 00:33:00 of the recording.

[24:01] monitoring and observability. This is the code of a to-do application and the back end is written in Go and this application tries to follow all the practices the logging monitoring and observability and we are using a tool called New Relic. If we look up new
[24:20] relic, this is a complete solution for logging, monitoring and observability needs of different different systems. We also have tools called graphana which is actually the front end part the dashboard part and the back end is usually dealt with Prometheus which actually builds all these metrics and
[24:40] all. These are the tools that's used in most of the enterprises. the graphana stack that we like to call with Prometheus, Graphfana, Promptale and Jagger for traces. But if you want a simple integration, a simple workflow, then something like New Relic makes more sense. If you don't have the team size,
[25:04] if you don't have the resources to maintain all these different open-source tools, then you can definitely go for something like New Relic. And that's exactly what I have done in for this application. Configuring all these logging, monitoring and observability is pretty complicated. If you don't have
[25:21] the experience, if you don't have the time for it, then going with a proprietary solution makes more sense. So with that context, let me show how we have implemented logging monitoring and observability in this system. How they actually work and with this we'll understand how different different parts
[25:39] of logging monitoring and observability work. So the first part if we see so another thing is uh please don't try to understand the code don't try to uh memorize the code and don't get overwhelmed the whole point of this video is just to show how the operations
[25:57] work how the practices work in the logging monitoring and observability topic not the code but we are just using the code. This is the file which creates a new logger before our application starts and it has a couple of configurations. The first thing that I
[26:14] want to show because we just talked about is different different levels of logging. We have a function called get log level which basically checks if we are in development mode which means that we are running in our local or if we are in production mode which means that we
[26:31] have deployed our application it's running in our infrastructure depending on that it either returns an info level or a debug level because in local we want more logs for debugging purpose and in production we want just the information related logs And using this function we can filter out we can
[26:51] configure that. The second thing is the structured versus unstructured logging thing. By default we have set the logging format as console because it is a development environment. But let's say we change it to JSON. And here instead of local we make it to now if we start
[27:11] the server task. As you can see that we are getting all the logs in JSON format and it's great for production environments but it's not very readable. If we go ahead and change it back to the development setup from env. This is what the development blogs look like as this
[27:32] is definitely more readable in our local environment. We can clearly see that the first log is about connecting to database. The second one started the background job server and the third one is starting the server right as compared to the earlier uh JSON format which is
[27:49] not very easy to understand but it's definitely easy to parse for other tools. Now the second thing that we talked about was monitoring and for that to work what we have done if we go to the router we have set up this middleware called uh Newelic middleware.
[28:07] If we go inside that is basically initializing a new middleware with wrapping our whole app. What happens exactly with this middleware is if we look at the source code every time a new request comes it does something the it instruments the whole request. Now if
[28:26] you are talking about observability two terms you'll hear very frequently. One is instrumentation. The second one is open telemetry. Instrumentation is basically the practice of actually measuring different different attributes of your function which is closely related to when we call a system observable. The second thing is open
[28:48] telemetry. Open telemetry is a standard. It is a recent addition and it provides a whole ecosystem of tools and SDKs and best practices and resources so that you can properly instrument your application. It does not matter what language that you're using whether it is
[29:08] NodeJS or Golang, Python does not matter. The community has built enough APIs, SDKs and tools for all the languages, all the major languages and it is an open standard even though we are using a proprietary tool like uh New Relic. We can definitely integrate an
[29:28] open telemetry collector so that we can have more control about how we are instrumenting our requests, how we are instrumenting our components. That is a side note. If we take a look at one function which is called create to-do. It is a service which creates a new
[29:46] to-do. And if you try to track down what exactly are we doing with the whole logging monitoring and observability workflow in the first statement after the function starts executing we are taking out the transaction which we have put inside a context. We have a
[30:06] middleware which is called enhanced tracing. And when this middleware is first triggered during the life cycle of a request, this is the first point of contact. Here we create a new transaction using we create a new transaction using the new relic method and we add some of the parameters like
[30:28] the service name which we take from our configuration. Then the environment whether it is local or production the IP address and the user agent the request ID we fetch the request ID and the user ID the user email tenant ID etc. All the information that we need during our
[30:48] logs, our traces, we add it inside this transaction and then what we do, we add this particular transaction into our context. So that when the request reaches the service method which is this method, we already have a transaction which we have saved inside our context.
[31:07] We can use that transaction to proceed further. What happens with this workflow is a single request will have a trace which will start from that middleware where we are creating the transaction then it will reach the validation layer then it will reach the service layer and
[31:24] all of this will be a single instance of a trace and that's how we'll be able to debug our issues. So in the first statement we try to take out the transaction from our context and this statement basically means that when this function returns we want to end this
[31:41] transaction for this particular segment which is the to-do create service. Then since we service layer we want to add two more attributes to this particular transaction. The user ID and the title of the to-do that the user has requested for. Then comes our login. As we have
[32:00] discussed before, we want to log every single important event in our application. That's why at this point we are logging that we are performing an operation which is called create to-do. This is the title of that to-do and we want to log this particular event. Same
[32:17] way if a priority is passed in the payload, the request payload that the user has sent, we are adding this attribute also to that transaction. It is available in the trace and we are also logging that. Then we are logging a message which is of info level that we
[32:35] are initiating the process of creating a new to-do and here we are doing some kind of validation with the children and parent relation. Same way here at this point we execute the database operation which creates the to-do and if we face any kind of error at this point we are
[32:53] logging that error again with the level of error we are adding this error to our trace using this particular transaction
