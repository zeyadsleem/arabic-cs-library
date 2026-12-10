---
title: "priorities"
lang: en
chapter: go
slug: priorities
video: tgGNwG_UxFo
start: 0
end: 1671
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=0s"
---

[0:00] welcome to the very first video of this series production grade go from scratch
[0:07] where we actually learn stuff not just talk about how to learn stuff and before we start I want to make some things
[0:16] clear so that we have our priority straight and if people have questions
[0:23] they have the answers right away and you if you just want to start uh with the content just want to jump right into the
[0:33] basics of go you can skip it you can find the time stamps Below in the description you can just skip right into
[0:40] it uh because in the first part for the first few minutes I am going to clear up some questions I am going to give some tips I'm going to give some advice on
[0:49] how to make this whole process uh more efficient for you uh less time consuming for you and more smooth that's that's uh
[0:59] my goal I just want to make this whole process of you starting with the language go and you
[1:08] writing actual projects production grid projects with go I want to make that timeline as short as possible as smooth
[1:17] as possible as stressfree as possible and as valuable as possible and
[1:24] I hope you will enjoy it and I hope you'll learn a lot okay and the first
[1:31] question is what are we doing here if we if you have watched the previous video in this
[1:37] playlist where I explain what are the series of steps that we are going to follow in this playlist to go from
[1:45] scratch to writing production grade go backend then you will uh have some idea what are we doing here so the idea is we
[1:54] are going to follow this resource which is called the tour of go this is uh recommended is one of the recommended
[2:02] resources from the go official documentation which gives a very high level overview a very high level tour of
[2:12] all the features of the language go so that you are familiar with all the new Concepts that come with the language all
[2:19] the quirks of the language all the syntactical uh Concepts all the syntactical differences with the other
[2:26] language basically pretty much all the basics that you need to know to get started with the language to have a very
[2:33] good understanding of the language to write legit programs useful programs in the language okay and I have personally
[2:42] used this resource a lot of times on and off to get my Basics clear and that's
[2:49] why we are going to follow this one in this video okay that's what we are doing
[2:56] in this video on a very high level what we are exactly doing doing I'll get to that shortly so next let's jump into the
[3:04] second question which is who is this for if you're wondering uh if you're watching this video and if you're wondering if this video is for you then
[3:12] the answer is if you want to learn the language go without wasting too much time without being a scientist without
[3:20] being a master of the language because unlike other tutorials unlike other paid tutorials free tutorials in Udi YouTube
[3:30] uh where people dive into the every single feature of the language how every single uh concept works the differences
[3:38] the definitions and all the we are not going to follow that pattern those patterns are useful if you want to dive
[3:45] deeper into the language but as I've already mentioned the goal of this
[3:51] playlist is to start from scratch and to get to the production level project
[3:58] writing phase as fast as possible as efficiently as possible without going crazy so that's why I have uh
[4:06] strategized how I am going to proceed with the series and what are the steps that I can skip now what are the steps I
[4:14] can I can add later what is the most optimal uh sequence of the steps and everything I have thought a lot about
[4:22] how to structure this and how to make this as painless as possible so yeah so if you are here to learn the basic
[4:29] Basics or if you're here to revise your Basics because as we learn a new language a lot of time it happens that
[4:37] uh you start with it you learn all the basics then you get busier and then you leave it for sometime then you come
[4:46] back after 2 months or 3 months you have some idea uh you have some kind of you remember it in a very light way so in
[4:55] that case if go is that language for you where you have explored a while back and you remember some of the concepts
[5:03] and you just want to revise before you get started with the projects then this is also for you uh because what we are going to do in this video is we are
[5:11] going to go over all the basics in one video I am not going to stretch it out to part one part two part three part four no uh that's just waste of your
[5:20] time waste of my time and it gives people the idea that you have to learn a lot um I want to change the psychology a
[5:27] little bit you can learn the basics in one video you can learn it in one video and we'll dedicate other videos to other
[5:35] areas of the language best practices how to structure your projects uh how to read code and stuff but I believe in
[5:43] long form content uh even though YouTube algorithm um favors short content because people have less attention span
[5:53] but I am going to stick to this style because this this works best for for
[5:59] people who are serious and this gives the idea that you can do it uh in one video I think that's more important okay
[6:08] so that's about who is this for if you want to learn the basics of the language if you want to revise the basics of the language with a single video with the
[6:17] most efficient way and the fastest way this video is for you what are the prerequisites of the video the prerequisites are it's nice if you have
[6:26] experience in some other language or if are a computer science student of you or you have done a boot camp or you have
[6:35] just curious and you have learned the basics of programming youve done some kind of programming it does not matter
[6:42] you have written uh big applications big open source applications or big production style applications before it
[6:49] does not matter as long as you understand basic concepts of the programming stuff like what are variables what are arrays why do we need
[6:56] loops and all because that is way to uh fun fundamental of concepts for me to
[7:03] get into uh and Way Beyond the scope of this video so as long as you have some understanding of programming Concepts
[7:10] then you're good to go this you can uh Jump Right In okay then what is this video uh this is kind of similar to what
[7:19] are we doing here but this video is basically a complimentary resource for the tour of go is a recommended resource
[7:28] while people are are learning the language go so this video is a complimentary resource to that resource
[7:35] so it is not a replacement it is definitely not a replacement none of my videos are replacement to any of your
[7:43] typical tutorial or practice or projects anything I'm just here to guide people uh I'm just here to share my experience
[7:51] of how I did it how I think you should do it and what is the most optimal way of doing it so that's that's I want to
[7:59] make clear none of my videos are replacement for any of the other resources on the internet I just want to make things easier for people and just
[8:07] that's it so yeah this is a complimentary resource complimentary video resource for the TF go exercises
[8:16] okay and uh what I'm am going to do in this video is I am not going to write code uh this is TF go for your
[8:25] information and here uh there are a lot of exercises example based approach to demonstrate all the features of the
[8:33] language go it covers pretty much everything that you need to know as a beginner uh to get started with the language and what I'm going to do in this video is I'm not going to write
[8:42] code because one of the reasons for me deciding not to write code is uh this is from my experience what I have noticed
[8:50] is uh when we watch tutorials uh when we watch udmi courses or big tutorials in
[8:58] YouTube so what do we do is because we just take our coffee we get comfortable we slide back and we was the other
[9:05] person write the code we get very comfortable and our mind tricks us into thinking that we are the ones who are
[9:13] writing the code or we now know how to write the code ourselves so we don't do we don't put that effort anymore so I
[9:22] want to avoid that situation because this is the universal truth programming is programming has a lot less to do with
[9:30] your brain your uh genius or your talent it has nothing to do with that a good coder a good programmer is basically
[9:39] someone with a good pattern matching skill uh what I mean by pattern matching is they have over the years or over the
[9:47] time they have developed this ability to to use the right tool at the right time for example if you're a programmer then
[9:56] the moment the problem a problem like let's say you have a string which is comma separated list of strings and you
[10:05] want an array so if you're a beginner don't worry about it I'm just giving an example for people who are already experienced with some kind of
[10:13] programming so the example is you have a comma separated list comma separated string it is a bunch of strings which
[10:20] are comma separated the moment you see it and you want to obviously pass it in some kind of are the moment you see it
[10:28] instantly the function split uh now it can be any language python Java go JavaScript I'm pretty sure every language has some form of the
[10:37] implementation of the function split the moment you see it the function split comes to your mind and do you apply it
[10:43] you have your array which is an array of strings now you split the array uh you split the string which was comma
[10:51] separated into a array of strings because that is some form of pattern matching uh because over the time uh
[10:59] after using the same pattern again and again you don't have to worry about anymore worry about it anymore that what
[11:06] to use so pattern matching is basically the skill of using the right tool at the right time at the right place and it has
[11:14] nothing to do about your Genius or your talent or basically nothing no mathematics nothing just just just code
[11:23] velocity that I usually what I call the more code you write the more code you read uh that's your pattern matching keeps
[11:32] improving and it just comes naturally to it's like muscle memory nothing to worry about just trust the process so the point is in this
[11:41] video I am just going to copy paste all these examples in my local ID editor also I'm not going to go through how to
[11:49] install go in your local system because you could have an Windows system or Mac or Linux and all so this is Al that is
[11:58] also out of score for this video we are not going to waste much time so I believe that if you're serious about learning a language you should be able
[12:07] to figure out that part yourself you will find all the instructions that you need for installing the language and
[12:13] configuring the language in your favorite editor it could be vs code or you can use goand uh from idea or neim
[12:23] does not matter I hope you can do that on your own that is also not covered in this video video so I'm going to copy
[12:31] paste all these examples in my local editor and I am going to just go through them and uh give my insights and we'll
[12:39] run the examples and I'll go through all the concepts while I run the examples and give my own insights from my own
[12:47] experience of of the language uh over the years and uh with that with that one one more thing that I am planning to do
[12:56] in this video is while I'm explaining some concept for example while I'm explaining packages we'll see how packages work in real life uh projects
[13:05] when open source actual production grade projects that people are building businesses around I have cloned some of the open source giup projects some of
[13:14] the famous ones I'll show how these Concepts uh these basic concepts uh we'll see basic examples first from the
[13:22] tour of go uh example then we'll jump straight into how it actually applies in a real world project in a real world
[13:30] complex open source production grid project okay so you get familiar with the concept and you see the use of that
[13:39] Concept in actual real world uh environment right away uh there is no Gap there you don't uh learn the concept
[13:47] then you don't write basic cred apis then you see how production projects works over the years no we are going to
[13:55] shorten that Gap to seconds from years to seconds you are going to see how good code looks like right away from the very
[14:04] first go Basics video that you are watching uh and this I feel is no one is doing in the market any tutorials and
[14:13] any un courses or anything at least I have personally not come across that myself and I think that is a very
[14:21] important and crucial uh resource that people are missing because until you see how a concept is actually getting used
[14:29] imaginary and hypothetical examples are only going to take you so far because you you always stuck in imaginary
[14:36] examples and it's a very it's a waste of time so I am going to shorten that Gap you're going to see a basic example and
[14:46] jump right into real world examples okay that's another thing so that is your answer to what this is what this video
[14:54] is all about next question is what this is not what are we not doing here we are not at least I am not making a typical
[15:03] traditional tutorial where I explore every single corner of the language one by one give examples and waste 30 40
[15:11] hours of your time that's that's I'm not doing I am going to keep this relevant I am going to keep this relevant for
[15:19] specifically backend development all the concepts that you need to know that you need to understand to get started with
[15:27] real world backend servers reant backend Bas projects in the shortest time so
[15:34] this is not your typical uh tutorial uh I'm not an expert I'm not a teacher I'm not a goang expert I am a backend
[15:42] engineer myself and I am just sharing my experience of how I learn the language in the most efficient way and that's it
[15:50] it is not a traditional tutorial and that should not be your expectation in the first place that is clear and the
[15:58] last question is how should you follow it my advice is before you watch this video you can pause now this is what you should do you should pause now and you
[16:07] should go to this resource go uh to of go you can do a Google search and find it and you should do all these exercises
[16:15] these are very simple uh exercises uh and it follows the this format that on the left side they have explained the
[16:23] concept and in the right side when they have an example and you can run it here and and you can see the result here this
[16:31] is the typical uh setup that they have in this website so my advice is you should come here you should finish this
[16:39] whole TF go exercises on your own uh by studying the concepts and running the examples it will Max take you 2 3 hours
[16:49] uh if you're doing in a one setting and it is nothing that will you know make you go crazy that is very basic set of
[16:56] examples you should be fairly comfortable with doing it that's the first thing you should do and and and
[17:03] you should not worry about understanding the concepts and all just do it just go through with it uh it does not matter your level of understanding after doing
[17:12] it after you do it on your own and then you should watch this video where I go through the same examples I follow the
[17:19] same examples I explain the theory in my own language uh in a language that I think gives people more scope of
[17:27] understanding with my uh demonstration of real world examples and all so what this process will do is once you write
[17:35] the language yourself once you explore the language and you read all the concepts yourself you will put some effort and you will develop some kind of
[17:44] muscle memory you will get the feel of the syntax how this new language feels that is a very important step before you
[17:52] understand the concept you should have a feel of the syntax that's why I say do it yourself uh first then watch this video then try
[18:01] to understand what's happening while I'm explaining stuff that's the pattern you should do it and that's all you should
[18:08] know about it okay and before we start some other things some tips that I want
[18:16] to some advice some tips that I want to give people is since you're starting with this new journey of learning the
[18:25] language these are some of the things that you should keep in mind first thing don't freak out okay go has a lot of Concepts go has a lot of Novel Concepts
[18:35] that are very different from other languages or if you're coming uh if you're a fresher or if you're coming into programming if youve only started
[18:42] programming in college go as some complex Concepts so my advice is don't
[18:49] freak out does not matter how complex uh a concept seems because uh at the end of
[18:55] the day it's all about pattern matching that that's one thing uh I want everyone to understand being a good programmer is
[19:03] all about using pattern matching to your advantage so this is a secret uh that I want everyone to know is when you're
[19:12] learning a new language the worst thing that you can do is trying to understand everything don't do that uh that will
[19:20] only freak you out of course uh if you have let's say five or six years of experience in different different languages then the first time you learn
[19:29] a new language everything will just click and you will understand everything and that it this uh this concept does
[19:37] not apply to you but if you're starting out trust the process trust the process of pattern matching and what that means
[19:45] is the more you see the language the more you read the language the more you write the language does not M matter initially that if you understand
[19:54] everything or not as long as you're writing it as long as you're reading the language you will get there and be it will you will get there before you know
[20:02] it so tust the process don't freak out if you don't understand something in this video you will understand it in a
[20:10] later video while we are exploring the standard Library code while we are exploring the real life uh examples of
[20:18] Open Source repositories while we reading the code there or while you are making projects so there is a lot to cover here and a lot of resources that
[20:27] will cover a lot of task tasks that we'll do and over the time you will understand it so understanding should
[20:36] not be your priority your priority should be pattern matching and consistency and pattern matching will uh
[20:44] improve with your consistency so try to write as much as possible the language does not matter if you understand it or
[20:51] not try to write it try to get the feel of the syntax and try to read as much as possible the language and one once you
[20:59] start building the projects everything will just start clicking you'll connect all the dots and before you know it you'll be very comfortable with the
[21:07] language so that's something I want people to understand about how to learn not just go not just this any Concept in
[21:17] programming just know how to do it uh just get started that's why the get getting started section of any documentation is so important once you
[21:26] get started once you use the thing it becomes very easy for you to understand the thing it becomes very easy for you to understand the theory behind it but
[21:35] first you have to use it you have to get the feel of it the feel is more important than the theory or the concepts okay first thing second thing
[21:44] the first thing was about how to learn programming or new languages in general the second thing is about go my advice
[21:51] for people who are learning go as the first language or they're coming from a second language to go is go has some
[22:00] advanced concepts I won't say Advanced but very new Concepts as compared to other languages so Concepts like
[22:06] interfaces or the value based error handling or concurrency a lot of Concepts in concurrency different
[22:14] patterns fan out fan in or mutexes read mutex write mutex and uh select Cas
[22:22] channels read send Channel receive Channel a lot of Concepts in concurrency what happens is this is this is something that I have struggled a lot
[22:30] when I was learning o what happens is when you're learning we'll follow some tutorial or we'll follow the official
[22:37] docs or some YouTube video everything and all those resources pretty much all
[22:44] those resources will have sections where they will go very deep into interfaces concurrency uh reflection all
[22:53] these all these advanced concepts we can say it advanced as a result even though
[23:00] those advanced concepts are only 20% of the time that you will actually use now interfaces is something that you will
[23:07] use a lot compared to the other uh Concepts in the language that you will mostly write we can say 80% of the stuff
[23:16] that are very simple to understand that are very simple to use are the 80% that falls into the 80% and the rest 20% of
[23:25] the stuff the esoteric stuff the concurrency Primitives and the advanced interface patterns and all the abstractions generics and all those fall
[23:33] in the 20% especially especially since uh we are making this playlist for backend development as a application developer
[23:42] not a library developer okay this series is completely focused for an application developer people who will be writing
[23:50] apis who will be developing backend applications okay so for them especially for them initially when you're starting
[23:59] out I'm not saying don't understand these Concepts ever when you're starting out with the language you can ignore
[24:08] interfaces concurrency Primitives reflection testing and all this testing is important I believe testing is
[24:15] important don't ignore it but we will get to that when we are making projects but when you're learning the basics
[24:22] these concepts are blockers these concepts are blockers because they make you feel that go is a very complicated
[24:29] language where is a very uh complicated systems programming language which it is
[24:36] and also it's not it has two sides for an application developer you can go a long way you can work for years without actually working with Advanced
[24:45] concurrency Primitives like fanin pattern fan out patterns and select channels and all you can actually do that you don't have to master all the
[24:54] concurrency patterns uh as an application developer if you want a of course you can Master it of course you can do it in your applications but you
[25:01] don't have to do it okay and that's my advice don't freak out when you're learning these Concepts just know that
[25:09] they exist just know that where do we need them why do we need them and when we're using libraries those libraries
[25:17] are internally using them but you don't have to use them right away you have to use them some point at some point when you are working on some Advanced
[25:25] features and you need this uh Primitives uh to your advantage but as you're starting out you don't need them you
[25:32] need them uh you need them indirectly you'll be using them but do it them in
[25:39] the mindset of pattern matching you're doing it just for the sake of doing it just because I told you to do it don't try to understand everything don't try
[25:48] to wrap your head around all these Concepts just trust the process just believe the process that eventually you
[25:55] will get it okay that's one mindset that is going to set you apart from a lot of developers who are starting with the
[26:03] language because once you get intimidated with the language once you get intimidated with all the advanced features of the language you'll drop it
[26:10] of course you'll drop it and you'll drop learning it and you'll move on uh to whatever language you usually work with or you will move on to some other
[26:19] language which is obviously not what we want we want consistency we want to get pattern matching as far as possible
[26:28] so that's my two advices for people two tips if you can say that so with that
[26:37] attitude with that mindset with we can start with the resources couple of
[26:45] points to keep in mind before we start first don't try to understand everything and don't try to remember anything you
[26:54] don't have to remember anything because eventually you will learn Lear all the patterns and it will come naturally to
[27:00] you and if you don't understand anything just move on and tust the process you will get it eventually second while I'm
[27:09] explaining some Concepts I will be showing real life examples of Open Source repositories how people uh out
[27:18] there who are building startups around the go programming language who build service using go uh in real world in
[27:25] production grade projects I'll be showing example from there so while I am doing that please focus on the parts
[27:33] that I am showing at the moment do not try to look at the code around it and get intimidated so just focus on what
[27:41] I'm am showing and eventually by the end of it we'll learn how to read all the code of different different open source
[27:48] repositories from end to end okay cool now this is our first go program and
