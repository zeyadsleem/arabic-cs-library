---
title: "async/await as a state machine"
lang: en
chapter: concurrency
slug: async-await
order: 88
source: "https://www.youtube.com/watch?v=bs9MEYRTA30&t=4350s"
---

> **Lesson video**
>
> [23. Concurrency & Parallelism: IO Bound vs CPU Bound](https://www.youtube.com/watch?v=bs9MEYRTA30&t=4350s)
> — from 01:12:30 to 01:20:00 of the recording.

[72:31] executing. In the first step our state is zero. We are initializing a variable called state and while starting out it is zero. And we also have two more variables to store the users and also to store orders. Then we define another function inside this function and which
[72:48] we will keep returning again and again. And since in JavaScript functions are a first class citizens you can return functions from other functions. So we define this function which is called step and we return that after defining. Now when this function runs what happens
[73:03] we have a switch statement here and depending on which state we are in we run that particular state. Okay. So by default in the first execution run the value is zero. So in case zero the moment we enter the execution we make it as state one. Okay we increment the
[73:21] value of state to one. And this is where the IO blocking operation comes. We call this database function and we pass it the parameter. And in the then statement which is the call back part. We are assigning whatever results come back from the database query and we are
[73:37] assigning it to user since we are trying to fetch the user in the first place. And we go to the next step. And since this is a state machine kind of setup and the caller when it runs this function so during this state transition
[73:50] so in the first await the moment we write the first await keyword we are running this part the first state which is the state equals to zero and after this completes we hand over the transition part when this part completes and before this part starts the state
[74:07] machine execution one starts during this time our event loop is free is not executing this function function. Of course, it is executing other racing functions or other racing functions, but it is not executing this function. And after we get the result of database, after we get the user back, we
[74:22] transition into into state machine execution one. Then again, we do it the value two, we call this async function in the call back. We assign the result to orders variable and when we transition into the next state and after the event loop pauses and then the
[74:40] result of this returns and we go to the execution two and finally we return user and orders. So you can imagine this is kind of how your programming language runtime executing async functions as a state machine. It goes from one state to another every time we use an await
[75:00] keyword. If you understand the state machine kind of setup, a couple of things that become clear is one why can we only use await inside async functions. Why? Because this function the moment you write async in front of that function that has to be transformed
[75:17] into a state machine. That's why if a function is not marked as async you cannot use the await keyword. Both of them work together as a state machine. Second, why blocking the event loop is so bad? Because if you block the event loop, which means that state machine
[75:34] will never get to go to the next state, it cannot go from state zero to state one, from state one to state two. So it's important that we never block the event loop. Right? Of course, you don't have to internalize all these things. You don't have to understand deeply all
[75:49] these things. How your programming language runtime converts async functions into state machines. How all these concurrency primitives works behind the scenes. But it it it helps if you do understand it. And like any system concurrency also comes with its own set of problems. And most of the
[76:07] time all the different kinds of problems, different categories of problems that are caused due to concurrency is because of this single reason which is shared state or shared memory. To understand a few of these problems, let's take this very simple example which is a counter example. And
[76:25] what we are trying to do, we have two different threads and they are trying to update a variable which is this counter variable which starts with the value of zero and they try to update this variable at the same time or simultaneously in a concurrent way. Now
[76:42] to take a variable and increment its value with one a thread has to perform three different operations. First, it has to read the current value of the counter into a register into a CPU register. Before it can perform any kind of operation, it has to read the current
[76:58] value. Then once it has read the value of the counter into the register, it needs to add one. Now the value of that register becomes one. Once that is done, finally it can take the value of this register which is one and write it back
[77:14] to the counter variable which is this one. So to increment the value with one, it has to perform three different operations. Now imagine this kind of scenario where two different threads are trying to increment the value at the same time. And this is a timeline. So
[77:31] you can imagine it as millisecond 1, 2, 3 or second 1, second 2, second or any kind of time unit as you want. So at millisecond 1, f a started first as a step one read the value of this counter variable into the memory which is the
[77:47] value of zero. And at the same time at millisecond 2 before thread A could even increment its value in its register thread B read the value of the counter variable into the memory which is the value of zero. And at millisecond 3 thread A incremented its own resistors
[78:05] value one. And at millisecond 4, thread B did the same thing. It increased the it added one to the register value. Then finally at millisecond 5, thread A wrote the value of one into the counter variable. So now the value of counter variable is 1 at millisecond 5. Now at
[78:24] last at millisecond 6 the last operation that happens is thread B after it has increased the value of its own register it takes that value which is value one and it writes it back to the counter variable. So ideally since both of these threads are working on this single
[78:43] variable and they are trying to increment its value. Ideally after running all these operations we should expect the value of two for the counter variable. But because these two threads are interacting or trying to increment the value of a single shared variable and their operations are intertwined in
[79:04] different different milliseconds. we get the final value of one. And this problem is called a lost update problem which happens when two different threads try to operate or try to work on a single shared variable. And because of this the increment of one of the thread was
[79:22] completely lost. This is what we call as a race condition. And at this point you might say that if I use a programming language like JavaScript which has a single thread and I use async aait so I should not worry about the problem of
[79:38] race condition or any other problem which happens due to concurrency. Right. Unfortunately in async await based setup for example this code where what we are doing we have a variable which is the variable of balance and with the initial value of 100 and we have a function
[79:54] which called withdraw which takes the parameter of amount. First here what we check we check if the value of balance
