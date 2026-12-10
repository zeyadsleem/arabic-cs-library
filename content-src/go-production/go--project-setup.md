---
title: "Project structure and monorepo"
lang: en
chapter: go
slug: project-setup
video: E4CSP_KixPM
start: 601
end: 2850
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=601s"
---

[10:03] plate. Go to create a new folder called Let's say go boiler plate. Let's open
[10:10] this in cursor. Great. Now we have an empty canvas. Now we'll be using a monor repo and I'll explain why we are using a
[10:20] monor repo towards the end of this boiler plate video because I actually have to show the use case why we are
[10:29] doing it. But in one line if I have to answer it, we want to make use of some of the tools from the typescript ecosystem. uh tools like a zod and ts
[10:38] rest for our open API contract and for providing a type safe client if we build a front-end application for those use
[10:46] cases we will be using a monor repo so that we can keep our back end all our packages all our front end in a single GitHub repository we'll create a folder
[10:55] first for back end and then there will be an another folder for packages here
[11:03] we'll keep our zord open API all the other packages. Now at the root of this, we actually want a package.json because
[11:13] we are making this a monor repo and we want to run some scripts at the same time and we want to make use of some of
[11:21] the utilities for that. So I just npm let me just do npm init y and we have a
[11:28] an empty package.json. So the name is fine. Let's go boiler plate. We don't really need the main keywords. We don't
[11:37] need author. We don't need since this is a monor repo. We will need some of the keys to manage that. So I'll just add
[11:45] that here. We can go ahead and remove these because we are not really making use of all these features for managing
[11:53] the package. Now we'll be using bun as a package manager. So if you don't have it installed, you can follow any
[12:00] installation guide for bun. And the node version is at least 22. And if you are working on a monorreo, we have something
[12:09] called workspaces. And depending on which package manager that you're using, npm, pnpm or bun, they all have
[12:16] different different places to keep this config. If you are using pnpm, then you'll have to create a file called pnpm workspace. But for bun, we can keep it
[12:25] in the package.json. Okay. And we'll also need some scripts that I have. I just paste here and these are scripts
[12:34] which if we run in the root folder which is the parent folder which contains back end and other packages. If you run these
[12:42] scripts let's say we run lint or format then what it will do it will go through all the packages listed in our packages
[12:50] folder which we don't have now but we'll have later on. And if we also have a front-end app, then it will also go
[12:58] through the front end app and it will run the script for formatting the front end app. We won't be using it for now,
[13:05] but we just add it here in case we need it in the future. And in case you are not familiar with the JavaScript
[13:13] ecosystem, the TypeScript ecosystem, the front end side of it, then that's also fine. uh we are not going too much deep
[13:21] into that part of the ecosystem but only some of the essentials that we'll be needing after this let's install two
[13:29] packages I already have bun installed so I can run these commands so we'll add bun add
[13:37] we'll need turbo with turbo repo for managing our monor and we'll also need typescript these two are installed here
[13:44] in dev dependencies and we also created a burnt the log file. Another thing that we'll need is a turbo.json
[13:53] for managing some of the tasks tasks like formatting, linting and starting the dev server or running a build
[14:02] script. And this is something you can get from the official documentation which I have also copied from. Again, we'll not be using it here as of now.
[14:11] We'll use this towards the end of the poly plate. But we'll just but since we are building from scratch, I'll add whatever we need in the root folder.
[14:21] Another thing that we'll need is a git ignore so that we can add a few files
[14:28] folders which should not go into version control. So the name here is go boiler
[14:36] plate and I am adding this one here because since the name of our project is go boiler plate when we actually build
[14:43] the project it will create a binary an executable binary and the name will be go boiler plate that's why I'm adding it
[14:50] here so that we accidentally don't push that into our version control that's all about get ignore and the last thing that
[14:58] we need is a readme file right readme For now, we'll just write go. That's
[15:06] fine. We don't need to add more information. For now, we'll come back to this later. That's all about the root
[15:14] folder. Everything that we need to add here. Now, we can jump into actual Go back end. And for the back end, we will
[15:22] be following the standard project structure. We search Go standard project
[15:29] layout. you'll find this GitHub repository and it gives you some of the not rules exactly but some references
[15:38] about how you can exactly structure your go back end or any kind of go application not necessarily limited to
[15:45] your back end it can be a CLI also or a library also I have not strictly created the project structure according to this
[15:53] but we'll be following most of the rules so going back the first folder that we'll need inside this is cmd and inside
[16:04] cmd we'll create another one and the name will be go boiler plate. Usually the idea is inside cmd we'll keep the
[16:13] main file the file which actually starts your server and that will in turn create the executable that we will use later.
[16:21] Inside cmd the folder we create we named it go boiler plate because the name of our project is go boilerplate. So that
[16:28] is another pattern you can follow. And inside this there will be a main.go file but we'll come to that later on. Then
[16:36] again inside back end we'll create another folder called internal and internal will contain pretty much all the logic related to our application
[16:45] everything uh the routing the handlers services repository database configs loggers everything we'll also create av
[16:54] and we will store all our environment variables inside envo
[17:02] sample because thev we are not exactly pushing into git. Inside sample we can document what are the variables that we
[17:09] are using so that if someone new joins your project they can refer to this file
[17:16] and add all those variables. Then again we'll create another g ignore and this
[17:23] particular g ignore is for our go application. This the one that we
[17:29] created in the root is for mostly the typescript ecosystem and also the some
[17:36] of the go files but just to be safe we are creating another git ignore file so that we can keep it limited to all the
[17:43] go specific outputs and go specific things that we want to ignore from g.
[17:49] Then we also want to create a file for lending our project and this will be
[17:55] golang ci and this is the content. Lending is
[18:02] optional I would say but since we are going with a production grade project lending is something we should try to
[18:10] implement. We'll not try to stick to it very strictly but we'll just keep it here just to complete the boiler plate.
[18:18] But of course you can go ahead and run lintings and fix all the lint errors if you have enough time and you don't need
[18:25] to understand all the different configs what all of them do. I have copied it from the official documentation. There is a section on recommended settings and
[18:33] there are also a lot of GitHub repositories where people have recommended that these settings work better. So not something even I don't
[18:42] understand pretty much all of them. I I know what some of them do but not important. Then we'll again create
[18:49] another readme file which will have information about our back end not the whole project for now we'll just add it
[18:58] here. And the last thing that we need to do is make this backend folder a go module so that we can install different
[19:05] different libraries and this whole folder just the back end folder will behave as a go module. Let's just cd
[19:12] into the back end. And this is the command you can try. Go mod init. And the practice is you have to prefix your
[19:22] project name with whatever version control that you use. So in our case it is github.com and my username/
[19:32] the name of the project says go boilerplate. And if you run this, it creates a go.mod file with the current
[19:40] version of Go that is installed in your system. By the way, if you are working on this, I am assuming that you already have Go installed in your system. We'll
[19:49] not be going very basic into explaining every single thing. Assuming you have done your research, not the first time you're hearing about all these terms.
[19:58] Now that we have our go.mod file, we can install different different packages libraries in our project. Now the last
[20:06] thing that we need in the root of our back end is a task file. file doty yam.
[20:13] Now if we look up what is task? Task file is basically a tool for executing
[20:20] different different commands and different different workflows. It is a alternative to make. Make is very famous
[20:29] for these kinds of stuff. If you you must have already used it if you have worked in the Go ecosystem or C
[20:36] programming and other ecosystems. But task file it provides a cleaner syntax and it is a modern alternative to make.
[20:45] There are not a lot of differences but I felt that the syntax of task file is a little lighter. It does not contain a
[20:53] lot of concepts that we don't really use on a day-to-day basis. So instead of make we are using task file and the
[21:00] reason we are using it because we every time we want to execute something let's say we want to uh run our server then we
[21:08] have to do something like go run and cmd then the name of the project then main
[21:17] go something like this. We want to abstract this out. We want to make this a shortcut. So we can just say that just
[21:24] run task run then it will start our server. So that's the reason we are using task file and a lot of other
[21:31] commands related to databases and uh running our linting testing things and those things. So the content of task
[21:39] file is going to be this. I'll just explain briefly because there is not a lot of deep syntax here. You can go
[21:46] through the official documentation once but you don't really need to. You can just copy and paste this file in your
[21:53] project and use it forever. I have created it once and never even made any change in this. So not something you have to put more effort into learning.
[22:03] Also you can consult things like LLM's claude and chat GBT to help you out in this. Just to explain what's happening here, we are creating a variable here.
[22:12] me select this Alfred instead of Alfred I'll make it boiler plate DBDSN and
[22:21] again let me search for Alfred this is also go boiler plate then here also we
[22:28] have to change and one more reference you can just copy paste here right so what's happening here is we are creating a variable and we are saying we'll be
[22:37] reading this variable from environment from your operating systems environment variable And we are creating a couple of tasks. These are the workflows we are
[22:46] declaring. The first one is help which basically prints out all these tasks and how to run them and information surrounding them. Then second is a
[22:54] utility for confirming whether you want to proceed with a task or not. For example, for things like applying
[23:02] database migrations which is a sensitive task is something a lot of things can break because of that. That's why we are adding a confirmation there that are you
[23:11] sure you want to run this command. So this is a utility which we can use for other tasks. Same way we are using this
[23:18] task called run which basically runs this command go run and the whole project. So it will start our server for
[23:27] migrations new. It uses this command line utility called turn which is a database migration tool and it goes to
[23:34] this folder. It creates a new migration file with a new serial number and we can write our SQL migrations inside that.
[23:43] Same way the migration up command this is for the turn command line utility to go inside our migrations our migrations
[23:52] folder whatever files that we have created inside migrations and it will apply all those SQL statements on our
[24:00] database. Okay. So if we did not have this where we can just write task migrations up we would have to write all
[24:08] these things every time we wanted to up all our migrations apply all our migrations and that is the reason we are using this task file. Same way we can
[24:18] just write task space tidy and it will run all these commands. It will format all the files in our project. It will
[24:25] run go mod tidy which basically cleans up our go.mod file so that unused dependencies get deleted from our go domod file and other verifications.
[24:36] That's pretty much all about our task file. When we are ready to run our server, we can just try task space run
[24:43] and it will start our server. And that's all the files that we will need in the root of our project. Now moving on,
[24:51] where should we start from? Let's start from the main file inside go boiler plate. We'll create the first file which
[25:01] called main dot and we want to name this as package main because when we actually
[25:08] execute this file we want to create an executable and we want to run this particular application. That's why we're
[25:15] naming it package main because Go looks for a file which has package main so that it can generate an executable from
[25:24] that and it will have a function called punk main. We'll add more code in this later on. But just to show you that it
[25:34] works, let me just add a print statement and go back. Clear this. Let's run our task. And you can see that we have hello world runs this particular command.
[25:44] Whenever we do task run does go run cmd go by and that's why we see the results.
[25:52] Okay. Now that we know our server is running successfully not server yet but our program we can start configuring our
[26:00] back end. We'll come back to the main.go file in the end because main.go the whole purpose of main.go go is
[26:08] initializing all the other services, all the other modules and actually starting the server. So we'll have to build out
[26:16] all the other modules first before we come back to the main.go file. Okay. So the first thing let's create all the
[26:23] folders that we will need inside internal. The first one we'll need is config and inside this we'll store all
[26:30] the logic related to our config management and next one database for storing our database migrations our
[26:39] database connection logic etc. Next up we have errors for storing all our custom errors and error handling logic.
[26:48] Next up we have handler storing our handlers. Then we have lib. Now this is
[26:54] a folder which is just there so that we can store any other modules which does not really belong anywhere. So it is
[27:03] kind of a library that we'll be using across our application. So if we come across any kind of logic like that we'll
[27:10] keep it inside lib. Then we have log is very important module which we'll be using everywhere in our application.
[27:18] Next we have middleares. We'll store all our middleares here. the global middleware, error handling middlewares,
[27:25] the request ID middlewares and every kind of middleware and all the other middleares and model. This will contain
[27:32] all our goss which has a one to one mapping to our database tables and it
[27:39] will also contain all the DTOs. DTOS basically mean that what does the input structure looks like and what does the
[27:47] output looks like. Those are called DTOS data transfer object. so that we have a structured way of dealing with what
[27:54] comes inside for an API method and what goes outside. Then we also have repository where we will store all our
[28:03] database queries and different different modules in our app. Then we have router server. Server will contain the actual
[28:12] logic which spins up a new HTTP server which we will call in the main.go file.
[28:18] Then we have service. Service is basically the second layer. The handlers deal with validations and passing
[28:24] whatever data the service needs. So that is the first layer. The second layer is service which actually calls the repository methods which is the unit
[28:34] level methods and deals with all the business logic. So we'll keep all our services in this folder. Then we have
[28:40] another called SQL error. This will contain all the logic for handling different database errors. We also have
[28:47] testing for keeping the common logic the reusable logic that we'll be using for
[28:54] writing our tests and we also have validation for containing all our logic related to validations. We will also
[29:03] need in the root of our application we'll need a folder called static. This
[29:10] will contain open API dojson file which we'll be generating. We will not be writing any open API contracts by hand.
[29:19] We'll be generating it. But static will contain it so that we can serve it and start a server and test out our APIs. So
[29:28] that's pretty much all the folders that we'll need in our internal folder for keeping all our logic. So let's start
[29:36] with config. Let's create a file called config.go.
[29:40] And it automatically takes the package name as config. And inside this we'll store all the ghost trucks and we'll
[29:47] read whatever environment variables that we have from env. And we'll store all those values inside ghost trucks and
[29:55] we'll reuse it across the runtime of our application without reading from environment again and again. We'll read
[30:03] it once when the application starts inside main.go and we'll reuse it everywhere. For this we will need a
[30:11] strct say they named str config for now we'll keep it empty and we'll create
[30:17] other strcts the child strrus so that the primary str one the config strct
[30:25] this stays clean and we can neatly organize what particular strruct deals with what part of our config the first
[30:33] one is let's say primary this is going to be a strct And we want to keep the
[30:40] name of the environment here. The type is obviously going to be string. And we'll need some struck tags. In gostruct tags, these are called struct tags.
[30:50] Whatever is inside the back ticks. And in go struck tags play a very important role when it comes to reflection.
[30:59] Reflection is basically understanding the structure of a data during runtime and using struck tags. It is one of the
[31:08] techniques using which we can add some metadata about a strct and use that during the runtime to perform some
[31:17] operations. So each library can define some kind of key using which we can pass some metadata. So since we are using
[31:26] this library called con using this particular tag we can pass some data to the strct which the library is able to parse and perform various operations.
[31:36] Same way the validate tag is associated with the validator package that we'll be using for performing our validations. In
[31:44] primary we'll just need one variable for keeping track of what is the environment that we are running in currently. The
[31:52] second one we'll need is the server config and this will contain the port.
[31:57] What is the port that our server is going to be running on? Usually it's 8080. Then the read timeout, timeout,
[32:05] idle timeout. These are the timeout values. If you have a long running HTTP request, let's say you are running a
[32:12] image generation query using some kind of open AAI API and that request takes more than a minute more than around 1.5
[32:20] minutes and you have configured your server timeout as 60 seconds then after 60 seconds the request will end and your
[32:30] client whatever front-end client you're using whether it is Postman, Insomnia, some kind of app, web app, you you will
[32:37] get an error of 504 that a request timed out. But if you have configured the timeout to be let's say 180 seconds then
[32:45] the request will continue to run and you will get the result on the client side.
[32:50] So timeout values are something we have to configure so that we are conscious about what exactly is the default
[32:57] timeout of our servers. And the last one is the allowed origin of course. A course is a mechanism which prevents web
[33:06] browsers to access resources from a different domain in a particular domain.
[33:12] Okay, you can get more information about how this whole course thing works in the HTTP video of back and from first
[33:19] principles. We'll not go too deep into that. But using this we can pass an array of domains that we want to allow
[33:27] from server side. Usually we pass our front-end domain here so that we don't get course error when we are making some
[33:34] kind of API call. And the last one we need is the database config. Now these are some of the parameters that we'll
[33:41] need to connect to our database. There's the host. There's a port where your database is running on. Then the
[33:48] username, the password, the name of the database, if SSL is enabled or disabled, the maximum number of open connections
[33:56] we are allowing, maximum number of idle connections, and some other parameters.
[34:01] Next up, we'll also need O config for storing secret key. For this, I forgot to mention, but for authentication,
[34:10] we'll be using clerk for the authentication provider. Even though I did start out with a completely manual authentication and authorization
[34:18] workflow, but again I did not think it's productive or including all the different workflows and all the
[34:26] different concepts in a boilerplate video. It will take hours to explain and a lot of people will face issues if they
[34:33] miss some kind of step and getting authentication wrong is not a good thing especially if you're building a production system. So we'll be using an
[34:42] authentication provider. We'll be using an authentication provider for this boiler plate in pretty much all our future videos so that we can actually
[34:50] focus on our business logic, our backend logic instead of going too deep into the authentication and authorization
[34:57] domains. And now that we have all our different different strcts for different different parts of our config in the
[35:05] final one, we can use this. This parent strct now has four fields. one is primary then server database and o and
[35:14] each have their own str types so that this parent strct can validate whether they exist or not and then going one
[35:23] level deep these strs in turn can validate all the fields that they contain. Okay, now we have the final
[35:32] strct that we'll need for containing all our configs for our app. Then we'll need a function which actually takes all the
[35:40] environment variables and loads it in our config strruct. So let's create a
[35:46] function called load config. And this will return a pointer and an error if
[35:54] there are. Now we're returning a pointer because we want to read all the variables into a strct and we just want to pass it around the whole application.
[36:05] And even though the size of the strct is not big to be considering whether you should use pointers or not but since it
[36:14] is a single reference that we want to maintain throughout our application I feel going with a pointer makes more sense. First thing that we want to do is
[36:21] we want to create a logger and we will use this logger to output some of the events that will be occurring while this
[36:31] function runs. importing zero log and we are creating a new logger and this is a console later which basically means that
[36:39] whatever output that gets generated from this logger it is going to get printed in our console here instead of any kind
[36:47] of other exporters like files or any external log providers and then we are
[36:54] also including timestamp with the logs and finally we are creating a new logger and this logger is going to get stored
[37:01] inside this variable. Next up, we have to create a new instance of conf and we import it on go mode tidy and that
[37:10] should fix the error. Okay, now we are creating a new instance. Then what we want to do, we want to load our
[37:17] environment variables from the env file and we want to load it in our strcts. So for that task for loading from our env
[37:26] we need a package called go.env env and this package provides this function called autoload at the start of this
[37:34] file when this file actually starts getting executed when it reaches this point it will import this function and
[37:41] this function in turn let's say if I run type let's go ahead inside this function
[37:48] and if we open the source code for this we can see that it has an init function and inside the init function it is calling in this go.nv.load.
[38:00] Now the init functions inside go files have a special purpose. Every time you import a new file the way we are
[38:09] importing it now all the init functions inside that file will be run automatically and because of that the
[38:17] moment we are importing it this are variables inside. We don't have the variables yet but all these variables
[38:26] are loaded inside our memory or inside our runtime environment. Next up we are actually loading the environment
[38:33] variables. We have already the instance of conf inside this variable called K and we are loading it and we want to
[38:42] load it from a provider which is an ENV provider which basically means that we want to take the variables which is
[38:50] already inside our runtime environment and those variables we are saying that they have a prefix called boilerplate
[38:58] and prefixing environment variables is very useful especially when you're deploying your application. in servers,
[39:05] Linux servers, inside EC2 or any other kind of setup and you also have other applications inside that server. If different different applications start
[39:14] polluting the environment variables of a particular operating system, sometimes it becomes a problem overriding each
[39:20] other's values. So what we are doing we are prefixing all our environment variables which we are going to load
[39:28] inside our operating system and we are prefixing it with the name of our app.
[39:33] We will add all the variables here inside later on but this is how we are loading it. We are trimming the prefix
[39:41] which basically means we are cutting out this part and whatever comes after that we are taking that we are converting it
[39:48] into lower case and then we are loading it inside our strcts. So something like
[39:54] a capitalized prefixed variable will be converted to something like this a
[40:01] lowerase snake format. Before this, I think I forgot to add another config
[40:07] which is a strct which we need for managing our radius instance. It will contain the URL of the radius instance
[40:17] and we also need to add it inside the mainruct. Let me just add it here. Not here. Let's add it here. Okay. Now
[40:26] moving on. After we have successfully loaded environment variables inside this K instance. Now that all our variables
[40:34] are inside this K instance, we'll just go ahead create an instance of our config, the parent config using this
[40:41] syntax. And what we'll do, whatever variables that we have loaded and stored inside this K variable, we'll try to
[40:49] marshall that inside our this strct, our parent strct which contains other children strcts and they contain more
[40:58] fields in. And we load that inside the main config. All the values that we have read so far. After this, we should go
[41:06] ahead and validate if all the values that we have provided they are present or not. If any value is missing or not.
[41:14] For this, we'll need this package called 10. We have to run go ids the package and adds the check sum entry inside go.
[41:25] We are creating a new validator instance and we are validating this config this main config according to all these rules
[41:33] that we have added. We have only added this one rule which is required. This should be present. We are not drilling down on this should have these many
[41:40] characters and all the other conditions that we can add. We are keeping it simple. It should be present and that's
[41:47] all that matters. If at this point the validation fails then we are doing a log dot fatal and log. Fatal basically means
[41:56] that our application is going to raise a panic but it will raise a panic with a message that config validation field and
[42:05] if there are no errors then we'll just go ahead and it return main config error will be nil and this is how we load all
[42:14] our configs from envct which we'll be passing around throughout our application and since we are already
[42:23] dealing with configs let's just also add the config that we need for our
[42:30] observability setup. For that we'll create another file because it contains a lot of logic and we don't want to
[42:38] pollute this file with all the observability related configs poke the package will obviously be config since
[42:46] the folder name is config and I'll just go ahead and paste the whole thing here and then we can see what all we are
[42:53] doing it. Okay, now we have a strct which is again a parent strct and it contains all the configs related to
[43:01] observability. Now when we are actually using these configs I'll be explaining what all these different different variables different different fields
[43:09] actually do. For now let's focus on how we are actually loading the configs.
[43:13] Inside observability we have a couple of fields. First is the service name and inside this we'll write the name of our
[43:22] app. For this we'll just pass boiler plate environment. What is the environment? Whether it is local or
[43:28] whether it is production. Right? The logging config. This is another strct.
[43:34] All the configs related to New Relic the service provider that we are using for our observability needs. Pretty much all
[43:41] the logging, monitoring and observability needs. All the configs related to that will be inside this.
[43:47] Then our health check configs will be inside another strct. Inside logging we have three fields. What is the logging level that we want for this environment?
[43:57] For development we'll keep this as a debug level and for production we'll make it as info level. And format for
[44:06] development we want the log formats in console and in production we want them in JSON. Then we have a slow query
[44:14] threshold. This is a parameter that I'm not sure whether I'm using or not but
[44:21] the whole point of adding this was we are obviously monitoring all the database queries all the database
[44:28] executions throughout our application and if for a particular database
[44:34] operation the execution times crosses a particular duration let's say usually we
[44:41] expect the execution time to be under 400 millconds. But if for some reason it
[44:48] exceeds 800 milliseconds, then we want to perform some operation. We want to log the event and we can see that in our
[44:57] observability dashboard in our New Relic dashboard and that's how we have that's why I had added this video. We'll we'll
[45:04] see if we are using it or not. If you're not then I'll just go ahead and remove that. Then we have New Relic config
[45:11] service which we'll use for all our logs, monitoring and observability. It needs a couple of configs. One is the
[45:19] license key of course for initializing the service and using the service. Then a couple of flags to make sure we are
[45:26] forwarding the logs to the service. We are also forwarding the traces to the service. And if we want to log all the
[45:34] debug related details for New Relic, usually we keep this disabled unless we are facing any kind of issue related to
[45:41] Newur so that we can dig down more. Then we have our health check related configs. What are the different things we want to keep in mind while we are
[45:50] running our health checks. We need health checks so that other services can constantly monitor whether our
[45:58] application, whether our server, whether our databases, whether our radius instance, all these things are running
[46:04] normal or not. That's the use of health checks. We are creating a function which is called default config. If
[46:13] observability related data is not provided inside our MV file, then we are creating some default values. Let me change this to boiler plate late.
[46:23] Environment is we are keeping the default as development log level as info. Format is JSON threshold is 100
[46:30] milliseconds. Then these are the new relic related configs and these are the health checks related configs. Want to
[46:37] check database and that is for now. And as we add more services into our app, we'll also add more health checks here.
[46:45] Then we have a function here for actually validating our configs that we have from our environment and we have a function here for getting the log level.
[46:55] So depending on our environment whether we are running in production or development we are changing the log level. So if it is a production level
[47:04] environment then we are keeping the log level as info and using this function we can fetch that and for development we
[47:11] are keeping it as debug. Then another utility function that we are using to quickly check whether this environment
[47:19] is production or not. Great. That's all about our observability config and we
[47:27] want to integrate that inside our main config. Now the first thing that we want to do is embed that strct here. Now we
