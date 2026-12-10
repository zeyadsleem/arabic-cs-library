---
title: "Race conditions survive a single thread"
lang: en
chapter: concurrency
slug: race-conditions
order: 89
source: "https://www.youtube.com/watch?v=bs9MEYRTA30&t=4800s"
---

> **Lesson video**
>
> [23. Concurrency & Parallelism: IO Bound vs CPU Bound](https://www.youtube.com/watch?v=bs9MEYRTA30&t=4800s)
> — from 01:20:00 to 01:28:02 of the recording.

[80:02] is greater than or equal to amount is the parameter that we are passed and balance is the global variable. If yes, then we call this function which is process withdrawal which maybe executes a database query. That's why we have to write await. This is an async function.
[80:18] And finally, after this is done, we take the global variable and we subtract the value amount from our balance because we withdrew that amount from our global balance. Okay, this is how it works. So imagine we called the withdraw function twice in some location in our program.
[80:36] And when we do that, we can imagine a situation like this. So we have our balance variable. So we are just trying to visualize whatever function that we just saw in our JavaScript using async of it. Okay. So this is the execution of the first withdraw function call and
[80:52] this is the execution of the second withdraw function call. We pass the amount 100 in both of these and now we can track how they execute. So in both of these instances let's say this started executing first since this is a concurrent setup this started executing
[81:07] first and the first thing that we do is we compare and what do we compare? We compare the amount with the balance to check if we have the balance to perform the withdraw then we allow it. So we checked if 100 is either greater or
[81:22] equal to 100 which is true because 100 equals to 100 and we come inside and here we have to perform an async function and because of that we started executing this async function and the and the moment we do that we have to take the control and give it back to our
[81:37] event loop because that's how event loop based architecture works. Okay. And here at this point we give up control and the moment we give up control the second function started executing. We can imagine and here we again compared the value which is if 100 is greater than or
[81:54] equals to 100. So true and we came inside again we started with this async function and gave the control back and the moment we gave the control back we came back to this function because this is how concurrent setups work. Every time you call await, you give up control
[82:09] of your CPU so that your program can go and execute something else while you are waiting for your casing function to finish or your database call to finish. So when we come here, this was successful and we update the value of balance 100 minus 100 and the balance is
[82:27] now zero. After we are done with this, we come back to this. By this time, the database has responded back. Now at this line by the time we start executing this the value of balance is already zero and since this check that we made if we had
[82:42] done this check after the value of balance became zero this would not have been true we would not have entered into this function and since this check happened in between this execution now we are in this situation what happens by the time we start executing this line
[82:59] which is the balance deduction line here the value of balance balance is already zero because we ran this and now the value of balance is 0. So now what happens instead of 100 - 100 it becomes 0 - 100. So the value of balance is now
[83:13] minus 100 which is an inappropriate value which is not a valid value for this function. So even if you use a single threaded async awaitbased setup you are still not free from race conditions because this kind of situations can also happen. So what is
[83:32] the solution? How do we prevent race conditions? This is again one of those topics which can go very deep and you can read more about different different race condition prevention mechanisms that we have available in the operating system book. But some of the most famous
[83:46] ones that I will just give a brief about is first locks or mutexes. So this is how it works. Imagining we are using Python as our programming language and we are using this library called threading to use the locking mechanism. So we have a function which is the
[84:03] increment function that we are just talking about and before we start executing or before we actually perform this operation the write operation what we do we acquire a lock which means that this particular statement whatever is inside this this is also called as mutual exclusion in technical language.
[84:23] So this area while we have this lock only one thread can enter into this area. The moment one thread acquires a lock and goes inside all the other threads which are called to execute the same function they have to wait to get the lock and they will only get the lock
[84:39] after this first function is done with it. So with this kind of setup we can avoid race condition to certain extent. There are also other techniques, other mechanisms using which we can avoid race conditions etc etc. Like in in Go programming language especially there is
[84:54] a primitive called channels where instead of depending on a particular global variable or depending on a shared variable where uh different go routines or different threads virtual threads whatever you want to call different independent executions can update that particular variable. what you do these
[85:13] different threads these different go routines they pass messages and only one particular go routine updates the value of that variable. So channels are another modern solution to the problem of race conditions. So over the time a lot of people have come up with a lot of
[85:31] solutions for all the different problems related to concurrency. But this video is not about the the technicalities of dealing with concurrency and the problems that come with it. Is mostly to wrap our head around one single concept which is what is IO bound and what is
[85:48] CPUbound. That's the only goal of this video. It does not matter whether you understand all these threads, logs, concurrency etc or not. As long as you understand the concept of IO bound and CPUbound, this video has been successful. Okay. Now let's summarize everything that we discussed in this
[86:05] video. For any kind of IO bound workloads which requires a high amount of concurrency things like web servers, API gateways, services that make a lot of API calls to other services, all these things. These kinds of primitives prove a lot more efficient as compared
[86:20] to the threading model which is like things like async aait or go routines which is the virtual threads for go runtime and also if you're using Java Java also has virtual threads in the modern versions of it. Same way for CPUbound workloads which means any kind
[86:37] of numbers processing or string manipulation, image manipulation, video manipulation, any kind of core processing, crunching numbers, crunching bytes into the memory, out of the memory or any kind of processing that you can imagine which happens in our CPU which is performed by the CPU that is called
[86:55] CPUbound workloads and in those cases threads with parallelism is more efficient as compared to our event loop based architecture. So all in all, concurrency lets your program stay productive to not waste CPU cycles while it is waiting for any kind of IO. IO in
[87:14] the sense any kind of work which is not handled by the CPU. It can be interacting with your network card to send and receive packets to interact with your input output standard input output or making any kind of external API calls dealing with databases. All
[87:30] these things these are called IO or input output and parallelism. It lets you use multiple CPU cores to do multiple things at the same moment of time. And most of the backend work that you will see it will lean heavier on the concurrency side not on the parallelism
[87:48] side. But again there are cases where you might need both or you might need parallelism more than you need concurrency. But as long as you understand the difference between them you should be able to make the right decision. You should be able to
