---
title: "go.mod file"
lang: en
chapter: go
slug: module-and-main
video: tgGNwG_UxFo
start: 1671
end: 2683
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=1671s"
---

[27:55] before I explain all the concepts let's just run the program to see if it works as expected or not so to run a go
[28:03] program we can do go run and the name of the file and we can see in the console
[28:10] it says hello world uh by the way this this character uh this is in Chinese which means world and I will explain
[28:18] soon uh why did we write it in Chinese instead of just uh W in English Okay now
[28:26] first thing that we see here here is a go. mod file now what is a go. mod file if we look inside it we have a couple of
[28:35] lines the first value is the name of the module or the name of the project you can imagine and the second value is the
[28:43] current version of the go or the version of the go that the project depends on uh it does not necessarily mean this is the
[28:53] version that you have to install in your uh system but this is the version that this uh project that this program
[29:01] depends on this particular version of the go okay that's what it means now why do we need a go. mod file in the first
[29:11] place it has a couple of U use cases first thing if you have a project then obviously you have to name it something
[29:19] and you have to document the name somewhere so that is the natural use case of a name for a project and that we
[29:28] can record here in the first line of the go. mod file the name of your project now as convention the name should be
[29:36] unique and it should have a prefix with your coding code hosting provider and by
[29:43] code hosting provider I mean it can be GitHub or gitlab or bid bucket or anything that is by convention because
[29:51] because a go program or a go project can be of two types it can be of of two
[29:58] types now first type can be an executable executable and the second type can be a library or we can call it
[30:07] in ghost terminology a package now an executable program is something that we run for example since we are learning
[30:16] about backend Technologies our programs our go projects will be in the category of executables because we'll write the
[30:24] code and we'll run it we'll run it in our own system and and that's how it will work that's why it's an executable
[30:31] in the same way for people who build libraries or packages those are the code
[30:37] that get imported into other people's go projects for example there is a there are lot of packages in the standard
[30:45] library that we will see soon that we import into our project for example fmt
[30:52] that we'll soon see is a package provided by the GH standard Library which means those are the programs that
[31:01] we uh those are the code that we do not have to explicitly install in our project they are available to us by the
[31:08] G and them now those are the packages that we use in our proog program or in our project oh they fall under the
[31:16] category of packages in the same way we also use a lot of external packages for building web servers for doing
[31:24] validations or for managing our configs a lot of packages that we will use when we are building projects right those are
[31:32] called packages because someone has built them and they have distributed it in GitHub or other hosting providers and
[31:41] we can import it into our project which is an executable because we are running our project and we are importing the
[31:48] packages so you import packages and you run executables those are the two major categories that you have to notice don't
[31:57] necessarily have to remember because obviously you'll be mostly working with executables if you're building back ends that's something to remember okay now
[32:05] here we are building an executable okay so next after these two lines the name of the module and the current the
[32:14] version of the go language that the project depends on later on this will also have all the dependencies of the
[32:21] project all the external packages that this project depends on that will also be requ reced here in the go. mod file
[32:30] so by Convention as I said the module name should be a name of the project
[32:38] prefixed by the code hosting provider so ideally ideally if we delete this go mod file let's delete this we can generate
[32:46] it again using the command go mod in it by convention this is how you name your
[32:53] projects do.com SL my username shly
[33:03] slbs and a go. mod file is generated here and the module name is taken from the command so this is a conventional
[33:12] module name of a go project or a go module okay that's all you have to
[33:19] remember about go. mod files it has a module name which is the name of the project prefixed by your code hosting
[33:26] provider it has has the go language dependency that the project depends on and it has external dependencies
[33:34] recorded here with the version numbers so that so that uh over the time when we are adding external packages so okay
[33:43] let's just see a real world example then I can explain better now if we go here this is a project called figher uh it's
[33:51] an open source project for a platform feedback management platform and it has very
[33:58] uh good go code in my opinion uh they follow a lot of uh conventions a lot of
[34:05] idiomatic go uh writing practices that's why I often uh come to this repo and I
[34:12] study it for Learning and for referencing code and different kinds of stuff during the course of our videos we
[34:21] will be following some of these uh good open source repositories so that I can show how the these Concepts work in the
[34:28] real world so that you don't have any abstract idea or hypothetical ideas about how these Concepts work we will see exactly how they work and how you
[34:37] will use them and yep so let's just see how the go. mod file looks for a real
[34:44] world project so again as I said this is the name of the project fider prefixed by the code hosting provider which is a
[34:52] github.com and this is the organization name or username whatever is applicable and this is the version of the go that this project depends on or the minimum
[35:00] version of the go uh minimum version of the go language that this project needs after that we can see these are all the
[35:09] external package dependencies of this project with the exact version number so
[35:16] when we run this command called go get go space get Space the package name for
[35:23] example we run go get get up.com aw/ a SDK go when you run this command it it
[35:31] appends that package in the go. mod file with the version number with the latest version number or if you specify version number it appends with that version
[35:40] number in the go. mod file so that the next time we share our code in the hosting provider and someone else in our
[35:47] team they fetch the code they clone the repo in their local and they can run the command go Mod download and all the
[35:58] uh packages with the exact version numbers will be patched in their own local system and they can use the
[36:05] project without explicitly doing goget this goget this goget this goget this with the EXA version numbers they can
[36:13] just run one command and all the dependencies will be installed so that is one advantage of using uh recording
[36:20] all the dependencies of your project in one file go. mod file those are the three major use cases of a go. mod file
[36:29] it has your project name it has the minimum go language dependency and it has all the external packages with the
[36:36] exact version numbers that's all you have to remember you we won't have to manually change contents of this file
[36:45] because we'll be mostly running uh commands that will make changes here unless we want a specific version of any
[36:54] package then we can come here and make some changes in version numbers otherwise we will most likely never touch it okay that's all to know about a
[37:04] go. mod file in a basic example and in a real world example now let's go back to our example now let's jump into the
[37:13] main.go file okay now couple of things to notice here we have a package
[37:20] declaration we have Imports we have a function which name is main we are using
[37:28] the imported package here and we are calling this function print Ln and we are passing a string which gets printed
[37:35] in our console okay that's what happening here now to dive deep into
[37:42] what exactly is happening we have a main.go file okay the first thing is the package Declaration of a package called
[37:50] main packages in go are there to organize our code in a meaningful way uh
[37:57] in a useful way because what happens uh if you just write your code in one big file you keep writing you keep writing
[38:06] you keep adding functions and you use all the functions in the same file it works uh if it's a small program you
[38:13] just want to run one script it works and it works quite effectively but the moment the program starts getting bigger
[38:21] you add thousands of lines you add millions of lines you had billions of lines at that scale the program will get
[38:29] impossible to read and it will get impossible to debug and naturally that's why a lot of programming languages have
[38:37] different different techniques to organize code in a meaningful way if we come from JavaScript we have imports and
[38:43] exports uh commonjs modules and esm modules and all these Concepts in go we have modules and packages uh module we
[38:52] already saw if you're starting a new project we'll run one command called go mod mod in it with a unique project name
[39:00] prefixed by our coding code hosting provider that's all about modu you never have to think about module in a project
[39:08] ever again assuming you are working in a typical backend based project not uh on libraries now second thing is uh second
[39:16] thing in the hierarchy comes packages and that's pretty much all uh go has to offer in the uh code management uh
[39:24] department so packages now the rules are every go file every file that ends with
[39:32] the extension. go it does not matter what the file name is every go file will start with a package declaration it will
[39:39] declare which package it belongs to okay typically uh in a big project a project
[39:45] which uh follows uh a typical go project structure the directory the folder name
[39:55] of the the folder name Will often match the package name now that's the first line the package declaration it says
[40:03] that this file this file belongs to this package called main now the rule is if
[40:10] you are building an executable a program that will run in your system or in a cloud or anywhere
[40:17] program that will run it is a kind of a script which will run and it'll have outputs and logs and all if it's an
[40:26] executable it has to have one main package and inside the main package it
[40:33] will have a main function and why is that because this function is the entry point of the program and by entry point
[40:42] I mean when we compile this package or when we run this package this is where the execution will start and the main function will call other functions and
[40:51] it will have different different components and all but this is where the program will start executing from okay
[41:00] that's the rule an executable then it will have a package Main and it will have a main function now the directory
[41:08] structure and the file structure we'll focus on later when we are uh studying other projects or when we are building projects for now just focus on this part
[41:18] uh the code part not the folder structure and file I will explain what is the ideal way to structure your files what is the ideal way to structure
[41:26] folders and all will follow all the idiomatic go uh recommendations okay that's all about package package are a
[41:34] way to organize our code to divide our code in different different files so that it is easier to manage okay and it
[41:41] also offers some kind of uh properties like encapsulation and all that we will see soon next line next line we have a
[41:50] import statement which Imports a package from standard library because because our project name is uh github.com
[41:58] pggs okay pggs since we are not importing from our own module from a different package and we are not
[42:07] importing from an external package this does not have any prefix or anything which means it is coming from standard
[42:13] Library that's just how you can understand if it is coming from standard library or an external package by looking at the prefix the hosting
[42:22] provider if it's there or not because all the packages from the standard Library from the go own standard library is uh
[42:32] already defined in your go run time you don't have to explicitly install them you still have to import them but you
[42:39] don't have to install them so the second part is the Imports we are importing the package fmt now the package fmt has a
[42:49] lot of functions functions all related to print or string manipulation everything related to strings for now uh
[42:56] that's all we need to know we'll see what are the different different functions provided by this package fmt but now we will just look at the print
[43:04] Ln function okay that's all about inputs next we have a function now functions people who are familiar with programming
[43:12] Concepts functions are a way to group logically related code statements or Expressions so that this function is
[43:20] callable and this function is grouped into one segment something like that that's a typical definition of a function that we don't need to
[43:28] understand in a very deep way it's just a function and the name of the function is Main and as I said every executable code has to have a function name main
[43:37] because that is the entry point and now inside that we are running this line and this is using the imported
[43:46] package fmt Dot and using the dot we can access the variables the different
[43:53] different functions of a package that the package exposes okay and here is this fmd do print Ln and we are passing
[44:02] this string hello in Chinese world and we can see the string when we run it when we run the program now the thing
[44:09] another thing to focus here this P here is in capital letter this is not small p
[44:16] and that is important it is not case insensitive this is definitely case sensitive and why it is capital we'll
[44:24] explore soon but that's something to notice here whenever you are accessing functions variables interfaces structs
[44:31] any data types from a package from a different package it always will be in
[44:39] capital form the first letter that's how we know that is exposed okay otherwise
