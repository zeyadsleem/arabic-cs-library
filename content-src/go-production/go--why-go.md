---
title: "Introduction to Go"
lang: en
chapter: go
slug: why-go
video: QTmck00dDoU
start: 0
end: 883
source: "https://www.youtube.com/watch?v=QTmck00dDoU&t=0s"
---

[0:00] welcome to the first video in this series production grade go from scratch and in this video I just want to give
[0:06] some context about go and why we are doing this and if you were to do this on your own how would you approach it right
[0:14] without depending on this series how I did it and what I think is the best way to do it so let's jump in now the first
[0:22] question is why go why should you do it there are many many answers to this and if you are watching this most probably
[0:30] you have already heard a lot of them because go is fast because go provides a single compiled binary that you can
[0:37] execute in any environment or it has very good concurrency Primitives like channels G routines like how G routines
[0:45] are lighter than threads from other languages right etc etc there are a lot of technical reasons uh that people use
[0:52] when trying to convince others that they should learn go but personally I think the motivation to learn go should be a little different than the points people
[1:01] usually make and the reason for that is let's say you started learning go because you thought go is fast right go is very fast compared to other Dynamic
[1:10] languages like JavaScript or Python and go has very good concurrency Primitives like go routines channels mutexes and
[1:18] you started learning go with those motivations and after a few days after you got through all the basics and you
[1:25] went a little deep into the language you started building apps you started building something use useful at that point you most definitely won't see all
[1:33] these strong points of go as a beginner you can be a beginner who is learning programming from scratch or you can be a
[1:40] beginner who is coming from another language and those strong points those strengths of go are not very obvious
[1:48] when you're starting out because the concurrency Primitives are there to provide solutions for problems that people have faced for a lot of years
[1:57] people who have and someone who is starting out building a basic API server or even a medium complex API server
[2:04] using rest API endpoints databases etc etc you won't see the strong points of concurrency until you are building something that is meant for concurrency
[2:13] and because you are convinced that concurrency is one of the strong points to learn go and that was one of your initial motivations to learn go you will
[2:20] try to overuse it you will constantly think that where can I use channels right where can I use goroutines where can I spin a goutin to divide my task
[2:29] and be more efficient where can I use mute access to uh do this task in a concurrency Safe Way right all these things that will go on in your mind
[2:38] constantly or if speed was one of your initial motivations to learn go you'll constantly think about benchmarking your code you'll constantly try to monitor
[2:46] what is the response time of your apis and you will try to compare it with other languages or other API Frameworks like uh if you're coming from python you
[2:54] will compare it to Frameworks like Fast API Jango or if you're coming from nodejs you'll compare it with Express and since you're starting out and since
[3:04] your API is small or it's not doing a lot of things or it's not doing a lot of complicated things you won't see the difference you won't see the difference
[3:13] in speed the way you're supposed to see it and that was that about your initial motivations those same motivations can demotivate you very soon in your journey
[3:22] of learning go the second thing is go is not like your other languages I personally feel go is a very beautiful language it is a very beautifully
[3:31] designed language the team that designed go that created go with a lot of thought into it and they were coming from years
[3:38] of experiences in other programming languages other system programming languages like C++ Etc so they designed
[3:46] it considering a lot of drawbacks from all those languages and that is part of the reason go is so opinionated in other programming languages for example
[3:54] JavaScript there are hundreds of ways of doing one thing in go there is just one way the go way of doing it the idiomatic way of doing it in that terms go is a
[4:03] very different languages from your usual programming languages that people come from it could be Java JavaScript python Etc what happens is some of the
[4:11] practices for example error handling error handling is one of the most unique features of go and it is very convenient uh once you get the hang of it but
[4:20] initially when you're coming from other languages like JavaScript or python where we have exception based error handling where you just throw an error
[4:28] and some code in the Upstream call stack or some function in the Upstream call stack has to catch that exception and
[4:36] log that error or handle it in whatever way it is meant to be handled right that's how error handling Works in most of the programming languages that we are
[4:44] aware it is throwing or exception based error handling in GO error handling has a very unique approach where errors are
[4:51] first class citizens they're returned from a function and you have to properly handle it log it and do what is meant to
[4:59] do with it for example in JavaScript if you look at if you hover or take an overall look at a function it is very hard to see that whether that function
[5:07] will throw an error or not you cannot just look at the signature of the function and determine that this function will eventually or in one of
[5:16] the code paths it might throw an error it is not that obvious but in go if you look at a function signature you can immediately say that this function might
[5:25] return a value it might return an error or it will return both a proper value or an error depending on the success of the
[5:32] function because go can return multiple values from a function unlike some of the other languages right that is one of
[5:39] the unique features of go that makes it beautiful but since you came to go with a completely different set of
[5:46] motivations because go is fast because go is very fast compil language compiling time is very fast concurrency
[5:54] is very good in go right very vague motivations you would see this unique trait these beautiful traits about go
[6:02] that people people who regularly work with go enjoy these are the things that make people stay with go you won't see that because you are focused on the
[6:10] different set of motivations like I want to make this scod fast I want to make this scod concurrent I want to make this code know parallel because you're new to
[6:18] go I'm pretty sure we very confused or you you have a lot of misconceptions about concurrency and parallelism Etc err handling that is one part of it that
[6:27] that throws most people away when they're new to go the other thing is the Simplicity of go some people like to say go is a very dumb language in in a very
[6:35] good way not in a bad way dumb in the sense it does not try to do a lot of smart things behind the scenes it does not it does not have a lot of you know
[6:44] smart syntaxes that saves a lot of time or you know you can just do a lot of things with a single line of code that
[6:52] most of the other languages support right for example typescript rust you have tary operators you have you know conditional types and you have nested
[7:01] conditional types and map types etc etc there lot of smart things that are happening behind the scenes in go you don't have all those smart things and
[7:09] that is the reason code gets more verbos you have to write a lot of code to do something similar that you can do in the other languages with less lines of code
[7:18] if you come from other languages like typescript it might throw you off you will start thinking this this is taking a lot of time I don't have time to write
[7:26] this amount of code I can just ship more things in the same amount amount of time in typescript or python or rust again
[7:33] that's that's you w see it you w't see the benefit of writing verbos code until you are more committed to this language
[7:40] or you're working for a couple of months or more than a year and over the time when you encounter bugs in production or
[7:48] when you encounter how these verbos code this verbos error handling because of this verbos error
[7:55] handling you were able to avoid bugs in your production code is more maintainable all of a sudden all these things that come with time you won't see
[8:03] when you are initially starting out these are just some of the things you have to accept and keep doing it keep doing it until you see the benefits of
[8:11] it so that's the second thing you cannot do a lot of smart things in go that you can do in other languages the the point
[8:18] of talking about all of this is if you're starting with go don't do the mistake of coming with wrong set of
[8:26] expectations or wrong set of motivations to learn go in my opinion and I'm speaking from personal experience because I did the same mistake I came to
[8:34] go because of the whole hype train you know go is the future you should not build servers in typescript because it
[8:42] is very slow it is a dynamic language you know the memory is inefficient go go with go go with goang because it is very
[8:50] fast it is concurrent it it it makes you super backend engineer etc etc and I came with those expectations and I
[8:58] started go I learned all the basics and the moment I started making projects I was done I was done in 2 days because I
[9:06] first thing I did not see all the benefits the concurrency the speed the efficiency of go that is one thing the
[9:14] motivations that I came with I was instantly demotivated for the same reasons and the second thing go through me off because it is a very simple
[9:22] language and coming from typescript I was not used to the Simplicity of the static types of the verb error handling
[9:30] or the interfaces because I was coming with the objectoriented approach of classes inheritance you know uh abstract
[9:37] classes etc etc and I dropped learning it and I picked it up again after 6 months with a clean slate with a new set
[9:46] of motivations after you know listening some podcast hearing people talking about go and eventually I learned that those are there the all the nice things
[9:55] about go all the superpowers of go those are there but expect ations or motivations someone who is new to go should have they should come with is
[10:04] first thing if you're learning programming it's very good go is a very beautiful language it's a very beautifully designed language and if
[10:12] you're learning programming with go since go is very opinionated in its project structure in its practices in its error handling and in its verbosity
[10:21] and its Simplicity over smartness and its composition over inheritance all these all these good both specific
[10:30] practices learning initially in your career when you're learning programming they give you an edge they give you an edge of learning the good way learning
[10:39] with good practices you know you are you'll be ingrained with all these go specific practices that come from go community and eventually when you move
[10:48] on to other languages other smart languages or like typescript or python or rust whatever your requirements are
[10:57] these will definitely help you you will be close with your system you will be closer with your resources you will see
[11:03] uh how CPUs and memory is affected with your code uh you will see how Simplicity can help you write bug free code all
[11:11] these go practices they'll help you throughout your career you know it is it is very good it is a very good thing to start with go I think most people should
[11:19] do it universities should do it go is a very beautiful language and starting with it can prove very fruitful throughout your career the second thing
[11:27] is if you're coming from a different language let's say you are coming from typescript uh because no you're a front-end engineer or you are a backend
[11:34] engineering no and you're coming from typescript the motivations should have is a refreshing perspective to programming now that that should be a
[11:43] number one motivation because as a developer you should have a holistic view of the world of programming you
[11:50] should not be opinionated in the start of your career that I am a typescript engineer I I cannot I cannot function
[11:58] without Union type I cannot function without map types I need to do all this smart type type type stuff otherwise I
[12:06] cannot write code I need to do smart things it the learning a new language learning the semantics the practices the
[12:16] opinions of a new language gives you a high level perspective and and drags you out of that bubble of you know a
[12:23] framework based engineer it gives you a fresh perspective of how a different language a different community of people are building stuff you know building
[12:31] efficient stuff because you might have already heard that good softwares like Docker or qties you know one of the pillars of uh devops or one of the
[12:40] pillars of cloud technology are built with go so it's they're definitely onto something right so coming from a different language you should have this
[12:48] fresh perspective that you are doing something new and you are definitely doing something beautiful and eventually
[12:56] eventually you will find it it's also efficient it's it's also fast it's also saves a lot of memory etc etc but those
[13:04] are not the motivations you come with a motivation that you are doing something different and you're doing something beautiful and you're learning something
[13:11] new that opens up your mind to new ideas in the world of software or in the world of programming you come with that
[13:18] motivation and I promise you that you will have a much better time learning go you will have a much better time
[13:26] enjoying to learn go and definitely you learn it faster because you come with a clean slate you don't come with a bag
[13:33] baggage of you know how do I do ASN in go how do I reproduce this pattern of uh
[13:40] doing promise. all in go or how do I do inheritance in go how do I know trying
[13:47] to replicate the practices of your previous language in go is very inefficient it's it's it's it's not
[13:56] advised people do it you'll find a lot of blogs that people doing Asing a weight approach in go etc etc you should not do
[14:04] it you go has a way of doing everything in a very opinionated way and people have come up with it after doing a lot
[14:11] of Trials and errors and go Community is very active just focus on the problem let's say your problem is you know how
[14:18] to call an API and an async way and go so just focus on the problem don't do like how to do Asing a and go don't look
[14:25] for Solutions with a base solution right just try to find solution in the go way that's the way you should start and that's the way you should pursue go and
[14:34] now that it is clear how I think you should learn go or what expectations you should have while learning go and what is the best way to learn go let's look
