---
title: "Exploring Go documentation"
lang: en
chapter: go
slug: documentation
video: QTmck00dDoU
start: 883
end: 1321
source: "https://www.youtube.com/watch?v=QTmck00dDoU&t=883s"
---

[14:43] at how the go documentation convinces you why you should learn go this is the official documentation of go you can do
[14:50] a Google search of goang documentation or you can just do go. Dev and you will reach here first thing first before we dive deep into the documentation let's
[14:59] see how go team convinces you why you should learn go and if you go here in the Y go Section there is case studies and if you go
[15:08] here you can explore all these case studies which are basically stories of how different companies decided to
[15:16] migrate to go and how different companies who migrated to go experienced the good things about go right the whole
[15:24] story why they thought go is a good choice and how they migrated it and what the benefits that they saw over the other language that they migrated from
[15:33] all these different different stories from different different companies big companies so it's a very good thing to go through all these stories read There
[15:40] are these are mostly short uh blogs short articles that you can just take a look at it will mostly take an hour and
[15:47] you'll have a good context of what are the motivations that people had to migrate to go or what are the benefits that they saw over time you know you
[15:55] know the real world case studies I feel this is a very good start for someone who is new to go and to form
[16:02] a basic set of expectations of why people use go and what makes people come from other language to migrate to go
[16:10] that's one thing the second thing is use cases uh so these are the four major use cases that all over the world people use
[16:17] golang for and uh you can explore this there are some of the resources or blogs or articles for each major category
[16:25] since this series is focused on backend engineering if you if you go to web development you can see here that one of the key benefits of using go is it
[16:33] compiles into a single binary so you write your code and you run your command go build dot etc etc and go compiler
[16:42] will give you a single binary for example you can mention your platform which platform you are compiling it for and let's say you are compiling for
[16:50] Linux right it will give you a single binary whatever the name of your program is called main etc etc and you can also
[16:59] compile for a different platform from a different platform for example you are in Windows and you can build your code
[17:05] and generate a single binary for a Linux system right you can generate a single main binary for a Linux system which you
[17:14] can just move to that system and start running it won't require go compiler it won't require any tool chain of go it will just be a single application that
[17:23] you can run in any other system in the same way from a Mac you can build an application called main.exe
[17:31] and you can just transfer it into a Windows system and start running it without installing go right that is one
[17:39] of the very strong points of go and primary motivations of why people use it for the single binary thing the next
[17:46] thing is the static type system it is go is a statically typed language unlike other Dynamic language that you might
[17:54] have come across python or JavaScript it is a statically type system performance of of course uh whenever we learn about
[18:01] Go performance is one of the points that often comes across and because of the concepts like go routines and channels
[18:08] and concurrency Primitives go often beats other languages in terms of performance and resource utilization it
[18:16] consumes less memory compared to other language etc etc so go is a very performing language you just have to know that and you will see the
[18:25] performance benefits after you learn and use go for some time the fourth thing is go has a very extensive standard Library
[18:33] standard library in the sense code that is already built into the language so for example if you're building a web server if you're building a
[18:41] HTTP web server a rest API right a rest API you can build all the parts of the
[18:49] system the router the router the database connections the structur logging and your own custom value
[18:58] validation code middle Wares and everything that a typical rest API is built with you can build all those parts
[19:07] just using the go standard Library code you don't have to reach out for a external library or an external package
[19:15] just to build a web server right that is uh one application go standard library is very extensive it has a lot of packages that are designed to tackle
[19:24] problems across different domains it's been built over the last couple couple of years so it is pretty extensive and most likely whatever problem you are
[19:32] solving the standard library has some solution for that the benefit to that is you don't have a lot of dependency in
[19:39] your binary right everything is provided for you it will be very rare that you have you know hundreds of packages for
[19:47] example if you're working with JavaScript you will relate with it right in your package.json there are like like hundreds of packages for different
[19:55] different different kind of stuff right so go provides a very different experience from that go community and
[20:02] the go team encourages you to use solutions from the standard library in most of your use cases and the last thing is go great ID support and
[20:12] debugging so it Go provides a very good LSP experience if you are does not matter what id you using either vs code
[20:19] or sublime or neovim or the uh goand ID from creators of idea does not matter what id you're using go team has uh
[20:29] appropriate tooling for that ID and you'll most likely have the similar kind of experience irrespective of the ID because of the extensive tooling that go
[20:38] provides here are some of the resources some of the books that you can explore to learn go in a much deeper way and
[20:45] learn go from other people's experiences these are some of the books that is recommended in the standard documentation then we have all these
[20:55] famous web Frameworks like echoin G there are some of the Frameworks that
[21:01] people use for building servers in go even though the standard Library net HTTP is enough to build your own web
[21:10] server and there are lighter weight Alternatives like G and HTTP router so it depends it depends on your use case we can explore more of this later on in
[21:19] the series go provides its own drivers like for SQL based databases and mongodb so that is a brief explanation a brief
[21:28] introduction to go based on why you should learn it and what are the some of the immediate advantages that go offers that should motivate you to learn the
[21:37] language to explore more of the ecosystem and enjoy the overall process now that is out about why you should
[21:45] learn go I think by now you should have a pretty good context and a pretty good opinion on go and you must have come up
[21:53] with your own set of expectations and uh motivations on why you are trying to learn go now that is done the second
