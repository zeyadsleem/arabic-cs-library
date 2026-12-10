---
title: "Database and migration logic"
lang: en
chapter: go
slug: database-and-errors
video: E4CSP_KixPM
start: 2850
end: 4430
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=2850s"
---

[47:34] have a pointer to this because all the configs related to logging, monitoring and observability is optional. That's
[47:41] why we are using a pointer so that we can differentiate whether it is a zero value or it is a null value. If it is not provided a zero value for a pointer
[47:51] will be nil and that's how we can check whether it is provided or not. And we also have to initialize it here. So let
[47:59] me just add it before we return we add this checks related to observability.
[48:04] We're checking if observability related configs are passed or not. If they are not passed, we are creating a default
[48:11] strct using this function. It returns this strct and we are setting the main config observability value to this. If
[48:19] it is passed then service name we are setting manually which is boiler plate environment we are taking from our
[48:28] primary environment from here whether it is production or local or development.
[48:34] Then finally we are validating it according to some rules. This is our validation rules. And after that, as usual, we are returning the main call.
[48:42] And this is pretty much all about configs. We'll not be touching this part as often. It is just a one-time effort
[48:51] so that we are following all the best practices when it comes to loading configs inside a backend system. All
[48:58] this code is of course going in a GitHub repository. So in case you miss something, uh, no need to worry. You can directly refer to the repository that
[49:08] will be in GitHub to cross check if you missed something or did something wrong.
[49:13] And the reason I'm not typing out everything and the reason I kept everything prepared before this video is
[49:22] the obvious reason is of course it it's going to take a lot of time typing out everything. time which can be better
[49:30] utilized creating more projects, projects which deal with actual businesses, actual ideas and more
[49:38] technologies instead of focusing more on syntax. The whole reason I am making this video about how I created this
[49:46] boiler plate and I have created this boiler plate not like overnight or within a few days. I've been working
[49:53] with Go for the last 3 years and this is the boilerplate that has come out of all
[50:01] the experience in the last 3 years. The professional experience and the freelancing projects and the personal I have noticed some patterns. I have noted
[50:10] down patterns from open source repositories. This is the boiler plate or a project structure that I use in my
[50:18] personal project, professional projects, freelancing projects everywhere. And this repository is actually meant to be
[50:26] cloned and get started with instantly with whatever business logic you have, whatever app idea you are building, whatever back end idea you are building.
[50:34] But I made this video so that you are familiar with the different parts of the project and the thoughts the reasoning
[50:44] behind why we are structuring certain things in a particular way, why we are creating a particular file, why we are
[50:53] writing a particular line of code and everything. Even though you're not typing it out, as long as you understand
[51:00] my reasoning behind why we did something, that's more than enough.
[51:04] Eventually, when we build projects 1 2 3 5 even more projects, every time using
[51:12] the same boiler plate, every time going through the same pieces of codes again and again, you'll get the hang of it.
[51:20] Even though some of the concepts some of the patterns that I am doing now is not as clear as you would like it to be but
[51:28] as you're building more using the boiler plate using this particular structure you'll be very familiar with all the
[51:35] different components and whatever doubts you have about different different things they'll all go away eventually
[51:43] right so if you are feeling a little lost then that's okay that's not something I did not see coming it's
[51:49] pretty normal. So just try to watch this video. If you want to follow along, write the code, type it out yourself,
[51:56] then that's great. But even if that seems overwhelming, just try to watch this video, understand whatever and how
[52:06] much as possible, keeping the syntax aside, try to understand the patterns, why we are doing certain things and how
[52:14] we are doing it. Don't worry too much about the syntax as we write more code that will become second nature. Okay,
[52:21] with that let's jump into the next module. We'll write the logic for database connection, database migration,
[52:30] right? We'll need a file inside our database folder. So let's create a file called database.go.
[52:38] The package is of course database because the folder name is database. And inside this we'll have the logic for
[52:46] connecting to our database. And if you have watched the database video in the back end from first principle series
[52:53] then you'll know about this concept called pooling database pooling. So pooling is basically a technique using
[53:00] which a certain number of connections will be open from our back end from the process that is running our back end to
[53:09] the database process. Database is also considered one type of back end. So our backend connects to our database server
[53:17] using the TCP protocol and if we use pooling a certain number of connections will be active and our back end is going
[53:25] to maintain them over time. Instead of every time we get a new request creating a whole new connection making the TCP
[53:33] handshake and going through all the different technicalities by keeping a certain number of connections in hand our app is going to be more efficient.
[53:43] That's the whole idea of database pooling. So what we need first is a
[53:49] strct a data structure where we can store a couple of things and we need two
[53:56] things for our database. So let's create a strct called database strct. First
[54:03] what we need is a pool. We want to store a database pool and it is going to be a
[54:10] type of pool dot pool. And the second thing we need is a log logger because of course when we are trying to establish
[54:18] connection with our database we want to log some things and we are using zero log for that. So is going to come from zero log logger. Now we have two things.
[54:29] Let's clear these errors with go ID.
[54:32] Next up we'll create a variable for the database connection timeout. Every time we want to create a connection to our
[54:40] database, we want to keep a timeout of 10 seconds so that if it exceeds that
[54:48] duration, then we will stop trying and we'll report that there is something wrong. So let's create that variable called database ping time of 10. Now our
[54:57] database connection logic has a dependency on our logger. Since we have not created our logger, I think we
[55:05] should pause here and first create our logger. Then come back and finish this part. So let's create a new file called
[55:13] logger.co. And here we'll add all the logic related to our logging. Now this has a lot of moving parts because when
[55:22] we are talking about logging, it indirectly also includes two other aspects. One is monitoring and other is
[55:30] observability. For observability, we are using this service called New Relic and it offers HDKs and different different
[55:39] tools so that we can properly instrument different parts of our application. And when I say different parts, we'll be
[55:47] instrumenting our database whatever database logic we have. Then we'll be instrumenting the core part the request
[55:55] logger which is the is the middleware which is going to keep track of all our requests. When we instrument that part
[56:03] of our codebase we can cover a lot of scope when it comes to logging monitoring and observability. Now given with given that there is a lot of
[56:12] configuration involved in this file related to all three aspects logging monitoring and observability. So it
[56:19] might seem a little overwhelming but just bear with me. I'll try to explain as much as possible. The first thing that we want to create is a new reel
[56:29] service which is going to be a logging monitoring and observability provider and it comes from this package and we
[56:36] are storing an instance of that application in a strct called logger service. Now we need some way so that we can initialize this service which is the
[56:45] logger service. So we'll create a function called new logger service which will take our observability config
[56:53] whichever the config that we added here and it will return a new logger service using that config. So this is what the
[57:01] signature of the function is going to look like. We are taking a observability config instance an in an instance of
[57:08] this config strct and we are returning a pointer to this logger service that we will initialize in this function. So
[57:16] first let's just create an instance of this strct which is the logger service and inside this variable service and
[57:23] here we have to check if we have the license key provided or not for using New Relic we'll need a key which you
[57:31] will get when you register in the service you can follow the official documentation for how to register and get your key for new reel. Uh here what
[57:39] we are doing we are checking from the provided config if we have the license key or not. If we don't have a license
[57:46] key, we'll just return an empty service without initializing the observability related stuff. But if we have the
[57:53] license key, then we'll continue. And to initialize the service of New Relic, we need a couple of parameters to pass. For
[58:01] that, we'll create a new slice which is of type New Relic doconfig option. Config option. And this is a variable.
[58:09] And we are appending all these four different configs inside this config option slice. First thing is the service
[58:16] name. The service name which we added which is the name boiler plate. Second is the license key that we have in our
[58:25] environment variable that which we will add later. Then we are saying we want to forward our logs to New Relic. And the
[58:34] fourth one is we also want to forward our traces. Traces is basically a transaction starting from one point of
[58:41] your system. It can be your front end, it can be your load balancer or it can also be your backend middleware and it
[58:49] starts from that point. It passes through handlers. It passes through services and repository depending on your configuration. That complete
[58:57] interaction is called a trace and it helps us debug things. You can watch the logging monitoring observability uh
[59:04] video in the back and from first principles series to understand more about that stuff. After that if the
[59:11] config debug is enabled for New Relic specifically then we also want to append another config which is config which is
[59:20] the debug logger. This we are disabling both for local and production environments. But if we face any issues
[59:27] related to new relic then we can enable it to debug things further. If all the config stuff works properly at last
[59:37] we'll just initialize the app. Here we are creating a new application from the library provided by New Relic with all
[59:44] the config options. This dot dot dot is basically a spread operator. It will take a slice and it will pass all the
[59:52] elements of that slice as arguments into this function one by one. If we face any error, if error is not nil, then we'll
[60:01] say fail to initialize new relic and we'll just return the empty service. But if there are no errors, then we just insert the newly created app that we got
[60:09] from here inside this nr app field that we have inside logger service. Then at last we return that service. We just add
[60:18] a print statement just to give some info that we were able to successfully initialize the logger service. After
[60:25] this, we want to create a method on the logger service which is the shutdown method and we will call it when we are gracefully shutting down a backend app.
[60:36] Uh we'll get to the graceful shutdown implementation part. But all different modules in our app will have their own
[60:43] shutdown logic and in our central graceful shutdown logic. We'll call all these functions so that we have a clean
[60:50] shutdown. All the services are given enough time so that they can clean up resources. They can drop requests and whatever they have to do for shutting
[60:59] down and then we finally shut down the main process the main go routine. For that we'll create a receiver function on
[61:07] top of the logger service so that we can directly call the shutdown on that. If there is a new relic app then we call
[61:14] the shutdown method on that and that's how we shut down the logger service.
[61:20] Then we are also creating a utility function so that if we want to access the application inside this which is the
[61:26] nr. One thing about go is if a strruct has a field and its first letter is not
[61:33] capital then we cannot access it outside of the package and because of that we have created a function a utility
[61:41] function is a receiver and it will take the logger service implicitly and it will return the nr app which is not
[61:51] exposed outside the package but using this getter uh if you are familiar with other programming languages
[61:58] terminologies then this is kind of a getter. Finally we get to the part we actually create our logger. A logger which we will be using across our application. It takes two parameters.
[62:09] One is the log level and second is if this environment is production or not and it returns an instance of zero log logger. The type is zero logger logger.
[62:19] And this is just an initialization function of new logger with service which we'll write down after this. But
[62:27] since that's a long function, I just wanted to show the parent function first. The initializer function and it takes an instance of the observability
[62:36] config and it passes the appropriate values. If it is prod, then we pass production otherwise we pass development and it returns a zero log.logger. After
[62:45] that we have another utility function here to pass the config and get a new service. And finally this is our
[62:52] function which is going to actually return the logger by performing a couple of steps. It'll take an instance of the
[63:00] observability config and the logger service logger service that we created here. The new logger service which is
[63:07] related to the new relic logger service not our application logger. First we are creating a new variable called log level
[63:15] and we are using this utility function that we had created earlier to get the current log level. If it is production then we are returning info level. If it
[63:24] is development then we are returning the debug level. Then we are just taking the string and converting it to the appropriate type of zerolog. If it is
[63:34] debug then it is debug level. Same for info warn and error. Then this is the format of the time that you want to
[63:42] display the logs in and this is for displaying stacks error stacks. If you get some error stacks then this using
[63:48] this we can show the stacks. Then we are creating a variable of this interface io.riter is an interface and we are
[63:56] creating a new variable of this type and this particular section snippet basically deals with whether we should
[64:04] forward our logs to New Relic or not. if it is production and if the log format is JSON then we are going ahead and
[64:13] forwarding all logs to New Relic otherwise if it is not both of these things then we are in development mode and we are just initializing a console
[64:22] writer and that's what we are assigning to the writer interface console letterer basically means that whatever logs that we have it will be displayed in the
[64:30] terminal instead of in a file or sending to an external service and finally we take this writer with all the configs of
[64:37] new relic and the console writer and we create a new instance of zero log.logger. We pass the writer inside
[64:45] new. The level we set as log level whatever we had decided for development it will be debug for production it will
[64:52] be info with timestamp structure that we have decided here. The service name which will be boiler plate in this case
[64:59] but you can give it your the name of your app. Then the environment whether it is local or production. And finally
[65:06] return a logger with all these configs and store it inside this logger variable. Here we are saying that if it is not production then we want to get
[65:14] the stack of an error. If it is production then you can just ignore it. And finally we are returning a logger.
[65:21] This particular function new logger with service. This gives us a logger with new relic configs already configured. Right?
[65:30] That's the whole purpose of this function. After this, we also need a couple of utility functions that we are going to use a little later. We'll just
[65:38] go ahead and create it. Now, the first one is for adding trace context. Now, this function with trace context, it
[65:46] takes a zero log logger instance and a transaction which comes from New Relic.
[65:53] In New Relic, a transaction is basically as I said, it's kind of like a trace. It has a starting point and it has an
[65:59] ending point. And all the interactions, all the components it touches during the whole request life cycle, all of them
[66:08] are included in a single transaction. So that if anything goes wrong, if you are trying to debug something, then you can
[66:16] take a particular transaction and you can explore what are all the functions it passed through and what are all the components it touched. That's the whole
[66:24] purpose of a transaction. We'll see how we are going to use transaction later.
[66:29] But that's a highle definition of transactions. And here we are checking that if a transaction is not already
[66:36] created. Since it is a pointer, we can check that if it is nil, then just return the logger without doing anything with the transaction. But if it is not
[66:45] nil, then we are calling this function which is get trace metadata. Trace metadata is basically a function
[66:53] provided by New Relic itself and it provides us two things. One is a trace ID and one is a span ID. These two
[67:01] things if you are familiar with telemetry or instrumentation these two are important in that context. But just
[67:09] to simplify things, these are parameters which New Relic or any kind of
[67:16] instrumentation service uses to connect all the components a particular transaction passes through. Right?
[67:23] That's the use of trace ID and span ID.
[67:25] And so next we will be integrating our zero log logger with our database driver which is PGX. We'll get to that part
[67:34] soon after this. But we'll be integrating our logger with our database driver so that during our development we can get some data about what are the database queries that we are executing.
[67:45] So it will print the SQL query that our database driver finally executed and all the parameters that went into that
[67:54] query. If you're familiar with how database queries and etc work in backend application, we use this concept called
[68:02] named parameters or positional parameters. Basically parameters in database query so that we can avoid security risk like SQL injection which
[68:11] happens when you take user input and you just string concatenate them with the SQL query. But if you use parameters
[68:19] then a statement is already prepared beforehand and that parameter will be inserted as a string without giving any
[68:27] kind of execution capabilities. So coming back to the point since we want to log various things in our database driver we have to create some utility
[68:36] functions for that then we need a separate logger for database driver so that we can appropriately print
[68:43] different different things things like SQL queries arguments how much latency a particular database query took things
[68:50] like that and we can do that using this function this is a function named new pgx logger pgx is the name of our database driver it takes a log level
[68:59] whichever level we want and it returns again a zero log.logger type. We instantiate it using a zerlog.conoler.
[69:07] We are using console lighter because we are we need this in our development environment because in our production environment we are setting up a database
[69:16] tracer. New Relic provides us a very good integration with the PGX driver so that in production all your database
[69:23] queries and the instrumentation data about them data like the SQL query that was executed the arguments that was
[69:31] passed to it and how much time it took and everything surrounding it all of that will be recorded by New Relic and
[69:38] we can see it in the dashboard but in development environment we are not sending that to New Relic and we are just printing it In console we are
[69:47] instantiating a new console writer which comes from zero log. We're saying that we want to print it in our terminal.
[69:54] That's what std out means. That is standard output. This is that time format that we want our time stamps in.
[70:01] Then we are passing a function in format field value. How do we want to format different different fields for this
[70:09] particular database logger? we are just switching over uh the type of whatever we have passed here. If the field type
[70:17] is a string then in that case we know that it is the SQL string that was finally executed and we are just
[70:25] truncating it to 200 characters because in some SQL queries it can get very long if you have very complex joints across
[70:33] multiple tables 10 and 15 tables and that's why we are truncating it so that we don't overwhelm our terminal and it
[70:40] becomes very difficult to make sense of what's happening then if it is of type byte slice. This is called the slice of
[70:48] bite. Then we know that it is the arguments. For that what we are doing we are just trying to unmarshall that as a
[70:56] JSON and indent it properly so that we can make it more readable. If it's neither of these then we are just
[71:04] returning the string. And finally we take this writer that we just created and we create a new zerolog logger
[71:11] instance with this as a writer. Since this console lighter is also of interface io.riter, we can just pass it
[71:19] inside the new and we set the level with timestamp and the component. We are saying that the component that we are
[71:27] currently logging in is database. Then we are just returning that logger. And finally one last function that we need
[71:34] for database logging is get pgx trace log level. Basically it takes a zero log
[71:40] level type and depending on the type it converts that to appropriate trace log.
[71:46] I'll explain what it means when we get to the database part. Basically for debug it's returning 6 4 3 2 and by
[71:55] default it is of zero. And that's all the configurations that we need logger including new relic configs application
[72:04] logger and database logger. So to get rid of these errors, I'll just run go mod ID once and the errors are gone. Now
[72:12] that we have our logger ready, we can go back to our database and finish the integration. Now here also we'll have to
[72:21] configure some of the new relic integration. Logging, monitoring and observability is very important
[72:28] especially in a production system. If there is one element that you want to say which distinguishes from a hobby
[72:38] project to a production project then this is that which is how serious you are taking the whole logging monitoring
[72:46] and observability scene. Since I'm claiming that this is a production grade boiler plate then I want to take this
[72:53] seriously. I want to add the observability part to every component in our codebase and since we are using New
[73:02] Relic it has very good integration support for PGX also. Now in this module in this particular file we'll also
[73:10] integrate the logger the development logger that we created just here the new PGX logger using this is for our
[73:18] development environment and we'll also cater to our production environment by integrating new relic for our database
[73:26] related traces database related metrics for that we need a couple of functions receiver functions and utility functions
[73:34] the first one we need is a strct for keeping track of all the tracers that we are integrating into our database
[73:43] driver. Since we are using both development tracer and a production tracer using new relic, we are creating
