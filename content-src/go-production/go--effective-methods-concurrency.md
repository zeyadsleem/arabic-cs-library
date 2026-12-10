---
title: "Initialization and init"
lang: en
chapter: go
slug: effective-methods-concurrency
video: pstmrHZeJd4
start: 2414
end: 2785
source: "https://www.youtube.com/watch?v=pstmrHZeJd4&t=2414s"
---

[40:18] this again which basically says each file in it is a file level function so
[40:24] each source file can Define its own init function to set up whatever state is required so before anything runs in that
[40:33] file the init function will be executed so if you want to do some kind of operation some kind of set operation
[40:40] some kind of initialization statement or state setting operation we can Define that inside an init function and that
[40:48] will be executed before anything else executed executes in that file and init function is called after all the variable declarations in the package
[40:56] have evaluated they're initialized it and all the imported packages are initialized so the way it works is we
[41:04] have going back you want to take a look let's say we open this file and assuming
[41:12] this file has an init function the way it will work is all the import statements will be evaluated first so
[41:21] this all these files will be evaluated in whatever hierarchal structure that go follows then all the variable
[41:28] Declaration of the top level will be evaluated then the init functions will be executed okay that's the timeline it
[41:36] follows when a particular file in a go program is getting evaluated same way methods we have
[41:44] already covered pointers versus values this we have already discussed when to use value when to use pointers the
[41:52] previous video interface and other types interfaces also we have pretty much covered how to convert interfaces that's also
[42:01] done interface conversions and type assertions this part also we have pretty
[42:08] much covered so nothing new in this here so we already know how the blank identifier works right uh if you have
[42:17] some kind of uh function called some kind of expression and you want to emit some value because uh if a value if a
[42:25] variable is not used in the program after getting initialized the go compiler will throw an error and your
[42:33] program will break it won't let you compile the program and that's the reason we can use this blank identifier
[42:39] this underscore to say that we don't need this variable so you can ignore it safely okay that's what black identifier
[42:47] is for here import for side effect sometimes let's say we want to import an
[42:55] package because that package has some kind of initialization operation let's say this package uh in its init
[43:02] operation does some kind of state setting which is useful in our program life cycle but we don't really need this
[43:12] in this file but we want the side effect of importing it so in this scenario we can also use the blank identifier after
[43:20] writing import so that the compiler does not complain does not throw an error that this package is imported but it is
[43:27] not used same way interface checks uh this interface uh check uh this also we
[43:35] have already covered embedding also we have already covered if we have two interfaces then we can construct a new
[43:42] interface by embedding them so all the behaviors of these two interfaces will be available in the parent interface
[43:50] okay same works for structs also we can embed other structs inside inside a struct and we can get access to all the
[43:58] fields and all the uh methods of that struct in the parent struct this is also nothing new in embedding here
[44:05] concurrency concurrency this principle that we had discussed in the earlier video share by communicating then we
[44:13] have go routines go routines we have already covered each program runs in the main go routine and all the go routines
[44:23] that are spun from the main go routine run concurrent with the main one okay and when the main
[44:30] G routin returns all the other G routines are abandoned okay and channels we have already discussed that channels are used channels are some kind of
[44:39] tunnels so that we can send data from one point and receive data at another point and the best part is we can do
[44:46] that across different different go routines Moving On Moving On Moving On channels of channels the error interface
[44:55] that we have already covered go provides uh this particular interface called the error interface and whenever we want to
[45:02] indicate that a function is failing so we should return return this error interface and from the parent from the
[45:10] caller we can check whether the value of this error is nil or not and depending on that we can move on with our happy
[45:16] path or whatever program execution flow that we are following panic panic also we have covered pretty much in extensive
[45:26] way recover also so I don't know that's pretty much all there is to it uh I think 90% of the stuff that are already
[45:34] there in the previous two videos the TF go and the go language specification so this document effective go does not
[45:43] really add too much when it comes to adding new Concepts because I have personally already read this document a
[45:51] lot of times in the previous two videos the tour of go and the language specification I already included this material in an indirect way so there is
[46:01] nothing new here to discuss uh which we have not discuss already but I definitely recommend going through this
[46:08] document once uh reading it end to end so that you can consolidate your understanding from the previous two
[46:15] videos and this video which is just an outline of what all there is in the effective go Section and yeah move on to
[46:24] the next
