---
title: "Introduction to effective go"
lang: en
chapter: go
slug: effective-philosophy
video: pstmrHZeJd4
start: 0
end: 1072
source: "https://www.youtube.com/watch?v=pstmrHZeJd4&t=0s"
---

[0:00] next up we have effective go now this is a document that is written and
[0:08] maintained by the go team the people who have built the language and this document is all about all the
[0:16] conventions idioms and standards that one should follow while writing go code
[0:24] and the reason it is written is because a lot of people a lot of people from a lot of different ecosystems and language
[0:31] come to go they adopt go after some time because go is relatively a new language
[0:37] and it came around in the year 2009 right and and before that we already had
[0:46] a lot of languages we had Java JavaScript and C C++ a lot of languages a lot of system languages and a lot of
[0:54] high level Dynamic language etc etc and the team wrote this documentation this piece of article because people who were
[1:03] coming from other languages and other ecosystems they were trying to enforce standards and conventions of those
[1:10] ecosystems and those languages while they were writing go code and of course that resulted in a lot of bad code and
[1:20] eventually a lot of bad performance because of the bad writing style of the code and that is the reason the team
[1:27] wrote this document so that if you are new to the language or even if you're are intermediate go programmer and you've been writing the language for a
[1:36] while this document will help you consolidate all the conventions and all the right mindsets that one should have
[1:45] while writing go code this basically teaches you to write go programs the way they are supposed to be written that's
[1:54] that's that's why we are uh going through this document this is one of the most important document is one of the most important resource that you should
[2:03] follow while you are on your journey to learn the language uh because you can learn how to write go code from a lot of other
[2:11] tutorials and a lot of other resources right you can get started with the language instantly but you'll only learn how to write good idiomatic code through
[2:19] this document uh of course you can read it yourself and move on without watching this video and in fact I would suggest
[2:26] you either read the document first and watch the video or watch the video and read the documentation so that you have
[2:34] a comprehensive understanding in case I missed something of course uh it's not possible to go line by line and cover
[2:42] every single point that this document makes so it's definitely recommended
[2:49] that you either read it yourself and then watch the video or watch the video and then read it later okay now let's
[2:57] start this is just an introduction of how uh what what is the philosophy that you should have while starting with the
[3:04] go language it just says uh go borrows a lot of idea from a lot of existing languages but the conventions the
[3:11] standards the style of writing go code is unique as compared to other languages so if you're coming from other languages
[3:18] like C++ and Java then read this document and understand how you're supposed to write go programs don't try
[3:25] to enforce standards and conventions from other languages and other ecosystems inside go programs right that's all this
[3:33] mentions and there is a note here which says that this documentation is relatively old it was written during the
[3:42] release of Go version one in 2009 and it has not been significantly updated ever
[3:50] since okay it it it uh documents some of the conventions and standards uh which are pretty generic uh those those those
[3:59] those rules and those guidelines are still applicable to this date we are in 2025 right now and they are still
[4:06] applicable and I read this document at least every few months uh to revisit the original ideas so it is definitely not
[4:16] outdated but it is definitely old when it comes to all the new features and all the new uh modules and Etc a lot of
[4:25] features that were added to go over the time all of them are not uh documented here just some generic guidelines and
[4:34] standards are recorded here so you should not take this document as a comprehensive resource okay there are
[4:41] other resources for example we have already explored language specification the tour of go and soon we'll also explore this resource how to write go
[4:49] code right these all these resources together make your Learning Resource more comprehensive but this document
[4:57] itself is not very comprehensive and is it is relatively old okay and with that let's start the first thing is the first
[5:06] philosophy of go uh is the formatting the style of your go program and it it
[5:13] basically says that programmers programmers developers from other ecosystems other programming languages
[5:21] spend a significant amount of time deciding and debating over what style to choose for their team for their organ
[5:29] gation and for their company right we for example for JavaScript ecosystem we have prettier for python ecosystem we
[5:38] have different different formats like black formatter and we have Ruff etc etc right there are a lot of open source
[5:46] formatters and lot of uh Styles and guidelines and style guides that come into play in other ecosystems because of
[5:55] the diversity of different different teams and different different companies right and initially when go was
[6:03] originating the team decided that this should not happen people programmers and developers should not spend a lot of
[6:11] time deciding and debating over the formatting the style of the program and that's the reason go comes with a
[6:20] program called G fmt it is a CLI program but if you use an ID such as vs code or
[6:28] neovim or goand does not matter uh the G fmt program is a CLI program also comes
[6:36] in terms of ID integration uh in vs code it's an extension when you install the go programming language extension you
[6:45] also get the G fmt program inside your ID the same way for other IDs so inside
[6:52] your ID you can run formatting for your program and your ID will use the G fmt
[6:59] the G fmt program to format your go code right so it the formatter is inbuilt in
[7:06] the language that's the whole idea and not just the formatter but the style there is not a lot of customization
[7:15] available in the G fmt and that's the reason when you open a go program let's
[7:22] say we go back to we have around five open source repositories uh these are very famous ones figher focal board
[7:31] harness incubator answer etc etc right and on a high level does not matter
[7:38] which which code base or which part of the code base that you are opening if you take a look at it on a very high
[7:47] level let's say we are in this this codeb and when you take a look at it now we open another one does not matter
[7:55] which one the first thing you notice is pretty much all the programs in all the code bases and all the parts of code
[8:02] code bases pretty much look the same because of the standard formatting guidelines right the G fmt program
[8:11] formats your go code and since it does not have a lot of customization capability people writing go programs
[8:19] all over the world all their programs look similar and the advantage of this is developers don't have to exert a lot
[8:27] of mental overhead deciding or making sense of a program because admit it or not if you have been working in a
[8:36] particular code base which follows a particular standard let's say it has different standards for double codes single codes different standards for
[8:44] conventions like indentation etc etc and suddenly when you switch over to a different project and that follows a
[8:51] completely different set of styling guidelines now there is some amount of mental overhead that goes into it to
[8:59] make Mak sense of the program because humans perceive visual patterns everywhere so even when you're are
[9:06] reading normal text The Styling of the text the indentation the paragraphs the token semantics etc etc all of these
[9:14] things take some amount of toll to figure out and make sense of and this is a huge Advantage when you're writing go
[9:21] program does not matter which codebase you are in which company you are in which part of the codebase you are in
[9:28] everything will look similar because of the standard generic styling of the G fmt program right so if you want to take
[9:37] a look at it let's say we change the formatting right we just get and then
[9:45] when I run the formatting again everything goes back right so these kinds of things the formatting that a ID
[9:55] offers that a language ecosystem offers this is the styles are pred decided when it comes to the go ecosystem you don't
[10:04] have to come up with your own Styles okay that's all it mentions in the formatting section now moving on
[10:11] comments we have already explored uh different types of comments that go has one is Block Level comments that is used
[10:21] when you have a paragraph of content that you want to uh put inside a comment and then we have line level comments
[10:28] that is WR double slash and that line will be commented out we have already explored this in the previous go Basics video
[10:37] right in names that we already know the visibility of a variable of a type or any kind of identifier outside of a
[10:46] package depends on whether the first letter of that identifier is uppercase or not that's how go ecosystem works
[10:55] right and there are some styling guidelines when it comes to how to name things okay because in the whole world
[11:03] of programming right the hardest thing that you can come up with is how to name
[11:10] things and it sounds a little exaggerated but when you're writing huge programs when you're writing huge libraries at some point you will
[11:19] encounter this problem that your names are clashing or you are having a very hard time coming up coming up with new
[11:28] meaningful and short names right okay now the first thing to note here is your
[11:34] package names should be small case uh without any underscores or spaces or Etc
[11:42] this should be small case and as short as possible of course don't go
[11:48] abbreviating them like BS or yd etc etc but they should be meaningful and short
[11:55] and small case that's the guideline you should follow then the second thing is uh this is the important thing when
[12:03] you're naming things inside a package let's say you are naming some variable right or you are naming some type or you
[12:11] are naming some function etc etc always keep in mind how the consumer how the other part of the program that will be
[12:19] using your variables or types or functions Etc how they'll be using it this is how they use it the first part
[12:27] is the your package name then followed by a DOT the name of the variable or the name of the function or the name of the
[12:34] type right and the reason for mentioning this is when you're naming things inside your package don't uh try to pollute
[12:44] that with parts of your package names uh let's say we have a package
[12:51] called books we have package books and inside this we are deare declaring a
[12:57] variable type and it is of typee string now the point here is when you're naming
[13:04] things inside a package don't pollute the name of the identifier with the package information which means when
[13:12] you're naming a variable here don't name it as book type because the other
[13:19] package which will be using your books package will anyway import it like this right will anyway use it like this books
[13:28] Dot books. type and as you can see this is a little redundant right we already
[13:35] have a scope or a name Space by which we are referring the variables the identifiers the functions types whatever
[13:44] and polluting it with the package name just adds redundant information to the whole execution line so ideally this is
[13:54] how the call the X call should look like books do type and when we do this this
[14:01] does not lose any information when it comes to meaningfulness and it's not confusing and it also does not have any
[14:09] redundant information because this clearly states that we are trying to access the variable type from the
[14:16] package books so most likely it's a type of book right and this is how you should think about naming things when you are
[14:24] inside a package when you are naming identifiers inside a package then we have uh Getters and sets how you should
[14:32] name them so in other programming languages other ecosystems the object oriented or class- based ecosystems
[14:40] there we have the concept of gets and Setters which basically means you have a class and you you create an instance of
[14:47] the class which we call as an object and inside that we have Getters and Setters
[14:53] so that we can use them to get the value of a private variable and set the value of a private variable without exposing
[15:01] the variable itself to the other parts of the program that's why you use uh gets and Setters so the naming convention when it comes to get us and
[15:09] setus is if you have a variable called owner is small case is not accessible outside of the package then the getter
[15:17] of that identifier that variable should be the variable with the first letter as
[15:26] capital uh because we already have this capability that all the identifiers which have the first letter an uppercase
[15:34] first letter will be exposed outside of the package since we have that capability we can use that to construct or to name our
[15:43] Getters so this clearly states that uh this function basically fetches gets the value the current instance of the owner
[15:52] right in the same way you can name your Setter with the name of the identifier with a pre prefix of set okay
[16:00] and similarly when it comes to interface names uh the convention is you should suffix them with an ER and the reason
[16:10] for this is interfaces by their meaning they express a certain set of behaviors
[16:16] a certain set of actions that a particular type can perform right let's say we have an interface called
[16:25] formatter on a first look you can say that whatever type implements this interface has some kind of function
[16:34] called format right because this interface is a format whatever type that implements this interface uh of course
[16:42] in go you implement interfaces implicitly right through your behavior through your methods now whatever type
[16:50] that implements this interfaces has some kind of method called format etc etc same for close notifier on the first
[16:59] look you can tell that there is some kind of function called notify which implements this interface which is called close Notifier right is an ER
[17:08] prefix and because of this prefix on a first look you can tell that this is an
[17:15] interface so when you are importing interfaces and when you are using them in other places on a first look you can
[17:23] tell whether this is a struct or this is an interface judging by suffix if it has an ER prefix you don't
[17:32] have to explicitly click on that interface and go to the source where it is defined then find out that it is an
[17:39] interface on a first look if it is an it has an ER pre suffix then you can tell that this is an interface so it saves
[17:48] some amount of time when you're navigating code bases right now finally uh in go programs the convention when it
