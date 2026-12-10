---
title: "Server-sent events"
lang: en
chapter: real-time
slug: server-sent-events
order: 102
source: "https://www.youtube.com/watch?v=wUQryt697cs&t=780s"
---

> **Lesson video**
>
> [26. Real-Time Backends](https://www.youtube.com/watch?v=wUQryt697cs&t=780s)
> — from 00:13:00 to 00:17:30 of the recording.

[13:00] just does not close that connection that the client has opened. Every time it wants to send some information, it just writes a little bit of text in the same connection, sends it back to the client, and that connection is kept open forever. And by forever we mean as long
[13:19] as the browser is still there, the tab is still there. The moment the tab closes or the browser closes or some network connection happens from the client side, then of course the request will be closed. And depending on the retry mechanism or reload mechanism on
[13:33] the client side, the request will be opened again. But if the client is open, if the client is working, if our platform is open on the browser side, then there will always be a connection to the server for this whole communication thing. That is the whole
[13:51] idea. And the interesting part is it is not a different protocol. It is still on top of HTTP. It still uses the HTTP header and the response body for all kinds of communication. And here as you can see we are starting a s request
[14:08] since we are using call to act as a client and communicating with this server that is running on our local and we are starting an http request and we are predeclaring that uh we are accepting the text event stream data then the moment we start with the / ai/
[14:26] event where whatever endpoint the server is listening to start this connection then we start getting all these events. that you can see each event here has an ID has the event name itself which is like task move task deleted task created etc and then the data itself so that the
[14:45] client the front end can take that data and directly render it on the screen by inserting a new card or something and the reason we are adding this ID here so that if at some point the connection got closed or something or the tab was
[15:01] refreshed or closed something happened then the client can save this last ID and it can send it back to the server that okay this is the ID of the last event that I received so send me all the events since then instantly so that it
[15:16] can render all the changes on the screen there won't be any delay while it tries to catch up to the server there is also one more field called retry and that is used by the server so that it can tell the browser how long to wait before
[15:31] doing the whole reconnection thing and this is the whole specification of the format of server send events just four fields that we are seeing here now because the server send events this whole protocol is in the edge standard the browser itself implements the reconnection for you if the connection
[15:52] drops the browser waits and reconnects on its own you don't really have to write an extra code for that and when it reconnects it sends a header called last event ID that I just mentioned which carries the ID of the last event it received. The browser itself your code
[16:11] does not have to do that. Now people who are familiar with all the options that are available for realtime systems which is the most famous one that is websockets because of that some people think that server send events is like an inferior version or some kind of toy
[16:28] implementation in front of the actual architecture which is websockets which is not true. If you look at Uber's push platform which tells a driver about a trip that itself was built on server sent events. Similarly, if you look at LinkedIn's instant messaging feature which also has these typing indicators
[16:50] and read receipts, they also used server sent events. And the reason is since it is all they did not have to think about compatibility between different different devices and environments. It just worked everywhere. And in this era of agentic coding, all of us pretty much
[17:08] use different different kinds of CLI tools for interacting with our agents. And every single large language model, LLM model that we use, its API streams all its tokens to your client either to your CLI, to your browser, whatever using server sent events. So when you're
[17:28] watching that uh text being streamed one
