---
title: "Stop accepting, then drain what is in flight"
lang: en
chapter: graceful-shutdown
slug: draining
order: 66
source: "https://www.youtube.com/watch?v=6rfBgphiCWM&t=1200s"
---

> **Lesson video**
>
> [19. Graceful Shutdown](https://www.youtube.com/watch?v=6rfBgphiCWM&t=1200s)
> — from 00:20:00 to 00:29:00 of the recording.

[20:01] meal. Take your time. 15 20 minutes should be more than enough to finish whatever you're having and then please leave the restaurant, pay your bills, of course, pay your bills and pay your tips and leave the restaurant. That's exactly how it plays out in this situation. Now
[20:19] imagine the same situation for our back end for our application and we call that process as connection draining which means that when your application receives a shutdown signal. Now it can be sig term sent from some kind of process or it can be a sig int sent from
[20:39] a control c based process from some kind of developer. Right? The first thing that it has to do is stop accepting new connections. As I said, the first thing that you have to do is stop letting new customers get into the restaurant. Same way, the first thing your application
[20:58] has to do is stop accepting new connections, which makes the whole situations more messy, more difficult to deal with. That's the first thing. stop accepting new connections, new requests from any kind of client so that we can deal with the existing connections, the existing requests that are already being
[21:15] processed by our server and we let them finish as soon as possible. Now the implementation of connection draining this will obviously be different depending on the architecture of the application that we're dealing with. So for example for HTTP servers for our back end the core back end the HTTP back
[21:35] end this will mean that it has to stop accepting new HTTP requests from any kind of client and allow inflight requests on the fly requests the existing requests to finish to complete. The same way if we are talking about a database application now as we have
[21:53] already discussed in the previous videos database is also a backend it can be imagined as a back end. It is a back end just not in the sense that we talk about when we are talking about an HTTP back end but it is still a back end. It is it
[22:07] is still an application. Now for a database based application what it has to do it has to finish all the existing queries or all the existing transactions and it has to stop taking new transaction or taking uh new queries into execution before it closes the
[22:25] connection. Same way for a websocket based connections it has to first notify the clients that it is closing then close the socket. It cannot just close the socket abruptly. So depending on the application architecture HTTP back end database websocket the the technical steps of implementing graceful shutdown
[22:47] will be different but the highle idea is the same. Stop accepting new connections. Stop accepting new requests. finish the existing ones and then close the connection. Three-step process. Now, the problem here is the challenge with connection draining is the timing of it because you want to
[23:05] give the existing connections enough time to complete their work but you cannot really wait as long as they need. There should be some kind of limit. So most production systems, most backend systems, they will implement some kind of timeout mechanism will have some kind
[23:23] of timeout. For example, 30 seconds or let's say 60 seconds. It depends on you. Mostly the common thing is 30 seconds. And this will be the maximum duration your system will wait for you. After that, we'll just stop, right? We'll give you 30 seconds to finish whatever
[23:40] requests that you are processing. And most of the time, it is fine if you're not accepting new requests. If you're not accepting new connections, then 30 seconds should be more than enough to finish up all the existing requests. But if for some reason for some kind of
[23:54] blocking operation, you cannot finish within this window, then we'll be forcefully stopped. We do have a backup plan. We cannot just wait for our system for our back end to process all the requests and by taking as long as it needs, right? We cannot let that happen.
[24:09] There has to be some kind of limit and the timeout is that hard limit. you have exactly this amount of time to finish whatever you are doing. Now choosing this timeout also creates a very interesting design consideration because the question is how long exactly should
[24:27] you wait. If it is too short then you risk interrupting actual legitimate operations. But if it is too long your whole shutdown process it becomes very sluggish and it it eventually impacts your deployment speed your system responsiveness. So the time the amount of timeout it depends on your
[24:51] application's typical request duration and your operational requirements. So this is not a hard and fast rule 30 seconds 60 seconds you have to understand your systems the kind of requests that you are processing if it is normal if you are talking about traditional normal back end then 30
[25:09] seconds should be more than enough but we are talking about websockets or if we are talking about other more complicated architectures then you have to understand your system and decide a timeout which suits you and your system accordingly. This whole connection training also requires some kind of
[25:27] coordination between your load balancers and your service discovery systems which means that it also has to work with your health check systems and registering and dregistering with your service discovery. Now these are a little advanced stuff. Service discovery basically means that if you have
[25:43] deployed a set of applications let's say your backend your database your elastic search instance after deployment how they connect with each other how they communicate with each other this part of the workflow is the responsibility of your service discovery tool service discovery mechanism anyway moving on the
[26:03] second thing that we talked about is cleanup or resource cleanup if you are working on your desk You have a working area and it is time for you to leave the house or it is time for you to go to sleep. Before you leave your desk, you
[26:17] do some kind of clean up, right? If you have been having your coffee, you take out the cup and put it in the sink or if you manage some of our cables, etc., etc., like we all have some kind of tiny cleanup stuff before we leave our desks.
[26:31] Same in the context of our backend application. When we say resources, it means that things like file handles or network connections or database connections or temporary files or caches or any other system resources that the application had acquired during its execution, it has to let go of those.
[26:53] For example, uh when your application was running, when your back end was running, you tried to access a particular location in your file system. And the way file system access works with back end with programs is you have to send a signal to your operating
[27:08] system. It provides you a handle to that file. There is a protocol the way a process a backend application can access the underlying file system. But speaking at a very high level, you get a kind of handle to your file system which you have to let go which you have to clean
[27:26] up at some point otherwise that handle will keep running and you will acquire more and more and more memory which basically means that you'll keep eating your RAM random access memory and at some point you will run out of it. Right? So cleaning up after your file
[27:42] handles is important. But the most common kind of resource cleanup that we'll see is cleaning up after a network connections. The our operating system or OS which is the mediator. Let's say you have your application here or your back end here and this is the internet. You
[28:04] receive all kind of requests but all the requests they go through your operating system before it reaches your application. Your operating system which is the actual driver which receives all the requests from your network card and provides you right. So obviously it it will have all the knowledge about all
[28:21] the network connections that you have and typically operating systems they limit the number of file handles as I already said and also network connections a particular process can have open simultaneously. The same way if you don't clean up your file handles you will run out of memory. The same way
[28:40] network connections also if you don't give up a network connection after dealing with it then eventually you will run out of memory or you will face some kind of performance issues. If we are talking about database connections before your application shuts down or before your backend process is shut down
[28:58] the database transactions that your
