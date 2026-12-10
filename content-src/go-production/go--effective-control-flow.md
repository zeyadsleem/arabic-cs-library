---
title: "Semicolon insertion rules"
lang: en
chapter: go
slug: effective-control-flow
video: pstmrHZeJd4
start: 1072
end: 1683
source: "https://www.youtube.com/watch?v=pstmrHZeJd4&t=1072s"
---

[17:56] comes to multiple WS is used either mixed Caps or this form of mixed Caps or this form of mixed caps when you are
[18:04] trying to expose an identifier outside of the package then of course you will uh use this form because the first letter is uppercase otherwise use this
[18:13] one this is basically camel case right either camel case this form of camel case or this form of camel case we don't
[18:20] have the convention of using underscores right like we do in Python and go we use camel case to write variable name which
[18:29] has multiple WS okay now the next section talks about semicolons and there is nothing new to understand here which
[18:38] basically states that in go programs you will not see semicolons explicitly
[18:44] inside your programs but uh when the compiler is compiling your program depending on the semantic break points
[18:53] it puts semicolons in convenient places so that it can make sense of the program so that's all there is to it uh there's
[19:01] nothing to understand semicolons then we have control structures when it comes to control statements go offers some of the
[19:09] constructs like if else which we have in other languages and when it comes to Loops go only has one kind of loop which
[19:17] is for Loop and depending on the kind of syntax that we are using we can Implement different types of Loops uh
[19:24] for example we can do a while loop and a do while loop etc etc different styles of Loops using the single construct is
[19:33] for same way we have switch and select for different use cases like multi Communications multiplexor etc etc that
[19:42] we have already seen in the go Basics video so in go a simple if looks like this we have the keyword if then we have
[19:50] a condition without any parenthesis etc etc then we have a mandatory braces right this braces is mandatory even if
[19:58] there is just one return statement inside this but still we have to put this braces the reason being it is more
[20:05] readable as compared to doing the whole thing in a single line okay in if statements also we have another uh
[20:13] capability which is we can declare a variable at the first part of the if condition and that variable will have
[20:23] the scope which is the if block and all the subsequent else if block another style to note here is when we are
[20:31] writing programs usually if we have a success condition and we have a failure
[20:38] condition so usually what we do we uh do the thing the operation which might
[20:45] result in an error or a successful response we perform that operation uh
[20:52] first then first we check all the error conditions right when we are checking here we check the error conditions if
[21:00] the error is true then we perform some additional error handling operations or we just return the error etc etc then we
[21:08] move on to our happy path whatever operations that we are supposed to execute when the program does not fail
[21:16] right we do not put this in an else block okay and this is the convention
[21:23] you handle all the errors in the first part of the program and you just omit the else block and continue with your
[21:31] happy path which is the all the operations that you're supposed to do when the program does not fail okay we
[21:38] should not use if else in all places especially when we have a return
[21:46] condition if we do not return it let's say we have a variable and if error is not nil we assign something to the
[21:53] variable otherwise we assign something else if we have a scenario like that then of course you can go with the if
[22:01] and else construct otherwise if you have a return condition or if the variable has some kind of initial state that you
[22:09] do not need to change if it does not fail then you can Amit the else block and continue with your happy path so that is one of the standard that uh you
[22:18] have to keep in your mind then it talks about redeclaration and reassignment when you are writing go programs often you will encounter this situation right
[22:26] you are doing some kind of operation and and that might result in some data and some error in the second position and
[22:35] some lines down you might encounter the same kind of situation again right you have a function call some kind of operation and it might return some data
[22:44] and some kind of error and if you notice this we already have a variable called ER and here we are using the short
[22:53] variable declaration form which basically creates a new variable it does not if we had to only assign a new value
[23:02] to the variable we use only the equal symbol but when we use the short declaration from the colon and equals it
[23:09] creates a new variable but this style is not wrong in go and in fact this
[23:16] encourag and the team has allowed this kind of things to happen so that you can have a single error variable which will
[23:25] keep getting reassigned every time you perform an new operation and you use this short declaration form so at this
[23:33] point this error has the error value that comes from this operation but at this point we don't create a new error
[23:41] variable but whatever error that is returned from this operation is reassigned to this variable assuming the
[23:51] fact that both of these are returning a variable which is of type error which is
[23:57] an pre-defined interface predefined error interface provided by the go run time okay that's what it talks about in
[24:06] the red declaration reassignment section now moving on we have for loops and as I
[24:13] mentioned uh we have different different kinds of for loops and depending on what style of the syntax that we are using we
[24:22] can Implement different different constructs like a traditional follow Loop which has an initial statement like
[24:28] condition and a post execution statement right same way we have a while loop we have the keyword for we have a condition
[24:37] and as long as this condition is true we execute all the statements that is inside this Loop and the same way if you
[24:45] just have one for this is an infinite Loop this will keep executing all the statements in different different
[24:53] iterations unless inside the statement something breaks out of the loop it calls the keyword break or return okay
[25:01] now this is what the traditional follow Loop looks like we have an initial statement then we have a condition and then have a post execution statement
[25:09] same way we can use the fall Loop to range over things here we are ranging over a map and with each iteration we'll
[25:18] have a key and the value for that iteration similarly if we only need the key then we can omit the second value
[25:25] and for each iteration we'll have the key of that map okay and the same way if we don't want the key part we only want
[25:34] the value then we can omit this by using the underscore syntax and then we can
[25:41] move on with just using the value then we have switch statement and go switch statement is pretty much similar to what
[25:50] we have in other languages we have a keyword switch then we have a evaluation parameter or some kind of initialization
[25:59] statement then with each case statement we check whether this condition is true if that is true then execute all the statements that follows in that block
[26:08] and similarly for other case statements now it is pretty much similar to other programming languages but it provides some other capabilities for example the
[26:17] this case where if you omit the initialized statement the first parameter of switch case then we can use
[26:26] this construct as an alter Al native to if El if chain because this is more readable and it is more easy to make
[26:34] sense of and similarly we have this construct where since go does not
[26:43] provide the capability of automatic fall through in switch statements so if you want to match multiple statements inside
[26:50] case what you can do is you can separate them with a comma and write all your different different statements in a
[26:57] single single case statement so in this case if C matches any of those characters then we will get inside this
[27:06] block and we'll return true and that's all about Switch and we also have a type switch which basically means if we have
[27:13] a variable which is of type interface and we want to type we want to find what is the what is the internal type of that
[27:21] interface what is the type that decides inside that interface which implements the interface we can find it out by
[27:28] using this construct which is called a type switch which basically means you type the name of the variable the
[27:36] interface variable and you write Dot and inside parenthesis you write type and in each case statement you can check
[27:44] whether the type of that interface variable matches bullion or integer or po to buan or po to in etc etc if none
[27:53] of these match then we get inside the default block and we EX execute this statement that's what we use type switch
[28:01] for now moving on we have functions and this is what the typical signature of a function looks like we
