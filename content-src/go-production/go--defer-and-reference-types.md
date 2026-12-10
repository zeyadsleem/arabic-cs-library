---
title: "defer"
lang: en
chapter: go
slug: defer-and-reference-types
video: tgGNwG_UxFo
start: 6600
end: 7800
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=6600s"
---

[110:02] and we are checking something then we have the block then we have else if when you are checking something then you have another block then you have another lse
[110:09] if you're checking something we have another block then at the end we have else so instead of writing like this we
[110:17] have this construct in a switch statement so we can initialize a switch St statement without any condition or
[110:25] without any expression we just start with a crais with an empty switch now
[110:31] this is like an if else if else block so this is an if condition you can imagine this is another else if and this is an
[110:39] else condition so this condition is checked from top to bottom the moment one of the conditions are true that
[110:47] block is executed it comes out of the switch statement if none of them do then the default one is executed so if we try
[110:54] to run this we get good afternoon because it's not 5 yet when I'm recording this now we have a very
[111:02] interesting concept which is called differ and this is very unique to the language go and other programming
[111:11] languages might have different implementation of the same concept but in go we call this differ why do we use
[111:18] this concept the differ concept is before that let's just execute this function and we get first this is
[111:25] printed the hello part and then this is printed what exactly is happening here is the moment you use the keyword differ
[111:34] and then you provide some expression it can be a function call it can be a expression whatever whatever is provided
[111:44] in this part this get stacked in let's say some kind of Stack so we have a
[111:51] stack here and this is pushed here so this world this instruction of print
[111:58] world this stack is pushed here and then this this expression is pushed into the
[112:05] stack and the program starts to execute normally whatever instructions that come after it they are run sequentially
[112:13] whatever however you can expect your program to run so that's why after this evaluation it did not print yet this
[112:20] does not uh get executed yet it is just evaluated and pushed into a stack now we
[112:29] reach at this stage and this is printed here you can see the first hello now
[112:36] after this the main program is uh finished there are no more statements to
[112:42] run at this point at this point the main function returns we call this the main
[112:50] function returns at this point Point what the go programming language does is it takes the stack and it starts to call
[113:00] all these functions call all these Expressions that that were provided throughout the function execution all
[113:08] the defer statements there can have multiple defer statement in a function and all the defer statements are pushed
[113:16] into the Stag one by one and the go program starts to call them in that order
[113:23] by popping them off the stack so that's why after the function return after all the statements were executed we see this
[113:31] getting executed the print Ln to W so the first W hello is printed and then the W is printed now to understand this
[113:40] concept of differs and the stack of differ a little better we have a loop and in this Loop what we are doing we
[113:49] are calling defer multiple times let's say 10 times we are calling the defer statements 10 times in this for Loop and
[113:58] let's just execute it and then we'll understand what happened here so say go M go and you can see first the counting
[114:08] get got printed then we have done then we have 9 8 76 5 in the reverse order now let's understand what exactly
[114:15] happened here okay minimize this first thing the first statement in the function counting first we saw this got
[114:22] printed in the console okay this is done then we reach here in the follow loop with each iteration let's say now we
[114:31] have a stack here you have a stack where the go programming language pushes all
[114:38] the differ statements the call of all the differ statements so in the first iteration the I value is zero and we
[114:47] call differ so this this function this uh this expression is pushed into the
[114:54] stack so we have print we have print zero here okay this instruction is pushed into the stack second iteration
[115:03] Zer uh the I value is one now print one is pushed here then two then three then
[115:09] four then 5 then 6 7 8 9 7 8 9 okay and at this point this statement the fall
[115:18] Loop statement the condition is false and it breaks out of the loop and we reach here at this point counting
[115:26] after printing counting we see done getting printed here okay and then there
[115:33] are no more statements in the program to execute at this point the main function returns and when returning the go
[115:42] programming language runs all the Deferred statements of that function it runs all the Deferred statements of that
[115:51] function when returning from the function so at this point what it does is it pops out of the stack since it's a
[115:59] stack we push all the values on top of each other it pops in that order so that's why after seeing counting then
[116:07] done we see 9 getting printed then 8 7 6 5 4 3 2 1 0 in the reverse order all of
[116:17] them getting printed because it the go programming language pops all the elements from the stack in the order they were pushed now you should have a
[116:26] good idea of how defer Works defer is basically pushing the execution of some function calls some expression into a
[116:35] temporary stack and when the function Returns the go programming language executes all the functions now the
[116:42] question is why why do we need differs like what are the use cases why would we need to execute statements uh before
[116:51] returning of the function why not execute them explicitly why not why not just execute them here now
[116:58] there are two answers to that one is one is sometimes it is easy to forget running some statements in when we are
[117:08] developing when we are writing code for example when we are opening a file so since go a systems programming language
[117:16] we have constructs to open files and read data from different sources now after you open a file you have to
[117:24] explicitly close the file otherwise there will be Memory leaks and your program will eat a lot of memory because there will be a lot of open files in
[117:32] case you are reading a lot of files in a fall Loop in that case every time you open a file you have to explicitly close
[117:39] it so what happens you open the file let's write in pseudo code you open the
[117:46] file and at the end of executing all your complex calculations you have to
[117:52] remember to call close on that file on that function now there are two things
[117:59] that can happen here either as a human error you can forget to close the file that is a very expected scenario a lot
[118:07] of times there there are a lot of human errors in a program and we can forget and we do forget and it can be a file
[118:14] also or it can be a database connection that we need to explicitly close while we are returning from the program otherwise memory leak happens
[118:22] there are a lot of instances where after you start something you have to explicitly stop it the start and stop comes sequentially the stop is mandatory
[118:31] in these scenarios you have to remember calling the close functionality so either you can forget it or during the
[118:40] execution of the program the program is broken uh the program throws error it panics to talk in ghost terminology it
[118:49] panics we have not explored what is a panic yet but Panic basically means Go's way of
[118:56] throwing an exception go does not have the concept of exception where the program completely the flow of the
[119:03] program completely changes but you can think of his think of it as an exception it throws an error and the program stops
[119:09] executing that is basically a panic exactly what the name sounds like so let's say you opened the file or you
[119:17] open the database connections you were running some instructions here we are running some business logic and at some point before you called close at some
[119:26] point your program pan it threw some error it panicked and instead of going in this flow and calling close at the
[119:34] end it panicked and it stopped the flow of the execution and it directly took
[119:41] this path now you never got to call close because in your mind the way you
[119:48] had imagined it was you will open the file and you'll run some instructions and in the end you'll close it now you
[119:56] remembered to close it but since your program panicked since your program threw some error and returned from that statement you never got to close the
[120:05] file and all these connection database connections and all these uh open files are still there in the memory now you
[120:11] have a memory leak problem in your app so for these use cases the go programming language has given the
[120:20] feature of defer now you don't have to remember to close the files to close the database
[120:28] connection at the end of your function okay what you can do is you can open the connection open let's say file and in
[120:37] the next line what you can do you can say defer close file now it won't instantly close the file because as you
[120:44] saw the function is not called instantly when you call it using differ it is evaluated and it is pushed into a stack
[120:53] so the moment an error occurs the moment and error occurs at some point here the go programming language is configured in
[121:00] a way that the moment an error occurs it starts executing all the functions that were in the defer stack that were in the
[121:08] defer stack starts popping all these functions and it starts executing them that is a construct provided by the go
[121:16] language itself so for that functionality for that feature of in case of a a panic you still want to
[121:23] execute these statements you still want to close a file in case of an error in case of a panic you still want to close your database Connections in case of a
[121:31] panic for this use case we can use defer and it's also readable you are opening a file and you're instantly deferring the
[121:39] closing of file so does not matter what happens after a few hundred lines of Cotes the closing of file will always
[121:47] happen because of the way go is built the defer function fun are always executed when the function returns it
[121:55] does not matter it is successful or it panics we can take a look at some examples of how people use defer in the
[122:02] real world so if you search for defer here you can see some functions where as you can see people are setting some database and in the next line only they
[122:11] are calling defer so that after so this is a test in go uh for your information don't have to worry about what all these
[122:19] are but this is a test initially they are starting some database connection and in the next line only they are
[122:26] deferring the tear down basically the closing of the database connection so that during the flow of this test it does not matter uh it errors out or not
[122:36] this closing of database connection is always executed and is also readable that you started the database connection here and it you close the connection in
[122:45] the next line so after all these executions the go program runs this part the defer the tear down of the database
[122:53] okay and you'll find a lot of differs uh in this project which have different different meanings in different
[123:00] different context but you should have a good idea by now but what defer means basically pushing the execution of a
[123:08] function to the last statement to the last statement and ensuring that it always runs does not matter the function is successful or errors out or not okay
[123:17] that's all about differs it is a very important concept and we'll use it a lot not a lot but we'll use it quite
[123:24] frequently and you should remember this this pattern now we are in the territory of reference types as I had mentioned
[123:33] earlier go has around five types of reference types we have pointers pointers we have slices we have
[123:42] functions and we have channels we have Maps we have five reference types reference types basically means they
[123:49] don't have the data themselves they refer to to some other data type to they depend on the different data type that
[123:56] works in the background to have the data they don't have the data for themselves okay so for for now let's explore
[124:03] pointers good now go has this concept called pointers using which you can
[124:10] access the address of the variable and what do we mean by address now throughout the execution of the program
[124:18] you assign different variables you create different data types and us variables where you store those data types now all those data types all those
[124:27] variables are stored somewhere in the memory let's say this is your memory there are different different slots can think of them as slots so when you
[124:36] create a variable they are given some slot in your memory uh in your random access memory in your main memory and
[124:43] they are given some slot and that slot will have an address it won't be a physical address because we are
[124:50] abstracted out from the core operating system kernel using the gun time we are
[124:57] executing using the gun time so we are given some address it's a virtual address still it is some kind of address we can think of it as a physical address
[125:06] but it's actually not so that slot will have some address and using this address we use our variables our variables are
[125:15] stored in the slots so what pointers do using this data type called pointer this
[125:22] data type stores the address of this variable if you use a address of this variable and we can access the address
[125:30] using this symbol the and symbol and if we have a pointer we can use the star
[125:38] symbol to find the value of the pointer that this points to so this all different different terminologies so
[125:46] let's see an example to understand how it all works now here we declare two variables this I and J with 42 and
[125:54] 2701 and we declare a new variable called P which takes the address of I
[126:01] because it uses this operator called and it takes the address of I and it assigns it to P at now if you have over P it
[126:10] says star integer which basically means it is a pointer to an integer it is not an integer value itself it is of type
[126:17] pointer but the pointer points to a value which is of type integer that's what this means okay and at the next
[126:26] statement what we do we print the value of P now p is a pointer type P is not a value type we cannot print the value of
[126:35] P directly if you do print it it will print some random garbage value because it is the address now we can print the
[126:43] value the pointer points to using this star operator so this star operator is used to deference the terminology here
[126:51] is D referencing a pointer and we can do that using this star operator so we can get the value of P using this star and
[127:00] we can print it the next step what we are doing here is we are taking some value in this case 21 we are assigning
[127:08] it to this pointer and we are assigning it to the value of the pointer and since we have the address since in this slot
[127:17] since in this slot using the pointer we have the address of the variable well we can change we can change the content of
[127:25] the value the content of the address using this structure you can do star P =
[127:32] 21 now this address points to a different value this 21 and when we
[127:37] print this uh print I now instead of 42 it will print 21 because using a pointer
[127:46] to I using a pointer P to I we change the value of I from 42 to 21 using a
[127:53] pointer now if P was not a pointer if P was direct assignment if we did P equal
[128:00] to I then in that case if we changed the value of P it would not have shown in
[128:06] the value of I since we used the pointer to I when we modified the value of P it also modified the value of I because now
[128:15] both of them point to the same thing okay the next step we assign the address of j and and we are dividing this value
[128:24] and assigning it to the p and now the JS value is also changed and let's run this program and see whether it works expectedly or not so if we do go on m.
[128:34] go we get three values for three print statements so what happened here in the first print statement I's value was 42
[128:44] because we have not changed it yet so that's why it printed 42 in the second print statement we changed the value of
[128:51] I using the pointer p and we made it 21 that's why we see 21 same way here J's
[128:59] initial value was 2701 but after we did this thing we did some calculation and assigned it to p and since P was
[129:07] pointing to the address of j using this pointer operator that's why the value of J is now 73 the result of this
[129:16] calculation so that's what pointers are they basically contain a data type which
[129:25] is an address of some variable and using pointers you can change the content of that variable whatever it points to now
[129:34] there are a lot of Concepts in go related to pointers we will see it pretty frequently in uh a lot of
[129:41] different scenarios and a lot of different contexts so for now this information this knowledge is pretty
[129:49] enough and we'll see what else we can learn about pointers when we add more stuff more Basics to our knowledge of go
[129:58] so in the next phase now let's look at what are structs so struct is one of the data types of aggregate types aggregate
