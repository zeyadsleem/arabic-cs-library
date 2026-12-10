---
title: "Measuring before optimising"
lang: en
chapter: scaling
slug: measuring
order: 75
source: "https://www.youtube.com/watch?v=z7kt_p44rjs&t=1200s"
---

> **Lesson video**
>
> [75. Measuring before optimising](https://www.youtube.com/watch?v=z7kt_p44rjs&t=1200s)
> — from 00:20:00 to 00:45:00 of the recording.

[20:00] to is the workers execution rate. The
[20:03] workers work rate has not reduced at
[20:06] all. Previously they used to take 2
[20:08] minutes to make a single ice cream and
[20:11] right now they are also working at the
[20:13] same pace at the same rate. But for you
[20:15] the perceived weight time the actual
[20:17] wait time has increased significantly
[20:20] because you have to wait for the others
[20:22] to get their ice creams. Now talking
[20:24] about actual relevant stuff talking
[20:26] about backend engineering your backend
[20:28] systems your servers they act in the
[20:32] exact same way when the utilization of
[20:35] the resources of CPU memory whatever
[20:37] when the utilization is low the request
[20:40] comes and the response is sent back
[20:42] almost immediately. The CPU grabs each
[20:45] request, processes it, and returns the
[20:48] response instantly. But as more number
[20:51] of requests come, each request waits for
[20:55] the request that is ahead of it to
[20:57] complete until it gets its chance. And
[20:59] they all start forming a queue- like
[21:02] structure. So the higher the
[21:04] utilization, the higher the utilization,
[21:07] the longer the queue and also the longer
[21:11] the wait time, the longer the each
[21:14] request waits. Okay. Now talking about
[21:17] all of this, the metric that I wanted to
[21:20] come to was this one which is
[21:23] utilization.
[21:25] Utilization which in formal definition
[21:28] in formal technical definition is the
[21:30] percentage of your system the percentage
[21:34] of your systems capacity that is
[21:36] currently at use that is currently
[21:38] running actively. So at 0% utilization
[21:42] you'll say that your system is idle. It
[21:45] is not doing anything. It is not making
[21:47] use of any of its resources. And at 100%
[21:50] of utilization, your system is maxed out
[21:53] of course and it cannot do anything else
[21:56] and it is at the brink of collapse. Now
[21:58] an interesting relationship that I
[22:02] wanted to show here is the relationship
[22:04] between utilization and latency. Let's
[22:07] say this is the utilization in our
[22:11] x-axis and this is latency. Now the
[22:15] counterintuitive relationship here is as
[22:18] our utilization increases. This is the
[22:21] relationship that we intuitively expect
[22:24] from our system. The more utilization
[22:26] that we have, the more latency will
[22:28] experience a linear growth. But what
[22:31] happens at 100% utilization of our
[22:34] system? It does not stay linear anymore.
[22:37] The more we are growing towards 100%
[22:40] utilization starting from let's say 1 to
[22:43] 100 this is how the curve starts look
[22:45] like it starts growing exponentially
[22:47] instead of growing like this it starts
[22:49] growing like this right this is a very
[22:52] counterintuitive relationship between
[22:55] latency and utilization and also very
[22:57] important to wrap our head around the
[23:01] concept of performance and scaling. This
[23:04] is something that you should keep in
[23:05] mind. We'll come back to this or we'll
[23:07] connect our concepts to this eventually.
[23:10] So again taking about a very irrelevant
[23:13] example or analogy here to make it more
[23:16] digestible. Let's say we have our
[23:18] highway right? Let's say this is our
[23:21] highway national highway. When we say
[23:23] that our highway is at 50% capacity. So
[23:27] let's say these are the cars. Let's I'll
[23:30] make it as blue. These are our cars.
[23:33] Okay. We can say that this is at 50%
[23:36] capacity. There is enough space for each
[23:38] car to overtake other cars and you know
[23:41] go on its way. So around at 50% capacity
[23:45] the traffic flows pretty smoothly in our
[23:48] highway. The cars they can maintain
[23:50] speed and everyone reaches their
[23:52] destination in time in a very
[23:54] predictable time. Now at 80% capacity
[23:57] let's say we add more cars here or more
[23:59] cars more. Now what happens? you will
[24:02] start noticing some slowdowns, right?
[24:04] Because the overtaking is not as
[24:06] straightforward, at least not without
[24:08] compromising your safety. Again, we
[24:10] don't safety here. But the problem is
[24:14] you cannot change your lanes as often
[24:16] now because there are way too many cars
[24:19] here and you have to think twice before
[24:21] you change your lanes and you have to
[24:23] strategize how to go from here to here
[24:25] and all these different aspects that
[24:27] come into play. Now let's say we raise
[24:29] it to 90%. We add more cars here. Now
[24:32] what happens? This traffic now becomes
[24:35] very unpredictable. Sometimes it will
[24:38] flow when the cars are perfectly aligned
[24:40] with all the gaps. So each one can make
[24:44] perfect turns and they can through. But
[24:47] sometimes when we have very impatient
[24:49] people on the road, the traffic will
[24:51] jam, right? Because everyone wants to
[24:53] pass through. No one wants to give way
[24:55] to anyone. Now it has become very
[24:57] predictable depending on the mood of the
[25:00] people depending on a very unpredictable
[25:03] out of control phenomenon of nature. Our
[25:06] traffic can either pass through or it
[25:08] can jam. Every time someone breaks,
[25:10] every time someone changes lane, every
[25:12] time someone starts merging, you'll see
[25:15] a ripple effect when everyone behind
[25:18] that car will start honking and they
[25:21] cannot move anymore. Anyway, at 100%
[25:24] capacity, let's say you have cars at
[25:26] every spot now. There is no space to
[25:29] move anymore. Now, at this point, no one
[25:31] can move. Your whole pathway is blocked.
[25:34] No one can move on our highway anymore.
[25:37] So, that is a very irrelevant but very
[25:40] intuitive understanding of utilization
[25:43] and latency that we can think about to
[25:46] make sense of our systems. Of course,
[25:48] when we are talking about these abstract
[25:50] analogies of highways, restaurants and
[25:52] cafes, these very simplified examples,
[25:56] it all makes sense. But the moment you
[25:57] start putting all those concepts into
[26:00] the context of computing, it starts
[26:02] becoming a little unintuitive. Anyway,
[26:05] you can do a onetoone mapping in this
[26:07] case for the relationship between
[26:09] utilization and latency. Now the whole
[26:12] point of this analogy, the whole point
[26:13] of the graph showing utilization and the
[26:16] latency and the exponential growth
[26:18] relationship between them. The point of
[26:20] all of this is the realization that you
[26:23] have to come to at some point in your
[26:26] back end engineering career is you
[26:28] cannot run your systems at 100%
[26:31] utilization and also expect them to
[26:34] perform well or at least perform in any
[26:37] kind of capacity. you need some amount
[26:40] of headroom, some amount of capacity
[26:43] that is able to absorb the traffic or in
[26:46] this case that is able to absorb the
[26:48] request traffic. So usually in the wild
[26:51] or in real world production systems
[26:53] you'll see that most systems run at 60
[26:57] to 80% utilization and reserving the 20%
[27:01] for a buffer in case there are any
[27:04] amount of traffic spikes. Another reason
[27:06] to keep this buffer or keep this
[27:09] headroom is because the property of
[27:12] traffic is not very linear. It is not
[27:15] like a metronome. Every second you'll
[27:17] get this number of fixed amount of
[27:20] requests. That never happens. The
[27:22] varying nature of traffic is they come
[27:25] in bursts. Right? This is also a term
[27:27] you'll hear a lot when you're talking
[27:29] about performance and scaling. Traffic
[27:31] always comes in bursts. Which means that
[27:33] at 1 minute a lot of requests will start
[27:36] showing up in your server and another
[27:38] minute there are zero requests. Then
[27:40] after half an hour you'll get a thousand
[27:42] other requests. So this is how the real
[27:45] world traffic works at scale. So even if
[27:48] your average traffic that is well below
[27:51] the capacity which is like 50% or even
[27:54] 40%, these bursts when they happen they
[27:57] can instantly do the spike and you can
[28:00] easily go above 100%. And if you don't
[28:04] have that additional buffer that
[28:05] additional headroom for all these
[28:07] traffic spikes your system will
[28:09] obviously crash. So that is the reason
[28:11] uh understanding utilization
[28:12] understanding the exponential
[28:14] relationship of latency with utilization
[28:17] and the realization that you should
[28:19] never and you can never run your systems
[28:21] at 100% utilization. There should always
[28:23] be some amount of headroom. There should
[28:25] always be some amount of buffer for your
[28:28] systems resources. Right? That is the
[28:30] whole point of all this discussion at
[28:33] least the first part of our discussion.
[28:35] We have not even started with our
[28:36] scaling and performance talks. I'm just
[28:39] intuitively building the mental models
[28:41] so that you can connect the dots on your
[28:43] own instead of just mugging up all these
[28:46] vertical scaling, horizontal scaling,
[28:48] all these concepts that people just
[28:49] throw at you whenever they are talking
[28:51] about system design and performance.
[28:53] Okay. Next, when you say your system is
[28:57] slow, it means that something specific
[29:00] in your system is causing the slowness.
[29:02] Right? That's what we mean when you say
[29:04] our system is slow. and finding that
[29:07] particular something whichever is
[29:09] causing this slowness that is called as
[29:13] identifying the bottleneck. Bottleneck.
[29:16] Let me a couple of circles here. This is
[29:19] another important terminology another
[29:21] jargon that you have to remember or at
[29:24] least should be able to identify when it
[29:27] shows up again. All right. Of course
[29:29] this sounds obvious but in practice when
[29:32] we are working with backend engineering
[29:35] we often skip this particular step which
[29:38] is finding that specific part of our
[29:41] system which is causing the delay which
[29:43] is causing the slowness also called as
[29:45] bottleneck and we start just jumping
[29:48] into solutions. We start jumping into
[29:50] all the standard by the book practices
[29:53] which are supposed to be implemented
[29:55] whenever we encounter slowness in our
[29:57] system. Whenever we encounter a system
[29:59] lagging, we do things like uh we just go
[30:02] ahead and add caching because we just
[30:05] know from all the different resources
[30:08] that every time you encounter any amount
[30:11] of latency, every time you encounter
[30:14] some kind of bottleneck, just go ahead
[30:16] and add caching. That is the solution to
[30:18] pretty much all kind of latency related
[30:20] problems that we have always heard and
[30:22] always learned. Or if our database seems
[30:25] to be the problem, we what we do, we
[30:28] let's say we are running Postgress
[30:30] version 16, let's upgrade it to
[30:32] Postgress version 18. Let's just upgrade
[30:35] stuff. Let's just upgrade our packages.
[30:37] Or if our server is seeming like it is
[30:41] the bottleneck, then let's add more
[30:42] servers. Right? In other words, we also
[30:45] call it as horizontal scaling. And
[30:47] sometimes we do get lucky. Sometimes all
[30:50] this stuff, all these buy the book
[30:53] solutions, they often help. But more
[30:55] often we spend days or weeks
[30:58] implementing solution to a problem that
[31:01] we do not actually have. While the
[31:03] actual bottleneck the actual specific
[31:05] part of our system that completely
[31:08] remains ignored and even after
[31:10] implementing our solution our system
[31:12] still remains slow because the reason
[31:15] the system was slow there still out
[31:17] there and still causing the slowness to
[31:19] put this in perspective let's say we
[31:22] have an API which is / products and it
[31:25] is something let's say a patch call
[31:28] which is we are calling this API with a
[31:32] product ID path parameter and there's a
[31:35] patch call to update a specific product
[31:39] with some amount of information from our
[31:41] front end. So let's say we have this API
[31:44] and we note that this particular API is
[31:47] appearing to be a little slow and the
[31:49] first thing that comes to our mind and
[31:52] in fact my mind is most likely the
[31:54] database is the problem right because
[31:57] well the database is always the problem
[32:00] and what we do we go ahead and add
[32:02] caching let's say we just add radius to
[32:05] our stack and we add a caching function
[32:08] in front of this API to speed up of was
[32:12] now that I think about it caching an
[32:14] update function does not make any sense.
[32:16] So let's say this was not a patch call.
[32:18] This was a get call, right? We are
[32:20] fetching the details of a product. And
[32:22] to make this API appear a little faster,
[32:25] we go ahead and implement caching in our
[32:27] service and add it in front of this API.
[32:30] And we spend one week implementing
[32:32] caching a system and adding it in front
[32:35] of our database. And we go ahead and
[32:38] deploy this change to our production
[32:40] servers. And we observe and what we
[32:42] observe the API is still slow. After
[32:45] doing all this, after spending a week on
[32:47] finding the solution and implementing
[32:49] this solution, our API still appears to
[32:52] be slow. So this time we think that
[32:55] okay, let's get a little deep into the
[32:57] problem. Instead of just assuming our
[32:59] database was the problem, let's add
[33:01] actual logs in our code. So we go ahead
[33:04] and add timing measurements in our code.
[33:08] When does the request arrive in our
[33:10] system? When do we actually call the
[33:12] database query? When do we call the
[33:14] caching? etc etc etc. We add very
[33:16] granular timing functions across our
[33:19] codebase at least for this function. And
[33:21] what do we discover? We discover that
[33:24] this particular database query it only
[33:27] takes around 10 milliseconds. And this
[33:30] newly added radius cache. This takes 5
[33:34] millconds. But what we additionally
[33:36] discover is a logging function. a
[33:40] logging function in our particular API
[33:43] in our particular service function. The
[33:45] function that we are measuring the
[33:47] timing of this logging function writes
[33:50] to a remote logging service something
[33:53] like elastic search or whatever logging
[33:55] service that we use which is not really
[33:57] a problem. We often have to make use of
[34:00] a remote logging service. But the
[34:02] problem was this was happening
[34:04] synchronously growously which means that
[34:07] instead of doing it concurrently or
[34:10] parallelly whatever you want to call in
[34:12] the next video of this playlist we are
[34:15] going to very extensively cover
[34:17] concurrency and parallelism. So I'll not
[34:19] get too deep into the technicalities of
[34:21] the difference between the two. But we
[34:23] can just on a very high level on a very
[34:25] oversimplified level assume that instead
[34:27] of doing it in a parallel way. What we
[34:29] do we block this request. We make this
[34:33] API call or whatever request or whatever
[34:36] transmission format that we have to log
[34:38] this in our remote logging service. Then
[34:41] we resume our service. Then we resume
[34:43] our API. And this whole thing takes
[34:46] around 500 milliseconds. And in the end
[34:50] what we realized the database was never
[34:52] a problem because without actually
[34:55] measuring what is causing the problem we
[34:57] just went by the books and implemented
[35:00] caching because every time we are having
[35:02] problems with any kind of latency. We
[35:05] have learned this that just go ahead and
[35:07] add caching. That's why we were not able
[35:09] to catch the real issue the catch the
[35:12] actual culprit which was causing the
[35:14] latency which was our logging service.
[35:16] And in fact it was the synchronous
[35:18] nature of our logging service which was
[35:21] causing the actual latency. In the same
[35:23] way there are a lot of cases when all
[35:26] these unintuitive components of our
[35:30] whole API workflow which is causing the
[35:32] actual latency. But mostly we just blame
[35:34] our database. We just blame our indexing
[35:37] strategy. We just blame our caching
[35:39] strategy. whatever uh the very obvious
[35:41] ones instead of actually measuring each
[35:44] part each component of our whole
[35:46] workflow and finding out the root cause
[35:48] that is the reason often when we
[35:50] encounter some kind of latency in our
[35:52] API we'll start investigating first into
[35:55] our database query even though the
[35:57] actual culprit might be something like a
[36:00] JSON serialization step or an XML
[36:02] serialization step or maybe the whole
[36:05] workflow of the API is fast the code is
[36:07] fast but the latency Laty is caused
[36:10] because the response payload is huge and
[36:13] the network transmission here is
[36:15] actually causing the latency. So the
[36:17] lesson in this part of the discussion is
[36:20] without measuring you should never guess
[36:23] which component which part of your
[36:25] workflow is actually causing the latency
[36:27] which is actually adding your
[36:29] milliseconds number. So every time you
[36:31] are talking about performance, never
[36:34] guess, always measure, right?
[36:36] Measurement is very important whenever
[36:39] we are talking about performance and
[36:40] scaling and optimization. And since we
[36:43] are talking about measuring stuff,
[36:45] another important concept that comes
[36:47] here is profiling. You might have
[36:49] already heard this which falls under a
[36:52] little advanced category. But this is
[36:54] something that you should also know of.
[36:57] This is also uh something that you have
[36:59] access to and that should be in your
[37:01] arsenal whenever you are trying to debug
[37:04] performance related stuff. So profiling
[37:06] to explain it, it is the practice of
[37:09] measuring where your application where
[37:13] your system actually spends its time. So
[37:16] these profilers they attach to your
[37:18] running application and during runtime
[37:21] during actual processing actual request
[37:23] serving and what they do they start
[37:26] recording a sample of that request
[37:28] response data and monitoring exactly
[37:31] what happens at every corner of your
[37:33] system. Things like which functions are
[37:35] executing when they started executing
[37:37] when they gave a response and recording
[37:40] all these different numbers from end to
[37:42] end. Now the output of a profiler can be
[37:46] very overwhelming because there are
[37:47] thousands of functions and each
[37:49] accounting for some fraction of total
[37:53] time etc etc. So we have a tool called
[37:56] flame graph a flame graph which makes
[37:59] this whole output of the profiler a
[38:02] little more digestible. So flame graphs
[38:04] what they do they show you the call
[38:07] stack over time. Call stack is basically
[38:09] the function execution. So all the
[38:11] variables that went to it the output etc
[38:13] etc. So functions that take more time
[38:16] they appear a little wider in the graph
[38:19] so that you can pay a little more
[38:21] attention to those functions and
[38:23] functions that are called by other
[38:25] functions they appear stacked on top.
[38:28] Right? Another thing that you can take a
[38:30] look at. So if you take a visual look
[38:32] without reading into the output of the
[38:34] profiler, you can make a guess about
[38:37] where your application spends most time
[38:41] on. But the first time you take a look
[38:43] at your profiler output, you'll be
[38:46] surprised because the bottleneck in most
[38:50] real world applications, the bottleneck
[38:52] is never where you expect. You will
[38:55] assume that your bottleneck is your
[38:57] complex business logic, right? The
[38:59] CPUbound task is often the business
[39:02] logic. But the actual time that your
[39:04] application is spending on is
[39:05] serializing the JSON. While you're
[39:08] expecting your application to be
[39:10] spending most time on database queries,
[39:13] the actual culprit was you calling an
[39:16] external API call in a loop, right? All
[39:18] these things start showing up when you
[39:20] start measuring your application end to
[39:22] end. But the profiler is in my
[39:25] experience not very good at IO bound
[39:28] task. IOB bound tasks are basically all
[39:30] these things which is database queries,
[39:33] file handling, serialization or making
[39:36] external API calls. All these different
[39:38] kinds of tasks are called IObound tasks
[39:41] which deals with input output and
[39:43] waiting for the results of input output.
[39:45] But the profilers are actually more
[39:49] useful at measuring CPUbound tasks where
[39:52] your application is actually using CPU
[39:54] cycles where it is actually performing
[39:56] some kind of computation. But most of
[39:59] the time our backend applications uh
[40:02] when we are talking about performance
[40:03] problems are IO bound. It is always some
[40:06] kind of input output problem whether it
[40:08] is at the database level or external
[40:10] service or or cues whatever mostly those
[40:13] are the culprits whenever we are talking
[40:15] about performance stuff unless you deal
[40:17] with things like image processing or
[40:20] machine learning related calculations
[40:22] and all where there are metrics
[40:24] manipulations and etc etc mostly in a
[40:27] typical SAS applications it's always the
[40:30] IO bound task that cause performance
[40:32] related problems and CPU profilers they
[40:35] are not very good at catching all these
[40:38] IO bound task or at least measuring them
[40:41] and that is the reason we have another
[40:43] tool at our disposal which is called
[40:45] distributed tracing and this falls under
[40:48] the category of observability. Now
[40:50] tracing what it means is it let's say a
[40:54] request came into your system. So
[40:56] following that particular request as it
[40:58] flows through your system and it records
[41:01] at what time it entered this particular
[41:04] component at what time it started the
[41:06] database query at what time it started
[41:08] executing this particular function at
[41:10] what time it left the function what time
[41:12] it started making this particular
[41:14] external API call all these things it
[41:16] starts measuring. So after you have
[41:19] spent setting up distributed tracing in
[41:21] your API in your application, you will
[41:23] see things like your particular request
[41:26] which which was this one products/
[41:29] product ID let's say in this case five.
[41:32] This spent only two milliseconds in your
[41:36] actual business code in your API logic
[41:38] but it spent around 800 milliseconds at
[41:42] your database query level. And now that
[41:44] you have this particular data, you can
[41:47] focus on your database query right. But
[41:49] having these numbers at what level at
[41:52] what component and at what element we
[41:56] are spending the most time on to find
[41:58] out this we have to implement a
[42:00] distributed tracing in our application.
[42:02] This is a very useful tool for measuring
[42:05] different kinds of latencies in our API
[42:08] very quickly. where it's due. Databases
[42:11] are typically uh the bottlenecks in most
[42:14] of the backend applications at least
[42:16] when we are trying to optimize our
[42:18] performance. Databases are one of the
[42:21] first things that we take a look at and
[42:24] there are good reasons for this because
[42:26] databases typically they do the hard
[42:29] work. They store the data whatever data
[42:32] that we have they store it on disk
[42:35] durably to persist that data so that
[42:37] every time we boot our system that data
[42:40] is available to us and same for
[42:42] insertion updation deletion and
[42:44] everything by also making sure there are
[42:46] no crashes and there are no failures.
[42:50] They also give us the guarantee of
[42:52] consistency by handling things like
[42:54] concurrent reads, concurrent writes,
[42:57] locking a lot of advanced concepts and a
[43:00] lot of advanced uh research go into
[43:03] databases every day and they also
[43:05] execute complex queries across millions
[43:08] and billions of rows and all of this
[43:10] does take some time. So we cannot really
[43:13] blame databases directly for all our
[43:16] performance problems. There are some
[43:18] common uh lowhanging fruits when it
[43:21] comes to the typical performance related
[43:24] problem that we face related to our
[43:26] databases. The first one which is a very
[43:29] notorious problem which is n +1 query
[43:32] problem. So in order to understand this,
[43:35] let's say you are a front-end engineer
[43:38] and you are on the client side working
[43:40] on a react app and you are working on a
[43:43] blog application and in order to show a
[43:47] list of 20 blogs around 20 blogs in the
[43:51] homepage you have to make a API call but
[43:54] for each of those posts or each of those
[43:58] blogs you also need to show the author's
[44:01] name here and the author's name is not
[44:04] available in the uh in the list API
[44:07] where we are getting the list of all
[44:09] these blogs details in there we do not
[44:13] get the details for the author of a
[44:16] particular post of a particular blog for
[44:19] that what you do you make the first API
[44:22] call where you fetch the whole list and
[44:25] then in a loop for each of those blog
[44:28] posts let's say items here you make
[44:32] another API to fetch the author. So for
[44:35] 20 blogs you make 20 API calls here 20
[44:40] author API calls and total how many API
[44:43] calls you did which was 21 API calls for
[44:47] showing this single page. Now this
[44:50] pattern of fetching data, this pattern
[44:52] of accessing data is called n +1 query
[44:56] because you do the first query the first
