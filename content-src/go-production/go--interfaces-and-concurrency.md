---
title: "When to use interfaces"
lang: en
chapter: go
slug: interfaces-and-concurrency
video: wqL6h5n0tq0
start: 1051
end: 1814
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=1051s"
---

[17:37] community if you are active in Twitter or Reddit or a news etc or if you follow opensource repositories and PR it will
[17:45] make you feel like you're not writing real go code or idiomatic go code as people like to say unless every has an
[17:54] interface. So if you have a service like user service or you you have a tooling
[18:02] something called email sender right you'll find yourself creating interface even though it has a single
[18:09] implementation for this also and for this also and it will never in all your upcoming sprints in all your feature
[18:18] releases it will never have a second implementation but you just created an interface just because you're supposed
[18:26] to, just because it is idiomatic go, right? And that abstraction layer does not really serve any purpose beyond
[18:35] making your code look professional and just look professional even though it just makes everything more complicated and harder to read and understand. Now,
[18:44] I'm not saying that interfaces are useless. Interfaces definitely have their place. If you look at the code of
[18:52] standard library which is open source in the GitHub. If you go through that code you will see that interfaces are heavily used everywhere. And same for other
[19:01] packages. If you take a look at the code of your favorite packages packages like Gorm or Echo or Fiverr or let's say
[19:10] Viper Cobra whatever Go package that you most frequently use. If you just open the source code of that package, you
[19:18] will see interfaces everywhere. But that is the point. Unless you are writing library code, you don't need interfaces
[19:26] everywhere. People who create libraries, people who create packages, they have to take into account multiple
[19:33] implementations of a single uh data structure or a single workflow. For example, if you are creating an
[19:41] authentication library, then you will take an implementation of an interface which has a field called provider and access token and refresh token etc.
[19:52] These are the generic fields and does not matter what provider you're using whether email and password based or in
[19:59] oath based etc etc. So if you're creating an O library, you have to create interfaces and you have to let your users provide you implementations
[20:07] of that interface. But if you are working as a backend engineer and you are mostly writing application code and since in this series we are mostly
[20:16] focusing on backend engineering especially people who write application code SAS applications mostly if you are
[20:24] writing application code you can easily get away with passing around concrete implementations of strcts. You don't
[20:31] really have to create interfaces unless you have multiple implementations in your application code. So that is something that you have to remember. The
[20:40] pressure to abstract everything especially in the Go ecosystem related to interfaces is heavily misguided. Keep interfaces only where they generally
[20:48] serve a purpose. For example, testing that is a very good use case. Even in application code, let's say you have a
[20:56] repository struct which contains all the other repositories of your backend application. Then if you want to test
[21:04] your services which make use of that repository then you have to create an interface and for the repositories you
[21:11] have to provide mock repositories using uh test databases etc. If you have testing workflows like this, then
[21:18] interfaces are a very good use case. But other than that, trying to force the use of interfaces in every single use case
[21:27] of your application code, it's just going to complicate things. It is going to give a lot of wrong impression for
[21:36] people getting newly onboarded to the codebase and it just makes everything less readable. So unless you know what
[21:43] you're really doing, unless you have spent enough time in the ecosystem to realize the actual use cases of
[21:51] interfaces, when to use and what to use etc. Just try to keep the use to minimum and work with strcts as much as
[21:59] possible. The third one, this is the most scary one at least for me, concurrency. So if you are new to the
[22:08] language and you are trying to learn either from the official docs or from any book or from any course concurrency
[22:15] is something pretty much every resource will try to cover as much as possible even though the highle primitives like
[22:23] channels etc but they will still cover it and I think the problem with that is it's good to know that these kinds of
[22:31] features these kinds of primitives and these kinds of abilities exist in the language that you are working with and it's good to know that but someone who's
[22:40] new to the language the pressure to use concurrency primitives especially Go is heavily marketed as a highly concurrent
[22:49] language which has a very beautiful primitives and it does have a very beautiful concurrency primitives but the
[22:57] point is since the language is heavily marketed as a highly concurrent language and you're new to the language you are you have this pressure that you have to
[23:06] make use of concurrency otherwise what's the point you might as well write your code in Typescript or Python. So if you come with this kind of mindset it is
[23:13] very scary and it is very discouraging to work with the language at least in the initial days when you are still
[23:21] getting used to the syntax getting used to the idioms and workflows etc. So if we take a look at an example, this is an
[23:28] open source repository and there is this function which makes use of a lot of concurrency primitives. We have we
[23:36] receive these number of workers and we receive this weight group and a channel
[23:42] and a slice of channels and atomic value all these different concurrency primitives that we see in this function.
[23:51] And it is doing something. We don't have to understand what exactly it is doing.
[23:55] But it is ranging through all the values that is coming from the channel. And it is doing some kind of operation here and
[24:02] some kind of operation here. Then it is an infinite for loop and depending on some conditions it is breaking out of
[24:10] this loop. Then there is an if condition here and there is a continue here. And there is another select based channel
[24:18] workflow here. Again it's trying to receive some value from the channel and some value from the terminating channel and it is trying to break out of this
[24:26] loop. There is a lot of things happening here and for someone who is trying to understand the language trying to create something valuable with the language
[24:35] trying to create back-end applications with the language this can look very
[24:42] terrifying and can look very overwhelming and it it still looks to me I have been working with the language
[24:49] for the last 3 years but if you just throw at me some random function like this which makes use of a lot of
[24:57] concurrency parameters it will still take some amount of time for me to make sense of it to trace through what's happening. So the point here is all this
[25:06] marketing around go is a highly concurrent language and you should use the language if you have a lot of use cases around concurrency. This is a
[25:15] little misguided narrative because at least from a back-end engineer perspective again if you are a backend
[25:23] engineer and assuming you are mostly going to write SAS application backend code then the fact that Go is a highly
[25:31] concurrent language and there is a lot you can do using these concurrency primitives that is something you don't
[25:38] actively have to worry about because because the standard library which starts a HTTP web server. If you're
[25:46] creating a backend application, then that's the first thing you do. When you start an HTTP server, every new request
[25:54] that comes that hits your server is executed in a completely different go routine. So that is the first thing that
[26:02] you have to remember. So your application from the first line you start when you do start the server from
[26:10] that point on your application is already a highly concurrent server because each request is getting served
[26:18] in a completely new go routine. That is one information that should take a load
[26:25] off your chest that you have to make use of concurrency. You don't have to make use of it. People who have written the libraries, the people who have written
[26:33] standard libraries, people who have written all these packages that you make use of, they already make use of concurrency primitives heavily to
[26:42] provide you this seamless experience which almost seems like synchronous but everything is highly concurrent. So that
[26:50] is one thing all the libraries either it is standard library or very famous libraries like Cobra, Viper. If you're using
[26:58] frameworks and libraries like bubble or a lot of packages, your servers like
[27:03] echo or fiber or your OMS like G, XOM, all these different packages that you
[27:12] have to use or you're going to use most of them. Even if you don't use any of them, you're definitely going to use the standard library. And the standard
[27:20] library already makes use of concurrency primitives a lot. Now the point is the pressure that you have to use all these concurrency primitives is pretty
[27:28] misguided. You will use packages you will use libraries which makes use of them and in your application code when
[27:37] the situation arises you have to write code like this. It can be as complicated as this or it can be a very simple spinning a go routine with just writing
[27:45] a keyword go and waiting for it using a channel. So it depends on the use case and how complicated you want it to make.
[27:54] For example, let's say you are writing your application code and you did something here some code you executed
[28:00] some operation and here you are returning the JSON to your client. Now
[28:09] here after executing let's say a new user signed up at this point. So the next thing you want to do, you want to send a verification email to that user.
[28:19] So you write whatever your notification logic is. If you have inapp notifications, you write a function something like send notification.
[28:31] And that function will of course will return an error if there are any. So your code might look something like
[28:39] this. And here you have to do if error is not equals to nil then return nil and
[28:50] error otherwise you come here and you return JSON or error is nil. So it looks something like this. So this is your
[28:57] back end code and a user signed up around here and you want to send a notification and which you sent and you
[29:04] returned the response. But if you want to enhance it a little more, you can do all this operation inside a go routin.
[29:12] You can just spin a go routin just here in the same line and you can just return
[29:19] instead of waiting for that go routin since your server is a longunning server that go routine will be executed and the
[29:27] notification will be created. The difference between doing this thing synchronously and doing this thing asynchronously by spinning a different
[29:35] go routine and performing the operation in a different go routines is not much.
[29:39] Even though that is still an enhancement and when these things add up they can add latency but when you're starting out
[29:49] this is not something you should be worrying about and this is exactly the kind of things that discourages people that whether I use go routines where do
[29:56] I use channels given enough time given enough experience given enough use cases in the industry you will automatically
[30:04] have to learn all these things but when you're starting out no need to worry too much about these things. Moving on, the
[30:11] fourth one which is standard library. If you are starting out with the language, you spend some time in these forums in
