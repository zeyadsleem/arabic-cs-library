---
title: "Build, release, run"
lang: en
chapter: twelve-factor
slug: build-release-run
order: 115
source: "https://www.youtube.com/watch?v=2_fcv3-XfN4&t=2900s"
---

> **Lesson video**
>
> [28. The Twelve-Factor App](https://www.youtube.com/watch?v=2_fcv3-XfN4&t=2900s)
> — from 00:48:20 to 01:05:00 of the recording.

[48:21] try to debug by taking your own time. Does not matter how long it takes. And the only thing that made this possible, this whole workflow of fixing a production instant in just a few seconds is because of the property of an ideal build, which is
[48:39] being immutable. The release 101 still means the same thing it meant when it was released two hours before.
[48:48] The meaning of that release, the effect, the consequences of that release never changes because it is immutable the same build and the same config every platform that we know these days which uses the same patterns whether it is heroku releases docker image tags or a kubernetes rollout all of them now the second benefit if code only enters the pipeline
[49:13] at the build stage It means that no one, even if they try, can edit the code on production server because there is no path from the running machine back into the build. As compared to the snowflake server world that we're talking about in the start of this
[49:30] video, logging into the server using SSH and doing a hot patch and reloading your server,
[49:37] that practice was very common. And that is exactly what used to cause the production environment and the code repository
[49:46] itself having two different states eventually. So strict separation of the bills makes that situation impossible to happen. In the modern rewrite, it only adds one change to this factor, to the original 2011 factor,
[50:03] which is immutable, which was implied in the 2011 version. But now it is part of the principle. It is mandatory. So each release should be a unique and immutable snapshot. factor six execute the app as one or more stateless processes which means your app should
[50:25] run as different different processes who do not remember anything between two different requests which is the statelessness property which we have been discussing in pretty much every other video since the start of this playlist the statelessness property of
[50:44] our backend of our service is something that helps us scale in the document it says share
[50:52] nothing between these two processes which means do not share memory or disk also Whatever that needs to get persisted, it should go in a stateful backing service, which from the
[51:05] factor four, we have already discussed that it should be an attached resource. And you should always treat your service with the expectation that any request at any
[51:17] point can be served by any of the processes and any of the processes can disappear at
[51:24] any moment. They can be destroyed at any moment. So is the process allowed to hold anything? Are there any exceptions? So the document says memory and local disk are fine as a cache for one transaction.
[51:41] Similarly, if you want to download a file, process it and you want to write the result to the database. then the temporary file that you used to store it while you are processing the file,
[51:56] that is fine. Why? Because after that transaction, nothing else expects that to be there. It is just one time. And since it is in a temporary directory, that is anyway going to disappear. At any moment, in any situation, if you expect that a future request or a future process
[52:16] is going to depend on the presence of the file then that is where it becomes problematic
[52:23] otherwise it's fine the document also mentions a very famous issue which is called sticky sessions sticky session basically means that the load balancer that is in front of your api service it remembers which instance a user should land on every time based on their
[52:42] past activity and it makes sure that the user is repeatedly routed to the same instance
[52:49] every time so that whatever in process state that you are depending on it keeps working it does not break so what kind of scenarios let's say your application stores the logged in user session in process memory so it works perfectly in one instance then if you have
[53:08] watched the scaling video after that let's say you scale your instance to three different instances to handle your load and you place all of them behind a load balancer and a user logs in to instance number one in the next request they get routed to instance number
[53:26] two and since instance number two has never heard of this user since you are storing the session in process memory it throws some kind of error and the user is instantly logged out randomly so the the loophole the workaround people came up with to get around
[53:44] of this issue is making the load balancer remember which user goes to which instance based on their past requests and they make sure they get routed to that every time that is what we call a sticky session and this document it as you can expect is pretty against
[54:03] it it states that sticky session is a violation and they should never be used no matter what the situation is why because the property of being sticky the property of sticking to one instance at the load balance level it completely defeats the whole purpose of
[54:18] having three instances in the first place why if you kill one instance or one of the instances get killed because of some traffic load or because of some corruption then all the users instantly get logged out or in the next response and if to handle your
[54:35] traffic load you add another instance then that does not get any existing users people have to start over again they have to start from login flow again So what is the fix for this? Session data is a type of state and we already know every state goes into a backing service.
[54:56] Which means you should put your session behind something like Redis or Postgres or your database. Whatever makes you comfortable and based on your latency requirements. Now if you remember the real-time video where we talked about the process having state
[55:14] when we discussed WebSockets. Now, a web socket is a state which stays in the process memories, which exactly breaks this property of the statelessness and this factor that we are currently discussing. And in that video, we discussed that the instance that is holding the socket in that
[55:32] process memory, that is the only instance in the world that the user who is connected through web socket can talk to. and to get around that problem what we did we made use of a publish and subscribe system so that after every event we publish it and any other instance that the user is connected
[55:50] to they can subscribe to it and register to the changes so where does that land us if we are talking about real-time systems if we are talking about web sockets then the statelessness property is kind of a violation there so in those situations in my opinion the factor
[56:08] this factor that we are discussing about of being stateless this is a default you apply it everywhere but you are allowed to break it when the feature that we are talking about in this case real time or web sockets that feature itself is the state then i guess we
[56:26] are allowed to break it So what is the thumb rule here? If you cannot kill any process or any instance at any moment without a user losing their data, then you have a state where it does not belong. That is the thumb rule for this factor.
[56:41] Okay, so far, where do we stand? The 12-factor app is a contract between your application and the platform that runs it. and what are the things we have learned so far what are the capabilities that we've achieved so far your code stays in one repository all its dependencies all its needs need to be
[57:02] declared beforehand and they need to be isolated All the differences should live in the environment. All its neighbors, all its backing services, they should be attached through handles. The way to take it to production is through build, then release, then run. And the ideal way to run it is as a disposable and forgetful process.
[57:28] six factors and you can already see the kind of capabilities the kind of freedom our service has already acquired now let's get to the last six factor seven export services
[57:42] via port binding now this will sound way too obvious for you but again we have to look
[57:50] at the historical angle in 2011 a lot of people were working on php it was like the react
[57:58] during those times so the php app itself did not run what actually ran was apache And
[58:06] the PHP app was a module which was loaded inside Apache. Similarly, a Java app did not run itself. A server called Tomcat used to run. and the java app was a file which is put inside the tomcats folder so the pattern was
[58:26] the web server apache tomcat these were the famous web servers they were the programs and our applications they were just a guest inside the running program which meant that
[58:39] the web servers version and its configuration was part of our applications runtime environment
[58:46] which is part of the physical server. So we are back to the erosion area again. That is exactly what this factor is trying to prevent, which says your app should be completely self-contained, which means it should bring its own HTTP server as a library.
[59:04] And how should it bring it? From the factor 2's dependency manifest that we discussed. And it should export itself as a service by binding to your port and listening for connections
[59:18] from there. But if you notice how services work these days in 2026, that is the most obvious pattern.
[59:28] Every backend app, every service that we run, it binds itself to a port. For example, in Go, one of the common ports are 8080. For Node.js also we use something like 4000 or whatever port that is free. Similarly databases also bind themselves to a default port as a service.
[59:48] So during development you just directly access your service through localhost colon 8080.
[59:55] And in production there is usually a routing layer. You have your reverse proxy which forwards the public hostname to whatever port your process is binding itself to. And one of the convenient consequences that we achieve with this pattern is if you export
[60:14] your service just by binding it to a port, then any app can become a backing service
[60:22] for any other app. That is exactly how we run and scale our services these days. Our database binds itself to some port, our cache binds itself to some port, our emailing
[60:33] service binds itself to some port, everything in localhost. And the moment we go to production, we just replace those URLs, those handles with production URLs, which binds those services to someone else's port in someone else's computer in the cloud. But the same logic, the same pattern throughout.
[60:52] So what aged here? One of those things is serverless. Because a lambda function, if you are aware of lambda functions in AWS, they do not bind themselves to a port. the platform the running platform calls a function that you export through code in 2011
[61:11] the services binding themselves to a port and running 24 7 that was predicted as a pattern
[61:18] that will persist throughout but of course that did not happen that is one of the patterns one of the most used patterns but these days we also have other patterns we have a completely different category of running service which is called serverless architecture where there
[61:35] is no concept of a long-running port-bound server. So that is why in the rewrite of this factor, if you see, they have kept the port binding
[61:46] thing as a headline, but they have also tried to include serverless architecture by mentioning that the app should be self-contained and it should export its service through a declared interface so that the same principle applies to both a long running port bound server and also serverless infrastructure, which is just an exported function run by the platform.
[62:09] Now factor eight, scale out via the process model. Going back to the 2011 times, how did apps exactly scale?
[62:20] Which means what changes people needed to make on the apps so that they could take more traffic load, more user load at any point if some kind of traffic spike happened. And every runtime, every language had its own scaling mechanism. For example, if you looked at Java, the way it scaled was it was a huge process in itself.
[62:43] The JVM, the Java runtime itself. and during the startup it used to take a huge block of memory huge block of ram and then it used to multiplex inside itself inside its own runtime with threads that's how it
[62:59] used to scale php was the opposite of that the Apache server on top of which PHP used to run, it used to spin small, small child process on demand. That's how it used to scale. So the factor says that you should keep the process as a first class citizen and you
[63:20] design your services, you design your backends in a way that they can be scaled as different, different processes. from the scratch instead of doing it on demand. And the whole architecture was inspired from our UNIX, the Linux operating system course,
[63:39] service model or service daemons. And it prescribes different kinds of process types because different kinds of work should get different types of process. For example, if you are dealing with HTTP requests, then that should be categorized as a web process. Similarly, if we are talking about heavy background jobs, for example, video encoding,
[64:03] image resizing and all these things, then those kinds of jobs should go to worker process.
[64:10] Similarly, if you have a scheduler, let's say a email should be sent to every one of
[64:17] your users at 12 in the night, which is scheduler logic. So that should get its own process type. Then once you have different, different process for different, different kinds of jobs, they should scale independently of each other. How? By running their own copies. Let's say each of your process, they take 500 MB of RAM, roughly speaking.
[64:43] and let's say your product it is a food delivery product then when it is lunch time obviously
[64:50] people will order more as compared to let's say sometime around 10 o'clock or 11 o'clock So during lunchtime, your traffic, your user load needs 10 web processes to deal with
