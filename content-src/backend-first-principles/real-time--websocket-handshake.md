---
title: "WebSocket: an HTTP upgrade"
lang: en
chapter: real-time
slug: websocket-handshake
order: 103
source: "https://www.youtube.com/watch?v=wUQryt697cs&t=1050s"
---

> **Lesson video**
>
> [26. Real-Time Backends](https://www.youtube.com/watch?v=wUQryt697cs&t=1050s)
> — from 00:17:30 to 00:25:00 of the recording.

[17:32] token at a time, one word at a time, that is exactly that data field that we just saw in the demo that is being rendered. So service and events is not a inferior implementation. It has its uses. just have to see where exactly server send events fits in your
[17:54] architecture and where do you need something more powerful which we'll cover soon. So server send events gives us the whole server speaking first capability over plain HTTP and on top of that we also have browsers uh natively supporting reconnection and resuming any connection related errors. So what is
[18:18] the limitation here? Why are we still trying to look for a better solution? Which is the name itself? If you look at the name server send events, what that means is it is one direction only. The server can talk all day like constantly. It can keep sending all the information
[18:36] it wants to browser to our client. But if the browser wants to communicate something to the server using the same connection or using the same real-time connection, it cannot. For example, in a task management app, if the user drags a task and it wants to let the server know
[18:56] about this information, that is going to be a separate post request that cannot share the same connection. And for a lot of features, for a lot of products, that is a completely fine architecture. But in this case, since we are trying to learn about all the options and what is
[19:13] the best option for our this feature, which is the live board feature, we want both directions on one connection. And that is why let's look at the technology that offers us that exact feature, which is two-way communication on the same connection. So here we are using a tool
[19:35] called websocket to experiment with our whole websocket architecture using a server which is running on the port 7821 and it is exposing the whole websocket connection feature on the /echo endpoint and using this tool we are trying to initiate a connection to the same
[19:55] endpoint. The moment we start, we see a couple of info logs here which says a few things and then it says connected to this particular server at port 7821 through TCP. Right? Then if you focus on the line which says connected to websocket and the response headers that
[20:16] we received is upgrade websocket connection upgrade and there is a header called sec websocket accept. We'll come back to what that is. Once that is done, this whole thing is called the websocket handshake. Once this is established, now we can start communicating with the
[20:35] server. Here we are seeing that a okay a task moved on board 412 and the server instantly replies what we sent to the server and then in the next line the server also sends some information back which we are rendering here. Then we send some information back and so on and
[20:52] so forth. the two-way connection works in the whole websocket architecture. So the thing to focus here some of the interesting things is websocket connection itself it does not start as a websocket. It starts as a normal HTTP get request and that is pretty powerful
[21:11] because it travels through everything that already understands HTTP which means every single device that we can imagine pretty much all of them speak HTTP by default. So the browser sends a get request with a header saying upgrade websocket and a header called sec websocket key with a 16 random bytes
[21:35] with base 64 encoded. Then the server takes that key. It adds a fixed string to the end of that. Takes the S1 hash of the whole result. Then it B 64 encodes that and sends it back in a header called SEC websocket accept along with
[21:56] the whole status code 101 which means switching protocols from HTTP to websocket and the fixed string that I mentioned that is a constant and it is written in the specification and it sounds like it is for security but it is not because anyone can compute it. Whole
[22:17] job of this key is to prove that the thing that is answering it understood that you asked for a websocket and it is not just a cache that is replaying an old 200 response. So once that exchange is done the part is over the connection still stays open but it
[22:39] is not HTTP anymore. Everything changes. No headers, no methods, no status codes. It is now a completely new birectional stream of data and both sides can write whenever they want. And this birectional stream of data it is also called birectional stream of frames. What is a
[23:02] frame? The RFC says it is a bit diagram where the first bit is FIN or FIN which says that it is the last piece of a message. Then comes three reserved bits. After that four bits of op code which says what kind of frame it is. One means
[23:24] text, two means binary, 8 means close and nine means ping, 10 means pong and zero means this is just a continuation of the previous message. Then one bit called mask. After that seven bits of payload length, which is a very efficient design. If your payload is
[23:47] under 126 bytes, the length is just that number and the whole header just cost you two bytes. If it is bigger, you write 126 there and the real length in two more bytes. But if it is like huge, you write 127 followed by 8 bytes. So a
[24:10] small message just has a two byte header. Compared to our earlier long polling approach where every polling request had hundreds of bytes of headers, we can already see the kind of resource saving that is happening here. Now let's talk about that masked bit. Every single frame the browser sends to
[24:30] the server is what we call as masked. And what that masked means is each bite of the payload is x odd with one bite of a four byte key. And it cycles through the key as you go. And this key is sent in every single frame four bytes in
[24:49] front of the payload. And it is sent in clear text. It is not an encryption. Anyone reading the whole network can read it with just one line of code. So
