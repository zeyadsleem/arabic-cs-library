---
title: "Leveraging standard library"
lang: en
chapter: go
slug: stdlib-and-di
video: wqL6h5n0tq0
start: 1814
end: 2609
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=1814s"
---

[30:19] these subreddits and you ask people for advice where is the best resource, what is the best workflow and most of the
[30:26] time you will get this advice that no need to use any packages. Just use standard library and write everything
[30:34] yourself. Go standard library is extensive enough to support all kinds of use cases. You just have to figure it
[30:41] out. This is a very famous advice in the Go community. In fact, people who use these web frameworks like Echo Jin or
[30:50] Fiber whatever there is, they are a little frowned upon by the community.
[30:56] And I think this is a problem. Even though the the advice is fair enough and it is true the go standard library
[31:04] especially after the release of 1.22 do go net http package has enough primitives and enough features that you
[31:12] don't have to make use of any other libraries you can definitely write your back end in pure standard library but
[31:21] but using standard library also introduces a lot of boiler plate boiler plate like you have to write your own
[31:29] middleares and things like JSON serialization serialization ation and d
[31:37] serialization and let's say validation and strct binding a lot of these things a lot of these
[31:45] things common things common workflows which you will definitely encounter when you are building a back end and you have
[31:53] to write code for all of this using standard library which is again possible people have done that this repository
[32:00] called pher this is an open-source repository for feedback management etc.
[32:07] If you go through this repository pretty much all the workflows have been done
[32:14] using the standard library uh all the JSON passing the validation etc everything. So if we go to middleares we
[32:22] can see all the middleares even the course middleware the instrumentation middleware the localization middleware
[32:30] everything the security middleares everything has been handwritten using the standard library and uh the custom
[32:38] go code. So as I said this is definitely possible. Again if you go to the validate package you can see that they
[32:46] have validation functions for different different things like checking if a particular field is an email or not if
[32:53] it is a URL or not. These things that is usually used in validation workflows and same way if you go to the web package
[33:01] you have these things called binder. So binding basically means you get a HTTP request. It is a D serialization
[33:10] process. You have to take that JSON string and you have to load native go data structures. That process is known
[33:17] as binding. So for bind also they have all this custom code using reflection and binding a route and formatting it.
[33:27] Same way for managing context. They have all these helpers for generating new context, getting the session ID, setting
[33:35] the session ID. So this is what I am talking about. People have done this.
[33:39] There are a lot of open source repositories like this one fighter I just showed you. People have definitely done this and they have done it very
[33:46] good. The structure, the code is even better than some of the package based workflows. But my point is all this
[33:56] custom code, all this use of standard library to write all this boilerplate code that you are going to reuse throughout your application development.
[34:06] You need a lot of knowledge. You need a lot of experience to understand a different different workflows. Let's say you are writing a middleware for course.
[34:14] We let's say go to the middleware section and we go to course. So you need to understand what are the headers to
[34:22] set, how to allow origins and the idiomatic way in your go code using a standard library. You have to understand
[34:30] the JSON encoding, decoding, JSON marshalling, unmarshalling, how to properly bind, how to properly validate
[34:36] and how to write good validation code without uh affecting your performance.
[34:42] There are hundreds of things that you have to note. Now again those things you might argue with me that those things
[34:51] make you a better go developer and I agree with that they definitely make you a better go developer but if you don't
[34:59] have enough time and if you don't have enough motivation then with all this pressure to write all this boilerplate
[35:06] code and even if you are not writing it let's say you are just copying all this code from an opensource repository but you still have to understand that code
[35:15] just having a bunch of random files in your codebase can create a lot of anxiety if you don't understand them and they can definitely create a lot of
[35:23] bugs. So again even if you copy them you still have to understand that code and all these things take time and they take
[35:31] effort and they take a lot of motivation.
[35:34] So if you are starting new, you might not have that amount of motivation to
[35:42] learn through every single basic, every single foundation and just learn backend engineering in the proper way by doing
[35:49] everything on your own. Or if you are coming from a different ecosystem, let's say you are a back end engineer in NodeJS ecosystem or a back end engineer
[35:57] in Python ecosystem and you want to learn go and you are learning on your side in your leisure time, right? You
[36:05] have a full-time job and you are learning in your leisure time. So my point is you don't have all this time
[36:12] that it takes to understand all these workflows and how to write your own code because you definitely did not. I can
[36:20] bet that most people in other ecosystems like Typescript ecosystem like or Python ecosystem which is very famous for
[36:28] backend engineering. It has very famous frameworks like Django and Flask and
[36:35] fast API which take care of a lot of abstractions. You only write business logic.
[36:41] Everything else is taken care of. So you are coming from those ecosystems and suddenly you have to handw write every single logic starting from receiving the
[36:50] request to binding it deserializing it and validating it and parsing the JSON creating a JSON sending JSON everything
[36:59] you're handwriting. So you can understand that is pretty discouraging and pretty overwhelming. So my advice is
[37:07] don't listen to all this pressure of using standard library using custom code for everything. Later on once you have
[37:16] gained enough experience in the ecosystem you can decide on your own that you don't want this abstraction this library is providing and you want
[37:24] to write your own code and that is completely fine and that is in fact great if you are doing that. But if
[37:32] you're starting out, please start with basic libraries which get rid of a lot of boiler plate. For example, you are
[37:39] creating a backend application, you definitely need a kind of server framework. So instead of doing using standard library and writing all the
[37:47] validation, binding, JSON parsing, middleware code yourself, use a readym made library, something like echo or
[37:56] fiber, whichever syntax that looks good to you. Just start with that. Focus on your business logic. Focus on building
[38:04] an app, building a backend that is actually doing something useful. Then drill down on your abstractions. Let's say you don't want to use echo anymore.
[38:16] So then learn how to convert your abstracted back end which you are using a framework for. Figure out how to do it
[38:24] using standard library. At that point you have enough experience, enough skill and enough time to invest this and you
[38:32] will grow much faster that way. But the number one priority in my opinion should be creating something of value first
[38:39] then railing down on abstraction. And same goes for other libraries like let's say a validation library. Instead of writing all the validation code for
[38:48] checking whether a field is number or not or whether a field is email or not or phone number whatever all these
[38:56] validation there are like 100 use cases of validation even though we only use a couple of them like uh checking a valid
[39:02] UU ID etc etc. Instead of writing all this custom code yourself, make use of a famous validation library something like
[39:11] go playground validator and save a lot of time and once you have built something come back and if you still
[39:19] want to write your own custom code then start doing it. Next up is this is a minor one even though it is not as uh
[39:27] dangerous as the other points so to say but this still exists. So since dependency injection so DI basically
[39:35] means dependency injection. So this is a pattern that is pretty heavily used in most of the go code bases and to make
[39:43] dependency injection a little more readable and a little more manageable we have dependency injection frameworks and
[39:51] one of the famous ones is wire. So you have this build tags that you have to write in this file where you are
[39:58] creating your dependency injection workflow and then you take all these different different dependencies and you
[40:05] just execute this one function called wire.build and you just pass all the different dependencies in a particular
[40:13] order so that they can be constructed in a generation based workflow. So after
[40:19] this we get something like this. This is a generated code. They have not written this but since they have this file and
[40:28] after running go generation go gen you get something like this. It takes this all these dependencies and it creates
[40:37] this dependency injection workflow one by one. So it takes takes this one and it passes whatever the result to this
[40:46] and whatever the result to this and same thing we have all these different different providers and this is how we
[40:53] create a dependency injection workflow using wire and it does reduce some amount of code you just pass all the
[41:00] different providers and dependencies in a particular order and you have this readym made uh code generated for you
[41:07] but my point is which for someone who is coming new to the language and even if you have enough experience in go if
[41:16] you're not familiar with different practices of how wire works how what does it mean to be a provider in wire
[41:23] and how do you actually structure this how what is the order to pass this and what is this wire dotstruct what is this wire dotbind what is this weird syntax
[41:32] and all these different it it does come with its own learning curve it definitely pays in the long
[41:40] I'm not sure. I have never used wire personally and I don't really see the appeal unless like I'm working on a very
[41:50] big open-source repository or a very big enterprise repository. Writing a dependency injection workflow like this on our own with our own hands which is
[41:58] not very long seems more intuitive to me than using a dependency injection framework like wire and learning all
[42:06] these different keywords and all these workflows which is limited to wire. It is not this has nothing to do with go or anything is limited to a particular
[42:14] library and you are spending all this time learning all the primitives of that library even though you don't really need it you can handr write all these
[42:22] things so this is my intuition for things that make workflows look more
[42:30] complicated for those things I would definitely say go with the idiomatic standard library code don't try to make use of any packages because a package
[42:39] adds adds more complexity as compared to reducing it and when I say complexity I mean the readability the learning curve
[42:48] etc etc so in those cases definitely just try to get away with the standard library and the typical go code don't
[42:57] use any packages but in cases where using standard library and custom go code adds more complexity when it comes
[43:05] to readability when it comes to learning curve then go with a package so it is a simple intuition whatever is more simple more intuitive go with that and figure
[43:14] it out later that's why I suggest if you are starting with back end for web servers go with a existing framework
[43:21] like fiber jin echo and for something like dependency injection write your own go code right don't go with a framework
[43:28] especially when you're starting out now next up we have this is the famous one error handling you might have already
