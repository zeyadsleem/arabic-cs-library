---
title: "The map of backend engineering"
lang: en
chapter: roadmap
slug: index
order: 0
source: "https://www.youtube.com/watch?v=0Rwb4Xmlcwc&t=0s"
---

> **Lesson video**
>
> [1. Roadmap for backend from first principles](https://www.youtube.com/watch?v=0Rwb4Xmlcwc&t=0s)
> — from 00:00:00 to 00:07:13 of the recording.

[00:00] backend engineering is a very wide scope and when I say backend engineering it is much more than building a set of crud apis the way I think backend engineering is about building reliable scalable fall tolerant and maintainable code bases and efficient systems and if one were to start today
[00:25] to learn back in development there are a lot of resources and at least 1,00 resources but how do you decide what to learn how do you prioritize how do you see the big picture when and how all these different concepts come together and this is the reason it takes people
[00:43] years to get their head around a lot of these Concepts and principles because people primarily start with a limited scope of training uh whether it is from a college or a boot camp or a simple cop course and they eventually build onp top of that with trial and error and with
[01:01] help of other developers over time now I am a backend engineer and I have faced this struggle initially when I started out I had to constantly search for resources learn from other developers I have read a lot of books on backend development I have studied hundreds of
[01:19] open- source code bases to see how people in the industry are building stuff and it was a very timec consuming procedure and the second problem is people start with backend development from a particular language or Frameworks point of view it could be Express or
[01:37] spring boot or Ruby on Rails and the problem with that is you look at the problems that you solve with the lens of your particular language and ecosystem and there are blind spots in that let's imagine you have to switch to a different language let's say you were
[01:54] working with rubyan rails for years and one day your company decided to migrate to golang for performance reasons in that situation how much of your knowledge can you transfer if you don't understand the underlying systems so here I have decided to put together a
[02:10] comprehensive list of videos which are based on foundational concepts of a backend system and these are from various books that I've read over the years the open source code base we'll start with a very high level understanding of how backend systems work behind the scenes we'll look at how
[02:27] request from browser flows through different hops the network firewalls over the internet and how it is routed to our backend server that is situated in a remote AWS server and how it responds to that request and we'll look at what the response looks like and that
[02:44] should give us a pretty vivid idea of how systems communicate how a client communicates with a server and how the server responds from there we'll move to understanding HTTP protocol what is the role it plays and how the communication is established through HTTP and how HTTP
[03:03] raw messages look like and what are the HTTP headers what are the role of the headers the different types of headers like request headers or representational headers General headers and security headers and we'll look at different types of HTTP methods like get method post put delete and when to use them and
[03:21] what are the semantics and what are the principles behind them we'll look at what is the cost flow and how does it work we'll look at how simple request defers from a pre-flight request and how a pre-flight request FL looks like from our browser to the server and back to
[03:36] our browser we'll look at HTTP responses the structure of it and different status codes that server returns and when to return which type of code and what are the most commonly used HTTP status codes then we'll look at HTTP caching what are the different types of caching
[03:53] techniques using HTTP we have eags we have uh max age headers then we'll look at the differences between http 1. 1 and HTTP 2.0 and HTTP 3.0 and what are the differences between them we will look at how content negotiation looks like between client and server using
[04:08] different headers we'll see how persistent connections work in HTTP we'll look at HTTP compression different types of compression techniques like gzip and deflate and BR and which is the commonly used technique we'll see the security aspect of it the SSL TLS and htps then we'll move on to routing how
[04:26] routing Maps URLs to server side logic and what is the connection between routing and HTTP methods different components of routes like path parameters and query parameters different types of routes static routes Dynamic routes nested routes hierarchical routes catchall Wild Card routes and regular expression based
[04:44] routes how to do API versioning using HTTP different types of versioning techniques we'll see what is the best way to deprecate it outout and what are the best practices in the industry we look at the benefits of Route grouping and how it helps with versioning
[04:57] permissions and shared middleware we'll see how to secure routes how to optimize route matching performance then we'll move on to serialization and der serialization this basically means how before sending it over to the network our server translates the data into a particular format and after receiving
[05:14] the data from uh let's say client over the internet and how and how it translates the data received from the client over the internet to its own native format that is called DC realization and we will see what is the need of it and how it helps with the
[05:28] interoperability standard the different formats that are used in serialization der serialization we have text based formats which is Json or XML we have binary formats which is prot off and what are the performance differences between these two and when to use which one we'll look at how different
[05:45] programming languages Implement serialization and der serialization we will explore a popular text based format for serialization and der serialization which is Json the structure of Json the different data types like strings numbers booleans arrays and objects how realization of nested objects and collections are handled in Json how DC
[06:02] serializing into data structures the native data structures works like in let's say python dictionary or goang structs or JavaScript object what are the common errors while dealing with Json like handling missing or extra Fields dealing with null values or date serialization issues and time zone
[06:19] issues and how to implement custom serialization while before sending or serializing data into Json we'll look at error handling and serialization der serialization for example invalid data data conversion errors unknown Fields look at the security concerns if it like injection attacks why to do validation
[06:37] before DC realization and validating Json schemas before processing data using Json schema validation we'll see the performance aspect of it like reducing the serialized data through compression and eliminating unnecessary Fields like serialization performance between text based and binary formats like Json versus protuff the tradeoffs
[06:57] between readability and performance because in text based format you can easily check the payload and see that does not work the same in binary formats but binary formats are faster so when you you use a binary format and when you use a text Bas format that is a valid
[07:11] trade-off then we'll move to authentication and authorization why do
