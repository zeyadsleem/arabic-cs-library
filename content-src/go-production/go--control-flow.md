---
title: "loops"
lang: en
chapter: go
slug: control-flow
video: tgGNwG_UxFo
start: 5824
end: 6600
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=5824s"
---

[97:08] only has one Loop this is for Loop we don't have while loop we don't have do while loop we don't have any other those
[97:16] Loops because the fall Loop semantics uh by changing the syntax of the for Loop a letter we can Implement all those
[97:25] patterns now how does a loop work by the way a loop just means executing a set of
[97:32] instructions again and again until a specified limit in order to reduce the boiler plate code instead of writing
[97:40] these uh instead of writing these statements again and again until like 10 times we can use the construct of Loops
[97:48] which is available in every programming language to run this same statement 10 times okay so how does this Loop work in
[97:55] go we are here declaring a variable of sum a variable named sum which is of type integer if you hover over it it will say integer because the
[98:04] initializing statement is zero now we are initializing a variable named sum now this is how the loop works the first
[98:13] statement is the initialized statement it is some kind of expression so here we are initializing a variable called I and
[98:21] I is only usable inside these craes it is only usable inside this scope this is called lexical scope and I only works
[98:31] inside this and after every iteration I's value changes uh a new instance of I
[98:38] is created okay the previous instance is destroyed now this is the first expression that is um that runs with
[98:47] every iteration second the iteration the whatever statement inside the loop construct this is executed after the
[98:55] execution this statement runs we change the value of I we increment the value of I then at the end we check this
[99:04] condition whether this condition is true or false if this condition is false then we break out of this Loop if this
[99:12] condition is true then we again continue with this then we execute this then we execute this then we check this let me exit this so this is how the cycle of a
[99:21] typical for Loop okay now to visualize it what we can do is we can use a debugger so if we add a breakpoint here
[99:30] so a debugger basically means you can you can investigate the flow of the program using this tool called debugger
[99:38] to better understand how the program work to investigate the flow of the program basically now if we run this vs
[99:46] code vs code has a inbuilt debugger for go now we can run this and in first iteration in first iteration we have I
[99:56] with value zero and we have sum with value zero we have this we have a break point here the program stopped here at
[100:03] the first iteration Now using this we can go to the second iteration so after I click this we came outside this Loop
[100:12] and here we are checking whether I value is smaller than 10 or not since I I's
[100:20] value is one after the first iteration uh the condition is true that's why the loop runs again and if we click on this
[100:28] now I's value is one at this point because in the previous iteration I value was incremented to from 0 to one
[100:36] after the end of the statement now since you're entering this loop again now I value is one after this I's value will
[100:44] be two if you click on this at this point I value is two and the condition is still true so now we come inside the
[100:53] loop again now su's value was one when you click on this I's value is two when you click on this su's value gets to three and this is how the loop works
[101:02] every time the iteration runs the increment happens the conditions checks and if it's still true then it it it
[101:09] progresses it proceeds to the next iteration and this is the way we have seven we have eight and we have nine and
[101:17] at this point I's value is 10 so the next statement the loop will break and we will reach the end statement so we'll
[101:25] Loop we'll break out of this Loop and we'll reach the end of the main function and after this the value will print and
[101:35] so that's how a for Loop a typical for Loop Works in go now if you want to implement the while loop while loop from
[101:44] other programming languages we can just uh we can just get rid of the first two expressions the initialization and the
[101:52] increment the expression and then we'll end up with a while loop which basically has a PA statement and a condition and
[102:01] the execution statements so this is how you do while loop in go so if you run
[102:06] this we have 1024 is the sum so until this condition is true this Loop will keep running keep running running
[102:15] running and once this condition is false it will break out of this Loop and we'll see the print statement and at this
[102:22] point what if we take out the condition if we take out the condition and what if we run this at this point our program is
[102:31] stuck in a infinite Loop and infinite Loop basically means because because there was no condition
[102:39] to break out of this loop our program never exits and it is stuck inside the
[102:45] same set of calculations so unless you have a specific condition at this step
[102:53] the program will never exit the program will NE never exit out of this Loop unless there is an explicit break statement here so at this case let's
[103:02] stop this execution and here what if we add a condition so we have not seen if
[103:08] conditions yet but if add a condition if sum is greater than 100 then we break we
[103:18] add a condition here for breaking out of this Loop if the value of some goes out of 100 and now if you run this
[103:27] you can see that once the program reached 128 into the next iteration the condition was true and it broke out of
[103:34] this Loop now this pattern if you're wondering why do we need infinite Loops in the first place since uh it hangs the
[103:42] program we have some patterns especially when we get to the concurrency chapters
[103:49] there we have some patterns where we are constantly listening for sign from different go routines and all there
[103:56] we use this pattern of infinite Loops so we keep listening for signals and all and the moment we get some signal we break out of this Loop that's how this
[104:05] pattern works so you should know that we have a way of implementing infinite Loop which is not always bad there are uses
[104:13] for infinite Loop also now it is a very good point to show if conditions it is pretty simple to wrap your head around
[104:22] we have have a condition which starts with if and whatever the condition that is provided after that there is no
[104:31] braces you have provide a condition which should evaluate to either true or false and if it is true then this
[104:38] statement will run otherwise it won't that's pretty much all there is to if condition in the same way in the for uh
[104:47] loop in the first part we could assign uh we could initialize a variable we could call an expression in the first
[104:55] part in the First semicolon here for here I this part in the same way in the
[105:01] if statement also we in the first part we can initialize or we can call an expression in the first part this
[105:10] variable V will be valid in the if condition uh will be valid in the if
[105:17] lexical block so for example if we try to access V here we try to see let's say
[105:23] k = to V now if you hover over it it says undefined V because V was
[105:32] initialized uh in this if Block in the first statement and it is only valid inside this lexical block it is not
[105:41] valid outside so it is a very nice way of initializing and checking errors that
[105:47] we use uh with this feature of if it reduces some amount of boiler plate clode because of this pattern we can
[105:56] initialize a variable and we can check a condition and if that condition is true then we get inside the if block if it's
[106:04] not then this is not executed so this is a very nice way to reduce Bo plate code
[106:11] the same way after if we can also use else if this expression is evaluated and
[106:19] if this condition is true then we get inside if block if this condition is false then we get to the else block and
[106:27] this part is executed and as I said the value of V is only available inside the if block and inside the else block we
[106:36] cannot use the value of V outside the if and else block and now I think it's a good time to take a look at some
[106:45] examples in the real world of how we use for and how we use if conditions and if else conditions here we can see uh they
[106:53] are looping over the number of CPUs and doing something does not matter what they are doing and this is how people
[107:00] use for loops and here you can see they're dynamically taking the length of this variable and initializing this Loop
[107:08] and running these executions okay this is how fall loops work and let's look at if
[107:17] um and this is our typical if if else if and conditions work this is basic programming stuff where if this
[107:26] condition is true then this part is run or if this condition is true then this part is run otherwise if there is an else condition that is run or the
[107:35] program just keeps executing typical if else uh behaviors that we have in other programming languages nothing too
[107:44] special here or nothing to remember here go also has a switch case in the first part you can evaluate some expression
[107:52] and this this variable is available throughout uh the scope of this switch block it is not available outside it now
[108:02] using this you initialize this variable using runtime. go operating system this uh environment variable that is
[108:09] available to your goou programs by default and you use this variable as a condition you are checking uh check the
[108:17] value of os this variable and you're checking different different values whether the value of this variable is
[108:25] this string Darwin or if the value of this variable is Linux or if none of these cases satisfy then it reaches the
[108:34] default block and this block gets executed otherwise if one of these statements are true if one of these
[108:42] cases are true then that part gets executed and this breaks it does not proceed further it breaks out of this
[108:50] switch statement and if you try to run this we are getting go runon OSX because this matches our go operating system
[108:59] this environment matches Darwin and that's why we are getting this and the moment it matched this case we came
[109:07] inside this block and this statement got executed and it broke out of this switch statement okay this is the typical
[109:14] behavior of switch statements now this is another example of a switch uh case a switch case condition can also be be an
[109:23] expression it can be a constant string it can be a number or it can also be an expression if this will get evaluated
[109:30] and depending on that we'll get inside any of these blocks and the moment any of the case statements are true we get
[109:38] inside that block and the statements are executed and we break out of that Loop and if you try to run this since today
[109:46] Saturday we'll probably get today when is Saturday SPS today because we came inside this block there is another
[109:53] pattern with switch uh which is a replacement for writing this kind of code let's say if you have if condition
