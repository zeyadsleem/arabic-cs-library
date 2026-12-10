---
title: "Observability and final review"
lang: en
chapter: part4
slug: observability-and-final-review
order: 13
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=2473s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=2473s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[41:14] one last thing that I want to show is New Relic dashboard. Let me go to New Relic so that we can take a look at how all the metrics are looking, how all the

[41:23] logs are looking etc. Now as I said once we deploy our app in prod we'll find our

[41:31] service name here which is tasker and other metrics that we are recording.

[41:36] Let's click on our service which will redirect us to this APM and services dashboard. And here we'll have access to

[41:44] a lot of things starting from our transactions. What are the API points we are hitting errors and throughput and

[41:52] different different logs. So if you want to take a look at our logs, we can come to logs part here and let's close this

[41:59] and here we have all our logs and the recent one if you see which is the successfully sent weekly report email and if you click on a log you'll find

[42:08] all the details of that here there's a user ID is the type is weekly reports the time stamp and different different

[42:15] information here similarly you can explore all our logs so far we have 154 and if you want to take a look at your

[42:24] transactions. Here if we click on categories. This is the overall data about this API endpoint which is get all

[42:32] categories. This is the average response time is 300 milliseconds. The median response time and this is the error

[42:40] rate. So far we have not faced any errors. That's why the error rate is 0%.

[42:44] And it also shows a couple of graphs here. And if you want to take a look at a particular transaction, if you want to

[42:51] take a look at the trace of it, you can click on something and it will show you the whole trace which is for this particular transaction. We have three different logs which will show here.

[43:02] First is our handler layer which is handling request. Then comes the request completed successfully which is the handler layer and the API details here.

[43:10] And we can also take a look at the database queries for this particular transaction which database query ran and information about that how much time it

[43:19] took and whether there were any errors etc etc and what was the actual query and this was the actual query that we

[43:27] ran for getting all our categories which is select star from todo categories that user ID is this order by name ascending and limit is this offset is this.

[43:36] Similarly, if you click on databases, you can also get a lot of information about how your database is performing

[43:43] since we are also instrumenting our database with our PGX and New Relic integration. If we click on let's say

[43:52] to-do select then you can see that average query time for to-do select query is 1 milliseconds and there's a

[43:59] throughput total time consumption for different different APIs and a lot of different details. So if you want to understand any system in our whole back

[44:08] end, if you want to debug something, if you want to analyze something, we have our whole data here, our logs, our

[44:15] traces, all our metrics and we can also set up alerts here so that if our database uses or some error rate goes

[44:24] more than 95% or more than 80% then we can send ourselves slack messages or discord messages and a lot of other

[44:31] things and that is the benefit of integrating observer probability early in your application. You have all these

[44:37] different kinds of data and I think with that we have successfully deployed our application. We have deployed our back

[44:45] end, our front end, our Postgrid database, our reddish database, our object storage and our Quran process. everything in Salah.
