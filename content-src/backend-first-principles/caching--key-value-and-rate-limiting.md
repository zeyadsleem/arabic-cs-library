---
title: "A key-value store and rate limiting"
lang: en
chapter: caching
slug: key-value-and-rate-limiting
order: 45
source: "https://www.youtube.com/watch?v=estH64OkwxU&t=3420s"
---

> **Lesson video**
>
> [13. Caching, the secret behind it all](https://www.youtube.com/watch?v=estH64OkwxU&t=3420s)
> — from 00:57:00 to 01:04:21 of the recording.

[57:00] end you are making use of some external API let's say some weather AP and you are taking the information from that and you are doing some kind of computation to serve your own front end now every time your frontend makes a request to your API if you do not make use of
[57:16] caching you also make another request to the weather API to fetch the weather data and if you have a lot of users and they are making multiple API calls to here you also end up making a lot of and thousands of API calls to this external
[57:31] API and usually since external API calls have some kind of limit some kind of rate limit or some kind of pricing based on how frequently are calling them you will quickly increase your billing or you'll hit your rate limit and since in this case it is not realtime data right
[57:51] it is a weather data which is safe to Cache weather data does not not change in like seconds or minutes that's why it is a kind of data that is safe to Cache so what you do you fetch that information from that API you cash it
[58:05] and you make use of that in all the subsequent request that is coming from your frontend and you can use something like TTL for let's say of an hour so you cach this data for an hour and for the next 1 hour all the requests will use
[58:23] the value of the weather data from the cache and after an hour the cash automatically invalidates it and the next time a request comes instead of taking it from cash you'll fetch the weather data again you you'll put it in the cash and then you return the request
[58:38] right whenever it comes to interacting with external API we think about caching so that we can decrease the billing or we can avoid hitting the rate limit and one last use case that comes to mind is since we are talking about rate limiting rate limiting mechanism is also
[58:57] implemented most of the times using a technology like redis or any inmemory caches because the way rate limiting is implemented is it is usually some kind of middleware which sits somewhere in the middle since it is called a middle that's the reason before the request is
[59:15] passed to your whatever route or controller or whatever it is and this is the browser or any client that is making the request and this is this is the entry point to your particular server right and this is the middleware the rate limit middleware and what it does
[59:31] is it takes the header some kind of header which gives it the IP address of the user usually the header is something like X forwarded for right this header is mostly used for implementing rate limiting to find out the IP address the public IP address of your client
[59:51] wherever the request is coming from and this is usually added by reverse process like X or whatever that you are using that is the point the point is the job of this middleware the rate limit middleware is it takes this header out from that request every request has some
[60:08] default headers Associated you already know then it takes this particular header out from that request and it checks the IP address and usually rate limits have some kind of default mechanisms of durations like how many requests let's say you can only make 50 requests per second right and these are
[60:28] mostly implemented to avoid uses from Bots let's say if it's a very compute intensive API then rate limiting can help you uh save your resource right save your compute let's say this is the condition you a particular client can only do 50 request in 1 minute let's say 1 minute
[60:49] then whenever a request comes it checks that whatever value it is in the X forwarded for header let's say it find some IP 10 12 some kind of Ip since we are talking about a key Value Store okay it saves some kind of counter say that
[61:07] this is the IP address for this IP address for the start of this minute the first request came I got one request the next time the request comes it checks the cash so far one minute has not passed right that's why it checks and it
[61:22] increases the counter from one it makes two same way 3 4 every time a request comes it increases the counter so that within a minute if the counter exceeds 50 then what it does it blocks that request and it sends an error response of 4 to9 and
[61:43] when we send a status code of 4 to9 it means too many requests too many requests this is how a particular workflow looks like for rate limiting now coming into caching this particular part where it stores the counter is usually in redice or any
[62:04] inmemory databases because in if it stored it in a relational database something like pogress or MySQL that is possible of course that is possible it has a persistent storage and we can retrieve data etc etc but difference is taking data out from a relational
[62:21] database takes more time right even a difference of let's say 20 or 30 milliseconds that makes a difference on what is the latency of the API if we stored it in a relational database then for each request we'll be making a database call in turn the first thing is
[62:40] anyway the latency will be increased for that particular API since we are making a database call unnecessarily for each request second thing is the load on our database also increases let's say there are like a th000 users then, users are making 100 request per a minute then our
[62:59] database will be flooded with just the request of rate limiting right that is the reason we want to separate this out for two reasons first is of course to make it as fast as possible so that we can minimize the latency of apis and
[63:15] also to decrease the database load and that is the reason whenever we are talking about implementing rate limiting we make use of inmemory databases like redis instead of storing it in our relational databases and with that we have pretty much covered what is caching
[63:31] why do we use it some real world examples and why do we use inmemory caches why is it called inmemory cache why Ram primary storage is faster and some real world examples of redis some different components of redis ET ET and that pretty much covers all you need to
[63:49] know to be comfortable with caching to understand caching to understand the context where it is used and what are the different components of it and why do we use it some real we examples and next you can use all these Technologies you can start with red is
[64:07] the open source alternative V key right and you can depending on your programming language you can install a library and you can get your hand study and see what are the differences in accessing data from a relational database as compared to something like
