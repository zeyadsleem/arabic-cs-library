---
title: "Processes, scaling and crash-only"
lang: en
chapter: twelve-factor
slug: concurrency-and-disposability
order: 116
source: "https://www.youtube.com/watch?v=2_fcv3-XfN4&t=3900s"
---

> **Lesson video**
>
> [28. The Twelve-Factor App](https://www.youtube.com/watch?v=2_fcv3-XfN4&t=3900s)
> — from 01:05:00 to 01:20:00 of the recording.

[65:03] all the requests. But your queue only needs two processes because the worker jobs, that is not as heavy
[65:11] during lunchtime as compared to the number of requests that you are getting. But if those two different kinds of jobs were part of one process, they were part of one big process. then if you wanted to scale your web process during lunch time to deal with all these
[65:28] requests which you anyway have to it means that you scale your big process into 10 different copies which means the workers also got scaled to 10 copies So your 5GB of web process,
[65:42] because each one takes 500 MB, they are doing their work. They are appropriately scaled. But the 5GB extra of the worker process that got scaled because they were part of the web process, they are not really doing any kind of work. So when you split those, when you run them as their own process, during lunchtime, you
[66:03] can scale your web process to 10 while keeping the workers to 2. So now instead of 10 GB, you're only using 6 GB of your server's resources.
[66:15] Then when it's night time, usually during the night, we run all our queues, all our workers.
[66:22] So the number of requests which the web process deals with that gets reduced a little because during night not a lot of people order food. So during that time you keep the web process to let's say 5 and you scale your workers
[66:40] to 20 because you have a lot of background jobs to run. So this process of setting the type and count of process Let's say the web equals to
[66:51] 3 and the worker equals 2. This whole process, this whole architecture, this whole mechanism is called the process formation, which is something that we still use in our vocabulary. If you check any proc file, and any kubernetes deployment spec there we write replicas
[67:13] colon 3 that is what we call as a process formation and we write it in yaml these days
[67:20] some notes here which is the process model the process they do not really forbid you
[67:27] from using threads if you are inside your process if you are inside one process then you're free to do any kind of multiplexing you want to you can use threads in the jvm you can use goroutines in your go app you can use event loop in your node app but the
[67:43] point is whenever we are talking about scaling the unit of the scale should be the process not the threads or the go routines or the event loop why because one machine can only
[67:56] grow so far before you run out of your limit of vertical scaling so if you have this
[68:03] model which says share nothing then that can be scaled across multiple machines without
[68:10] thinking twice The second note is a 12 factor app. If you're saying our application is 12 factor and it should be, then it itself should never demonize. It should never write to a PID file. Why? Because the managing the process, since it is the process itself, it should not be involved
[68:33] in any kind of... process management job or any kind of process lifecycle workflow managing the process
[68:41] lifetime that is the platform's job if you are running on top of operating system directly then that is the operating systems job if you are running in kubernetes then it is kubernetes job or your process manager's job your app just runs in the foreground and it does its
[68:58] work and you let the platform do its own job of running you as a process so what aged
[69:05] here which is the orchestrators these days pretty much the whole internet It does not matter what cloud platform that you are using. Most of them run on top of Kubernetes or Kubernetes or any other kind of orchestrators. Not necessarily Kubernetes, but the logic of orchestrators, the mechanism of orchestrators,
[69:25] where you just declare a formation and the platform which is running it, it maintains it. It kills containers, it starts containers, it restarts, it reboots, all those lifecycle things. You do not really think about any of these. so it's not that the factor got outdated it's just it got adopted so deeply so hard that
[69:48] we do not really need to think about this unless of course you are deploying your application directly on top of a operating system using systemd in that case it still applies Maximize
[70:00] robustness with fast startup and graceful shutdown, which demands that your process should
[70:07] be disposable, which means they should be built in a way that they can be started or stopped at a moment's notice. and nothing bad nothing destructive should happen in both the cases and in video 19 i
[70:22] think we talked a lot about graceful shutdown the whole life cycle of that so i will move fast here and if you want to cover the depth you can refer to that video but why are we talking about the property of disposability if you look at who actually starts
[70:40] and stops your process these days if you are trying to scale if you are trying to horizontally scale it means new process gets started any moment or if you are doing any kind of deployment
[70:52] then old process they get killed and new process started from the new container image they replace the old ones So the platform which is running the orchestrator, whatever it is, that moves process, it deletes, it restarts, it starts between different machines
[71:10] whenever it likes. So if let's say you deploy your application five times a week across 10 different instances,
[71:18] that means 50 times your process has stopped, 50 times new ones have started. Before we even talk about scaling itself, just the deployment part, if you deploy every day, that itself is causing 50 times of stopping and starting. So a process dying is not an unnatural thing anymore.
[71:39] It is part of our development lifecycle. It is part of our release lifecycle. It is not what we consider as an incident anymore. That is the justification for why they should be disposable. Why the killing itself should be fast. Similarly, if the startup is slow, if your program takes a long time to start, then every
[72:03] one of those 100 events that we talked about, they themselves are slow. So if it takes 60 seconds to boot your process, to start your process, Then when your
[72:15] orchestrator is doing a rolling deploy of let's say 10 instances, then it takes 10 minutes. And if you have an auto scaler, it will become one minute late for any kind of traffic spike. If they only take two seconds, then it is almost negligible.
[72:32] so the factor also demands that your startup your boot time should only be a few seconds similarly when we are talking about shutdown especially graceful shutdown that is where it is coming from if your shutdown does not really think about how it is shutting down
[72:49] if it is not graceful if it is careless in how it is shutting down then all the in-flight requests all the things that is currently doing before it shuts down let's say it is doing some kind of background processing at that point when the shutdown request comes
[73:06] it is processing five different http requests if it does not finish processing all the
[73:13] requests and if it does not follow a particular life cycle of finishing the existing work then stopping to take any new work and then stopping the process and all these things
[73:26] that we discuss in the graceful shutdown part then all the in-flight requests they suddenly get errors when you do any kind of deployment so as we discussed in the graceful shutdown video whenever we receive the storm signal the web process the process which is responsible
[73:44] for processing all the requests it stops accepting new requests and it finishes whatever request it's already processing then it exits there is a life cycle it has to follow so that the existing users they certainly do not get errors That's exactly what our Go
[74:02] app does on a server shutdown. Similarly, what does a graceful shutdown mean for a worker process? Naturally, the graceful part is it should be able to return the current job back to the
[74:18] queue. Instead of discarding it, it should return back to the queue because it is time to shut down. And when we say that it should be able to return it back to the queue, we are also assuming a property which will make the next turn possible, which is called a re-entrancy property.
[74:38] What that means is the job... which was currently running and because of the shutdown, it had to return back to the queue. When it leaves the processing, it should not leave any dirty state. It should not do any operation, which when performed again will cause issues.
[74:58] And how do you get this re-entrancy property? by either wrapping the whole processing inside a transaction or you can make the operation itself as idempotent which means it does not matter how many times you run a particular code snippet it will always produce the same result So if by mistake it was processed
[75:18] twice, then it is still safe. It does not do any kind of operation twice. It is able to detect that and it is able to skip that. That is what we call as idempotent. Then we get to the part where it says that it should also be robust against sudden death.
[75:35] Why? Because SIGTERM, our application getting the SIGTERM signal from our platform, from our runtime, from our orchestrator, that is a polite case. That is the case that we are prepared to handle where we get around 30 seconds or so, so that we can clean up, wrap up whatever that we are doing and we can exit gracefully.
[75:54] That is why it's called graceful exit. We are given a time so that you can wrap up whatever you are doing and then you exit. But what happens when some kind of hardware failure happens? Let's say your process tries to acquire way too much of a memory and the container gets
[76:12] killed because of the out of memory error. It does not really send a warning in that situation. It just suddenly kills your container and in turn kills your process. So we need to design in a way that any process... can be shut down mid instruction anytime so the document also points at this particular
[76:33] design which is called a crash only design which says that if you are able to survive crashes then you do not really need a graceful shutdown path at all because the crash
[76:45] path itself is the shutdown path Factor 10. Keep development, staging and production as similar as possible. And in the industry, we call it as dev slash broad parity. Parity just means sameness, how similar they are. In the document, it mentions that in between development and production, there are three
[77:08] major gaps. First one is the time gap, which means that if you are writing some code today, then it reaches production maybe on Friday or maybe next week. And when we actually do that deployment, it's not just your code. A lot of code gets merged at the same time.
[77:26] So the time gap also brings a lot of changes at once. Then the personal gap, which means that The person who writes the code is not always
[77:37] necessarily the same person who deploys the code. And same way, it's not the person who sees the error, who is the operations person.
[77:47] And then the tools gap. during development we either use something like a macbook or a windows machine which is running its own completely different stack whether docker containers or native installations
[78:02] on mac os or windows as compared to what we are learning in our production which is a linux machine which is connected to external servers external backing services So the whole architecture is completely different. And a lot of times that difference causes a lot of bugs.
[78:21] So the document has this table which shows traditional app versus the 12-factor app.
[78:29] So instead of deploying every week or every two weeks, you deploy every few hours.
[78:36] Similarly, instead of different people writing the code and different people deploying the code versus the same people who write the code, they are the ones who deploy the code. So they are the ones who will look at the log lines whenever some error happens.
[78:50] Similarly, instead of having different environments in local, in production, in staging, You try to keep the environments as same as possible. So if you shrink all the gaps one by one, the process of continuous deployment becomes extremely smooth. The other gaps are something that are already close to a lot of extent these days.
[79:13] But the tools gap, that is something that still exists. For example, whenever we do some kind of database operation. during development there is this practice where people use a lightweight database instead of a full postgres let's say something like sqlite Why and how? Because we have these ORMs.
[79:34] If you are in Node.js, you have ORMs like Drizzle, Prisma. If you are in Go, you have ORMs like Gorm. If you are in Python, you have SQL Alchemy. So all these ORMs, they enable you this feature that you do not really need to worry
[79:53] about the database. unless it's a very specific niche case where you are writing raw SQL queries and using the ORM as just a database driver.
