---
title: "Error handling in Go"
lang: en
chapter: go
slug: errors-and-structure
video: wqL6h5n0tq0
start: 2609
end: 3108
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=2609s"
---

[43:35] heard this a million times that error handling is very verbose in Go and which
[43:42] it is. It is pretty verbose and as compared to other languages where we have try catch based error handling
[43:49] where we throw an error and somewhere upstream the calling function has to catch the error in a way that it has to
[43:58] wrap the function to detect the error and to handle it. If it does not wrap then that error will bubble up until it
[44:07] terminates your program until it breaks your program. As compared to that go has a very verbose error handling practice.
[44:16] So just checking this string error is not nil. You will get a thousand instances of this handling. You do something you get a value and an error.
[44:28] You check if the error is nil or not. If it is not nil then you do something with it. Most likely you return a generic
[44:35] response or you return the same error and let the calling function somewhere upstream handle that. This pattern you
[44:43] will see everywhere and if you find this overwhelming or if you find this a little discouraging then I will say just
[44:52] deal with it because the way I said this is like vegetables and you know it is good for you. Uh people have written
[45:00] hundreds of articles and made hundreds of videos explaining why it is good. You can watch them. But as I said, just deal with it and know that it's good for you.
[45:12] Eventually, you'll get the hang of it and you will see why it's good for you.
[45:17] Once you spend enough time with it, but for now, there is no point in explaining why it is good for you. Just work with it. You anyway cannot ignore it. Uh the
[45:26] language will not allow you to ignore it. So work with it and move on. This is something that you just have to get used
[45:34] to. Next up, we have another famous one which is the project structure. When I
[45:43] started out with the language, I was especially interested in the backend side of it. Not the TUI side, not the library side or the command line
[45:52] application, especially the back end side, writing applications and uh traditional backends. So this was a
[45:58] point of lot of confusion for me that what is the best project structure. I must have done a research for weeks to
[46:07] figure out what project structure should I use. What project structure is recommended in 2022
[46:15] 2023 what is the currently trending currently recommended project structure and I've seen a lot of people also do
[46:22] the same thing. So the solution to that is just figure out one structure. There is one reference which is if you search
[46:31] for go project structure. So you'll get this repository called go standard go
[46:39] project layout. Now this is a very good starting point where they recommend this very minimal structure that you should
[46:48] have a cmd folder where your app lives which is the entry point of your application. I'm talking about application again not a library
[46:56] libraries have I think a little bit different structure because other code is going to import your code etc. You
[47:04] should have an internal folder where you keep all your logic which is limited to your application which is not generic.
[47:10] It is limited to your server your uh business logic. Then you have packages and now here we have let's say generic
[47:20] utilities. Let's say you have a HTTP error package and it is a utility that
[47:26] you can let's say just take and use it in any other project without making too much change and that's how at least
[47:35] that's how I decide whether something should be in internal or something should be inside package. Same way uh
[47:42] let's say you have another package for validation. So you have all this validation related logic here and if you
[47:49] want you can just take that logic and paste it in a different project and nothing will change significantly. So in these kinds of use cases you can make
[47:58] use of this package folder but mostly most of your business logic is going to
[48:06] live inside internal. Now there are other conventions here. You should create a / API for your open API specs
[48:15] for / web for your static assets or templates, configs for your configuration, variables, scripts,
[48:24] build, deployments, test, docs, etc., etc. So, this is a good starting point and I think this is pretty much enough
[48:31] to get you started with building a backend application. But even after this, if you're still confused, then I
[48:40] would say just go through some of the opensource repositories as I have here.
[48:45] I have this list of a lot of open-source repositories that I regularly take
[48:53] inspiration from, I study, and I learn patterns from. And if you still want you can take a look at the application
[49:02] structure the project structure of all these different projects and you try to find a middle ground whatever works for you because all these different
[49:11] opensource repositories they are created over the years like hundreds and thousands of people have worked on them
[49:18] and they have gone through multiple migrations and multiple changes and there is no way to find out that why they went for this particular ular
[49:27] structure or why they placed a particular file in this folder as compared to a different folder. So there is no way to know all these things
[49:35] without getting first an experience. So just skim through different different opensource repositories try to find a
[49:42] middle ground something that is pretty common in most of the applications and try to implement that right that is
[49:49] something that I did and it worked pretty great for me as I was talking about this is something that we are
[49:56] going to discuss in our upcoming boiler plate series how to build a perfect production style boiler fit for a go back end and this is something that we
[50:05] are going to do in that series we a folder here for cmd. We have the name of our app and we have the main.go file
[50:13] which starts the server and we have a static folder which serves some uh static like logos and our open API.json
[50:23] openihtml file. Then we have templates for email templates that we are generating from the react email package
[50:30] and storing it here. Then we have some uh utility files here. Then most of our business logic if you see that is inside
[50:38] the internal one. This I feel is the most intuitive project structure. There is no way to get it wrong and there is
[50:46] no way to get into issues like cyclic dependencies. Now cyclic dependency is something that you will face a lot if
[50:54] you're trying to build your own project structure especially when you're starting out with go. you will see issues like you will see compilation
[51:02] errors like there is a cyclic dependency between these two packages these two folders now if you go with a very clean
[51:10] intuitive flat folder structure like this then it is very easy to avoid cyclic dependencies now I'll explain how
[51:17] we are going to build this boiler plate what are the files that are going to be inside them and how do we structure them etc etc right in our boiler plate series
[51:26] but yeah that's my advice find out a middle around. Go with a clean intuitive structure. Keep it flat and just get
[51:34] started without obsessing over what is the best project structure. And this one is the last one and this is my favorite
[51:42] and I know that it is also a favorite topic to discuss for a lot of OM. This is one topic which creates a new
