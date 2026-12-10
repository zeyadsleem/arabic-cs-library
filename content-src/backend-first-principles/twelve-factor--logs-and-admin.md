---
title: "Logs as a stream, admin as one-off"
lang: en
chapter: twelve-factor
slug: logs-and-admin
order: 117
source: "https://www.youtube.com/watch?v=2_fcv3-XfN4&t=4800s"
---

> **Lesson video**
>
> [28. The Twelve-Factor App](https://www.youtube.com/watch?v=2_fcv3-XfN4&t=4800s)
> — from 01:20:00 to 01:33:14 of the recording.

[80:01] But most of the times, the database gets completely abstracted and you use the ORM's
[80:08] own standards, the ORM's own practices, its own patterns to write the code, to write the database code. And the ORM takes care of what database that you are connecting to behind the scenes. It can be Postgres, it can be SQLite, it can be MySQL.
[80:23] So the ORMs make it very convenient to use this pattern. But there are of course a lot of issues when you are using SQLite in your development
[80:34] and Postgres in your production. For example, in Postgres, the like operator is case sensitive and I like operator is
[80:46] the case insensitive version. But in SQLite, like is case insensitive by default for ASCII characters.
[80:56] So if you have implemented some kind of search feature in your local using your SQLite database through your ORM and you push that to production, that is going to break someday because of the assumption that you have made and you are not aware of the assumptions
[81:12] or you are not aware of this. distinction between the like operators in the both databases And the dangerous part here
[81:21] is you do not really get any error or any kind of warning or any kind of logs. It just completely changes the behavior. So the advice here from the document is the backing services, either the database or
[81:36] the cache or the queue, whatever backing services that you're using, it should be the same in local environment, in staging environment and in production environment. And especially in these times, that is not really an excuse because it just takes one command to start a container in your local and start communicating with it.
[81:55] It is not as much of a hassle as it used to be during 2011 when this factor was created.
[82:04] But in 2026, it is not as clean also. I mean, of course, we started with Docker and for some period of time, the local environment
[82:16] and the production environment used to be the same because of the whole Docker and Docker Compose ecosystem and us using the same container in both the environments. But eventually, we started moving to managed services. For example, in production, if you use DynamoDB, AWS DynamoDB, then there is no way to
[82:37] run DynamoDB in your local. Of course, there are emulations and similar implementations which try to emulate as many behaviors as possible for DynamoDB. For example, the popular platform called LocalStack. it it enables you to use a lot of aws services in your local but it is not the same implementation
[83:01] because aws is dynamitive it is proprietary and whatever you learn about the behavior is from the documented ones so you cannot really replicate the exact technology in your
[83:14] local So that does create some gap and there is no straightforward advice here that you
[83:21] should not go for managed services and you should try to keep the environment same in local production. You cannot say that because managed services, they do offer a lot of advantages, a lot of convenience when it comes to scaling your services, when it comes to keeping your
[83:39] costs down by not running your own infrastructure. So the nuanced takeaway from this is if the benefit of using a managed service with the
[83:51] trade-off of having two distinct environments in your local versus in production, if the benefits are huge, if the benefits are large, then you should definitely go for that.
[84:04] Factor 11. Treat logs as event streams. one of the first things that come to our mind whenever we are talking about logs because
[84:14] of the way logs were treated historically is a log file but in this factor the document
[84:21] says that the file was never really the log the file is just one of the output formats
[84:28] the log itself is a stream of events which are ordered by time and they will keep flowing
[84:35] the events will keep flowing the log events will keep flowing as long as your application runs and there is no beginning to that and there is no end to that it is directly related to your application running So once you start treating logs as just a stream, instead
[84:52] of imagining them as an output format, either standard output or a file or some kind
[84:59] of log drain, which is an external service. If you just think about them as a stream, then you'll get the intuition of this factor, which says that your 12-factor app should not get involved in the routing or storing
[85:15] of that stream. You just have to make sure that there is a log stream. It should not worry about log file paths or rotating the log files. or anything like that which goes outside of the scope of treating logs as a stream so
[85:32] what it prescribes your application writes every single event every single log event
[85:40] to your standard output which means if you are running your application in your terminal whatever output that you see right after running your application that is what we call as standard output so that's what it prescribes that always publish your logs, always stream your logs without keeping any kind of buffer.
[85:58] It should be unbuffered to the standard output. And the execution environment, the execution platform, the orchestrator, whatever platform
[86:08] that you are running on top of, it is that platform's responsibility to capture that stream and then decide where it goes, whether it goes to a file or whether it goes to a backing service, which is a log drain for further analysis or storing.
[86:23] It's that platform's job. And why do we have this division? Why do we have this factor? There are two reasons. First, you do not need to worry about your logging needs while deploying your application because it is not the responsibility of your application anymore.
[86:39] So no code gets changed every time you decide to deploy your application in a different environment. It is the job of your config now. So in 2011, when this factor was prescribed, all the standard output log used to go to something like syslog. And these days, in production, all our standard output logs go to something like Loki
[87:03] or Datadog, depending on your architecture. but the pattern is still the same second a stream is something that you can compose with
[87:14] other parts but you cannot do the same thing for files what that means is if we talk about three different environments on your laptop when you are running your application your log stream since you are pushing it to standard output you see all your logs in
[87:31] your terminal and you are able to read it live Similarly, if you are in a container, then the runtime will be able to capture those logs, those stream, and it will be able to stamp those logs by which process exactly is that log coming from.
[87:50] And then it gives that back to the collector, whichever collector process is trying to
[87:57] store that log, trying to analyze that log or whatever. Similarly, in your production environment, the platform the orchestrator or whatever cloud platform it takes all the streams of all your instances then it merges them into
[88:13] one log stream which is ordered by time so you do not have to make the distinction of which log is coming from which instance you just have to worry about the time of when each event happened The whole overhead of worrying about understanding your logs, analyzing
[88:33] your logs, searching in your logs, when there are multiple instances, that is completely gone because of this architecture. So by just pushing your logs into standard output, you can compose different architectures
[88:46] from the same pattern. depending on the environment. But these days, of course, we have much more advanced architectures when it comes to logs. We have this whole field of study or field of technology called observability, which consists of logs, metrics and traces. But in the original 2011 text, it only mentions logs because the other two, the metrics
[89:11] and traces, that was not something that was practiced during those times. So you have to take the practice of metrics, traces and all these new things as an addition instead of thinking that the factor itself is limiting you. And now factor 12. Run admin and management tasks as one-off processes.
[89:33] What is a one-off process? It basically means a task that you only run once. And it is run next to your application's long running process. And then it exits. So let's imagine a scenario. You have a backend, an HTTP backend, which takes as usual HTTP requests and processes
[89:55] and gives back responses. Apart from doing that, it also needs to do other stuff. For example, it needs to run a database migration or maybe it needs to run some kind of script to fix some kind of data in your production. So these kinds of things which run exactly once and they need to run side by side to
[90:18] your running application. So this factor talks about where exactly we should run these one of process, one of tasks.
[90:27] And it says that a one of process, a one of admin process, it should run in an identical environment to your original application's regular process. It should have the same code base and it should exist in the same commit so that the deployment can take both.
[90:44] And it should also work with the same config. and the same dependency isolation model that applies to our original application and why are we being so strict about this one-off script one-off process because in the old ways when people wanted to fix a particular record they used to do an ssh into the running
[91:06] server and they used to run a query either update query or a delete query or some query and there was no process of any kind of code review or the process review no record no
[91:19] logs of what exactly did you do in production which causes a lot of drift between your production environment and what exists in your code what is documented One of the most famous examples which follows this factor is our database migrations which ships with our same code and it runs as a one-off process before our application starts and it ends
[91:44] there. to show some of these 12 factors in practice this is our task app that we built in one
[91:52] of our videos and this is the backend of that which is running in a linux machine a hawks
[91:59] that we are ssh-ing into and it is driven by a proc file which is just a file that was
[92:06] invented by heroku to declare different process types the different process types that we talked about web process worker process then scheduling process and so on so one process
[92:18] type which is web then a process manager called overmind which starts the whole formation
[92:26] and if you look at the booting process there is this schema check then the background job server and then the server binds itself to the port it was assigned to everything
[92:39] that we talked about in the factors in that exact order then it also has its own log stream which is going to standard output Now, in the second pane, I am running a one-off
[92:52] admin process, which is for auto-archiving, which runs from the same code, the same config, and the same environment. And then it exits. And in the end, we press Ctrl-C. And if you look at the shutdown, the connection pool closes, the job server waits for
[93:10] all its workers to finish their jobs, and the process reports a clean exit.
