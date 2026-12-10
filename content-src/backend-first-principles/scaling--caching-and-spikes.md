---
title: "Caching, spikes and invalidation"
lang: en
chapter: scaling
slug: caching-and-spikes
order: 77
source: "https://www.youtube.com/watch?v=z7kt_p44rjs&t=4500s"
---

> **Lesson video**
>
> [77. Caching, spikes and invalidation](https://www.youtube.com/watch?v=z7kt_p44rjs&t=4500s)
> — from 01:15:00 to 01:47:26 of the recording.

[75:01] around 450 connection atoms that you can
[75:04] assume or the 450 is the maximum amount
[75:07] of connection that we will be able to
[75:09] push to. Now the problem is our database
[75:12] can only handle 300 connections and now
[75:16] the moment the traffic spikes again and
[75:19] we push to let's say 400 connections
[75:22] between all these three instances of our
[75:25] back end of our server our database is
[75:27] going to crash because we exhausted the
[75:29] pool limit and that is the reason we
[75:31] have external poolers. So for Postgress
[75:34] a very popular external pooler is called
[75:37] PG bouncer. Take a look at PG bouncer. G
[75:41] bouncer a very lightweight connection
[75:43] pooler for posgress. It is also open
[75:46] source. You can take a look at this. But
[75:48] the whole idea of PG bouncer is let's
[75:51] say we explore the same scenario again.
[75:53] We have a traffic spike and our
[75:55] Kubernetes autoscaler added two more
[75:57] instances of servers. But this time
[76:00] instead of each server having its own
[76:02] internal pool of connections, what
[76:04] happens? We configure an external PG
[76:07] bouncer pooler which maintains a pool of
[76:10] let's say 250 or 300 connections and all
[76:14] the instances of our server they
[76:16] interact with this pooler. Since this is
[76:18] an external pooler, all of them have
[76:20] access to this using some kind of
[76:22] networking. And this in turn deals with
[76:25] our database. And now we will not be
[76:27] exhausting our database limit because
[76:29] since this single pool interacts with
[76:31] all the instances of our server, there
[76:34] will never be a scenario where we will
[76:36] exhaust our connection pool without
[76:38] realizing because a spike in our
[76:40] traffic. So that is the difference
[76:41] between internal pooling and external
[76:43] pooling. When we are scaling, when we go
[76:46] to production, we usually prefer
[76:48] configuring an external pooler,
[76:50] something like PG bouncer as compared to
[76:52] internal pooling, especially if we are
[76:54] aware of our uh traffic spike patterns
[76:58] and with that we have covered some of
[77:01] the important performance related
[77:04] concerns when we are talking about
[77:05] databases. The first one was N plus1
[77:08] query problem. The second one was the
[77:11] indexing strategy, what to do, what not
[77:13] to do. And the third one was the
[77:15] overhead of creating, establishing and
[77:18] destroying connections again and again
[77:20] and the importance of using pooling for
[77:22] performance. So by this point you have
[77:25] already optimized your queries, you have
[77:28] added all the appropriate indexes and
[77:31] you have configured your connection
[77:34] pool. But still your database is the
[77:37] bottleneck. Still you are seeing latency
[77:40] at your database level. Now at this
[77:42] point the obvious next step should be
[77:45] caching. Of course we have discussed a
[77:48] lot about caching in the caching video
[77:50] in this playlist. So we are not going to
[77:53] go too deep into the mechanics of
[77:56] caching. But we'll still have to discuss
[77:58] caching since we are talking about
[78:01] performance and scaling. We cannot do
[78:04] that without mentioning caching since
[78:06] that is such an integral part of our
[78:09] performance or our systems performance.
[78:11] The idea of caching is beautifully
[78:14] simple which is store the results of any
[78:17] expensive operation. Let's say in our
[78:20] case the expensive operation is the
[78:22] database layer. So whatever expensive
[78:25] operation whatever complex queries that
[78:27] we are running here we take the result
[78:29] of this and we store it in radius or any
[78:32] kind of caching solution that you use.
[78:34] So the next time a request comes instead
[78:37] of going through all these complex
[78:38] queries we do a detour here and we check
[78:42] if our caching layer already has the
[78:44] result of this particular complex query
[78:47] or not. If it has then we directly
[78:49] return that response instead of going
[78:51] through this path which let's say takes
[78:54] around 500 milliseconds or let's say 800
[78:56] millconds. But if we return the same
[78:59] response from our caching layer it takes
[79:01] around 50 mconds. So with just one move
[79:05] we were able to reduce the perceived
[79:08] latency from 800 mconds to 50 mconds.
[79:12] That's the part about caching that all
[79:15] of us all the engineers know this the
[79:17] very obvious use case of caching. But
[79:20] while we are discussing about caching,
[79:23] one of the most common disadvantages of
[79:27] using caching or one of the most
[79:29] problematic situation while using
[79:31] caching is cache invalidation. There is
[79:34] a famous code around here which is there
[79:36] are only two difficult problems in
[79:38] programming. One is naming things,
[79:41] naming your variables, naming your
[79:42] functions, naming your classes. And the
[79:45] second one is cache invalidation. And
[79:47] that is not an exaggeration. If you have
[79:50] personally implemented multi-layer
[79:53] caching in your system, cache
[79:55] invalidation is a very difficult problem
[79:58] because of the fact that it touches upon
[80:00] so many layers starting from your
[80:02] servers to CDNs, your client's browsers
[80:05] and whatever comes between that things
[80:08] like reverse proxy and all these things
[80:10] when the actual data for example in our
[80:13] case when the result of this particular
[80:17] complex query which we were running
[80:19] through SQL on top of our database. This
[80:22] data, this underlying data actually
[80:23] changes. We cannot serve the same old
[80:26] cached data anymore. We have to
[80:29] invalidate that cache somehow and
[80:31] keeping this cache data in sync with our
[80:35] original data which lives in our
[80:36] database. That is the difficult problem
[80:38] that we are talking about. So in order
[80:40] to deal with cache invalidation, we have
[80:44] primarily two techniques that we
[80:46] regularly use. The first one is
[80:47] timebased expiration and the second one
[80:50] is event based invalidation. First one
[80:53] is time based invalidation and second
[80:55] one is event based invalidation. Time
[80:57] based invalidation is pretty
[80:59] straightforward. We decide beforehand
[81:02] that we want to keep this cache valid
[81:05] for this amount of time. Let's say for 5
[81:08] minutes or 10 minutes. After this amount
[81:11] of time, this cache should expire and
[81:14] the next time a new request comes, we
[81:16] should consult with the original source
[81:18] of data instead of taking the cash data.
[81:20] That's what we mean by time based
[81:22] invalidation. But of course the problem
[81:24] here with time based invalidation is
[81:27] figuring out the optimal amount of time
[81:30] for our expiration for our automatic
[81:32] expiration which depends on our users
[81:34] access patterns the frequency with which
[81:38] our API is hit and that again differs
[81:40] from endpoint to endpoint and from
[81:42] service to service. So we have to take
[81:45] into account a lot of these things
[81:46] before deciding on the optimal amount of
[81:49] time for automatic cache invalidation.
[81:52] The second technique that we have is
[81:54] event based invalidation. This one is
[81:57] much more simpler. This basically means
[81:59] that every time we make a change to our
[82:02] original data, for example, let's say we
[82:05] were caching the result of a user's
[82:08] profile. So every time an update
[82:11] operation happens on top of this user's
[82:14] profile every time the user updates
[82:16] their name their email or any kind of
[82:18] preference in that same endpoint in that
[82:21] same handler code after updating the
[82:24] user's data in our database we go ahead
[82:27] and we invalidate this cache or we just
[82:30] delete this cache. So the next time we
[82:32] hit the get endpoint for getting our
[82:35] user profile, we'll check if there is a
[82:37] cache entry for this user's profile. And
[82:40] since we have already deleted this cache
[82:42] entry since there was an update
[82:43] operation on top of user's profile, we
[82:46] do not find a cached entry. And because
[82:48] of that, we consult our original source
[82:50] which is a database and we fetch the
[82:52] user's details from the database and
[82:54] return it in the response. And this way
[82:56] we do not have to guess. We do not have
[82:59] to predict the optimal amount of time
[83:01] for automatic invalidation and we know
[83:04] exactly at what point we need to
[83:07] invalidate the cache. But another small
[83:09] problem with this is at your at code
[83:12] level at every instance where you are
[83:15] updating your user's profile data you
[83:18] have to remember to also invalidate your
[83:20] cache since there is no automatic
[83:22] expiry. If you forget even one instance
[83:25] where you are not invalidating the cache
[83:28] then there is a risk of showing stale
[83:30] data to your user. So both of these
[83:33] methods have their pros and cons. That's
[83:35] about the problem of cache invalidation.
[83:38] Now talking about caching where does
[83:41] your cache actually live? What is the
[83:44] location of your cache? Now here there
[83:45] are two options. The first one is called
[83:48] local caching and the second one is
[83:51] distributed caching. Local caching
[83:53] basically means that instead of storing
[83:56] your cache in any external service, you
[84:00] create a data structure, something like
[84:02] a dictionary or a map and you cache
[84:05] whatever values that you want to cache
[84:07] inside that map and you keep that in
[84:09] your own server's memory. But the
[84:11] problem with that is if you have 10
[84:13] instances of your server, each server
[84:15] will hold a map which will maintain its
[84:18] own local cache. Now there are 10
[84:21] different server instances and for each
[84:24] server there is a copy of it own local
[84:27] cache. Now you have the problem of cache
[84:30] inconsistency between all these 10
[84:32] servers. When we say distributed
[84:34] caching, what do we mean by using an
[84:37] external service something like radius
[84:39] or memcached whatever external service
[84:42] that you typically use? There is also
[84:44] the modern option which is called Valky.
[84:47] The advantage of using a distributed
[84:49] caching service or an external caching
[84:52] services. Now even if you have 10
[84:55] instances of your server, all of them
[84:57] are communicating with the same caching
[84:59] server, right? So you don't have the
[85:02] problem of cache inconsistency anymore.
[85:05] But the con here is getting the value of
[85:09] cache now requires a network round. The
[85:12] distance between this and this can cause
[85:14] some amount of latency here. When it is
[85:17] in memory caching, it is almost instant.
[85:19] We are talking about 2 to 3 milliseconds
[85:21] of latency depending on how large your
[85:24] payload is and what kind of
[85:26] serialization that you use. But when
[85:28] there is a network roundtrip involved,
[85:31] even if it is an internal network, we
[85:33] are still talking about 50 mconds of
[85:35] latency at least. So what many systems
[85:37] use, they use what we call as tiered
[85:40] caching, a small local cache for the
[85:44] hottest data. And by hottest data we
[85:46] mean the data that is of course this
[85:48] will differ depending on what kind of
[85:51] caching algorithm that you're using
[85:53] whether you are taking into account the
[85:55] last used value or the most frequently
[85:58] used value as a but the hottest data is
[86:00] in the sense the data that is in demand
[86:03] the most that is kept in the local cache
[86:06] and as an upstream server to that we
[86:09] have our distributed cache something
[86:11] like radius. So when some function, some
[86:14] request needs some kind of data, it
[86:16] first goes to the local cache, checks if
[86:19] the local cache has it or not, and then
[86:21] it goes to the global cache or the
[86:23] external cache. And depending on the
[86:26] request configuration, depending on our
[86:28] algorithms configuration, after it
[86:30] fetches the cached item from our global
[86:33] cache, it can decide whether to store
[86:36] that value in our local cache or not
[86:38] depending on how hot that data is.
[86:41] Another important thing when talking
[86:43] about caching is the caching patterns.
[86:46] Primarily we use three kinds of
[86:48] patterns. Cash aside, right through then
[86:51] right behind. Caching pattern basically
[86:53] means that at what point do we actually
[86:56] go ahead and cache the data? How do we
[86:59] decide which pattern that we should use?
[87:02] And to answer that question over the
[87:04] time people have come up with different
[87:06] different techniques and depending on
[87:08] what kind of access pattern that your
[87:11] application has, what kind of access
[87:13] pattern that your users have and what
[87:15] kind of access pattern that that
[87:17] particular endpoint has, you will end up
[87:20] using either of these three or more
[87:23] caching patterns. Now the first one
[87:24] which is the cash aside pattern. This is
[87:27] the mostly used pattern. This is the
[87:30] pattern that we implement even if we
[87:32] don't know that this is the name of that
[87:34] pattern which is the cash aside pattern
[87:36] which basically means that let's say we
[87:38] have our database here there is a
[87:40] complex query that need to run for our
[87:43] endpoint which is / users/ user ids in
[87:47] this case two. So the request comes
[87:49] first it checks our caching layer let's
[87:52] say this is our caching layer. First, it
[87:55] checks if the result of this user's
[87:58] profile is inside our cache or not. If
[88:01] it is found inside the cache, then it is
[88:03] returned as a response immediately. If
[88:05] it does not find it in the cache, then
[88:08] it consults our database. It runs this
[88:10] complex query, finds the result, saves
[88:12] it in the cache, and then finally
[88:15] returns the response. Similarly, when
[88:17] some kind of update operation happens
[88:19] [clears throat] on this user, our
[88:21] application code explicitly goes ahead
[88:24] and deletes that particular cache entry
[88:27] or invalidates that particular cache
[88:29] entry so that the next time a new
[88:31] request comes for the get endpoint of
[88:34] our users, it does not find a cache
[88:36] entry so that it goes to the database
[88:38] and finds fresh data so that we never
[88:40] end up serving stale data to our users.
[88:44] This whole pattern is called the cache
[88:46] aside pattern or the lazy loading
[88:48] pattern is the mostly used pattern in
[88:51] backend engineering and also the most
[88:53] intuitive pattern. Same when we say
[88:56] write to it means that instead of
[88:58] invalidating or deleting the entry in
[89:01] our cache every time a user's
[89:03] information is updated in our database
[89:05] what happens every time a write
[89:06] operation is completed on our database
[89:09] what we do instead of just updating the
[89:12] database and invalidating our cache this
[89:14] pattern updates both the cache and the
[89:17] database at the same time. So instead of
[89:19] invalidating it just updates the cache
[89:21] entry and that's why we call it write
[89:23] through cache. The advantage of this is
[89:26] obviously there is never a cache miss.
[89:28] We are always going to find a cache
[89:31] entry for our users profile details. But
[89:34] the disadvantage for this is our write
[89:37] operation takes a few milliseconds more
[89:39] because we need to write to our database
[89:42] and to our caching layer at the same
[89:44] time before we can return a successful
[89:46] response. And finally we have write
[89:49] behind. This takes a clever approach
[89:52] since in the earlier approach there was
[89:54] the problem of latency because we had to
[89:56] write both to our database layer and our
[89:59] caching layer before we returned a
[90:00] successful response. What happens in the
[90:03] write behind pattern is whenever there
[90:05] is an update operation in this case
[90:07] let's say we are updating the name of
[90:09] the user. So instead of updating both
[90:11] the database and our caching layer, what
[90:13] we do? We update our caching layer.
[90:15] Since updating any kind of operation on
[90:17] our caching layer is extremely fast, we
[90:20] finish this operation and return a
[90:23] successful response and asynchronously
[90:25] update the value in our database. Now
[90:27] with this pattern, we can mitigate the
[90:30] risk of latency of updating both the
[90:33] database and the caching layer. But the
[90:35] problem with this is if for some reason
[90:37] our database operation fails. Now our
[90:40] caching layer and our database layer are
[90:42] in inconsistent state. So those are a
[90:44] few caching patterns that you should be
[90:47] aware of while thinking about scaling
[90:50] and performance. One last topic that we
[90:53] should cover under the caching section
[90:56] is the number which we call as cash hit
[90:59] rate. This particular metric basically
[91:02] says that what percentage of your
[91:05] requests are successfully able to get
[91:09] the information that they want from our
[91:11] caching layer and how many of them are
[91:13] not able to get that information and
[91:15] they have to consult the original
[91:17] source. If you say you have 90% cache it
[91:20] rate, it means that 90% of your requests
[91:24] are able to successfully get a response
[91:27] from the caching layer and only 10% of
[91:29] the requests have to get to the original
[91:32] source which is our database since they
[91:34] did not find the response that they were
[91:37] looking for from the caching layer. Of
[91:39] course, 90% is a very good cach rate for
[91:41] a system. If you have very low cash
[91:44] rate, if you have cash rate of something
[91:46] like 20%. It means that even though you
[91:49] have implemented a caching layer, but
[91:51] your caching algorithm or your caching
[91:54] pattern, there is an issue somewhere
[91:56] that you need to find and fix. So what
[91:58] are the factors that actually affect our
[92:00] cached ratio? Some of the important ones
[92:03] are first is your TTL, the automatic
[92:07] expiry property that we set on our cash
[92:10] entries. If you have a very large TTL
[92:13] then that will in turn affect your cash
[92:15] at leio because since a lot of items are
[92:20] living in your cash for a long time
[92:22] there is a good chance that they will
[92:24] get a hit sometime in the future. But
[92:26] with a large TTL there is also the risk
[92:29] of stailness. If you set a very large
[92:31] TTL let's say something like 7 days then
[92:34] that completely defeats the purpose of
[92:36] setting a TTL in the first place. Now
[92:38] you have to actively fight the problem
[92:40] of stailness. The second factor for your
[92:42] cache it rate is the cache size. This
[92:46] matters because the larger your memory
[92:48] is the larger your caches size is the
[92:51] more amount of data that it can hold and
[92:53] the more amount of hit that it can take
[92:56] right it is pretty obvious. Third is
[92:59] your data access patterns. If you don't
[93:02] understand which endpoints of your
[93:04] application of your back end are
[93:06] frequently accessed and at what time
[93:09] these endpoints are frequently accessed
[93:11] basically if you don't understand your
[93:14] users behavior then your caching
[93:17] algorithm your caching patterns your
[93:18] caching strategy is not going to work
[93:21] and you will not see a very good cash
[93:23] hit ratio something like 80% or 70%.
[93:26] Since you don't understand your users
[93:28] and the cash hit ratio directly depends
[93:31] on how deeply you understand the
[93:33] behavior of your platform at least the
[93:35] behavior of your users or their access
[93:37] patterns. So that is another factor that
[93:40] affects your cachid ratio and that's all
[93:42] about caching. Now moving on, let's talk
[93:45] a little bit about scaling directly
[93:48] instead of all the factors that affect
[93:50] scaling. Let's talk directly about
[93:52] scaling a little bit. Since this is a
[93:55] video about scaling and performance
[93:58] literally we have to talk about the the
[94:01] obvious parts the standard textbook
[94:04] answers of scaling which is vertical
[94:07] scaling and horizontal scaling. Now to
[94:09] reach there the primary question that
[94:12] leads us there is your application runs
[94:16] on top of servers and as your traffic
[94:19] grows as your user base grows those
[94:22] servers and the resources that these
[94:25] servers have they start becoming
[94:27] insufficient and over the time you'll
[94:29] need more and more and more capacity. So
[94:32] how do you actually get it? To answer
[94:34] this particular question, how do you get
[94:36] more and more capacity? That's where we
[94:38] have come up with these two broad
[94:40] categories of scaling. So there are two
[94:43] fundamental approaches of scaling. The
[94:45] first one is vertical scaling. Second
[94:48] one is horizontal scaling. Now vertical
[94:51] scaling, this is also called as scaling
[94:55] up. So you can imagine it as scaling up
[94:59] in the sense increasing the height of
[95:01] your server or making your server more
[95:03] and more powerful. So that is one
[95:05] intuitive way of imagining vertical
[95:07] scaling which basically means that you
[95:09] take your old server and in order to
[95:12] make that a little more powerful you
[95:14] replace that with a bigger server with a
[95:16] little more powerful server literally.
[95:18] And how do you do that? using a couple
[95:21] of obvious hardware upgrades. First,
[95:23] CPU. You can go ahead and add more and
[95:26] more cores 2 4 8 etc. Second, memory,
[95:30] which means your random access memory
[95:33] and your primary memory, whatever you
[95:35] call it, the fastest kind of memory. You
[95:38] go ahead and add more and more memory to
[95:40] it. So, initially, if it was 2 GB, you
[95:42] make it 4 GB, then 8 GB, then 16, then
[95:45] 28, 32, whatever your server's needs
[95:48] are. Third, you can also scale it up by
[95:50] storage. If previously you had 30 GB of
[95:54] storage, you make it 300 GB, then 1 DB
[95:57] and so on. Fourth is the network card.
[96:00] Of course, in storage, you can also go
[96:02] ahead with SSDs, NVM SSDs, etc., which
[96:05] offer a much faster access time with
[96:08] modern technologies. And lastly, the
[96:10] network card, the modern network cards
[96:13] which offer 10 Gbps and all which will
[96:16] offer you more capability to handle
[96:19] internet traffic. Now the beauty of
[96:22] vertical scaling or just adding more and
[96:25] more power to your server is its
[96:27] simplicity and the intuitiveness. Your
[96:30] architecture, your systems architecture,
[96:32] your your backends architecture, it does
[96:35] not change at all. You don't have to
[96:37] think about statelessness and all this
[96:40] different code level stuff. Just go
[96:42] ahead and upgrade your machine. As
[96:44] simple as that. Your code does not
[96:45] change. And a server with twice as many
[96:49] CPUs as compared to before can handle
[96:51] roughly twice as many requests. Right?
[96:54] That's just simple math. Same for the
[96:56] memory. A server with twice as much RAM
[96:58] can cache in local twice as much data.
[97:02] Right? everything you can just go ahead
[97:03] and multiply with two. Your capacity is
[97:06] literally multiplied by two depending on
[97:08] how you are upgrading. If you are if you
[97:10] had 16 GB of RAM and you made it 32GB,
[97:13] now we can say your caching capacity has
[97:16] been increased the multiple of two. And
[97:19] for this simplicity and the
[97:22] intuitiveness for a lot of applications,
[97:25] vertical scaling makes a lot of sense.
[97:27] And even if you take a look at it
[97:29] economically, a server with twice as
[97:32] much power typically costs less than two
[97:35] servers of half of its size. And on top
[97:39] of that, you also avoid the operational
[97:42] overhead of managing multiple machines
[97:44] with things like security, backup and
[97:47] maintenance, configuring load balancers
[97:49] and handling distributed state. There is
[97:51] a lot of complexity when we are going to
[97:53] talk about horizontal scaling or adding
[97:55] more instances to your server. Now the
[97:58] question is if vertical scaling is so
[98:00] simple and it is so intuitive why is not
[98:04] every company doing this? Why is not
[98:05] every single engineer is doing it? And
[98:08] the answer to that is vertical scaling
[98:11] has hard limits. What kind of limits?
[98:14] limits because no matter how much money
[98:18] that you spend there is always going to
[98:20] be a ceiling on how powerful a machine
[98:23] can be and that ceiling is at the
[98:26] hardware level because cloud providers
[98:29] even if you take a look at GCP or
[98:32] digital ocean whatever that you're using
[98:34] they do offer very large instances
[98:37] depending on your use case but at some
[98:40] point you are going to reach the biggest
[98:42] machine that they offer with let's say
[98:45] 32 cores or whatever the biggest machine
[98:47] of Aless is and what do you do after
[98:49] that if you need more capacity if you're
[98:52] getting more user traffic if you're
[98:54] getting more requirements to scale even
[98:56] after that what do you do you cannot
[98:59] scale vertically any further there is a
[99:01] hard limit and you have already hit that
[99:03] limit the second thing the first thing
[99:06] is the hard limit the second thing is
[99:08] the single point of failure which means
[99:12] that if one very powerful server with 32
[99:16] cores with 96 GB of RAM you have a very
[99:20] powerful a beast of a machine but if
[99:23] your server crashes for some reason
[99:25] maybe it is a a dependency related issue
[99:28] or some kind of issue servers crash
[99:30] every day for a lot of reasons so let's
[99:32] say this vertical server that you have
[99:35] which is very powerful in itself but it
[99:37] crashes for some reason and for that
[99:40] whole window let's say your application
[99:42] crashed for 2 hours when you are not
[99:45] available. For those 2 hours, your
[99:48] application, your platform is completely
[99:50] unavailable. Your service is completely
[99:52] unavailable. Of course, you can mitigate
[99:55] this particular risk of unavailability
[99:58] with things like standby servers or
[100:00] automatic failovers. But still the fact
[100:03] remains that one single server does not
[100:06] matter how powerful, it creates this
[100:09] risk of single point of failure. And the
[100:11] last thing is no geoic
[100:15] distribution which means that even
[100:16] though your server has 32 cores 96 GB of
[100:19] RAM but let's say your server resides in
[100:22] USA and 40% of your user base is in
[100:26] India what happens then 40% of your user
[100:29] base they experience increased amount of
[100:32] latency as compared to the 60% of your
[100:35] user base. Even though this is one of
[100:37] the major chunks of your user base,
[100:39] since you have a single server which is
[100:41] a vertical server, even though a very
[100:43] powerful server, you cannot do anything
[100:46] to decrease this latency that your users
[100:49] regularly experience. Because of all
[100:51] these things, even though vertical
[100:53] scaling makes a lot of sense, vertical
[100:55] scaling is very intuitive and it is very
[100:57] simple. does not require any kind of
[101:00] programming complexity, core level
[101:02] complexity or management maintenance
[101:04] level complexity. There are major
[101:06] disadvantages here. That's why the
[101:09] majority of the tech community or
[101:12] companies have moved towards the other
[101:15] solution of scaling which is horizontal
[101:18] scaling which takes the completely
[101:20] different approach. Instead of taking
[101:22] one machine and adding more and more and
[101:24] more powerful to that machine, making it
[101:27] scale vertically, what horizontal
[101:29] scaling does, instead of instead of
[101:31] adding more and more powerful servers by
[101:33] replacing the existing servers, we just
[101:35] add more instances, more counts of that
[101:39] same server horizontally, which means
[101:41] all these servers work together to cater
[101:44] to our growing user traffic. Instead of
[101:47] one powerful machine serving all your
[101:49] user base, you have multiple mediumsized
[101:53] medium powerful machine serving your
[101:55] whole user base. There are also some
[101:57] very clear theoretical advantages here.
[101:59] And I say theoretical for a reason.
[102:01] We'll come back to this. One of the
[102:03] theoretical advantage, the mathematical
[102:05] advantage is if one server can take,000
[102:08] requests per second, then if you have
[102:11] five servers, then you have the
[102:12] capability to take 5,000 requests per
[102:15] second. one of the clear wins, one of
[102:17] the clear advantages of horizontal
[102:19] scaling. Same way if suddenly you have a
[102:22] big campaign coming, then the only thing
[102:24] that you have to do is add more number
[102:26] of servers or more number of instances.
[102:29] If you need more, just keep adding, keep
[102:31] adding, keep adding. You can just keep
[102:33] scaling horizontally as much as
[102:35] possible. You never ever hit a hard
[102:37] limit because there is no limit on how
[102:40] many servers that you can configure to
[102:43] work together to serve your user base or
[102:46] your user traffic. The other advantage
[102:49] is the redundancy which means that if
[102:52] one of your server fails then it has no
[102:55] effect on your user traffic. Your
[102:57] services do not stop because whatever
[102:59] user traffic that you have at that
[103:01] moment they get equally distributed
[103:04] among all the other service all the
[103:05] other instances that are available. Even
[103:08] though one of your instance go down
[103:10] there are other instances to take its
[103:13] place to serve to your traffic. Third
[103:15] thing which was one of the major
[103:17] disadvantage of vertical scaling was
[103:20] again geographic distribution. Since you
[103:23] are just adding more and more servers to
[103:26] your stack horizontally, what you can
[103:28] do, you can add all these instances from
[103:30] different different geographic locations
[103:32] and they can together form a network and
[103:35] using some technology something like a
[103:38] load balancer which we'll talk about in
[103:40] a little bit which will take a request
[103:42] and depending on the user's location it
[103:45] will pass that request to the nearest
[103:47] server. And because of this setup, you
[103:50] can have minimum amount of latency in
[103:53] serving your users. That is another
[103:55] clear win for horizontal scaling. Now
[103:58] coming to the disadvantages. Of course,
[104:01] there cannot be only pros and pros of
[104:04] horizontal scaling. If that was the
[104:05] case, then we wouldn't have even
[104:08] mentioned the existence of vertical
[104:10] scaling, right? Everyone would have just
[104:12] gone and implemented horizontal scaling.
[104:14] Now the disadvantages of horizontal
[104:17] scaling lies in its complexity. The same
[104:20] complexity that vertical scaling
[104:22] completely avoids. One of the primary
[104:25] question the one of the first questions
[104:27] that you have the moment you start
[104:29] adding one more instance of your server
[104:32] or two more instant or 10 more instance
[104:33] is how do you distribute the requests
[104:36] among all your servers. What you need?
[104:38] You need some kind of a load balancer.
[104:42] Now that is introduction of a completely
[104:45] new component, a completely new element
[104:47] in your stack, in your network stack, in
[104:49] your infrastructure stack. And the
[104:51] addition of a new element means that
[104:54] addition of more complexity in your
[104:56] infrastructure. So by using a load
[104:58] balancer, you can distribute the traffic
[105:00] among all your servers. Now that you
[105:02] have a load balancer, you also need to
[105:04] choose what kind of load balancing
[105:07] algorithm that you want to go with,
[105:10] right? Another decision that you have to
[105:11] make, another choice that you have to
[105:13] make. Then the next question is how do
[105:15] you keep all your servers in sync? For
[105:18] example, if the user updates, the user
[105:21] goes ahead and updates its name in
[105:24] server one, then how does the server two
[105:27] know that there was an update for the
[105:30] user in server one? Next question is
[105:32] what happens when the network the
[105:34] network that keeps all these servers
[105:36] connected that enables all these servers
[105:39] to communicate with each other. What
[105:41] happens when this network fails? How do
[105:43] these servers communicate with each
[105:45] other? And in turn, what if they start
[105:48] making conflicting decisions? Since this
[105:50] communication medium failed, they will
[105:52] start making decisions which might be
[105:54] redundant with the other server or it
[105:56] might be conflicting with the other
[105:58] server. or what happens when you have
[106:01] let's say three server instances and one
[106:03] of the server instances dies. How do you
[106:06] know that this particular server is not
[106:08] available anymore and how do you pick
[106:11] that particular incident and how do you
[106:13] decide at what point we need to route
[106:15] the request to these two servers and
[106:18] stop routing the request to this server
[106:20] and how do you decide at what point we
[106:22] need to start routing the request back
[106:24] to this server the moment it starts
[106:27] coming online. That is another question
[106:29] that you might ask. Of course, all these
[106:31] questions that I mentioned here, all of
[106:33] them have answers. We have already
[106:35] figured out the answers to all these
[106:37] questions. But all these answers are
[106:40] complex and they involve some amount of
[106:43] tradeoff because we are talking about
[106:46] distributed computing here. We are
[106:48] talking about distributed systems and
[106:50] distributed systems they do not really
[106:53] get rid of problems for us. they just
[106:56] transform one set of problem to a
[106:59] completely different set of problems by
[107:00] making a certain amount of trade-off and
[107:03] sometimes these new set of problems are
[107:06] more favorable to us as compared to the
[107:09] original set of problems and that's why
[107:11] original set of problems and sometimes
[107:13] the original set of problems are more
[107:15] solvable as compared to the new set of
[107:18] problems and using this comparison of
[107:21] which set of problems that you want to
[107:24] deal with which set of questions that
