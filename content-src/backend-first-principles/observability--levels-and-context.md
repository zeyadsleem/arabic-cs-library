---
title: "Levels, JSON and the context of each line"
lang: en
chapter: observability
slug: levels-and-context
order: 63
source: "https://www.youtube.com/watch?v=5PEuwgLOQQM&t=1980s"
---

> **Lesson video**
>
> [18. Logging, Monitoring and Observability](https://www.youtube.com/watch?v=5PEuwgLOQQM&t=1980s)
> — from 00:33:00 to 00:39:48 of the recording.

[33:01] and we are also adding the attribute that this operation create so that we can know that for this operation the result is an error but if it is successful ful then we are adding that the operation is create and we have created a to-do with this particular ID.
[33:20] We are also adding a log with the level debug. We are printing logs with the debug level that a to-do was created successfully with this particular ID. This will not be visible in our production systems or our production log. And finally we are logging another
[33:41] important event which is a business event log for the operation to-do is created and all the associated metadata with it. The ID of the to-do with the title, the category ID and the priority. And this is how a workflow looks like with all the logging and observability.
[34:00] And we'll see the monitoring part just a bit in our New Relic dashboard. So going back let me change it back to JSON so that these logs are visible in our New Relic dashboard and I have made the log as JSON and change the value to
[34:20] production for the server. Uh this is the dashboard of New Relic and if we click on our application these are some of the data error rates that transaction time etc etc. Since there was no activity in the last 30 minutes, there was no data to display here. But let's
[34:41] trigger some requests here. Say for get all to-dos. This is the open API interface where we can test our APIs. And if we let if we fire this API a couple of times since we have not provided any token, we are getting an error of unauthorized. But we want to
[35:00] check if this error gets logged in our dashboard. trigger this a couple of times. Then going back, go to errors in our dashboard. Let's do a refresh here and going to the HTTP error type. Now here we can see that uh we have got a
[35:19] couple of unauthorized errors and these are the related logs as we have discussed before in our whole logging, monitoring and observability setup. All these things work together so that we have a complete understanding of our system so that we can debug better. So coming from our metrics, these things
[35:38] are called metrics. If we go here, if we go to the summary part, these are called the metrics. What is the average transaction time, the throughput, the errors, these are the metrics, actual numbers that we can see so that we can quantify the state of our system. And
[35:57] from the metrics, let's say from error, it's around 80% average. From the errors, we can find the logs. And if we click on this log, the unauthorized part, we can see all the information that was associated with this log. This is the name of our application. There's
[36:16] the environment that was running on. This is the error code who is unauthorized, the host name, the IP, the level of the error, the message, what is the method, the get method, what is the API route that we are trying to fetch, which is the /todos part and the span
[36:35] ID, the timestamp and everything related to this log. This part is called a log. And this is also connected to a trace. As I said, we have three pillars. One is logging, second is metrics and the third one is traces. Now if we click on this,
[36:53] this is the whole trace that we can look more into and get more information from here. Similarly, if we want to take a look at our transactions in transactions, we have in code uh at this part we are talking about transaction and we are adding more attributes.
[37:10] transaction and the whole path of the transaction that was getting tracked here and we can track and we can see the results of all those transaction from this dashboard. So if we click on this /todos we can get all these different data for this particular transaction
[37:28] different error rate the different response time and all these different data. Similarly, if we click on the go runtime, we can get more information about the system where our application backend application is actually running. This is the garbage collection time, the memory uses which is just 3 MB, the
[37:48] throughput and the average response time and all these different things. So, this is what I wanted to show in this video. The whole discussion about logging, monitoring and observability. This is just a practice and we implement these practices in a spectrum. We cannot say
[38:08] that a system is completely observable. It is logging and monitoring the 100% of the parameters. But we implement this in a spectrum and we have different different tools to record and measure them. If we are going with the open source route, we have Graphana, we have
[38:26] Loki, we have Prometheus, Jagger for the traces. And if we are going with a proprietary software so that our whole setup is a little more simplified then we have services like Newelic data dog etc etc. And using these services whether it is opensource or it is
[38:44] proprietary we can get all these different information about the state of our service the state of our application the state of our infrastructure different interaction of different different components and everything we can imagine. Of course, we have to actually implement that as we saw in our
[39:02] code to have that result in the first place. But assuming that we have done everything from our part in the code side, we'll have a complete understanding, a complete dashboard view in whatever software that we are using, it does not matter. But this whole
[39:18] workflow of logging, monitoring and observability is a collective effort. You as a developer have to do it on code level and the infrastructure people the devops people they also have to have the correct setup so that they can collect they can monitor all these metrics and
[39:35] they can collect all these logs and traces. So that's all there is to talk about logging monitoring and observability. There is not particularly skill that you have to learn but you have to keep in mind that this is a very
