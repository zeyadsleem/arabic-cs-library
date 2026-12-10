---
title: "Server architecture"
lang: en
chapter: go
slug: server-handlers
video: E4CSP_KixPM
start: 7510
end: 10300
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=7510s"
---

[125:17] more kinds of jobs that we want to add, then it's a pretty simple workflow. We just come here. Instead of email task,
[125:25] we create a new file. Let's say we have tasks related to user. For example, deleting users data. So, we create
[125:32] another file called user task. And there we declare a variable user colon delete.
[125:38] And we come here, we create a new handler which will actually uh execute that particular task by calling whatever database function we need to call etc.
[125:49] But our framework is ready and we can expand on it. But we don't have to change the core of the framework. We
[125:56] just every time we need a new kind of task, we just add a new handler, add a new variable for that task and we just
[126:03] connect them. And that's the beauty of having a boiler plate which has all the patterns figured out so that you can
[126:11] move fast. You can focus completely on your business logic and you just keep adding stuff on top of your structured
[126:18] framework instead of reinventing the whole wheel every time you have a new feature. Next up, we can go ahead and
[126:27] let's create our server. We have pretty much all the dependencies ready. So I can go inside this and create a new file
[126:34] called server.go. Now this file will contain the core strct the core data structure which will contain our config
[126:42] the logger our New Relic logger service our database instance our radius instance our HTTP server and our
[126:50] background job processing server right we'll take all these different instances of different different servers different different services and modules and we'll
[127:00] put all of them inside a single data structure and we call that as a server and using that server by passing an
[127:07] instance a pointer to the server we can establish this dependency injection workflow so that we'll pass the pointers everywhere we need one of these things
[127:16] for example if you need database we'll pass the server a strct and we can take out the database instance using that server instance so let's create that
[127:25] strct first so we'll create a strct called server and it will have all these things config our logger our new relic
[127:33] logger service our data database instance, radius instance, HTTB server and our background job processing server. Right? Now that we have added
[127:41] all the appropriate inputs, there are no errors. Now we can go ahead and implement a function which is going to
[127:48] initialize all these different servers and services and it is going to put all of them the initialized versions inside
[127:57] this strct and initialize strct of this server strct. And this is going to be our initializer function. So there is an
[128:06] import error here for this particular package called nr radius. We actually need the version 9 of this. And let's go
[128:15] ahead and run go id so that this error is gone. Great. The error is gone. Let's see what we are actually doing in this
[128:22] function. We are taking a couple of things. one an instance of the config an instance of the logger an instance of
[128:30] the observability service which is the new relic service then we are returning an instance of this server so you'll
[128:37] notice this pattern called new in pretty much all the packages we create a strct and below it we create a function named
[128:44] new which takes a couple of things to initialize the strct and returns a pointer to that strct right so when you
[128:52] go through this boiler plate yourself I'll upload this all this code to a GitHub repository. When you go through the code yourself, you'll see the same
[129:01] patterns repeating everywhere. And it's not a coincidence. I've tried to keep that part consistent so that the more
[129:08] you work with the codebase, the more you work with this boiler plate codebase, the more you're familiar with this pattern of this whole dependency
[129:16] injection, declaring a strct, using an initializer function like new and returning an instance of that strct. All
[129:23] these patterns they get repeated in every single package. Over time it'll become your second nature. So if you're confused now then no need to worry. The
[129:33] more projects that we build the more familiar you'll get with this patterns.
[129:37] First what we are doing we are creating a new database instance. So we have a function called new inside our database.
[129:45] You go inside this we have this. We created it a while ago and this function is ready for creating an instance of our
[129:52] database and we call it if there are any errors we stop here and return. Next we use this package called go radius for
[130:00] connecting to a radius instance and we create a new client by passing the address and now we have a radius client.
[130:07] Next is at this step what we are doing if we have our observability service enabled. If we have our New Relic
[130:15] integration enabled, we are checking if it's already initialized and if it is initialized then it will not be null and
[130:23] we'll come inside and what we are doing we are adding a hook. So hook is basically we can pass this logger this
[130:31] tracer basically the observability tracer inside our radius client so that whatever critical events happen whatever
[130:39] debugging logic that gets executed that will be processed through this logger through our New Relic logger so that we
[130:48] can get all these logs inside our New Relic dashboard. So that's the whole idea and this package this particular NR
[130:56] Newic radius package it comes from Newurelic only they have very good integrations with all this ecosystem of
[131:04] a go back end that's what we are doing at this step then as we did with our database we are trying to connect to a radius instance if it's not successful
[131:12] we are still going through because initializing radius is not very critical especially for our back end so we are
[131:21] not panicking Here we are just passing through and we'll see an error getting logged and we can debug from that log.
[131:29] Then we are creating our new background job processing service and we are initializing all our handlers and we are starting our background job server and
[131:38] finally we are creating our server strct by passing all these things that we just initialized and we are returning a
[131:46] pointer to it. As I said the patterns will keep repeating. So now that we have a service, we have a strct, we have an
[131:54] initializer for that strct for that service. Now we need some way to start that service and to shut down that
[132:01] service so that we have a very clean graceful shutdown workflow. For that we'll need a couple of functions. First
[132:09] is set up HTTP server. Now if you notice inside our strct we have a field called
[132:16] HTTP server. But in this function we have not initialized it. And for that we have created a new function which
[132:23] basically takes an HTTP handler and initializes a new HTTP server by using a
[132:30] different config. First it takes port our handler that we passed here and different different timeout values. It
[132:39] creates an instance of HTTP server and it assigns that into this server strct inside this field. That's what we are
[132:47] doing here. These two functions are pretty self-explanatory. And if at this point the server is not initialized, we throw an error. Then we log that we are
[132:56] starting our server. And this function finally listen and serve. This starts our backend server in this particular
[133:04] port. Whatever port that we have configured, which can be 8080 or 301, whatever you have configured in your
[133:11] environment variable. And finally we create a function for shutting down our server gracefully. So we do that using
[133:19] HTTP servers shutdown method. And in the same method also we close our database connections and we also stop our
[133:27] background job processing server. And finally we return nil if there are no errors. And that is our whole setup for
[133:34] initializing and running our server. the actual HTTP server which is going to take requests and do all different kinds
[133:43] of processing etc. Now that we have our server ready, let's go ahead and implement all our middleares. The most important middleware that we are going
[133:52] to use repeatedly is obviously the authentication middleware. So let's just get let's just create that first. o.go
[134:00] and this again will have a strct which is going to be called o middleware and
[134:07] it will also have an initializer function. We have created a strct and inside that we have embedded our server so that we have access to our config. We
[134:16] have access to our logger and whatever we need using this server instance that we are passing as a dependency into the
[134:25] initializer function and returns an instance of o middleware. Next we just need one function using which we can
[134:33] check whether the request that is coming uh it is authenticated or not which basically means it has all the session tokens JWT tokens whatever we need and
[134:42] if it not then we send an appropriate 401 unauthorized error. So we are actually going to use the clerk SDK for
[134:50] this. So let's just first fix the imports. This is going to be v4. See let me just run go mod ID and that will fix
[134:59] all the import errors. Apart from that there is one more error here for getting the request ID. Now we'll have to create
[135:07] this function get request ID. So for that we need to create another file called request ID. I'll explain why do
[135:16] we actually need a request ID in the first place. But let's just see how we are implementing it by declaring two
[135:23] variables. one for the name of the header where we are going to find or store request ids and the key of the
[135:31] request ID which is just request ID and this is going to be a middleware will initialize all the middlewares in our
[135:39] final router but this we are declaring as a middleware this function is actually returning a new middleware so
[135:47] in the return type you can see this returns a echo middleware funk so inside this we can declare a handler which has
[135:54] access to the context. Now every request every time a new request comes to our server a new context gets created
[136:02] through our web framework which is echo and we can access that and using that context we can get access to different
[136:10] different information about our request for example the path parameters the query parameters the payloads and everything related to our request. Now
[136:18] at this step what we are doing we are trying to fetch the request ID using this particular request ID and the
[136:26] reason we are doing it is because the whole concept of request ID comes from the practices of observability
[136:33] and since we don't have a complex system integration here with multiple servers and load balancers etc. When people
[136:41] actually deploy their servers, let's say in Kubernetes and other cloud infrastructure, they have things like
[136:48] load balancers and Kubernetes pods, autoscaling and everything configured.
[136:53] And in that kind of setup, the first point of contact is going to be your load balancer. Whatever request comes
[137:01] from the internet, that is going to reach your load balancer first. And that load balancer is going to forward that
[137:09] request to your backend service. And that's what we are trying to do here. If our request reached the load balancer
[137:16] first and that load balancer created a new request ID then we are trying to fetch that request ID because the whole
[137:25] point of tracing and observability is every time a new request starts that request will be given a particular ID a
[137:34] unique ID and all the components all the services that it touches will have the complete transaction in our dashboard.
[137:43] code so that we can take a look at the whole workflow where it started where the request reached what are the logs that was caused by a particular request.
[137:52] So using the request ID we can connect all these different interactions into a single transaction and since we don't
[137:59] have a load balancer kind of setup what we're doing if the request ID is an empty string we are creating a new ID
[138:06] using this UU ID format. If you're not familiar with uh UU ids, this is what it looks like. If we paste here, this is
[138:14] what a UU ID format looks like. This is fairly unique and it's a very good candidate for using in different
[138:22] different identifiers. Right? Once we have a request ID created, we are setting it inside our context. We're saving it inside our context. So if you
[138:31] remember a context especially when we are talking about a web framework it does not matter what framework you are
[138:38] using whether it is standard library or something like echo something like jin fiber it does not matter every framework
[138:45] every kind of setup offers this context feature and you can use context as kind
[138:51] of a limited storage a temporary storage for the whole life cycle of the request from the first point of contact which is
[139:00] going to be your routing layer up to your repository layer passing through your handler services and everything.
[139:07] That's the reason we are creating a new request ID and storing it inside our context. Then we are also setting header
[139:14] the X request ID header with the newly generated request ID. After that we are calling this next function. So in
[139:21] middleares we have this special function called next. So which basically hands over the execution to the next
[139:28] middleware so that it can pass on to the final handler. We are taking that context the modified context and we are
[139:35] passing it inside next and we are handing over the execution to the next middle and we are also declaring a
[139:43] function. It is kind of a utility function which takes a context which is of type echo.context context and it
[139:50] takes out the request ID from the context and returns it. So instead of writing the whole thing again and again,
[139:58] we can use this utility functions to make our code a little shorter. Now if you go back to our o.go, we don't have
[140:05] that error anymore because we just created this function and we also added the functionality to create a request, right? Okay, let's understand what's
[140:12] happening here inside our require O middleware. Again this is also a middleware itself and we are using
[140:20] Echo's wrap middleware function so that we can add some of our custom logic.
[140:26] Then we are using this function provided by clerk SDK itself which is with header authorization which basically checks if
[140:34] your token whatever JWT token session token is present or not and if it is valid or not otherwise it sends an error
[140:42] right it they provide this very handy function which we can use for checking for checking authentication in our
[140:50] middleware layer and inside that we are also passing a custom error handler. So if you don't pass this then what
[140:58] happens? They will just return an error with status code of 401 and message of unauthorized. But since we want to
[141:07] customize every single error message in our own style in our own custom style that's why what we are doing we want to
[141:14] override the error handling logic and we want to create an error format that matches our own custom error and we want
[141:23] to send that. We are setting the content type application JSON. The status code is HTTP status unauthorized which is
[141:31] basically 401. Then we are creating that JSON and sending it here. And if that was not successful, we are logging that
[141:39] error. Then we come inside our middleware logic. Since we used Echo's wrap middleware function, we can add some of our custom logic before the
[141:48] actual middleware runs. Here we are starting a timer so that we can measure the whole latency of how much time a particular request took. Then we are
[141:57] using this particular function which is provided by the clerk SDK which takes out different different crucial
[142:03] information from the context. So when we execute this particular function which
[142:10] is with header authorization, it authenticates a particular request using a token in the header or a token in the
[142:20] cookie. Then it embeds some of the crucial information the authenticated information inside the context. So we
[142:27] can take that context and we can extract some of the information from the context. Then we save it inside claims.
[142:34] And inside claims we'll find a couple of useful things. But before that if this if fetching the claims was not
[142:42] successful we log the error and we send an error called this request is not authorized again which is 401. If that
[142:50] is successful then what we do inside the claims we'll get some useful information for example the ID of the user the role
[142:58] of the user and what are the different permissions of the user. If we have configured custom permissions for the user and we add all this inside our
[143:07] context so that later on inside our handler layer or service layer or our repository layer if we need the user ID
[143:15] or the user's role we can directly take it out from the context instead of us manually passing the user's ID user's
[143:23] role one by one to explicit parameters and finally we log the request with different different keys the function
[143:32] name is require o the user's ID is this the request ID is this the duration is this which is basically how much time it
[143:40] took to do this whole operation and the messages user authenticated successfully and if you notice this part is important
[143:49] here in our whole logging monitoring and observability setup when the request ID
[143:54] in a log and in a particular trace are same in a dashboard in our New Relic dashboard but if you are using any
[144:03] open-source solution like Grafana you can correlate them using a particular request ID and you can see all the related information in the same place.
[144:13] So if you click on a log since it has the same request ID you can see the whole trace of that log whatever
[144:20] functions it touched for that request and all the information surrounding it.
[144:25] That's why it's important that we use this request ID key here and pass the appropriate request ID using this function. And that is our path
[144:34] middleware. Next up, we need a middleware which is going to deal with our context. By deal with, I mean it is
[144:43] going to do some operations and it is going to save some things inside our context which is going to come in handy
[144:50] later on especially for the New Relic integration. So let's go ahead and create a new middle layer called context
[144:58] dot and I'll just paste the content here and we'll go through it one by one. We are creating three variables for so that we don't have to hardcode these strings.
[145:08] Then we are declaring a strct called context enhancer and we are initializing it below it. Next up we have a
[145:15] middleware which is called enhance context. What it does? First it fetches the request ID from our context. the
[145:23] request ID middleware that we created here. It will create the request ID and save it inside the context and here we
[145:30] are trying to fetch the request ID from the context. Then we are logging it here, right? Our first log and what are
[145:37] we logging? We are logging our request ID. As I said all the logs with the same request ID are going to get grouped and
[145:44] it will help us later in our New Relic dashboard when we are trying to debug things when we are trying to understand different interactions different
[145:52] transaction in our app right we are adding a request ID the request method the path what the path and the IP
[146:00] address from where the request is coming from right then what we're doing we are starting a new neurelic transaction now
[146:08] transaction ction is a concept in New Relic which is kind of like traces where you create a transaction at your first
[146:15] point of contact and from that point on all the places all the components all the functions you can take that
[146:23] particular transaction and you can keep adding more data to it to make it more useful and the whole transaction will be
[146:31] visible in your dashboard and you can see that your first point of contact was this middleware called enhance context Next. And then you test your handler.
[146:40] Then you test your service. And then you test your repository. And this error showed up in your handler layer. And this success message showed up in your
[146:49] service layer etc etc. And this is very convenient when you are actually trying to debug things in your production. This is what we are doing here. We are
[146:57] creating a new transaction and we are taking the trace ID and span ID which is also some of the parameters which come
[147:06] in very handy when you are building traces and these are provided by New Relic integration. You don't have to
[147:13] create them manually and we are adding those to our context logger. Then we are extracting the user ID. So from our
[147:20] authentication middleware we'll get the user ID and we are saving it inside the context. So using this function called extract user ID, we are taking out the
[147:29] user ID and we are also adding it to the context or to the transaction. Next up we are also adding the user role to the
[147:37] transaction. Then finally we are setting the whole logger the whole transaction logger inside our context so that in the
[147:45] downstream layers in our handler in our repository in our service layers we can use the same loggers the same instance of the logger all the transactions are
[147:54] grouped and they are part of the same interaction. Then we are creating a new context and returning it with to the
[148:01] next middleware. We also have a couple of utility functions here so that we don't have to write the repetitive code every time we want to get the logger out
[148:10] of middleware or get the user ID out of middleware. After context, let's go ahead and create our tracing middleware.
[148:16] Now this is again another New Relic integration which is going to help us with creating our traces and adding more
[148:24] data, adding more useful data to our traces or our Newelic transactions. So this is going to be the content. I'll
[148:32] have to run go mod ides one so that this import errors are fixed. Now again we are creating a strct adding two fields
[148:41] one for our server so that we have access to different configs and different instances. Then this is our
[148:48] new relic application. Then we are creating a new instance of our tracing middleware which returns the initialized
[148:55] strct. A pointer to the initialized strct. It has a New Relic middleware receiver function which is basically a
[149:03] middleware function. So if we have not initialized the observability config using new relic this is going to return
[149:11] a normal middleware. But if we have configured it in the upstream layers then we are using this echo integration
[149:20] of New Relic which is coming from this particular package and we are wrapping our whole app using our New Relic
[149:27] integration and because of this we'll get access to a lot of uh nice features like logging and monitoring and metrics
[149:35] and all the different things. All of that is happening because of this line.
[149:40] We are wrapping our whole app using our new rele integration. Then we also have a middleware which is for enhancing our
[149:49] tracing data with by adding some more useful data. So first thing we are doing we are taking out the transaction that
[149:56] we have saved inside our context in upstream layers in particularly this middleware where we saved our
[150:04] transaction inside our context. So in a tracing middle layer we are taking out the transaction and we are adding some more attributes attributes like our
[150:12] service name which is going to be something like go boilerplate and the environment that we are running in either local or production the IP
[150:21] address and the user agent from where the request is coming from whether it is a browser or it is a client like postman
[150:28] or it is a client like swagger etc. Then we are taking out the request ID from the context and also adding that to our
[150:35] transaction. Then we taking out the user ID and adding that also to our transaction. After that we are passing the execution to the next middle layer.
[150:44] And if we face any issues while we are doing that then we also log that error in the same transaction. Next we will
[150:52] create our rate limit middleware. Rate limit do go. This is going to be goal
[150:59] rate. Now this is pretty simple. We are initializing our strct here. The rate limit middleware strct which has an
[151:07] embedded server. Then we are creating a receiver function which takes an endpoint the path of the request that
[151:15] the client is trying to access. Then we are checking whether we have our New Relic integration enabled or not. If it
[151:21] is enabled then when we hit our rate limit we are just logging an event.
[151:27] basically recording an event. The event name is rate limit hit and the data is the endpoint that we are trying to
[151:34] access. And we'll call this particular function in our rate limit middleware when we finally initialize our router
[151:42] instance. That's pretty much all about rate limiting. Then what's due is the global middleares. Let's say so let's
[151:51] create a file called global.go and let's paste all the content. These are going to be different. For this to work, we
[151:58] also have to create another package for dealing with our database based errors and the name of that will be SQL error.
[152:07] And we have already created a folder for that SQL error is have to add the content and the first thing is error.
[152:14] First thing is error.go and here we'll store all the different database errors that we usually face.
[152:22] There is nothing to understand here.
[152:24] This is all taken from the PGX database database driver implementations. So we are declaring a few variables. What are
[152:33] the different types of errors our PGX driver can give us? Can be a notnull, can be a foreign key violation, a unique
[152:40] key violation or a transaction field or too many connections. These are the different kinds of errors we can expect
[152:47] from our database driver. Then what this function is doing our database driver is not going to give us errors in this format. it is going to give us errors in
[152:55] number format. So we are just taking our code the number and we are converting it into a readable string so that we can
[153:04] process it later and we can log things and it is more readable that way. Then we also have a severity map what is the severity of the error we want to log.
[153:15] Then we also have a function which is which takes a string which in this format error fatal panic and it converts
[153:22] it into an appropriate variable of type severity. Then down here we have a couple of utility functions which we
[153:29] might or might not use later on but just kept it here just in case we need it in the future. Then finally we have our
[153:37] handler which is going to process different types of database. Now this is a lot of custom code that I have written
[153:45] over the last 2 years. I'll try to explain it as much as possible but understanding all of it how it actually
[153:53] works is a little complicated and we'll only get it once we start dealing with database errors. So for now I'll just
[154:01] explain the implementations but don't try to understand completely. We'll understand it once we are actually building projects using these modules.
[154:10] So this is the function that we actually care about which takes a variable called error and the type is error and at first
[154:19] we check if it is our custom error type and if it is we just return that error.
[154:25] We don't try to do anything else with that error because we already know what kind of error that is. But if it is of
[154:34] type error the error type which is coming from our own database driver then we want to handle it because this whole
[154:42] handle error function it exist just to deal with our database driver based errors and there are a lot of
[154:49] automations here so that while we are trying to execute different different database query we can handle pretty much all the use cases. For example, let's
[154:58] say we have a table called to-dos and when we run a select statement select star from to-dos. So if we have not
[155:07] created any to-do, the table is empty, then our database driver instead of returning an empty array, it returns an
[155:15] error and the error type is no rows. So in that kind of scenario, we don't explicitly handle a case where if it is
[155:23] no rows, we want to return an empty array or an empty slice. Then our front end will end up seeing a 500 internal
[155:31] server error instead of uh just getting a 200 response with an empty array. So there are a lot of interactions like
[155:38] that. Over time as I noticed more and more errors, I have tried to generalize all of them using a couple of utility
[155:45] functions. And it takes a particular database error type. It parses it and tries to understand it. And depending on
[155:54] the type of the database error, it tries to create a message our own custom error
[156:00] format so that we can send that to our front end or to our client which has more user readable and meaningful
[156:09] information. Okay. So the whole point of this file is taking a database error a cryptic database error and converting it
[156:17] into a user readable message. So at this point what we do we call this function which is convert pg error. What it does,
[156:25] it takes a database error, a database driver error type and it converts it into this particular error format which
[156:34] has the code, the severity, the database code, the message, schema name, table
[156:41] name, column name, database name, constraint name or the driver error.
[156:46] Right now going back we also try to generate the error code which is another function which basically checks for some
[156:53] error codes and returns us a string strings like record not found already
[157:00] exists required invalid etc. Then we are creating a userfriendly message which is
[157:06] this function which takes our SQL error which has all the data about the code the table name the constraint it
[157:14] violated and everything all the data we need to create a message then depending on the code if it is a foreign key
[157:21] violation we say something like the referenced value does not exist if it is a unique violation then we say that this
[157:29] particular value already exists in in our table. If it is a not null violation, then we say that this particular field is required. So you
[157:37] have to pass it. If it is a check violation, then we say that this fails our validation error. If we cannot find
[157:44] any of these from the code, then we return a generic response, which is an error occurred while processing your
[157:50] request. Now, finally, depending on the code, we decide what kind of HTTP error
[157:57] message you want to return. For example, if it is a foreign key violation, the user has sent some kind of data which is
[158:06] not valid. In that case, we know that it is a bad request error. So, thus the error type we return with all the user
[158:14] message, readable user message and a error code. Similarly, if it is a unique violation, the user has let's say we are
[158:23] giving the user the ability to create a username and the user has created a username but that username already
[158:30] exists in our database. In that case also we return a new bad request error right which is of type 400. Same way if
[158:39] it is a not null violation a field is required but the user has not passed it.
[158:45] In that case we also request a bad request error but we provide the information about the field. This
[158:52] particular field is required and this is the error message. Same way for check violation we also return a bad request
[158:59] error. If we cannot find an appropriate error to send to the front end. Finally we return a new internal server error
[159:07] which basically means that this error is on us. We messed up. It's not on the client. And finally this case if it is
[159:15] of type error no rows which I said if you have a table and it does not have any data and you run a select star query
[159:23] on it it returns an error which is of type error no rows and the reason we have added this particular case in the
[159:31] end without all this formatting is if we have error no rows type of error then we don't really get more metadata information like the table name and etc.
[159:41] That's the reason we are doing some custom handling. I'll show what exactly this logic does when we finally write a
[159:49] database query. But it basically takes our user written error message and it tries to parse the table name from it
[159:58] and then it returns a new not found error which is the resource not found.
[160:02] In the end, if we cannot do anything else, we just return a new internal server error. That's all about database
[160:10] error handling. Now let's go back to our global error handler. Since we have this package defined now we can proceed to
[160:18] our other middleares. First we are creating a strct which is called global middlewares. Inside that we are passing
[160:24] again embedding our server. First we are declaring a course middleware. Now if you're not familiar with course we need a course middleware so that our server
[160:34] can add some headers some useful headers which is going to be needed by our web
[160:41] browser. If we are running a front-end application which is going to communicate with our server then our server needs to send a couple of headers
[160:50] in the response so that the browser knows this particular origin is allowed.
[160:55] That's the use of the course middle layer. You can read more about that.
[160:58] Then we have a very important middleware which is called a request logger. And the whole purpose of this is this is a middleware which basically logs every
[161:08] single request that hits our application and it tries to log everything the path the request is trying to access the how
[161:17] much time it took and the IP address of the request and the user agent of the request and all the things surrounding
[161:25] that request. It logs everything so that we have a understanding of how many requests you are hitting and what are the different types of requests whether
[161:33] we are returning success messages for that or whether we are returning error messages for that and all these different kinds of information. So which
[161:41] this is basically a middleware and we are using a inbuilt middleware which is provided by echo only for logging our
[161:49] requests. It has a lot of customization options. But here what we are doing we are just trying to understand what kind
[161:56] of error response that our handler has returned for this particular request and depending on that we are logging
[162:04] accordingly. If it is an error response so something like 500 then we are making
[162:10] it as error. If it is something like 400 then we are just adding it as a warned level. Otherwise we are making it as a
[162:18] info level. Then we are adding our request ID and user ID to the log so that this log is connected to our
[162:25] traces. That's our request logger middleware. Then we also need a recover middleware. Now recover middleware
[162:34] basically is a safety net for us. So if you have watched the complete go basics video there I have explained that in our
[162:43] whole request response life cycle that when our server is processing hundreds of requests and it is sending hundreds
[162:51] of responses for those if some request is not handling an error properly and that error causes a panic. Panic
[163:00] basically means the most critical type of error which is going to stop our server which is going to crash our
[163:07] server. If an error like that occurs during the request processing life cycle of our server and if we don't have a
[163:15] recover middleware configured what happens? Our server crashes since our server the main process is the main go
[163:22] routing and all the other requests are spun from the main go rooting. So this is a safety net so that whenever a panic
[163:32] occurs during our request life cycle what it does it recovers from that panic and it converts that particular error
[163:39] into a internal server error and it sends that error message back to our client but it does not really crash our
[163:47] server. It catches the error before it reaches our final main go routine. So that's the use of this middleware is
[163:56] very important middleware and then we also using the secure middleware. This basically adds some of the recommended security headers to to our responses.
[164:05] Then finally we have our global error handler. Now the whole point of having a global error handler is no matter what
[164:13] kind of error occurs and where it occurs all the errors finally reach this global
[164:20] error handler. And at this point we can decide what we want to do with this particular type of error and we can send
[164:28] a nicely formatted error message back to our client back to our front end. So what we are doing here we're taking the
[164:36] error whatever error that occurred does not matter where it occurred but it will finally reach this global error handler and we also have access to the context.
[164:46] Okay, we are taking the original error and then we are checking if this particular error is of type HTTP error
[164:53] or not. If it this particular error is of our custom error type or not. If it is not, we can check this using error
[165:02] as. If it is not then we are checking if it is of type echo error. So the library echo the framework that we are using that also has its own custom error type.
[165:13] Then we are checking if it is of echos error or not. If it is of type echos error then we are checking if the status
[165:21] code is 404. So most likely because we are already handling 99% of the errors
[165:28] ourselves by converting it to our own custom error type. So only one case remains where it can be of type echo
[165:38] error basically of this type which is if a user tried to send a request to a route to a path which does not really
[165:46] exist. So we are handling that at this point by sending a bad by sending a not found error with the message that route
[165:53] not found. If it is not of type acquirer then we can say that this is not of type HTTP error. This is not of type
[166:02] acquirer. Then the only possibility remains is it is of type database error.
[166:07] And for that we have created another function called handle error which we just saw in the SQL error package which
[166:15] is going to take the error of our database driver and it is going to send a nicely formatted message back to our
[166:23] client. Okay. Finally, this is the this is all the alternative conditions. If it is of type that we have configured
[166:31] ourselves, our custom error type, then we perform some operations. We take different different fields and assign it to all the respective fields for that
[166:40] particular strct and we log the error by taking out the logger from our context and we send the error final response
[166:50] back to our client with all these different fields code message status override errors action whatever custom fields that we have configured for our
[166:59] custom error type. Right now that's pretty much all the middleares that we are going to make use of in our
[167:06] application. So finally now that we have all the middleares ready we have to create a strct which is going to contain all these middlewares in a single strct.
[167:17] So for that let's create a file called middlewares dot which is going to be a single strct and we are going to embed all the other
[167:26] middleares here the global o context enhancer tracing and rate limiting and at this point we are just fetching our
[167:34] new relic application from our server and we are embedding it into the middleware and we are passing it inside
[167:42] the tracing middleware since we have a dependency on that and this whole pattern is called dependency injection in case you missed it earlier when I
[167:50] mentioned it. Now that we have our final middleware strct we can make use of this in our routing setup. So next can go
[167:59] ahead and create our service implementation for adding all our services. So let's go to service and
[168:07] create a file called services which is going to contain all the different types of services. We don't have any services
[168:15] yet. So since this is a boiler plate, the only thing I can think of is the O service occur. This will basically have
[168:23] the initialization code for our clerk service by passing the secret key that we got when you registered for clark.
[168:32] You can follow the clark documentation for getting your secret key and you can add it in your environment variable. And this is what it is going to look like.
[168:41] We are creating a new strct is called O service. And this is the initialization code for O service which is basically we
[168:49] are taking out the secret key for from our config and we are initializing the O service and returning it. And in our
[168:57] services file we can create a new strct which is say services.
[169:03] And first thing it will have is the O service. And the second thing it can have is the job service which is basically the background job service
[169:13] that we created earlier. And after that we also need the initialization code.
[169:17] This is going to be the initialization code. We are going to pass a server instance and a repository instance. And we are going to return a services
[169:25] instance. repository you have not created yet. So let's go ahead and create a repository file repositories
[169:33] do again this file will contain a strct which is going to embed all the other repository instances but since this is a
[169:42] boiler plate we don't have any other repository is basically we'll have different different database methods so
[169:49] we'll can just keep an empty strct so that we can satisfy our service dependency this is what the code can
[169:56] look like we are creating a new strct called repositories and this this is the initialization function. Now going back to our service file, we can import that.
[170:05] We'll take the repositories strct as a dependency and we can pass that dependency to different different
[170:13] services. For example, if we have a to-do service which is going to deal with all the to-do APIs, then what we
[170:22] can do, we can pass repos.do the repository instance of todos to to-dos service. So that the whole dependency
[170:30] injection workflow works exactly the way we want it to. Now finally we can go ahead and implement our final router
[170:39] which is going to initialize all the middleares and all the system routes with appropriate grouping. So let's go
[170:48] to router folder and create a new file called router.go. This is the code of
[170:56] initializing our router instance is going to look like. But it has one error because it has a dependency on our handler instance. So let's go ahead and
[171:06] create that first. Going back to handlers. Let's create a new file called it handlers.go.
[171:13] And this will again have one strct which is going to contain all the other handlers because of the dependency
[171:21] injection pattern. So I have created an empty strruct which called handlers and a initializer function is for new
[171:29] handlers is going to return a pointer to the handler strct. Now we can import that here and another error here is
[171:37] register system routes. we need this particular function so that we can register different different routes for
