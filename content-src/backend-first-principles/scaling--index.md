---
title: "Latency, throughput and percentiles"
lang: en
chapter: scaling
slug: index
order: 74
source: "https://www.youtube.com/watch?v=z7kt_p44rjs&t=0s"
---

> **Lesson video**
>
> [74. Latency, throughput and percentiles](https://www.youtube.com/watch?v=z7kt_p44rjs&t=0s)
> — from 00:00:00 to 00:20:00 of the recording.

[00:00] Scaling and performance, two very widely
[00:03] used buzzwords and at the same time
[00:07] equally important concepts when we are
[00:10] talking about systems, backends and
[00:12] infrastructure and this is also a topic
[00:16] which expands into a lot of territories
[00:19] and a lot of domains. uh scaling and
[00:21] performance has a very different
[00:24] definition when we are talking about
[00:27] browser systems or front ends and it has
[00:30] a very different meaning when we are
[00:32] discussing about infrastructure. uh but
[00:35] in this video of course we are going to
[00:38] cope it down to the concepts and the
[00:42] things that are relevant in the context
[00:45] of backend engineering and we will start
[00:48] from the very beginning from the primary
[00:51] question of what even we mean when we
[00:54] talk about performance and we will build
[00:56] up from there layer by layer and we'll
[01:00] develop an intuition for how systems
[01:03] behave for how systems behave under load
[01:06] where bottlenecks actually hide and how
[01:09] to think clearly when everything seems
[01:12] to be falling apart when your system is
[01:14] actually under load and I'm hoping by
[01:16] the end of this video you will not just
[01:20] learn about a few techniques about a few
[01:24] scaling techniques you will understand
[01:26] how to think about scaling and
[01:30] performance in a way does not matter
[01:32] whether we are talking out backends or
[01:34] any other systems otherwise but your
[01:37] knowledge should be applicable
[01:40] universally in any system that you will
[01:42] encounter in your future. So with that
[01:45] let's start our discussion about
[01:48] performance performance. So let's ask a
[01:52] question first. What do we actually mean
[01:55] when we say a system is fast? And by
[01:58] talking in the context of our modern
[02:02] systems, modern websites or modern web
[02:05] apps, we can consider a system to be
[02:08] fast. When let's say we have a website
[02:11] or our web app and a user comes to our
[02:15] web app and they do some kind of
[02:17] interactivity. Let's say they click a
[02:19] button on our web app and the moment
[02:22] they click a button a series of events
[02:26] start executing the browser that they
[02:29] are interacting with let's say in this
[02:31] case it is a Chrome browser the browser
[02:33] sends a request across the internet to
[02:36] our server the server which caters to
[02:39] this particular front end or this
[02:41] particular web app and our server
[02:43] receives that request let's say is our
[02:47] server And this is somewhere here,
[02:49] right? This request comes to our server
[02:52] and our server receives this particular
[02:55] request. It processes it and maybe if
[02:58] needed, it most likely interacts with
[03:01] our database, right? To either store
[03:04] some information or fetch some
[03:05] information about the user or something
[03:08] that the user needs any kind of
[03:10] interaction with the database. And if
[03:12] needed, it might also call some other
[03:14] API. Let's say it needs to send an
[03:17] email. So it needs to call the API of a
[03:20] service called recent. Send an email to
[03:23] a user and after doing all this has to
[03:25] eventually send a response. Let's scroll
[03:28] down a little bit. After doing all this
[03:30] has to send a response and typically
[03:32] it's a JSON response and that response
[03:36] again travels back over the internet for
[03:39] the internet and back to your browser.
[03:41] Then your browser takes that JSON
[03:44] response and by doing some kind of JSON
[03:47] parsing or any kind of JavaScript
[03:49] processing it shows it on the screen.
[03:51] Let's say it renders a couple of cards.
[03:54] Now there is some amount of time passed
[03:57] between the user clicking the button and
[04:00] the cards finally showing up on the
[04:02] screen. this whole interaction and the
[04:05] total time that it took for the user to
[04:08] click the button to finally the
[04:11] rendering of elements on the screen.
[04:13] This whole thing that we can call as
[04:16] latency, right? There's an first concept
[04:19] that we are going to introduce and
[04:21] latency is one of the most fundamental
[04:25] concept when we are talking about
[04:28] performance and when we are talking
[04:29] about performance metrics metric in the
[04:32] sense how to measure performance there
[04:34] should be some kind of measurable unit
[04:36] where we can define performance
[04:39] mathematically or in some kind of
[04:41] numbers instead of just talking about
[04:44] figurative stuff like fast and all. So
[04:46] latency is an important concept to
[04:48] measure our performance and latency is
[04:51] actually the the the the phenomenon that
[04:55] users feel in a sense when someone says
[04:58] that your application is slow. They are
[05:01] talking about latency just so you know
[05:03] and it does not matter whether they know
[05:06] the word latency or not but they are
[05:08] talking about latency when someone says
[05:10] your app is fast or app is slow. But the
[05:13] next thing that we should understand is
[05:17] latency is not a single number. It is
[05:20] not as straightforward as saying
[05:22] something like 500 milliseconds. It is
[05:24] not as simple as that. The latency it
[05:28] varies from request to request. One
[05:30] request might complete in let's say 50
[05:33] seconds or no not 50 seconds 50
[05:36] milliseconds. Another request might take
[05:38] let's say something around 200
[05:40] millconds. And why is there a difference
[05:42] between the two? Because when we are
[05:44] talking about real world, real world in
[05:46] the sense when requests traveling
[05:49] through internet, nothing is as
[05:51] predictable as they are when you are
[05:54] talking on whiteboards where everything
[05:55] is measurable, where everything is
[05:57] predictable. It's never as simple as
[05:59] that. Maybe for this particular request,
[06:02] it was able to hit some kind of cache
[06:04] either some kind of CDN. CDN we'll talk
[06:06] about what are CDNs or some kind of
[06:09] in-memory cache like radius right it was
[06:11] able to get a hit which means the result
[06:15] of this particular request was already
[06:17] present in a storage in some kind of
[06:20] persistent storage which is much faster
[06:24] than trying to fetch the result from a
[06:26] traditional storage like database and a
[06:29] storage which is much farther from the
[06:31] user's location and this one had to
[06:34] travel all the way back to our server
[06:36] and it had to do a database query.
[06:38] That's why it took around 200 millconds.
[06:40] Or maybe this is not the case. The cache
[06:43] is not the case. This request maybe the
[06:45] reason was this request, the one which
[06:47] took 50 mconds, it was able to get to
[06:50] our server when our server was idle.
[06:52] When our server was not really doing
[06:55] anything and when this request hit our
[06:57] server, it was already concurrently
[06:59] processing like 50 other requests at the
[07:02] same time. That's why this request took
[07:05] 200 millconds, right? It can be any of
[07:07] these reasons since we are talking about
[07:09] real world traffic. So if we try to do
[07:12] something, let's say if we try to take
[07:16] the average latency of all these
[07:18] requests, let's say in this example, the
[07:21] first one was 50 and the second one was
[07:23] 200 and the average would be something
[07:25] like 125 milliseconds. If you think
[07:29] about it, does this particular number,
[07:31] the average latency of the requests
[07:33] which is going to our server, does this
[07:36] number say anything meaningful to you?
[07:39] Now, averages are a very useful number,
[07:43] a very useful statistics, when we are
[07:46] talking about understanding systems in
[07:49] other context. But when we are talking
[07:52] about performance in particular,
[07:54] averages can be very misleading and they
[07:58] are in my opinion pretty much useless
[08:00] when we are talking about performance
[08:02] because the variations are very
[08:05] important in this particular context. So
[08:08] average is not that useful in expressing
[08:12] the variations of the request latencies.
[08:14] So let's consider a scenario. Let's say
[08:17] you measured over a thousand requests
[08:20] and the average latency that you got out
[08:23] of them was around 100 milliseconds.
[08:25] Okay. But in this particular number in
[08:28] 100 milliseconds that the average
[08:30] latency number that you are able to
[08:32] calculate there is a very misleading
[08:35] outlier here because 99% of the request
[08:38] they were able to complete under 50
[08:40] mconds while the other 1% it took around
[08:44] 5 seconds. And this 1% this percentage
[08:49] of users they describe they represent
[08:52] real users in your system that are
[08:55] having terrible user experience in your
[08:57] web app. If you take the same math and
[09:00] scale it up what happens? Let's say your
[09:03] back end was able to serve 1 million
[09:07] requests per day. Per day. Out of those
[09:10] 1 million requests, 10,000
[09:13] 10,000 requests, they had to wait for 5
[09:16] seconds. Which means that after clicking
[09:18] the button or after landing on your
[09:21] screen, the user had to wait 5 seconds
[09:24] or they had to see the loader for 5
[09:27] seconds before any kind of data showed
[09:29] up on their screen. Now, if you take
[09:31] this math and calculate the average, the
[09:33] average will tell you that your system
[09:35] is performing very good. you have a few
[09:37] hundred milliseconds of latency but you
[09:40] will never understand the frustration.
[09:42] You'll never get to realize your systems
[09:45] limits when it comes to the 1% of users
[09:49] who are having a very big a very
[09:52] alarming amount of latency in their
[09:54] systems. And this is the exact reason
[09:57] when we are talking about performance
[10:00] instead of talking about averages what
[10:03] we actually talk about is percentiles.
[10:06] And this is something that I have
[10:08] mentioned in my previous videos which is
[10:10] before understanding the mechanics the
[10:13] hidden mechanics of a system before
[10:15] understanding how a particular concept
[10:18] works how to build that and everything
[10:21] you have to understand the lingo of it
[10:24] or the jarens of it so that you
[10:27] understand different opinions in that
[10:29] ecosystem different opinions that are
[10:32] spread across a spectrum. uh that is the
[10:34] same reason since we are talking about
[10:36] performance you have to understand all
[10:38] the lingo all the jarens that are used
[10:40] when people are talking about measuring
[10:43] performance when they are talking about
[10:44] scaling and that's why percentile is a
[10:48] very important terminology here so now
[10:50] talking about percentile the 50th
[10:53] percentile or also known as P50 when
[10:57] people say the term P50 what they mean
[11:00] is if your P50 latency is something like
[11:04] 400 milliseconds. It means that 50% of
[11:08] your users experience 400 milliseconds
[11:10] of latency. Same way the 90th percentile
[11:15] also called as P90. It means that 10%
[11:18] let's say if your P90 is around 900
[11:22] millconds. It says that 10% of your
[11:25] users experience 900 milliseconds of
[11:28] latency. The same way another important
[11:30] term is P99. Let's say if your P99 is 2
[11:34] seconds, it means that 1% of your users
[11:38] experience the latency of 2 seconds. In
[11:40] other words also when we say P99
[11:43] latency, it means 99% of your users get
[11:47] a latency which is less than 2 seconds.
[11:50] Which means it is for them the system is
[11:52] faster as compared to the other 1% of
[11:55] the users. But of course as compared to
[11:57] that definition it is much more
[11:59] intuitive to think in terms of if we are
[12:03] talking about P99 latency it means that
[12:05] if you minus that number from 100 which
[12:08] is 1%. So 1% of your users experience 2
[12:12] seconds of latency. Same way for P90 if
[12:14] you minus 90 from 100 which is 10. So
[12:17] 10% of your users experience 900
[12:19] millconds of latency. These three
[12:21] numbers are very important. Every time
[12:23] you are discussing latency, every time
[12:26] you are discussing performance,
[12:27] optimization, scaling, all these things,
[12:29] these numbers will keep coming up P50,
[12:32] P90 and P99. So if we represent this as
[12:36] a graph something like this, right? It's
[12:39] not a very good drawing, but let's say
[12:42] this is your P9,
[12:45] this is somewhere around P90, this is
[12:48] somewhere around P50 and so on. So this
[12:52] experience the maximum amount of latency
[12:55] this a little bit less and this a little
[12:57] bit le and other users experience a very
[13:00] less amount of latency. So in practice
[13:03] mostly backend engineers they focus
[13:05] heavily on P99 and P95 latencies and the
[13:12] reason for that is not just caring about
[13:15] unhappy users. That is of course the
[13:17] case. But the requests that end up here,
[13:20] the requests that end up having the
[13:23] maximum amount of latency, that's where
[13:26] our most complex business logic is or
[13:29] that's where our most complex database
[13:31] queries are and that's where our most
[13:33] complex service synchronization logic
[13:36] is. For example, calling external
[13:38] services, calling services, sending
[13:41] emails, waiting for web hook calls,
[13:43] etc., etc. So all these complex
[13:45] operations are most probably happening
[13:48] in the workflows of these latency charts
[13:52] is P99 and P95. And [snorts] because of
[13:55] that the users experiencing the P99 or
[13:58] P95 latencies, they mostly represent our
[14:03] most valuable customers. The customers
[14:05] that are paying us a lot and the
[14:07] customers whose workflows should matter
[14:10] us more. For example, a user who is
[14:12] making a payment, a user who is making a
[14:15] purchase on your platform, that will
[14:18] generate more complex database queries
[14:20] that will generate more complex business
[14:22] logic as compared to a user who just
[14:24] browsing through your platform. That is
[14:26] why caring about P99 and P95 latency is
[14:30] important. Okay. Now, that's all about
[14:33] latency that you should be aware of. We
[14:36] still not have learned anything new,
[14:38] learned any new scaling technique or
[14:40] anything but eventually you'll be more
[14:42] and more comfortable with the language
[14:44] of performance with the all the
[14:46] technical jargon of performance and
[14:48] scaling. Another metric that we often
[14:51] talk about when we talk about scaling is
[14:53] throughput. Now latency tells us how
[14:57] long an individual request takes from
[15:01] origin to getting the response. But
[15:04] throughput tells us how many requests
[15:06] our system can handle in a given time
[15:09] period. And this is typically measured
[15:12] with something like requests per second
[15:14] or requests per minute, right? The
[15:17] throughput of our system. That's what we
[15:19] call it. And the reason this is an
[15:21] important metric and the reason that we
[15:24] are talking about this is for your
[15:25] system you can have a very impressive
[15:29] amount of latency. For example, when
[15:32] handling 10 requests per second, your
[15:35] latency might be very less, something
[15:37] like 150 mconds or something. But the
[15:40] moment the request numbers per second go
[15:42] up, something like,000 requests per
[15:45] second, your latency suddenly increases
[15:47] to 2 seconds from 150 milliseconds to 2
[15:50] seconds. Right? And that is the reason
[15:52] understanding throughput with latency is
[15:55] also as important. It helps you answer
[15:58] very practical very real world
[16:00] questions. questions like can our system
[16:03] let's say your system is a e-commerce
[16:05] platform or you handle some kind of
[16:08] learning management system or you sell
[16:11] courses whatever system that you have
[16:13] and you want to answer the question that
[16:15] can our system handle the traffic the
[16:19] traffic search or the traffic spike of
[16:22] black Friday which happens very certain
[16:25] right one big day just your traffic
[16:27] spikes to hundreds thousands and
[16:29] millions of requests So understanding
[16:32] throughput with latency is very
[16:34] important so that you can answer
[16:35] questions like can our system handle the
[16:38] black Friday rush. Similarly if our
[16:41] systems can survive the load if we
[16:43] suddenly started a email campaign we
[16:46] started an email campaign or if we got
[16:50] featured in a podcast or we got featured
[16:53] in a very popular website or a blog. How
[16:56] many concurrent users can we support?
[16:59] How many requests per second can we
[17:01] support before we'll start needing more
[17:04] resources? All the answers of all these
[17:07] questions can be answered only when you
[17:10] understand throughput with latency. So
[17:12] one thing is obviously clear latency and
[17:15] throughput are connected to each other
[17:17] but not in a way that makes intuitive
[17:21] sense to us because as throughput
[17:24] increases as the amount of throughput
[17:27] increases the amount of latency also
[17:30] starts increasing. It starts happening
[17:32] very slowly at first but after a point
[17:35] it starts increasing dramatically like
[17:37] this right and this particular
[17:40] relationship between throughput and
[17:42] latency. This is a very interesting
[17:44] concept in performance engineering and
[17:47] of course we'll talk about this more in
[17:50] the next sections of this video. Now let
[17:52] us jump into more intuitive concepts
[17:54] about performance and scaling. So let's
[17:58] talk about a ice cream shop. Right?
[18:01] There is an ice cream shop and there is
[18:04] someone at the shop wearing a cap and
[18:07] he's giving out ice creams. Right? So it
[18:10] is a Sunday evening and you go to this
[18:14] particular ice cream shop and when you
[18:16] walk into the shop the shop is
[18:18] completely empty and you go to the
[18:21] counter, you ask for an ice cream, you
[18:23] pay the bill and you instantly get an
[18:25] ice cream. this ice cream gets
[18:27] transferred to you and since you got the
[18:29] ice cream you are very happy very happy.
[18:31] Anyway, the point of this example was
[18:34] you made a request and since there was
[18:36] no one at the shop, your request was
[18:39] responded instantly. So this is the
[18:42] situation of low utilization with low
[18:44] latency. Low utilization because the
[18:46] shop was empty. The worker, the owner,
[18:49] whoever was giving out the ice cream,
[18:52] they were not really working very hard.
[18:54] So low utilization of resources and also
[18:57] low latency because you got your request
[19:00] served instantly. So this situation was
[19:03] very low latency. Now let's imagine it
[19:06] is Tuesday lunchtime and you go into the
[19:09] same shop. There is the worker hat
[19:13] giving out ice creams. But this time you
[19:16] are not alone here. This time there is a
[19:18] huge rush. Since it is a weekday,
[19:20] everyone wants to have an ice cream.
[19:21] There is a huge rush and you are
[19:23] somewhere in the line. This one in the
[19:25] blue with a grumpy face. This is you. By
[19:27] the way, you are standing here and
[19:29] you're waiting for your request. So in
[19:31] this particular case, even if this
[19:34] worker, this ice cream shop worker, even
[19:37] if he works exactly at the same speed,
[19:40] preparing each ice cream in the same 2
[19:44] minutes as before. For each ice cream,
[19:46] it takes around 2 minutes to prepare. It
[19:48] takes a long time for you because you
[19:50] are waiting for others to get their ice
[19:53] creams first. Now the concept that I
[19:56] want to that I want you to pay attention
