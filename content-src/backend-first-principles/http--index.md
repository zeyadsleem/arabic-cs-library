---
title: "What HTTP is, its evolution, and its messages"
lang: en
chapter: http
slug: index
order: 7
source: "https://www.youtube.com/watch?v=a3C1DMswClQ&t=0s"
---

> **Lesson video**
>
> [5. Understanding HTTP for backend engineers, where it all starts](https://www.youtube.com/watch?v=a3C1DMswClQ&t=0s)
> — from 00:00:00 to 00:09:09 of the recording.

[00:00] backend is huge and if we start discussing every single component that could be part of it we will be stuck here for years so what we will do is we will only discuss those topics which are used in majority of the code bases let's say 90% of them with that in mind let's talk about HTTP protocol the medium
[00:18] through which our browsers talk to our servers either to send data or to receive data from it and as I said there are a lot of other ways and protocols which clients and servers use to communicate with each other and HTTP
[00:32] being one of the most used ones we will focus on that now there are two ideas which are at the heart of HTTP protocol
[00:39] the first one being tessness what does it mean tessness basically means it has
[00:46] no memory of past interactions so each HTTP request carries all the necessary information for the server to process it such as headers or URLs and methods which we will see in a bit and after the server responds it forgets about the request if a client makes another
[01:02] request the server treats it as a new and unrelated event and it also means self-contained requests since the server does not remember pass requests each request must include all the necessary
[01:15] data such as authentication tokens or session information to handle that specific interaction for example in the case of accessing a user profile the client has to provide credentials like
[01:27] cookies or tokens on every request for for the server to know which user is requesting the data so what are the
[01:34] benefits of that what are the benefits of this stateless model the obvious one being Simplicity stateless design
[01:41] simplifies server architecture because the server does not need to store session information which would otherwise require additional resources and complexity and it also means scalability stateless protocol makes it
[01:54] easy to distribute request across multiple servers because no single server need needs to keep track of a
[02:01] session and if the server crashes it does not affect the state of a client interaction as there is no session or
[02:08] memory of a request that needs to be restored and having said that because HTTP is stateless developers often
[02:15] Implement State management techniques like cookies or sessions or tokens to maintain continuity in interactions where needed like user logins or shopping cards and we'll explore those soon in this series and the second idea is client server model in a typical HTTP request flow there is a client and there
[02:36] is a server always the client typically is a web browser or an application which initiates the communication by sending a request to the server the client is responsible for for providing all
[02:49] information needed by the server such as the URL of the resource or the headers and everything and then there is a server which hosts resources like websites or apis or other content and waits for incoming requests from the clients when the server receives a request it processes it and sends back the appropriate response such as a web page
[03:13] or data or error message or a Json file or a text file or any other kind of content now the thing to remember here is HTTP protocol states that communication is always initiated by the client to get some kind of resp response by the server and throughout our discussion we can go ahead and safely assume that HTTP and https are
[03:38] interchangeable because https to oversimplify it just a more secure version of HTTP but the underlying principles are the same with more security features like encryption and
[03:51] security certificates or TLS stuff like that which boarders too much into the network engineering domain also to send some kind of request or receive some kind of response first the client and the server need to establish some kind of connection mechanism right otherwise how are they going to communicate what is the medium of the communication and
[04:13] for that sgtp uses TCP TCP which is a protocol which is a
[04:20] transmission protocol essentially HTTP does not require the underlying transport protocol to be connection based it only requires it to be reliable and not lose message messages at minimum presenting an error in such cases and among the two most common transport protocols on the internet which are TCP
[04:37] and UDP TCP is considered to be more reliable HTTP therefore relies on the TCP standard which is connection based now this is called an OSI model which is often referred when we are talking about sending and receiving data over a network right and we as backend
[04:55] Engineers often deal with this layer the top layer the layer 7even application layer and so a lot of discussions for example the recent one which we talked about the TCP handshake and establishing connections and TLS encryptions they often border into these layers so they are mostly network
[05:19] engineering concepts of course it's it's good to know about those but if we start exploring those it'll be a rabbit hole and we'll have to cover a lot of Concepts right so what we'll do is we'll
[05:31] focus on the application layer with a brief about you know what happens in the netor layer like as I said HTTP uses TCP
[05:39] and TCP uses something like a 3-way handshake which if you're curious about you can just look up and study more on that now throughout the years we had different versions of HTTP which kept
[05:52] redefining how clients and servers send and receive data right in sttp 1.0 each request opened a new connection this led to inefficiencies since a connection had to be established and closed for every
[06:05] request and response which slowed performance in HTTP 1.1 they introduced something called as persistent connections allowing multiple request and responses over the same connection over the same TCP connection that was established before sending the request which significantly improved performance it also added stuff like chunk transfer encoding and better caching mechanisms
[06:29] in SCP 2.0 they introduced multiplexing allowing multiple requests or responses over a single collection it uses something called binary framing instead of text and supports header compression with Edge pack or and server push allowing servers to send resources before the client requests them now in
[06:47] sttp 3.0 built on quick protocol a transport layer protocol over UDP right
[06:54] instead of TCP it is designed over UDP which improved performance with faster connection establishment reduce latency
[07:01] and better handling of packet loss it also continues to support multiplexing without head ofline blocking which is
[07:08] still an issue in HTTP 2.0 now again that's a rabbit hole if you get too much into the network stuff all we need to
[07:16] remember is that from all these discussions that client and servers established some kind of network connection and messages are sent and received that's all you need to remember
[07:29] for now now that we mentioned message let's look at what HTTP messages look like request messages or response messages a request message is basically the one that is sent by the client and a
[07:41] response message is the one that is received by the client from the server so this is what a request message looks like in HTTP and this is what a response message looks like I intentionally took more complex messages which had more parameters and so that we can cover
[07:58] different different components one by one so on a high level I'll just explain what is what in this right this part
[08:05] this is called a request method this is the resource URL the one we are requesting from the server this is the HTTP version which says we are using HTTP version 1.1 which is the currently the most used one this is the host right
[08:21] which is our domain the front ends domain and these are this all of these things these are called headers right we will talk about headers soon there will be a blank line here after all the headers to signify that the headers are over and body
[08:39] starts this is called a request body some information the client wants to send to a server right and in the response message again we have the HTTP version have the status code and the value of the status code which basically means the status code 200 means okay right and we have again some response
[09:02] headers after that there is a blank line and we have the response body so let's talk about HTTP headers
