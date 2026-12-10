---
title: "Series introduction"
lang: en
chapter: go
slug: introduction
video: inOiIpDHB-o
start: 0
end: 972
source: "https://www.youtube.com/watch?v=inOiIpDHB-o&t=0s"
---

[0:00] this is an announcement video for a very interesting playlist that I'm starting which is called production grade go from scratch and in this video we are going
[0:09] to talk about what are the things that you can expect from this series and who is this for and what are all the things that we are going to do in this series
[0:17] in different different videos so let's jump in the idea is we are going to start from scratch we are going to learn
[0:24] the basics of go and go through a series of steps until you are building real life projects production grd projects and we will deploy it in different cloud
[0:33] service providers Etc so that is basically the on line explanation of what we are going to do in this whole series before I dive in just a note for
[0:41] the people who are already watching the previous series uh back and from first principles so this is the series that is
[0:48] already in progress backend from first principles
[0:56] right as I already mentioned in this series we are talking about the different concepts that exist in the
[1:03] backend world all the theory behind it without involving any kind of code it is language agnostic and if you have watched the road map then you'll know
[1:11] what are all the different different concept that we are going to cover in this playlist this playlist is completely
[1:18] independent and in the initial video of this playlist I had mentioned that there are going to be two more playlists which
[1:25] are going to be backend from first principles using node and back and from first
[1:34] principles using go right they are going to be two more playlists which are going to complement this concept based
[1:42] playlist so in these two playlists we are going to explore these Concepts in code using node and again using golang
[1:50] right the same thing back and from first principles apart from that this playlist
[1:57] that that I am announcing today this is called production
[2:04] grid go from scratch so the idea is this playlist is
[2:14] completely independent from these above three of course if you are already watching back and from first principles all the concepts behind it or if you're
[2:22] planning to watch it then that's very good you'll get a more thorough and more deep understanding of all the implementation spefic specific things
[2:30] that we are going to do in this playlist but even if you don't the idea of this playlist is we are going to learn go in
[2:37] the fastest way possible Right until you are producing production grade code until you're deploying your building and your shipping servers as fast as
[2:45] possible we are not going to go too deep into any of the concepts the only goal of this playlist is to write code ship
[2:52] and deploy just building things and how is this playlist different from this playlist right the back end from first
[2:59] principles in go in this one the back end from first principles in go we are going to dive deep into different
[3:06] backend Concepts using go for example uh we have explored routing or serialization and deserialization in back and from first principles Concepts
[3:15] base so what we are going to do in this go video is we are going to see how routing Works in goang using standard
[3:24] libraries or how go does serialization and deserialization using the standard Library package uh Json we are going to
[3:31] see the code in this and dive deep and discuss different things surrounding it but in this one production grade go from
[3:39] scratch we are not focusing on standard Library Concepts or understanding how
[3:47] things work behind the scenes we're not going to do that we'll take the whatever tool that is the best in the market whatever tool that makes you the most
[3:55] productive and we are going to focus on building things and actually shipping things of course that does not mean that we are not going to cover concepts of go
[4:03] itself we are going to do that it's just we are not going to go deep into backend concept we are only focusing on go in this playlist now what can you expect
[4:12] from this series and before I get into that let me give you the context I work as a backend engineer mostly with
[4:19] typescript and node and goang so when I started learning go a few years back I explored all the resources that is available in the market went through
[4:28] different YouTube videos different playlist explored Udi courses read different different books on goang and
[4:35] of course I read the official golang documentations multiple times and the standard Library code what are the best
[4:42] practices etc etc it took a long time it took a more than a year to get a little confident in go to start building
[4:51] servers or start writing code that actually does useful stuff and now I realize I could have learned it faster
[4:59] if I did things in a different sequence so that's the idea I want to take the optimal sequence of learning go so that
[5:07] it is the fastest way to learn go to write good code in go and also understand all the concepts behind it
[5:14] and the best practices the industry standards etc etc we are not going to cut Corners in any of the things yet we are going to do it much faster than any
[5:23] of the traditional ways of learning that's the whole idea okay that's what you can expect from this series and here are the three things that we are going
[5:31] to do in this whole series on a very high level of course there are multiple things that are going to come under each
[5:39] of these steps but this is the whole idea the first thing is we are going to we are going to explore everything there
[5:45] is about go from the official goang docs we are not going to go to any other resource I am not going to come up with
[5:53] my own way of teaching we're not going to do that the people from go team have created a lot of useful resources uh for
[6:01] example the T of go effective go and the go uh language specs and go with examples there are lot of good resources
[6:09] and resources which are enough to get you started and to get you write good code in go so we'll keep the scope under that only we are going to learn go the
[6:17] way we supposed to learn go from the official docs that's the first thing that we are going to do this is the goang official documentation so we are
[6:25] just going to install go and start exploring all the things that we need to know to get us started with working with
[6:32] go from the official dogs right that's the first thing and that's what you're going to start with and now the second thing and I think this is the most
[6:40] important part of this series which is reading good code right reading good go
[6:47] code that the other people have written over the years all the industry practices all the best practices that already exist in GitHub right we are
[6:57] going to go there and explore different popular goang projects and we are going to go deep into the code we are going to read it we are going to understand how
[7:05] they're working and we are going to draw comparisons from our earlier go Basics that we have learned from the official docs and then we are going to see how
[7:14] the best people in the industry are doing it what is the idiomatic way people write go code and why do I think this is the most important step while
[7:22] learning to write good go code these are some of my favorite quotes that Express the emotion of why reading code code is
[7:30] more important than writing it at least reading good code is more important than writing the first one says the software
[7:36] business is one of the few places where we teach people to write before we teach them to read right this is this is so
[7:44] true that I have seen it everywhere people watch some YouTube tutorial or some udb course or they just go to the getting started section of the docs they
[7:53] start from there and they just keep building on top of it and they keep building from different examples different blogs different places where
[8:01] the solution is readily available where you can just copy and paste or you can just directly get inspired from and you just focus on the solution at hand or
[8:09] the problem at hand and you move on with that and that's how people learn to code over the years and it takes a long time
[8:19] right a very long time for people to get experience in writing good code and how do they learn it they learn it from code
[8:28] reviews looking at code from their colleague and getting onboarded into different code bases that's how people learn to write good code over the years
[8:36] and some of them never do right because they never get to see good code because they never got good code reviews or they
[8:44] always got unloaded into bad code basis it is possible I've seen people who have never even seen good code forget about
[8:51] writing good code we want to avoid exactly that before we start writing before we start writing our actual code
[8:58] for our our project of course we will write some code while we are learning Basics just to understand the concepts but before we start building things like
[9:06] actual useful things we will read a lot of we will read a lot of good code idiomatic code so that we can avoid that
[9:14] mistake the second one is code is read many more times than it is written and this is very relatable because as a
[9:21] developer you write some code write some code and raise the pr and that gets merged and the feature is on production
[9:28] right and after that point you change that code if let's say there is some bug or the requirements changed etc etc but
[9:36] after that point from that code getting mered that code is read many many many many more times by you and your
[9:44] colleagues and your manager or people who write tests from a lot of different people the point here is you cannot get
[9:52] away with writing bad code because you think the deadline is approaching and you have to ship this feature so you write some random code that just works
[10:00] but it looks very bad it is not idiomatic or it might have bugs etc etc and you might get away with it because of the deadline the code gets merged but
[10:09] that code will be read by a lot of people by you and it will cause issues it will cause readability issues it will cause bugs it will cause maintenance
[10:17] issues and a lot of issues because a code is read many more times than it is written right the Reading part happens way more frequently and it is more
[10:25] important than writing it and the last one is programming is among other things a kind of writing and one way to learn
[10:32] writing is to write but in all other forms of writing one also reads we read examples of both good and bad to
[10:41] facilitate learning but how many programmers learn to write programs by reading programs this is a question you
[10:49] can ask yourself when was the last time you read code just for the sake of it just for reading code just to like soak
[10:57] it in just to absorve all the good practices or the style of that code know just reading code for the sake of reading code when was the last time you
[11:04] did it in all the other forms of writing whether it is writing books or writing blogs or any kind of creative writing you will notice that people who write
[11:13] good books or people who write great blogs they are the people who have a habit of reading right they have read
[11:20] from a lot of people theyve read a lot of content and they have read a lot of good content and bad content and over the years they have developed their own
[11:29] style of writing from reading all those good content people who are good at writing they're also good at reading
[11:36] right so as a programmer if you don't dedicate a certain amount of your time to read code it is impossible it is very
[11:43] difficult to get good at writing good code if you don't read good code if you don't look at good code you don't know what is the extent of efficiency what is
[11:52] the extent of readability or optimizations or any good standards of code that you can push yourself to you
[11:59] are stuck in that same code base you stuck with the same people and that's where you will get stuck for a long amount of time but the good news is as
[12:08] developer we have this awesome platform called GitHub GitHub is the platform where you will find thousands and
[12:15] millions of code bases from all different languages open source code bases where people like the top 1% of the developers you know the 100x
[12:24] engineers they write code in the open they write code and just push it you can go there and you can read their code and
[12:31] you can even steal their code use it in your own code basis right you can do that no one is stopping you and while your steing their code of course you'll
[12:38] also learn why is that code better than yours right the point is we have this awesome platform where it just takes a
[12:45] few seconds to go there and find the top quality code that I don't think we fully utilize that's what we are going to do in the second step that's the whole idea
[12:54] in the first step we'll we'll learn go from the official docs in the Second Step we'll go to get Hub we'll pick some very good open source code bases and
[13:03] we'll just dive deep we'll look at the project structure we'll read the code we'll see what are the good practices what is what how are people building
[13:12] server related stuff what are the different types of implementations what is the good idiomatic go code to maintain in a production style code base
[13:20] and everything right we'll dedicate a lot of time to read code and also from my experience I'll share how what is the fastest way to get into open source
[13:29] codebase understand where are all the useful stuff are what are the parts to focus on what are the parts you can steal from and all the tips and tricks
[13:36] that I have learned over the years by learning open source code bases myself that is about the Second Step the third step where we actually buil projects not
[13:45] just any crud apis we will build projects end to end right we will follow all the best practices we will assume
[13:52] from the stat that it is a production grid project it is going to have t of thousands of users and we cannot cut
[13:59] Corners in any of the areas that is going to be the aim unlike other tutorials where you'll frequently hear that in this tutorial we are going to do
[14:07] this but in a production Gade project you're going to do things differently you'll never hear this in this series from the start only we'll build things
[14:14] in production style we'll do things exactly like people are doing in GitHub are building projects from in top
[14:21] companies so that you don't learn anti patterns right from the start you learn how to write good code how to write maintainable code how to write efficient
[14:30] code and how to ship efficient code like you do exactly in a production environment and all the concept that I'm
[14:37] already doing in the back and from first principles you'll also see this in these projects right stuff like production grade authentication and structur
[14:45] logging and best practices during validation and graceful shutdown how to deploy stuff to Cloud using Docker how
[14:54] to have BCD pipelines and how to have zero downtime deployment everything right right everything that happens in companies startup actually production
[15:02] environments we'll do all those things we won't cut Corners anywhere that is my promise it is going to take a lot of effort but by the end of the series you
[15:11] will come out as a great engineer that people can look up to you'll learn how to read code how to read good code how
[15:18] to be a great engineer who has a very good understanding of the official docks you know that is a most important step as an engineer an engineer who has read
[15:27] many many many good basis with an understanding that what people from the top of the industry are doing what is the idiomatic way of doing anything and
[15:35] everything in go and then building and shipping end to- endend projects from starting from scratch to deployment in a production style Engineers that we need
[15:45] more in numbers of in these times of AIS where everyone is just focusing on shipping fast and shipping whatever the
[15:53] AI tool spits out an engineer who has a very good foundation and a very good experience in reading stuff and building
[16:00] stuff basically someone with a comprehensive knowledge about all the tools and the language to work on so see you in the next video where we dive deep
[16:09] into the go Basics from the official Docs
