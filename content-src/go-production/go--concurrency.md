---
title: "concurrency"
lang: en
chapter: go
slug: concurrency
video: tgGNwG_UxFo
start: 17637
end: 21290
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=17637s"
---

[293:59] concurrency one of the strong points one of the strong selling points of the language go and there is a lot to say
[294:08] and there is a lot to understand in this topic and as I said in the initial part of this video this is one of those topics
[294:16] in the language where if you're a beginner you should not try to understand everything if you do that
[294:24] that will only intimidate you of course if you get all the concepts and if you're comfortable with all the concepts
[294:30] that go has to offer in this topic then that's fine then that's great but if you don't get it then that's also fine if
[294:39] you get some some of it then that's fine if you don't get any of it then that's also fine we'll explore more and more
[294:46] resources uh later on in this series and eventually you'll get it eventually you'll get the hang of all the
[294:53] constructs that go has to offer in this area okay with that let's jump into this
[295:00] example of go routines now What's Happening Here we have a function called say and it is taking one string it is
[295:09] taking one one string and it has a for Loop inside the loop it is looping five times from starting from 0
[295:18] to 4 and in each iteration it is blocking the execution time do sleep
[295:25] blocks the execution and it is blocking for 100 milliseconds we have a constant called time node millisecond for each
[295:33] millisecond and we are blocking for 100 milliseconds in each iteration and after blocking for 100 milliseconds we are
[295:40] printing that string whatever string that has been passed to this function now it happens five times for each
[295:47] function call it happens five times Okay now what's happening in the main function in the first line we have this
[295:56] function we are calling this function but before that we are adding this prefix called go and then in the next
[296:03] line we are calling this function normally now what does this go do this syntax go and then calling a function
[296:12] this actually spawns a new go routine which runs concurrently which runs concurrently with the main go routine
[296:21] now there are some Concepts to understand here in every go program execution whenever we are running a main
[296:29] function a new go routine is created is called the main it's called the main go
[296:35] routin and everything that gets executed sequentially that happens in the main
[296:42] goutin so this part the say hello the normal function call and all the examples that we've been seeing so far
[296:51] all of them have been executing in the main go routin now go provides us this construct called go routines then what
[296:58] is a go routine go routine is basically similar to a thread that are offered by other programming languages but it is
[297:07] very different from a thread to wrap your head around the concept you can think of it as a thread but go routine
[297:13] is something that is managed by the go scheduler it is managed by the go sched it is not managed by the operating
[297:21] system now that's one thing that is a difference between a go routine and a concrete operating system threat that is
[297:30] offered by other languages number one they are not managed by the operating system they are managed by the go scheduler the go run time go has a
[297:39] dedicated component uh which is called a scheduler and that manages all the scheduling and Running of goroutines The
[297:47] Blocking of G routines and everything number one difference is goutin is managed by the scheder second one of the
[297:54] advantages of using go and using concurrency Primitives and go is go routines are very lightweight very
[298:04] lightweight and what do we mean by lightweight typically uh when we spawn heads in other programming languages
[298:11] which are operating system threads threads are pretty heavy a typical thread depending on the implementation depending on the language they might
[298:19] range from a 2 56 KB to 1 MB of memory in stack memory in stack now each thread
[298:28] takes up this amount of memory now on a high level this might not seem a lot but
[298:35] when you spawn a lot of threads then it can cause your system to run out of memory and it can cause memory leaks and
[298:42] a lot of problems if you are not managing your concurrency workflows efficiently now go routines which are
[298:51] provided by the go runtime they are advantagous in this scenario because
[298:58] they are very lightweight a typical go routine has a size between 2 KB to 4 KB
[299:06] is starting size and they are dynamically resized which means they are not fixed depending on the requirements
[299:14] of the gtin depending on the memory requirements the allocation requirements of the G routines they can resize
[299:21] themselves up to whatever size they need from hundreds of MBS to GBS depending on the system requirements until the system
[299:29] runs out of memory now that is the second Advantage go routines are very lightweight and go routines are managed
[299:37] by the go scheduler instead of the operating system those are two points now that's about G routines but why do
[299:45] we need G routines in the first place go routines are the Go's way of providing concurrency features concurrency
[299:53] features now what do we mean by concurrency now a lot of languages provide concurrency in their own way
[300:00] JavaScript provides concurrency using the construct of event Loop and different different languages have
[300:07] different different implementation of the concept concurrency so what do we mean by concurrency in the first place concurrency is basically managing
[300:16] execution of different tasks efficiently so that it does not block the system
[300:23] flow now that is a very abstract definition of concurrency now whenever we talk about concurrency a different
[300:31] topic also comes into discussion which is called parallelism there are a lot of resources there is a lot of debate uh
[300:38] surrounding the difference between concurrence and parallelism and you can explore that to understand the concepts
[300:46] that surround them but on a very high level parallelism is a hardware feature
[300:52] we can imagine and concurrency is a software feature it is something that is provided by your language your software
[301:02] your system isn't operating system whatever and parallelism mostly depends
[301:09] on your Hardware depends on your CPU course how many CPU course do you have
[301:16] because concurrency is executing tasks in the most efficient order to have the
[301:23] minimum amount of latency to not waste resources of CPU to not not waste
[301:31] resources of memory okay concurrency does not mean that two tasks are being
[301:38] executed parall okay concurrency basically means if you have let's say four tasks all spawn at the same time
[301:47] then depending on your systems implementation and depending on your language handling capabilities those
[301:55] four tasks might get executed in any order the order is not specified when we are talking about concurrency now these
[302:04] four tasks can be executed in any order the first the second the fourth then the
[302:11] second then third at a time at a time one task might be executing and if you your system uh supports parallelism then
[302:19] at a time two tasks or three tasks might be executing but that is completely different from concurrency concurrency is basically executing your task in a
[302:29] most efficient order the order is not specified it depends on your implementation it depends on the programming language but parallelism is
[302:37] truly executing tasks in in parallel like both tasks are getting executed in
[302:44] parallel in your CPU course okay that's basically a high level introduction of concurrency versus parallelism and now
[302:52] as I said there are a lot of resources that you should explore a lot of resources in YouTube for example very good Talks by Rob Pike
[303:00] one of the co-founders of the go programming language and a lot of other resources that you should definitely explore I don't have the capability and
[303:09] and definitely don't have the time to get too deep into the concurrency uh philosophies and the parallelism versus
[303:18] concurrency debate so this definition should be enough now circling back to where we started from go routines are
[303:27] Go's way of providing concurrency features to the users of the language
[303:34] now go routine is the primary component which provides the capability of concurrency and the thing to remember is
[303:43] every go program execution starts with the main go routin and other goroutines
[303:49] are spawned from the main goutin and the moment the moment the main goutin uh Returns the moment the main function
[303:58] returns all the gtins are abandoned and they will be collected by the garbage collector and
[304:05] all but you won't see the execution the results whatever you are expecting from from them because the as long as the main goutin is running all the other
[304:14] goroutines are executing in concurrently with the main goutin so you can imagine it as this is the main goutin and this
[304:24] is the execution flow of Main and during the execution we can spawn different different goutin from Main for example
[304:33] we Spawn Two goroutines here from main okay and those goroutines can spawn more
[304:40] coroutines during their life cycle and it can go on and on but at the end at
[304:47] the end the main go routine has to wait has to wait for all these go routines to
[304:54] finish otherwise you won't see the results you won't see whatever results that you are expecting from this
[305:01] executions even though these goroutines are running concurrently with the main goutin they cannot run independently
[305:09] outside of the main G they depend on the main gtin to wait for them that's something to remember now with that
[305:17] Basics now we can jump into the example of what's Happening Here we have a function and we have the syntax called
[305:24] go and whenever we call a function with this syntax go language spawns a new go routine which executes concurrently with
[305:33] the main go routin now when we run this example this is what we see now the thing other thing to remember is once
[305:40] you spawn a goutin there is no guarantee there is no way to know for sure that if
[305:48] this goutin started executing immediately or if the next instruction whatever the instruction in the main
[305:55] goutin executed at that point of time you cannot say the moment you spawn a goutin there is no way to know for sure
[306:02] that which statement executed first now we can just imagine we can just imagine to distinguish between the goes to in
[306:11] the go routine that Spawn from the main one we are saying we are printing w we are printing W five times with a
[306:19] blocking time of 100 milliseconds between each iteration and in the main go we are printing hello 5 times with a
[306:26] blocking time of 100 milliseconds with each iteration now if you look at the results this is what we find first we
[306:33] see World which means the moment we spawn this goutin it's started executing immediately after the 100 millisecond
[306:40] blocker then we see world then we see Hello then we see world then we see Hello then we see world then we see hello hello so if you look at it there
[306:49] is no specific order as I mentioned concurrency means the order is not specified it depends on your
[306:56] implementation and it depends on your language now go promotes this philosophy CSP communicating sequential
[307:04] processes which basically states that uh which is very different from how other programming languages approach
[307:12] concurrency which is basically by sharing State now go promotes a different philosophy which states that
[307:20] don't communicate by sharing memory share memory using communication which is a very abstract way of saying uh
[307:28] instead of using shared memory or shared state to implement concurrency you should depend on communication between
[307:37] different threads or in this case Comm communication between different go routines to implement concurrency do not
[307:44] share memory because sharing memory uh for historical reasons for historical from historical evidences we have
[307:52] experienced that sharing memory or sharing State gives birth to a lot of problems if you are not someone who is
[308:00] expert at implementing concurrency Primitives uh problems like starvation problems like deadlock and all these
[308:08] problems can be avoided using communication as the means of concurrency implementation now all of
[308:16] those problems do not just go away but the the philosophy the the mindset of
[308:24] sharing State using communication can prevent a lot of those bugs it does not prevent all of them but the way they are
[308:33] structured the way they are implemented the way they promote people to use it they can avoid a lot of those bugs there
[308:42] is a very small room for making classical or historical mistakes when it comes to concurrency that's why go has
[308:52] this primitive go has this construct called channels and channels are in one line channels are data types they are
[309:02] data types which allow two G routines to communicate with each other which allow two G routines to send data to each
[309:11] other that's a very revolutionary idea and you can do your own research to study all the materials surrounding it
[309:19] but that's the philosophy behind it instead of sharing State instead of uh implementing Mutual exclusion go also
[309:28] has construct for classical implementation of concurrency for like Concepts like Mutual exclusion and
[309:35] mutexes and SEMA force and all but go promotes heavily the idea of channels
[309:42] and the idea of channels are in most of your concurrency based implementation try to see if you can solve the problem
[309:50] using channels which basically means try to see if you can solve the problem using communication between two go routines instead of using Primitives
[309:58] like semop for and mute access try using communication as your first approach to solving concurrency based problems
[310:07] that's why we have channels which are basically data types so that two gtins can communicate between each other now
[310:14] that's what's happening in this example let's explore this we have a function called sum which takes a slice of
[310:22] integers called s in the second parameter we have a variable called C which is of type Channel and it is a
[310:30] channel of integer which means a channel is basically one hierarchy above other
[310:37] data types so a channel can be thought of as a container Channel itself is not a data type channel can be
[310:46] thought of as a container data type and you have to specify what kind of data goes inside the channel so if we think
[310:54] about channels if you think of channels as these tunnels we have one goutin and
[311:01] we have other goutin and we want to send data okay we want to send data data might be this side this side and this
[311:10] data we have to specify what kind of data goes in these channels so it can be integer it can be string it can be any
[311:18] kind of go data type so a channel has to specify what kind of data goes inside the tunnel what kind of data go routines
[311:26] will send each other that's what we have this integer this basically says this is a channel which will have integers
[311:35] inside it which basically go routines will send integers using this channel using this uh tunnel now inside this
[311:42] function we are declaring a variable called sum and then we are ranging over this provided slice this slice of integers and we are basically
[311:51] calculating the sum and storing it here then after we are done we are sending we are sending the result into this channel
[312:00] as I said channels can be thought of as a tunnel where we will send data two cor routines will send data to each other
[312:08] using a channel that's why after we have this result we are sending our data through this Channel or this tunnel you
[312:16] can imagine channels as tunnels you're sending the result into this channel now another thing to focus here is this
[312:24] signal this part we use this construct a basically a this angular bracket and
[312:33] hyphen to send data to a channel this is the syntax that you have to remember now moving on then we have the main function which is
[312:41] the entry point of our program in our main function we have a slice of integers positive and negative then we are declaring a channel now as I said
[312:50] channel is one of the reference types we have five reference types we have slices we have Maps functions channels and
[312:59] pointers and channels are one of the data types which are of reference types and as we know reference types can be
[313:08] declared with a make syntax so we declare a new Channel with make and we say it is a channel of integers then
[313:16] what we do we Spawn Two go routines as we saw in the previous example we can spawn new G routines from the main G
[313:23] routin using the syntax called go and the function call what we doing we are taking since it is a slice of six
[313:33] integers we are taking the first part of the slice starting from the start to the
[313:40] first half the we are sending this 7 to8 in the first function call so we are
[313:47] trying to find the sum of the first half and in the second function call we are trying to find the sum of the second
[313:54] half we are spawning these two goroutines now now this is the important part we Spawn Two goroutines and we pass
[314:03] this channel we pass this tunnel we pass this data type using which those G routines can send data to our main
[314:11] goutin as I said as I said that main main itself is a goutin and all the G
[314:18] routines are spawned from Main and since we know that channels are a means of communication between two gtins what we
[314:25] can do we can spawn different different G routines from Main and we can use channels to send data to send signals to
[314:35] our main goutin our main execution and that's what we are doing here we created a channel which is of type
[314:43] integers which basically means we can only send integers to this Channel and we Spawn Two G routines which called two
[314:50] functions which are running concurrently with the main function now in this line what we are doing we are declaring two
[314:57] variables X and Y which is a short form declaration and we are receiving data we are again using this syntax we are
[315:06] receiving data from this channel which is the variable C which we passed to these two function calls with the go
[315:14] routines we are receiving from this channel using these two variables twice basically we are saying we want to receive two values we want to receive
[315:22] two values from this Channel and then we are printing it we are printing X we are printing Y and we then we are printing
[315:29] sum and if you run this we are getting the sum of the first half and then we
[315:36] are getting the sum of the second half and and then we are getting the result of x + y basically the sum of all the
[315:43] elements now what are we trying to do here first thing we are trying to divide our work we are trying to divide our
[315:51] work between two goroutines if we just call the sum function without warning a new goutin we
[315:59] just call the sum function in the main goutin if we did that then it will just go through all the elements and give us
[316:06] the sum now since we know using concurrency we can divide our work as
[316:13] long as the order is not specified that's the important thing to remember as long as the order is not specified we
[316:21] can divide our work using concurrency and we have go routines to implement concurrency that's the reason we Spawn
[316:27] Two goroutines and we divided our work we called the First gortin with half of the elements and the second gtin with
[316:35] half of the elements then this is the important part we waited as I mentioned
[316:42] earlier if the main goutin does not wait for all the goroutines that were spawned from the main goutin then the execution
[316:51] will stop then we will never find the result so channels receiving from a channel is a blocking execution you
[316:59] should remember this receiving from a channel is a blocking execution and since we tried to receive here since we
[317:06] tried to receive here twice then we got the value of the first gortin which tried to send some value into this
[317:14] Channel and then we got the value of the second goutin which tried to send some value into this Channel and we received twice from this same channel and that's
[317:23] the reason the main G routin did not end the main goutin waited for these two go routines to end because of these
[317:31] channels now everything comes together we have go routines we have go routines
[317:37] to spawn to divide our work to have the capability of concurrency and we have
[317:45] channels we have channels to synchronize or to orchestrate or to communicate between these go routines whatever you
[317:52] can imagine there are a lot of use cases of channels there are a lot of implementation lot of starting from basic to very complex implementation and
[318:01] this is a very simple example of using channels to orchestrate different G routines because of the property that in the main goutin as long as you're
[318:09] receiving from a channel it will block now we have two types of channels we have two types of channels one is called
[318:17] a unbuffered channel and the second one is buffered Channel and the high level
[318:25] difference between these two are a buffered Channel acts like a q we have a Q here and if we have a buffer Channel
[318:34] and we have a go routine so the go routine can sequentially the go r can push values into this buffer or a q
[318:44] let's say this size of this buffer is four so this go routine can keep pushing
[318:51] into this Q until the size is filled so it can push one it can push two it can push three and it can push four and
[319:00] until the buffer is pull until the buffer is full this go routin whatever G routin it is it can keep pushing into
[319:08] this this Channel and it won't block it won't have to block the execution and on the other side if there
[319:16] is another go routine which is receiving from this end which is receiving from the same channel then the whole workflow
[319:24] will go in a very nice way because the producer we can think of this go routine as a producer and this one as a consumer
[319:33] the producer can produce at its own pace it won't have to wait for the consumer to take out the data it can keep pushing
[319:41] and the consumer can consume it its own rate so there there are no blockers here until the buffer is full but in a
[319:49] unbuffered channel we don't have a que we just have a tunnel is we just have a
[319:56] tunnel there is one goutin is the producer and there is another goutin is the consumer and this interaction will
[320:06] block let's say this gortin has has a value to send which is called one this is the value it wants to send so until
[320:14] this receiving goutin takes this value until both of these are in sync until this tunnel is uh synchronizing this
[320:23] interaction will block so on a high level as you can see buffer channel has a little
[320:30] flexibility and whenever we have a producer and consumer based scenario when the pace of producing the pace of
[320:40] sending is different to the pace of receiving or the pace of consuming then we can go with a buffer Channel or if we
[320:49] know the maximum size of this channel if we previously know what is the maximum
[320:56] size of this channel going to be how many values that we will be needing in future in those cases we can go with the
[321:03] buffer Channel and since we have the construct of make which provides some kind of capacity during initialization
[321:10] as we saw with slices as we saw with maps in the same way in the same way using make we can assign a predefined
[321:19] capacity to a channel and that channel will be a buffer Channel it will have a Q it will have some kind of storage
[321:26] mechanism so that the interaction does not block that does not mean that we should always use buffer channels sometimes we also need
[321:34] unbuffered channels which causes the interaction to block and because the interaction is blocked unbuffered
[321:41] channels are mostly used for synchronizing when the property of synchronization between two go routines
[321:49] are of atmost importance or if we need the property of synchronization if we need the property of blocking then
[321:58] that's the scenario we go with unbuffered channels we don't want any Q we don't want want any buckets we don't want any storage mechanisms we just want
[322:07] to synchronize to routines on a high level those are two different use cases of unbuffered channels and buffered channels and in this example what's
[322:16] happening we are creating a channel uh which which has a capacity of two and we are using the make function to create
[322:25] this Channel and this two is basically the size of our Q it can maximum push two elements and until the buffer is
[322:33] full until it has two elements the we can keep pushing to it and that's what we are doing here we are pushing the first value we are pushing the second
[322:41] value into this Channel and in the print statement we are waiting for this value okay and if you try to run this example we get one to as expected nothing
[322:50] special we just explore this example to look at the two different types of channels one is unbuffered channel the
[322:57] second is buffered Channel now in this example we have couple of new Concepts we can see there is one we are using
[323:06] close the second one we have a range instead of ranging over a uh string instead of ranging over a slice we are
[323:14] ranging over Channel now what's happening here so we have some notion about go routines and channels and the
[323:21] main go routine blocking and all couple of properties to keep in mind while we explore this example is first one main
[323:28] go routine has to wait until all the go routines are finished executing until
[323:36] all the values are receiv received from the channel basically main goutin has to wait otherwise the goroutines that has
[323:45] been spawned from the main gtin they will never finish executing that's the first thing second we already know that
[323:53] channels are used to communicate between two G routines they are a some kind of tunnels to communicate between two G
[324:01] routines now in some scenarios you might ask the question if two G routines are communicating one is sending one is is
[324:08] receiving or other one is receiving other one is sending in those scenarios how will the other goutin know that the
[324:15] sending has been finished or when will it stop receiving when when to stop
[324:22] waiting for values in this channel that's the reason we have this function called close and this function is a
[324:30] predefined function provided by the Goan time which is used to send a broadcast
[324:39] signal a broadcast signal to inform the parent go routine that the sending has
[324:47] been finished we don't have any more values to send in this channel so that you can stop receiving you can stop
[324:55] blocking the execution those are the two concepts that we will focus in this example now What's Happening Here we
[325:02] have a function which calculates the Fibonacci series and it takes one integer and it calculates the Fibonacci
[325:09] series up to that integer we already know what is the Fibonacci series we basically have this series 0 1 and you
[325:17] add these two numbers we have one and you add these two numbers you have two you add these two three then five then 8
[325:24] and 13 this is basically Fibonacci series it's a mathematics concept and that's all you need to know what is a
[325:32] FCI series what's happening here this function basically calculates the FCI series it declares two variables X and Y they start with 0 and one and it Loops
[325:40] until the number n whatever you provided how much to extend the series that is basically the number n it Loops until
[325:50] that number and in each iteration it sends the current value basically first it will send zero then one then one then
[325:58] 2 then 3 then 5 then 8 then 13 they'll send all these numbers in the Fibonacci series one by one into this Channel
[326:07] That's what it's doing overall but in the end it is calling close so let's say
[326:14] we have provided the number four in N what will happen in the first iteration
[326:21] the I will be zero and it will send the value of I to this channel so we have this Channel and this channel has the
[326:30] capacity of 10 it has a capacity of 10 so it can maximum hold 10 values at a time at a time as long as there is a
[326:38] receiver taking values out of liit it can hold any amount of value but at a time maximum amount of value without any
[326:46] receiver taking out values from it it can hold 10 values the capacity is 10 now first this in the first iteration it
[326:54] sends zero it has zero then in the second iteration I has one then it sends
[327:02] one then in the next iteration one then two etc etc this is how it works in the
[327:10] end since our value of n is four and maximum it will run 0 1 2 3 four times
[327:20] it will run four times after it is done after this for Loop ends it calls close now the reason we need this close is
[327:27] because after this Loop ends we want to inform the channel we want to inform the main go routine or whatever the parent
[327:36] go routine is that we are done we are not sending any more values and that's the reason we need this close and
[327:44] when we close this channel it sends a signal to the main gtin and we'll see how that signal works it sends a signal
[327:53] to the main gtin that you now can stop receiving you can now stop blocking now what happened here it finished the loop
[328:01] and in the end it called close Okay that's done now coming back to this line here what's happening we are ranging
[328:07] over over a channel now in go you can range over a channel which does a couple of things in the background what it does
[328:16] when you range over a channel it serially sequentially receives it takes out values from those Channel as the
[328:24] other goutin is sending the values from the other side it it takes out values in that order from that channel until until
[328:33] a close is called on that channel now those two properties work very nicely the Range Loop on a channel basically
[328:41] does two things it takes out values from a channel sequentially so that so that you don't have to manually take out one
[328:49] and one one one value you basically do not have to run a for Loop yourself if we did not have this construct called ranging over channels what you would
[328:58] have to do you have to do a for Loop and you have to keep the maximum range of that followup as 10 and you'll do a
[329:07] traditional followup and you will receive from that channel 10 times yourself now because of this construct called range now we don't have that
[329:16] boiler plate code anymore this basically ranges over this channel it takes values serially from that channel as the other
[329:24] goutin is sending values from the other side and when the other goutin calls close it stops receiving okay it stops
[329:33] receiving range also does this the moment close is called on the channel it stops receiving and we'll exit out of
[329:42] this main function and what happens if we run this uh we can see the Fibonacci series up to 10 integers as expected 0 1
[329:50] 1 1 2 3 5 8 13 21 34 okay those are two new Concepts we can use close to inform
[329:58] all the go routines that are receiving values from this channel that we have stopped sending values now you can stop
[330:06] receiving one thing and we can use range to sequentially serially take out values receive values from a channel okay those
[330:15] are the two things in this example now because of our needs of synchronizing different different go routines using
[330:23] channels go also provides us another nice construct which are called select statements or selecting on channels how
[330:31] does it work here we have a function called Fibonacci again and it is taking two channels one channel called C and
[330:40] another called quit and both are channels of type integers we can only uh send integers in this channel now
[330:49] initially it is declaring two variables X and Y and it is doing all the X and Y
[330:56] and then it is doing an infinite Loop it is starting an infinite loop as I said if as you have discussed before if
[331:04] inside a for Loop we do not have a condition then it is by default F an infinite Loop now there is nothing to worry here as I said initially uh during
[331:12] the start of the video when I when we were discussing fall Loop there are uses of infinite Loops in go especially in
[331:19] the concurrency section and this is the first time we see it we have infinite Loop here and what's happening inside the infinite Loop which this infinite
[331:27] Loop basically means this will not stop executing until there is an explicit return or an explicit break and we have
[331:36] a return in this now inside this follow Loop we have a select statement now
[331:43] typically we use select uh to do different different uh case checks and run executions depending on those case
[331:51] checks in this area in this application what we are doing we are doing a select statement without any expression
[331:59] initially there are no expression initially there are two cases first case we are sending the value of x into this
[332:07] channel called C this is the first case this is an expression as we already know in select cases in go we can do
[332:15] Expressions it does not have to be constants like strings and integer we can call expressions and in this expression we are sending the value of x
[332:23] into C and inside that what this basically means if this is successful if this is successful if we can send it
[332:30] then this gets executed we assign y to X then we assign x + y to Y we also have another case you'll see how these cases
[332:39] work together we have another case where we are seeing if any value from quit comes we have a quit Channel and if we
[332:49] receive any value it does not matter in what value it is as long as it's an integer as long as we receive any value
[332:56] any integer in this channel quit Channel we'll print quit and we'll return we'll break this Loop that's what's happening
[333:03] in this function now coming back to the main function we are initializing ing one channel for C another channel for
[333:11] quit both are of channels of integers then we are spawning a go routine and there is another concept here of
[333:20] anonymous functions in go since we know that functions are first class citizens you also can use anonymous function
[333:28] calls so you can just write go instead of creating a function somewhere else naming it and then calling it here uh
[333:36] you can literally Define the function and call it at the same time and it's called an anonymous functions and what
[333:43] this function does we are spawning a new gortin and we are calling this function in that go routin what this function does it Loops from 0 to 10 so starting
[333:52] from 0 up to 9 Loops from 0 to 9 and with each iteration it receives from the
[334:01] channel C it receives from the channel C in each iteration basically it receives 10 times from the channel C then after
[334:09] the loop is finished after we are done from 0 to 9 it sends one value the value
[334:17] of zero into the quit Channel as as we said quit can take any integer so we are sending the value zero into the quit
[334:25] Channel that's what's happening in this go routine then in the main go routin we are calling Fibonacci now these two
[334:32] functions Fibonacci Bonacci in the main go routin we have have the main go routin here it's how
[334:40] execution is working from the main go routin we are spawning another routine which is basically doing this for Loop
[334:49] thing this is happening here in another G routin and these two are executed concurrently because of how go routines
[334:57] work in go now in order to communicate between these go routines what we have we have channels that we have already
[335:05] discussed before and how channels were working here we have to two goutin and what's happening in this goutin we have
[335:13] two goutin one main and one that is Spawn from Main in the main goutin that is being executed which is
[335:21] basically here this function called what's Happening we are sending the value of x with each iteration we are
[335:29] sending the value of x to this channel to the channel C now the way select
[335:37] works with channels is it uh it checks different different case statements at the same time of course concurrently but
[335:45] you can imagine they are happening at the same time now because both of these checks are being run
[335:53] concurrently what happens is as long as we can send values to C as long as we
[336:00] can send the value X to C and because C is an unbuffered Channel because C is an
[336:07] unbuffered Channel and in the spawn go routine we are receiving 10 times in spawn go routine we are receiving 10
[336:15] times and since C is an unbuffered channel here until we reach until we
[336:21] reach the value of 10 x can be sent to c x can be sent to C but the moment this fall Loop ends this go routine sends a
[336:30] value to quit Channel and what happens the moment it receives a value in this channel the moment this case gets
[336:38] executed it keeps checking both the cases at the same time that's happening but it is not coming inside it is only
[336:45] coming inside because we can send value of x to C with each iteration of I here so both of these are being run
[336:52] concurrently it's a little hard to imagine it and that's fine just try to follow me and it's fine if it does not
[336:59] make any sense it's just an example to show the use of Select and how select works with channels you don't have have
[337:07] to exactly understand how everything is working just have to understand the concept that we have a select block and we can orchestrate channels using
[337:16] selects now we are just going through Concepts you don't have to master concurrency at this phase okay now both
[337:23] of these are being run at the same time and the moment this block is true the moment this block satisfies the moment
[337:32] we receive some value in this channel because we are trying to receive from this channel using this syntax the moment it happens we come inside we
[337:41] print quit and we return We this Loop breaks and the moment this Loop breaks we get out of the main go routin as I
[337:50] said the moment you get out of the main go routin all the go routin stop executing okay now what happens if you
[337:57] print this let's print this and as you can see uh with each iteration we are receiving the value of x into this and
[338:06] we are printing it 0 1 1 2 3 5 8 13 21 34 and in the end the moment we send the
[338:13] value zero into quit it reached here this statement became true and it it came inside it printed quit and it
[338:22] return and this Loop broke and the moment this Loop broke we came here and we exited out of Main goutin and that's
[338:30] the end of our program execution now this example was just to demonstrate the use of Select case and and the use of
[338:38] the infinite for Loop and how they work in the concurrency space now for us to understand how select Works in a much
[338:47] deeper way in a little deeper way we have another example What's Happening Here is we have one variable called tick
[338:54] and it is using the standard Library package time and time has different different functions for different different things tick basically provides
[339:03] us a channel so these two variables are Channel types they are provided To Us by this function tick and this function
[339:10] after now what's happening here is what we're saying every 100 milliseconds every 100 milliseconds this tick
[339:18] function because we initialize this variable using this tick function every 100 milliseconds this channel will get
[339:25] triggered will receive a value in this channel every 100 milliseconds so it is kind of an interval running uh every 100
[339:34] milliseconds will receive a value in this channel any value does not matter it's just an interval counting now we
[339:41] have a second variable called boom and this channel what we are saying after 500 milliseconds send a value to us
[339:50] using this channel this sends a value every 100 milliseconds this sends one value once after 500 milliseconds now
[339:59] what's happening we have the same infinite for Loop and select case construct here we are blocking here with this for Loop so this main go routin
[340:08] will not exit this main go routin will not end unless we break out of this infinite follow Lo that's the use of it
[340:16] and what's happening inside this interval what's happening inside this infinite for Loop we are doing the
[340:22] select case inside select we have three cases one case if we receive a value in
[340:29] the tick channel will come inside and will print this if we receive a value in the boom Channel we come inside print
[340:37] this and we'll exit we call return the moment we call return We exit out of this for Loop and we exit out of this
[340:44] Main gotin and the program ends so this is our ending statement the moment we receive a value in this boom Channel we
[340:53] will exit out of this for Loop and we will exit out of this main go routin but there is another case here which is the
[341:00] default case and this is provided by select if this is false and this is
[341:07] Falls we will reach here so this is an iteration we are inside a loop so we are
[341:14] going through infinite iteration we are repeating the cycle in one iteration it checks this then it again starts it
[341:23] checks this again starts and it checks this that's how it works so in every iteration if this is false this is false
[341:31] then it executes this again in the second iteration if this is false this is false it executes this in this third
[341:38] iteration if this is true then it executes this and continues to the next iteration that's how this this infinite
[341:45] for Loop and the select case works now in the default case what happens we print this and we sleep for 50
[341:52] millisecond we block the execution for 50 milliseconds okay now when we executed it this is what we got since we
[342:01] said we send as a value every 100 milliseconds in the first iteration 100 milliseconds is not done yet that's why
[342:09] this is false and this is of course saying send us a one value after 500 milliseconds so this is also false that's why we reach the default case
[342:17] where we print this dot that's why in the first iteration we see this Dot and we sleep for 50
[342:24] milliseconds now we sleep for 50 milliseconds now when we reach here second time at this point we in the
[342:33] first iteration we run the default case and only 50 millisecs is done now in the second iteration what happens we again
[342:41] come here we check if we receive a value from tick it is only 50 milliseconds we only receive a value every 100
[342:48] milliseconds that's why this is false this is obviously false because it's only been 50 milliseconds we will only receive a value after 500
[342:57] milliseconds okay now this is also false we again reach the default case and we again print a DOT then we again sleep
[343:05] for 50 milliseconds now it is 100 milliseconds in the third iteration when we come here in the third iteration we
[343:12] the 100 milliseconds is over now now we should get a value in the tick Channel That's why in this iteration in the
[343:20] third iteration this is true that's why third time we printed tick we came inside this we printed tick okay and
[343:29] this is how it works in the fourth iteration again we'll receive another value after 100 milliseconds and it has only been
[343:38] so in the fourth iteration we still have 100 milliseconds more to wait until we'll receive a value in the tick Channel and the boom channel is
[343:46] obviously due for another 400 milliseconds okay so that's why we reach default here and we print a DOT here
[343:54] then we sleep for 50 milliseconds then we in this next iteration of course it's only been 1 50 milliseconds so we again
[344:01] reached the default case and we print this Dot and we wait for another milliseconds in the in the sixth
[344:10] iteration again it's now 200 milliseconds over so we reached the second cycle of this tick Channel now
[344:18] we'll receive a channel in this tick Channel because it's been 200 milliseconds is the next iteration of getting a value from tick that's why we
[344:26] printed tick again and we continued the loop in the next iteration again it will D default and so on so on so on so on so
[344:33] on until until in the 15th iteration in the 15th iteration we reach here this is
[344:41] false this there is uh it's not been 100 milliseconds before uh after the previous iteration and we reach here now
[344:51] it's been 5 milliseconds and this sends as a value this case becomes true the
[344:58] moment this case becomes true we come inside we print this boom and we call return and because we call return
[345:07] because we call return we break out of this infinite Loop and the moment we break out this infinite Loop we reach here and this is the end of the main
[345:15] function and the moment we end the main function our program stops executing that's why this is the result we see now
[345:23] here we have a struct inside the struct we have a field called V which is of type map and in this the key is string
[345:31] and the value is integer and this struct has two methods one is increment and one is value increment basically mutates the value of the map and we are using
[345:40] pointer receiver so that whatever mutation that we are doing here it shows up in the original instance and this Value method Returns the value of that
[345:48] key okay that's the this part in the main function what we are doing we are initializing this struct with make
[345:56] function uh for initializing the map and we are starting a loop and this Loop will run for thousand times this will
[346:03] run for thousand times and in each iteration it spawns a new go routine it spawns a new goutin which calls the increment method for this key and this
[346:12] thing happens for thousand times so ideally a th000 g routines are spawned from the main goutin and each goutin
[346:19] increments the value of this map for this key in the end we are calling time the sleep because as we already know if
[346:27] the main function exits the we will never see the results of the spawn go routines that's the reason we are simulating we are simulating the
[346:35] blocking of the main function ideally we should use a Channel or a weight group we have not explored weight groups yet but we'll explore them later we should
[346:44] ideally use a Channel or a weight group to block the main function but for the sake of this example we are using time not sleep block the execution of the
[346:53] main go routine so that we can see the results of all these th000 go routines and in the end we are fetching the value
[347:00] of this key on this map now ideally what should happen a th000 go routin are respond and all of them are
[347:09] incrementing the value of this key so ideally it should start from zero and by the end it should have the value th000
[347:16] because we spawn thand gortin and each gortin incremented the value by one ideally we should have th000 but what
[347:24] happens if we run this when we run this we get this error and when we go to the top it says concurrent map wres and what
[347:33] that means is we spawn th000 G routines and all the gtin are trying to access they are trying to write a value to this
[347:41] map in an unspecified order and because of that go was able to detect that there is a problem in this program when you
[347:49] are working in the space of concurrency you have to constantly think about orchestrating
[347:56] State between your go routines so this is a classic example of that you have different go routines in this case thousand go routines and all of them are
[348:05] trying to mutate a value in an unspecified order and to prevent this
[348:12] case to prevent this exact scenario we have a construct which are called mutex
[348:19] mutex basically it's a concept uh from operating system if you studed mutex
[348:26] what they do they are basically Gatekeepers they keep the gate they have an entry point and an exit point and
[348:33] whatever happens in this area which is called called Mutual exclusion Mutual exclusion area whatever happens this is
[348:41] safe from concurrent AIS so that only one goutin at a time can access this area it does not matter how many G
[348:49] routines you have in this case we have th G routines even if you have million goroutines at a time at a time only one
[348:56] goutin can access this area okay and the moment it unlocks at this point it locks
[349:03] and this point it unlocks after it unlocks another another G routin can acquire this lock and it can do
[349:10] something and it can then unlock and with this flow now we are safe from multiple goroutines all of them trying
[349:19] to concurrently mutate the value muted the value of a map now what happens how can we fix this for this exact use case
[349:28] go provides us this package called sync and inside this sync we have this value called mutex now inside the the same
[349:37] struct we add this another field called mutex and now what we do in the increment method we lock it at the start
[349:46] of the execution we lock it and we muted the value after you muted the value we
[349:54] unlock it so that this is the mutual exclusion area at a time does not matter how many G routines are trying to access
[350:02] this how many G routines are trying to call this increment method at a time only one G routin can get inside this
[350:09] area and at a time only one go routin can call the increment function successfully if not other go routines
[350:16] will have to wait for acquiring this lock and only after that go routine unlocks it another go routin can acquire
[350:23] the lock and it can mutate this in the same way if we have the value function and this value function acquires the
[350:30] lock and it defers the unlock function we as you already know we use defer in different different scenarios so that it
[350:38] does not matter when the function ends in What scenario that function ends before the function returns before the
[350:44] function ends go will automatically call this function because we added differ here that's what we are doing here we
[350:52] acquiring the lock and we are saying before this function returns unlock it so we are not exclusively guarding what
[350:59] the area is we are just saying we want to acquire the lock when we enter and we want to unlock it when be returned from
[351:07] this function and in the mutual exclusion area what it is doing it is getting the value for that key okay now
[351:15] we have concurrency safe mutation and concurrency safe access for this map what happens when we run this now let's
[351:24] run this and as you can see we have our expected result of th000 we spawned 1,000 go routines and all of them
[351:32] incremented the value of for this key once and in the end we have the value th000 and we were able to do that in a
[351:40] very predictable manner in a very systematic manner because we have this construct provided by go for Mutual
[351:48] exclusion which is called sync. mutants we can guard the excess of go routines using mutexes and that's what mutexes
[351:57] are used for and with that we have covered all the examples of the tour of
[352:04] go with the end of concurrence now this is by no means a very comprehensive or even a very correct
[352:13] approach to teaching the basics of go I might have made a lot of mistakes I might have confused you even more and I
[352:22] have definitely missed a lot of Concepts I have uh missed uh reflection and we
[352:28] have missed uh different uh Channel types the receiver types of channels the sending sender types of channels and
[352:36] there are still a lot of Concepts in go that I have definitely missed because they were explicitly not mentioned in
[352:43] the tour of which is the guide that we followed in this video now the idea is you do not have to reach
[352:52] 100% in this video my goal my goal with this video was to get you to 10% even if
[353:00] you were able to retain 10% of what we did in this video and because in the
[353:07] initial part of the video I especially asked people to cover TF go on their own
[353:15] to do all the exercises to get the feel of the syntax and to try to understand themselves and hopefully with this
[353:22] narrative with this video I was able to add some value add some value after you did it on your own with all my insights
[353:32] and all my examples and all my explanations hope hopefully you have reached 10% in the basics of go and if
[353:41] you have then this video was successful for you and even if you have not then that's also fine because we have a lot
[353:49] of content we have a lot of content planned for our journey with go and if you watched the first video we are going
[353:57] to explore more content from the official documentation we are going to explore effective go we are going to explore modules reference we are going
[354:06] to read the uh language specification and how to write go code a lot of documents from the standard
[354:13] documentation we are going to read the code from the standard Library we are going to read the code from a lot of Open Source repositories lot of Open
[354:21] Source production grid repositories actual backends backends that run businesses and then we are going to
[354:29] build projects and throughout this journey throughout this journey of doing all of these things hope hopefully this
[354:37] 10% will get to 70% and by the time you reach 70% you will be very comfortable
[354:44] with the language you'll be able to build actual production grid backends with the language
