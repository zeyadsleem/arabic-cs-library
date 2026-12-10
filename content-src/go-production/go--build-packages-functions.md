---
title: "UTF - 8"
lang: en
chapter: go
slug: build-packages-functions
video: tgGNwG_UxFo
start: 2683
end: 4152
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=2683s"
---

[44:45] you cannot access it that is the goost mechanism of exposing data outside of a package from from inside a package the
[44:54] second thing now another thing to notice here why did we write Chinese here to to express the concept that is a language
[45:03] which supports utf8 which supports UTF utf8 encoding characters which means uh
[45:11] previously in previous programming languages we they mostly supported aski is a character encoding format which has
[45:20] a mechanism to express up to 127 characters which consisted of uh lowercase English letters from a to zed
[45:29] and uppercase English letters 0 to 9 and some special characters like at and N
[45:37] stuff like this only 127 characters which is of course very limiting because in our world there are like a lot of
[45:46] languages and a lot of languages have a lot of different types of characters so programming languages had to support
[45:54] them so when people were designing good they came up with this character encoding scheme This falls under Unicode
[46:02] character encoding system which you can study more about and utf8 is one encoding scheme which almost supports I
[46:11] think around 12,000 characters from across like almost thousand different languages
[46:19] across the world so that inside a program we can uh Express a lot more
[46:26] more types of characters okay that's why we used Chinese here to show the fact that go has support for a lot of
[46:35] characters unlike previous languages which were only limited to aski characters up to 127 okay that's all to
[46:43] uh Focus here now for this program that's all the concepts we have a package declaration we have import statements we have a function Main and
[46:50] we have used the package and we have accessed this function from this package and we have printed this statement which
[46:57] is a string okay and we can see this in the console there is another way to run this program uh to build this program so
[47:06] to show one of the features of the go so we we can do is we do go build main. go
[47:14] what it does is it it it generates an executable it generates an executable
[47:21] and we can run this executable using Main and here we can say see the same
[47:27] output what happened here is go provides a feature which is called cross platform
[47:34] single binary uh executables which means go program a go program can generate a
[47:41] executable binary which means you can take this file you can take this whatever main uh file which was name is
[47:51] resembles the name of the file you can take this executable and you can run it in any any Mac operating system the
[47:59] operating system that is that matches mine because during the build command I did not specify which operating system
[48:08] or which architecture I'm building the executable for if I did mention it then we could take this executable file and
[48:17] we could run it in that system let's say we want to generate an executable for a Windows operating system from a Mac
[48:27] operating system so this is the command we can use we can say operating system was Windows and go architecture is MD 64
[48:37] and the typical go build we can mention the file or we can just say dot and it will take the file by default we do this then it will generate a file called pgs.
[48:48] exe and if you aware of it exe is the Windows executable file extension now
[48:56] you can develop your uh back end in your system with is a Mac operating system and now you can compile that code using
[49:05] go build and you can compile that code for a Linux operating system or a Windows operating system and now you can
[49:12] send these binaries now you can send these binaries to other system and they can just directly run it and they will
[49:19] have the same results without installing go explicitly because when we generate an executable all the go and time
[49:27] whatever dependencies that are needed by the program that gets embedded into that binary single binary executable and that
[49:36] gets distributed across different systems so this is a huge advantage that go offers that uh you can run a single
[49:44] command and you can generate different different executable for different different operating systems from any operating system okay now let's delete
[49:53] these now another question to ask here is what is the difference between the command go run and go build and running
[50:01] that executable so the one line answer to that is while you're developing you should use the G run command and what G
[50:11] run command does is go build it uh goes through your code it uh compiles all the packages and it does all the linking and
[50:20] all and in the end it generates the binary but go run command does is it goes to the code and it compiles all the
[50:28] package and it it directly runs your system without generating a single binary it directly runs your program
[50:36] with a temporary binary somewhere in the system and it is relatively faster because it Go build command after
[50:44] compiling all the packages and linking and stuff it throws out all the results of the compilation into the garbage it
[50:52] does not store anything it does not cash anything the next time you run go build it again starts from scratch that's why it's a little slower process now go run
[51:01] what it does is after compiling and after linking it saves that result somewhere in your system and the next
[51:08] time you run go run if nothing has changed in those files the results will be faster and it will have it will use
[51:16] those cach results to compile your program faster and to run your program in faster so that is one advantage of
[51:23] gun when you're building in your local when when you're developing your application you will typically use G run instead of go build which you will
[51:32] usually use when you're deploying your application you you're Distributing your application across different systems when your cicd pipelines or in Cloud
[51:41] development environments typically we use go run command to run this project to run the program in our local okay now
[51:49] moving on to the second example we have one little change here we are using another package called
[51:57] math. R&D and this is a package which we can use to Generate random numbers and
[52:04] typical functionalities like that and again we are using the same uh print Ln function from the package fmd and we are
[52:12] printing a random number between 1 to 10 okay and if we run this program go run go we get uh a number nine and if you
[52:22] run this again we get three if you run this again we get three again zero basically every time we run the program
[52:30] we'll get a random number between 0 to 10 okay that's that's just just um a basic example now another thing to focus
[52:38] here the reason we are looking at this example is this part when some packages
[52:45] uh most packages will have these prefixes uh the path the the package can be accessible from but those are not the
[52:54] important parts the important part is the last part the last part after the slash so that will be the name using
[53:02] which you will use that in your own program so because the last part was R&D
[53:08] here that's how you referred it r&d. in okay now because of that because of how
[53:15] we access the packages using the name of the packages throughout our systems the convention the standard practice the
[53:23] best practice to uh name your pack packes first thing it the package name cannot be capital letter it has to be
[53:31] small case like we have here the main package and the fmt package and the R&D package all the package names have to be
[53:40] small case the second thing the package names have to be as short as possible now that is not a rule but it is a
[53:47] convention because because since when you import a package it can be an external package or it can be an internal package from your own project
[53:56] you you will use that package using that name throughout the execution of your program so you don't want to write a 10
[54:03] letters package name again and again and refer it by that name because that will be very combersome that's why it is
[54:11] advised that your package names should be as short as possible and all small case okay we can take a look at how
[54:19] people name their packages in a real world example so if we go to our figher
[54:25] project now we can open any projects now again don't focus on the folder structure and all the code just look at
[54:33] the package names here you can see the package name is actions the package name is action tests is actions now as I said
[54:44] typically the package name matches the name of the folder now as you see there
[54:51] is a folder named actions and all the files uh inside that will have the package actions apart from the test ones
[54:59] we have not gotten into test yet but this is how people name their test packages using underscore test so all
[55:07] the files in this folder will have the same package actions and as you can see it's small case and is pretty short
[55:15] similarly if you go to handlers we'll see handlers all the all the files inside the handlers folder will have the
[55:24] package name handlers any file you go and it is also pretty short and it's in small case same way if you go to web
[55:31] hook folder the package name is web hooks it matches the directory name and it is a pretty short name so that's what
[55:39] I wanted to show in real projects also when you see the package names are all short uh as you can see this is how people import the packages if have if
[55:47] they have multiple packages instead of writing import crypto import crypto RSA import crypto RSA sh1 this is a format
[55:56] uh typically follow and there are more Imports uh in a go file so we write an import and there is a uh starting uh
[56:05] braces and there's an ending braces and all the package names are uh written with in different lines and as you can
[56:13] see the last part the the ID here vs code it highlights the package names here and it makes us um it makes it easy
[56:22] to understand but even if you're working in an ID which does not do this then also you can refer to that package
[56:29] using the last part the last component all the and the conventions that I was mentioning the package names are short and they are in small case that's all
[56:38] you have to remember there are packages and they have to be named in small case the name has to be short and they have
[56:46] to match the folder names we have not got into folders yet but that's something to remember that we'll use in
[56:53] the future often packages reside in a folder which matches the package name okay great now going back to our own
[57:02] example that's all here uh to notice okay now let's go to that now in this example we are importing the package
[57:12] math from the standard library and we are trying to access a variable now named PI from the package math we all
[57:21] the the rest of the things are pretty much the same we have the package declaration main we have the import statements have the function main we are printing something okay the structure is
[57:29] pretty much the same now we are doing something new here we are trying to access a package name uh we are trying to access a variable from a package math
[57:38] now if you hover as you can see there is an error here and if we hover over it it says undefined math. Pi but we know that
[57:47] there is a variable named Pi inside math package and what happens if we try to run this and you can get the same uh
[57:54] error undefined math p uh because we are using vs code and it has support for the go language it has the LSP integration
[58:03] we directly get compile time errors in the ID itself we don't have to run it explicitly to get these errors so that's
[58:11] one advantage of using a ID which has first class support for the go language using the extension now the thing to
[58:20] focus here is as I mentioned earlier whenever we are accessing a variable a function an interface a struct an array
[58:28] whatever the data type is from a package from inside another package so we are in the main package right now and we are
[58:38] importing the standard Library package math and we are trying to use a variable called PI from the math package in this scenario when we are in a different
[58:46] package and we are trying to access something from another package the the name will always have to start in
[58:54] capital letter because all the variables all the data types that start in small case the those whose names start in
[59:03] small case they are hidden from external access only those data types whose names
[59:10] start with a capital case are accessible from outside the package so this is one
[59:17] example of ghost uh and capsulation technique so if you come from a programming background and typically
[59:26] object oriented programming uh you're familiar with the concept encapsulation it is a technique to hide the
[59:33] implementation or private variables and stuff so go offer something like that uh you should not think in terms of objectoriented programming when you're
[59:42] coding with go but if you want to relate you can think of this as encapsulation so for this to work we have to make this
[59:51] Capital case we make this Capital case and now if you hover over it there is a variable there is a constant uh named uh
[60:00] pi and it is a flow type we will explore data types soon and now if we compile it we can see the result here it prints
[60:09] successfully because we are now accessing it using a capital case letter instead of the small case because a
[60:17] package data types are only accessible outside of the package using capital letter okay that's something to remember
[60:25] in this example we are uh looking at custom functions the main is also a function but there will be thousands and
[60:33] millions of other functions in a uh typical life cycle of a program now we are looking at one of those functions
[60:40] how to define functions in go now this is the structure a function follows first we have the keyword funk that's
[60:47] how a function starts then we have the name of the function whatever name uh typically we give a function the name of
[60:55] the function then we have a brais inside which we'll have parameters and the parameters will follow the structure the name of the
[61:04] parameter and the type comma the name and the type okay that's a structure will follow for parameters then we will
[61:12] explicitly have to define the return type of the function it is mandatory to Define what type the function will
[61:21] return now we'll explore data type soon so nothing to worry just for focus on the function part here we'll Define the
[61:29] return type here then we'll start a Calis in the same line then we'll write the all the statements here and we'll
[61:37] end the cusis this is how the typical structure of a function looks like and now we can call the function uh inside
[61:44] print Ln and we can provide two arguments of type integer because we have defined is an integer type because
[61:53] go is a statically typed language which which means all the types are verified and they are checked during
[62:01] compile so now if we try to provide a string here and if you hover it says cannot use h on type string constant as
[62:09] an integer value in the argument to add so it is since it is a statically type language go is a statically type language we cannot use we can only use
[62:18] the defined data types that a function accepts we cannot use random any data
[62:24] types so it has to a an integer okay now if we run this we get the result 49 42 +
[62:32] 7 49 and that's pretty much all you need to know about functions how to define functions so this is the structure you
[62:39] have to remember it will have a fun keyword the name of the function then the parameters inside the braces the parameters will follow the structure of
[62:48] name then type name then type then it will have a return type and inside it all the statements now we can modify
[62:56] this function a little bit because both of the parameters of type integer now
[63:02] what we can do is we can write X comma y integer now this is also an accept acceptable form uh of writing function
[63:11] parameters but in my opinion in my opinion the I prefer the earlier type because it on the first look it
[63:19] explicitly says X is of type integer and Y is of type integer now it is a little
[63:25] easier to our eyes it is more readable and less likely someone will misunderstand by looking at this just my
[63:33] preference but of course you can write the other way also you if both the parameters of the are of the same type
[63:40] then you can get rid of the type of the first parameter and add it to the end of second parameter okay that's the all
[63:48] about the structure of the function go has a feature that it a function can
[63:55] return multiple values from inside it and to demonstrate that here we have a function called swap it takes two
[64:04] parameters and it's in the uh merge form where both the types both the parameters are are of type string so we have
[64:12] removed the string type uh from after X2 we have mered it here after y okay it
[64:20] takes two parameters X and Y both of them are of type string and it returns two values and when we return more than
[64:29] one value we have to add braces here okay if it's a single value we can write just string without the braces if it's more than one value we have to write
[64:37] braces here it returns two values both are of string and what it basically does since we are swapping it takes X and Y
[64:46] and it returns Y and X okay and we can use the swap function here and we provided two arguments one is hello and
[64:55] second is Vo in this sequence and we can take the values returned from this function so it
[65:02] returns two values now we can use this structure uh the comma separated variable structure to read both the
[65:10] values return by the swap function into these new variables now we'll get to What's Happening Here what's happening
[65:17] here soon but for now let's just focus on the multiple return values a function can return multiple values and to read
[65:25] that we can use this structure a comma separate list of new variables and both the values will be uh read into these
[65:32] variables in that sequence so y will be inside a and X will be inside B now W will be inside a and hello will be
[65:41] inside B and if we try to print it when we run this program we get W hello instead of hello world okay now what the
[65:51] only thing to focus here is go has the capability to return multiple values from a function okay now there is
[65:59] another way to define your return values uh in a function so we have a function
[66:06] split here which takes one parameter of type integer and the parameter name is
[66:12] sum and it returns two values of type integer but instead of writing it like
[66:21] this int comma int we have written it like this we have what we have done is we have named those return values with X
[66:29] and Y and with this with this structure what happens is when we name our return values those two variables are
[66:38] initialized they are initialized with their zero values since it is an integer type now with the start of the function
[66:45] before anything is executed before anything is executed before the first line two variables are implicitly
[66:52] declared now we have xal to 0 y = to0 now because of that if you see
[66:59] here we are not initializing a variable in we are directly assigning it we'll get to the variables right after this
[67:06] but for now let's focus on the return values part we are both the values are implicitly initialized and now we are
[67:14] assigning values to those two variables X and Y okay we assigning this now because of that we now don't have to
[67:23] write return X comma y we don't have to write like that we can just write return
[67:30] and what the program will do is it will return X comma Y in this format in this format from the program body whatever
[67:39] the X and y's values are and if we try to run this program we are getting 7 and 10 after the calculations now this is
[67:47] something go supports out of the box but my uh suggestion is you should not use this format I I have never used it I
[67:56] don't want to use it because it is very difficult to track uh so let's say it's a very large function and you are at the
[68:04] end of the function and now you look at this return okay and now you want to understand what this function returns now you go to the first part of the
[68:11] function you look at the X and Y and now you try find those variables in the function body now you have to track a
[68:20] lot of stuff to understand the flow of the program it just makes things more complic ated then they have to be so for
[68:28] that reason I prefer to use the explicit return type so in this case what should ideally happen is we should just do int
[68:37] and we should initialize these variables like this we'll get to the initialization variable part right after
[68:45] this now I should do X comma y now if you run this program here again getting 710 now if you read this this is much
[68:52] more rable we are initializing two variables and we are returning X comma y okay the implicit return feature is not
[69:00] very readable and it is prone to mistakes so you should know that they exist but you should not really use them
[69:09] unless you would want to then feel free to now let's understand about variables okay now this is how we declare
