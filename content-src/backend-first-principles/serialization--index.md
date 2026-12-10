---
title: "What serialization is and why both sides need it"
lang: en
chapter: serialization
slug: index
order: 15
source: "https://www.youtube.com/watch?v=vzg90tY3uM0&t=0s"
---

> **Lesson video**
>
> [7. Serialization and Deserialization for backend engineers](https://www.youtube.com/watch?v=vzg90tY3uM0&t=0s)
> — from 00:00:00 to 00:10:20 of the recording.

[00:00] what is serialization and der serialization okay let's look at this we have already discussed this that usually we have a client let's say we have this client it's a browser all right it's a browser let's say it's Chrome and this is called front end right in our typical
[00:20] technical language and usually we communicate with a server that's running in your Local Host or it's running somewhere remote in cloud in AWS or gcp or Azure anywhere and the client communicates with the server through some means of network communication it can be through HTTP
[00:45] right our traditional rest API end points or it can be through grpc or it can be through websocket we have different means of communications for clients and servers to communicate with each other for this example and throughout the series since we are focusing on HTTP or our traditional rest
[01:04] API style communication let's assume this client is a Javascript app can be a react or angular or view any JavaScript framework or Library it's a Javascript app usually most of the client side apps are built with JavaScript highly interactive app in order to send a
[01:19] request to the server the client has to make an HTTP request which we have already discussed in the previous videos looks something like this get etc etc the URL the HTTP right some domain.com slath something like this so either a get request or if it's a post request we
[01:46] have the URL and Below we have the headers and below that we have the request body and this is how front end sends the data the request with all the information that is required or the client wants to send to the server this is how client sends information to the
[02:08] server and the server responds with some response which the client is able to pass and make sense of so the thing to notice here and the thing to focus here in this chapter or in this session is how clients and servers can make sense
[02:24] of the data that is being received or the data that is being sent for example in our case the client is a Javascript app and the server can be a rust app right the web server is built with rust language so in JavaScript let's say we are sending this
[02:45] object right and we have name is some string we are sending this and after we send this in the request body and it reaches the server which is a rust server how does the server take this data and is able to make sense of it it
[03:14] is able to make sense of it in its own format in its own data types because JavaScript and rust have completely different data types JavaScript is a completely Dynamic language it is not compiled on the other side rust is very strict when it comes to types and it is
[03:35] a compiled language the all the data types are completely different from JavaScript so how does this happen how one data type that is transmitted over a network is able to reach another machine that is somewhere else in the internet and it is able to make sense of that
[03:55] data and perform some business logic and send some response and the client is again able to make sense of that response and able to show some UI or perform some business logic how does this all come together so before we talk about data transmission
[04:14] over the Internet it's very good to have some knowledge about OSI model if you're a CS student you might have already come across it if you're not then you don't have to completely Master it or understand every aspect of it like IP packets or data frames etc
[04:35] etc but having a good high level overview or a high level understanding of how these OSI layers different layers of network communicate with each other over the internet to transmit some kind of data over Hardware right we have different types of layers called application
[04:57] layers and network layers right there are a lot of good resources in YouTube or any other platform that you can look up and just get a high level understanding of OSI model and going too deep into this is out of scope for this video and will probably take too much
[05:14] time and people who are way better than me have explained this in a way better format and now assuming you have a high level understanding of OSI models or just are aware of what this model is and how it helps make sense of data
[05:28] transmission over the internet now the layer on top is called application layer and after all the layers the bottom layer is called physical layer or you can call it top call it bottom does not matter right these two are on the in the opposite end of each other right and
[05:50] the same thing happens on the server side here in the server we have application layer and in the bottom we have physical layer and there are layers in between now imagine if you were asked to solve this problem the problem that we have two
[06:08] machines that are in different locations and they are connected over the internet right let's say over the cloud and you are asked you have to come up with some way or some technique or some protocol to go with the tech technical terminology you have to come
[06:32] up with a way so that clients or one machine is able to send data to another machine and they should be able to parse that data and make sense of it in a way that it is language agnostic and a very obvious and common solution that you
[06:50] might come up with is figuring out a common standard which is just a fancy way of saying you will come up with some set of rules and you will ask both the clients and the server to agree that this is the standard or this is the format that the
[07:12] client should send the data in or the server should send the response in so that client does what it needs to do during the execution of the session of the user and when sending data to the server it transforms or converts whatever the logic is from that language
[07:29] let's say from JavaScript to this standard this format and sends it over the network and when receiving the server takes that data from that standard and converts it into its own standard let's say it's rust so it converts it into a struct in Rust and
[07:50] it understands the data format and whatever it needs to do and when sending the response it converts that data let's say from rust truct into this standard this common format and sends it over the internet and again the client reads it and parses it into JavaScript and it's it's able to
[08:13] do whatever it needs to do this part this is a solution what is the solution the solution is coming up with a serialization standard common standard that the both client and the server agree to send and receive data and to summarize this whole thing realization and derealization is
[08:40] basically converting to and from data to a common format so that during transmission or storage we'll get to the storage part but from this example we can say that the serialization and deserialization is basically converting data from and to a common format while transmission so that it is domain agnos
[08:59] tic or in this case language agnos that machines and servers and clients from different domains and different languages from different environments are able to make sense of that data and are able to respond to that data and before we dive deep into the serialization standard I just want to
[09:18] make a note here that which I have already mentioned that backend is a huge domain and there are a lot of Technologies hundreds of technologies that is used in the industry so it's impossible to understand the concepts behind all of those Technologies what we
[09:34] will do in this video and in this whole playlists we'll go with the most used Technologies for example for the data transmission there are a lot of Technologies getting used for example HTTP and websockets and you have grpc etc etc so we'll go with HTTP since
[09:54] rest apis are still the most common means of communication over the Internet between clients and servers and as a backend engineer if you are aware of and have good experience in HTTP then you're good to go you can learn all these other Technologies along the way you just need
[10:09] something which is used all of the industry to get started and get some experience and you can learn Technologies as you progress over your career in the same way for databases we
