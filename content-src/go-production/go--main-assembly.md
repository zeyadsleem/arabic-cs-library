---
title: "Main entry and final assembly"
lang: en
chapter: go
slug: main-assembly
video: E4CSP_KixPM
start: 10300
end: 13352
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=10300s"
---

[171:45] our own internal use. I'll show you what those routes are and what are the handlers for those. But first we need to
[171:53] create handlers for those routes. So let's go back to our handler module and finish the work there and come back to
[172:01] our routing module. So for handlers there is one important abstraction that we need to create is the base.goo Go
[172:08] file. Now this code is going to look very complicated and initially when I was working with go backends I noticed a
[172:16] lot of boiler plate and everyone eventually abstracts out all the boiler plates in their own way. So after months
[172:25] of experimentation and looking at what pattern works for me, I have written this way of abstraction where we can
[172:35] write all the code for initializing our DTOS and performing validations, logging
[172:42] our requests and returning appropriate responses. All of them in a single function so that we can reuse that function in every single handler instead
[172:50] of writing all the code ourselves. So I'll just paste the whole implementation here and explain it. But you don't have
[172:58] to understand the implementation. As long as you know how to use it, that's more than enough. You'll eventually get what we are doing as you get more
[173:06] comfortable with the language. So this is what the implementation is going to look like. Again, we have a dependency here on the validation package. So we
[173:15] actually have to go back and implement the validation first before we can come back and implement the handlers. It will
[173:23] have two files. The first one is going to be let's say utils.go and this will contain all the logic that we need to
[173:32] perform validation and to return appropriate responses the form errors and everything related to validation.
[173:39] And this is what looks like. We have implemented an interface here. So that whatever strct, whatever data type
[173:47] inside our whole application which has a receiver method named validate that will
[173:55] satisfy our interface. Since we already know that go has this implicit interface implementation that whatever data type
[174:04] implements this method will by default satisfy this interface. And this is very important. As we write our DTOS, our
[174:13] data transfer objects which we are going to validate, we will have to implement a validate method on top of those DTOS so
[174:21] that we can actually run our validation logic on those strcts. Then we are defining an type called custom
[174:29] validation error which will have a field, the name of the field and the message. And this is a slice of custom
[174:36] validation errors. And we are defining a method called error on top of custom validation errors so that it satisfies
[174:44] the error interface. Uh whichever data type in go implement this error method by default it will satisfy the error
[174:52] interface and it can be used in place of errors. Then we have a method called bind and validate. What this does it
[175:00] uses the bind function provided by the framework we are using. This is one of the reasons we are using the framework
[175:08] so that we don't have to write our own binding logic by by unmarshalling the body into our strct and validating it and all the different things. We can
[175:17] just call one function and get rid of all the boiler plates. So first what we are doing we are trying to bind whatever
[175:25] query parameters whatever payloads that is coming in our request and we are trying to load it inside our payload.
[175:33] Right? If we face any errors during that we return a new bad request error which is which is of type 400. Again the next
[175:41] step once we have successfully executed the binding logic. Binding is basically the des serialization logic. Since data
[175:48] travels in the internet in the form of bytes and bits. We take the bytes that we received in our request and we we try
[175:58] to des serialize it into our go's native data type format. That's what we are doing here. After we have a strct a
[176:07] native data type of go then we can take that data type and we can actually validate it against a set of rules.
[176:14] rules like a string should have minimum this number of characters and the type of an ID should be u ID and other
[176:22] validation logic that we have written elsewhere. Second thing what we are doing we are taking that payload where we have des serialized our bytes into a
[176:31] native go format a strct then we are running this valid strruct function on top of that if we get any errors while
[176:40] doing it we return a new bad request error with all those errors so that the user can see them and fix them and if we take a look at this function that we are
[176:49] calling inside bind and validate this function does not really do much what it does it takes data type which implements
[176:57] this interface which is validatable and what we're expecting we are expecting a data type which has a method called
[177:05] validate. So that we take that interface a data type which implements a validate method. Then we call that method on top
[177:14] of that data type and while calling it if we get any errors what we do we call this function which is extract
[177:21] validation errors. If we get any errors while we are validating, we want to extract those errors properly so that we
[177:28] can send that to the user. Now coming back to this function, the final function in our validation pipeline.
[177:34] What it does? It does a couple of things. Uh mostly it's it implements our own custom logic. So first what you're doing we are declaring a slice of field
[177:44] errors. Field errors as I have explained before field errors are basically all the form based errors. If you have a
[177:50] form for name, username, email, password, then if one of those fields has some errors, then we send a slice of
[177:58] field errors so that the front end can accurately validate the request and can fix those errors. So what we are trying to do here we are checking if the error
[178:07] that we got if it is of type validation error which is coming from the library the library that we are using the
[178:14] validator library the package we're checking if the error type is from the packages error type the custom error
[178:21] type of the validator package if it is not that means that the error that we got is it is of our type that we have
[178:30] implemented which is the custom validation errors Then we again check if the error that we got is of type custom validation errors. If it is, what we do?
[178:39] We loop through all the custom validation errors and we append it into the field errors slice. Then this is the
[178:46] case for when we get custom validation errors especially for form based interfaces. Then if it is of type
[178:54] validation errors which is the data type which is the error type of the validation package. Here we are just switching through. Then we come inside
[179:02] this. We are taking the name of the field on which strruct field exactly we got the error. Then we are declaring a
[179:09] variable called message. In this variable we'll store the final message.
[179:13] The message that we want to send to the user. Then we are switching through the tag. Now as I said in go we can use
[179:21] strruct tags to provide different different conditions, different different rules, different different configs. So if we go to our config package, you can see that inside
[179:30] validate, we have written required. Now when we call this function called tag, it will return us whatever value that we
[179:37] have passed inside this str tag. So since we have passed required here if we call tag on top of this field, it should
[179:46] return us required. And that's what we are doing here. We are switching through whatever tag that is defined for that validation. which basically means that
[179:54] what validation rule that we are trying to apply here if it is required then the message is is required. So we take the name of the field which is let's say
[180:03] address and if the tag is required then the final message will be address is required. Same way if the tag is minimum
[180:10] then we check if the type is string. If it is of type string then the final message that we are writing is must be
[180:18] at least this number of characters. If it is not string then it can be let's say a number or a slice with a minimum
[180:27] number of elements. So in that case we don't write characters. We just say must be at least this. Similarly for max we
[180:34] do the same kind of logic. Then becomes one of one of basically is kind of a enum. It has to be one of a certain
[180:42] number of values. So if we are taking a field called status. So in status the user can only pass pending success or
[180:52] archived things like that. So any kind of enum scenarios we use the tag one of and in that case we are returning we are
[181:00] returning the message that must be one of these values. For email we are saying must be a valid email address. For E 164
[181:08] it means that it should be a valid phone number with country code. For UU ID we are saying must be a valid UU ID. or UID
[181:16] list basically means it should be a commaepparated list of UUID div means if you want to validate an array all the
[181:23] elements of an array in that case if we get some error we can just say that some items are invalid finally in default
[181:31] case we are building some default message using the field name the tag and the parameter that is passed after
[181:39] everything we take the message that we just constructed using this switch statement We pass that message as error and inside
[181:48] field we take the field name and finally we say that validation field and we pass
[181:55] the field errors as the value of the errors. That's what this whole extract validation errors thing does. It returns
[182:02] it to validate strct and now validate strct returns it to here which again passes all these field errors to new bad
[182:10] request error. And if we go inside new bad request error, the fourth parameter is the field error which again passes it
[182:18] in the errors field. So that is our complete validation pipeline. We will see how the validation works when we are
[182:26] actually building the projects. But this is all the setup that we need for the whole workflow automating our validations. Okay, great. Now that we
[182:34] have implemented our validation, we can go back to our handle logic. This was our base handler.
[182:40] What's happening here? We are declaring a strct called handler and we are embedding our server inside it and this
[182:47] is the initialization function for that handler. So instead of going line by line here and explaining what is exactly
[182:54] happening, let me just explain what we are trying to achieve in this file. Why have we created this file? Why have we
[183:02] created this abstraction? So it has a couple of functions. Let's say handle.
[183:07] In most of the handlers what we do, we call handle this function which is a generic function. Generic basically
[183:16] means you can dynamically customize the type of your function. So we take two type parameters for request and for
[183:25] response and the request payload whatever that we pass should be a data type which passes the validatable
[183:32] interface. Right? And we take four parameters. The first one is the handler uh an instance of the handler strct.
[183:40] Then the inside the handler variable we have the handler function. The function that we actually want to execute when
[183:48] this handler runs. The status what is the status that we want to return after this handler successfully executes. Then
[183:55] the request the payload that we want to validate. Right? Then it returns a function by executing this function
[184:03] which is the handle request. And if we go inside this handle request does all the abstractions that we want it to do.
[184:12] First it starts a timer so that we can actually measure how much time it took to process this whole handle logic. Then
[184:20] the method the path and the route. Then we are taking out the transaction that we had embedded inside our context for
[184:28] New Relic integration so that we can add a couple of attributes to this particular transaction. As I said the whole point of transaction is during our
[184:36] whole request life cycle we want to keep track of what did a particular transaction touch exactly what are all the functions that's why we are adding
[184:44] the attributes here then we are creating a new logger for this particular operation this method this path and this
[184:52] route then we are taking out the user ID and adding that also to the transaction then we are starting another timer to
[185:00] keep track of how much time exactly our validation took. Then we are running this whole bind and validate function so
[185:08] that we bind we des serialize it into a gostruct. Then we run all the validation uh rules on top of that strct. If you
[185:16] face any errors we add that to our transaction our new relic transaction and we return the error from here and
[185:24] that gets converted into an appropriate format in our global error handler. But if it did not face any errors, we come
[185:31] here, we start, we measure how much time it took for the validation and we add that in the same transaction. It took
[185:40] this much time to perform validation for this particular request. Then we are logging some debug information, starting
[185:47] another timer and then we are finally executing the handler that you pass into this generic function and whatever
[185:54] result we get, we store it inside this variable. But if it is an error when we executed this particular handler, we log
[186:03] that error and return the error. And finally we are recording some successful metrics so that we can see it in our New Relic dashboard. We are logging some
[186:11] information and finally returning the result. Same way if we want to handle a file request, let's say a user uploads a
[186:20] file. So for that we need a different workflow. That's what we are doing in this function. Same way for if we want
[186:27] to return 204 which is no content then we are using this function for that and there is a reason I don't want to go
[186:35] line by line for this particular file because it took me almost months of different different iterations until I
[186:43] found a solution that I was finally satisfied with. Uh but trying to explain it will just make it even more complicated than it actually is. So once
[186:53] you have used it a couple of times and go through the code a couple of times and maybe if you want you can pass it to
[187:01] some LLM claude or whatever LM that you use and you can ask it to explain it in your own format but me trying to explain
[187:10] it will just make it even more complicated. So we'll keep it at this and we'll just understand how we can
[187:16] actually use this handler pattern. Right now that we have our base handler, let's create some of our system handlers. The
[187:25] first thing that we need is health handler. What exactly is a health handler? Our backing system needs to expose some endpoints so that external
[187:33] systems. If you have Kubernetes or if you are using any other tool to monitor your uptime etc. A lot of other external
[187:41] tools they need to have access to a particular endpoint in your back end and that endpoint needs to return a
[187:48] successful response so that those external tools know that your service is running fine and that kind of handlers
[187:56] are called health handlers or health check handlers and that's what we are going to implement first our very first handler. This is what our health check
[188:05] handler looks like. We are creating a strct called health handler and we are embedding our base handler inside it.
[188:12] Then we are initializing that strct even though we don't really need our base handler in the health handler because this is not a handler that deals with
[188:21] our business logic but still just to keep the pattern consistent we have embedded it here. Now this particular
[188:29] strct health handler has a method called check health which actually checks the status of our system and returns a
[188:37] successful response. First we start a timer. Take out the middleware that we have inserted in our context. Then we
[188:45] create a response format. The status says healthy. The time stamp is the current time stamp which is time dot now
[188:53] and the format is UTC. The environment we take from our config and we return a map which the field name is checks. And
[189:03] what exactly are we checking? We are checking two things. One is database connectivity and second is radius connectivity. So in our health handler
[189:12] in our health check handler or status handler we also want to give out information about our database health database connectivity health and radius
[189:21] connectivity health. So we are starting a new context and a new timer for checking our database connectivity and
[189:28] we already know that we our database driver provides a function called ping using which we can connect we can create a new connection with our database and
[189:37] we can check if that is successful or not. If it returns an error then we reach in this phase and we make the
[189:45] status as unhealthy for the database key inside our checks which is a map. The response time we measure from DB start
[189:53] up until here. Then we share what exactly went wrong with our database.
[189:57] Then we make the is healthy parameter to false. We log the error and we also add this to our New Relic integration as a
[190:06] custom event. But if we were able to connect to our database successfully, then we keep the statuses healthy and
[190:14] add the response time starting from DB start up until here. And we log a successful response and move on to our
[190:22] radius connectivity. And we do the same thing with our radius. We check if the connection did not work. We return as unhealthy. Log the error as a custom
[190:31] event in our New Relic integration. If we were able to successfully connect to a radius instance, we log that and we also make the statuses healthy. Finally,
[190:40] we check here that if either our database or radius was not able to connect successfully, the is healthy
[190:48] parameter, the is healthy variable will obviously be false. That's why we are making the main response the primary
[190:55] health response is unhealthy. We are logging a warning. We are recording another custom event for health check error in our New Relic integration and
[191:04] we are returning that response. But if it is healthy then we reach here we log an info that all the health checks are passed and we finally return a response.
[191:16] But while returning the response if we face another error then we log that also with our Newellic integration. And that's all about our health handler.
[191:24] Once we have a handler, we come here and this we will do every time we create a new handler. We come here, we add that
[191:32] as a health handler also is a new health. This is the pattern we are going to follow. Let's say we are working on a
[191:39] to-do application. The first handler that we can think of is the to-do handler. Then we can also create a comment handler. We can also create a
[191:48] category handler. All of those handlers will be embedded inside this strct and will be initialized in this function. On
[191:55] top of this, we also need another handler so that we can serve a UI so
[192:02] that we can test our APIs. I'll show what that UI looks like later. But for now, let's create a handle called open API. And this is going to be the
[192:11] content. We create a new strct called open API handler. We embed the base handler inside it. and it has a method
[192:18] called serve open API UI. And for for this we are trying to read a HTML file from our static folder. We have a folder
[192:27] called static but we don't really have an HTML file. So for that let's create an HTML file called open API HTML. And
[192:36] this is going to be the content of our HTML file. And what it is doing it is basically fetching all the JavaScript
[192:43] from a CDN. And we are making use of this service called scalar. So if we look up scalar scalar
[192:51] testing uh this is scalar. So this is a modern alternative to swagger UI. If you have used swagger UI before you know
[193:00] that the whole interface the whole UI looks a little outdated. It works but it has a very outdated look. So Scalar is
[193:08] kind of a modern alternative with modern designs and modern features. So we are creating an HTML file and we are
[193:16] fetching the JavaScript that we need from a CDN and we are taking a file called open API.json which we are going
[193:25] to keep inside static and we are serving it in this HTML file. That's what this particular handler is doing. If you go
[193:33] back to open API handler, what is it doing? It is reading this particular open API.html file and we are saying that we don't want to cach it. If we
[193:41] face any errors, we return it. Then we are converting the whole byes into string. Then we are serving it as an HTML using echosh HTML function. Right?
[193:53] And that's open API handler. So let's go back here and also add open API handler in this great. Now our handler
[194:02] implementation is complete. Finally, we can go back to our router and create this function called register system
[194:09] routes. System routes are basically the health check handler that we created and the open API handler that we created.
[194:16] Now inside router let's create a new file called system and we are going to keep these three handlers here. The
[194:23] first one is obviously our health check handler that we have created just now.
[194:27] Second one in the docs route we are serving our open API UI and we have another route which is static. So we are
[194:35] using the ios static method for serving whatever content that we have inside our
[194:43] static folder. We are serving them as static files over our server. That's all the system routes that we need as of
[194:50] now. Now going back to our router go file. All the implementations are complete. There are no errors. Now we can see what we are doing here. First we are just initializing our middleares.
[195:00] Then we are creating a new router instance using echo new. We are registering the global error handler that we created previously inside our
[195:08] echos http error handler. Next, we are using router use which takes a chain of
[195:15] middleares and it will implement those middleares in that order. The first point of contact, the first middleware
[195:23] that we are going to touch is this one, the rate limiter. And we are just using the echo's default rate limiting
[195:31] middleware that comes from the echo package. We are saying that we just want to maintain whatever rate limiting
[195:38] related details inside our memory. We can definitely make use of radius which we will probably in the future. But just
[195:45] for the sake of implementation, we are using the in-memory store. Then what happens when we actually hit the rate limit? When we actually hit the rate
[195:54] limit, we are using this function called record rate limit hit which basically uses our New Relic integration for
[196:02] logging that and we can monitor that and set alerts using that in our New Relic dashboard. Then it logs another warning
[196:11] and finally it returns a 429 response to the client which says that too many requests and you can try again later.
[196:20] That's the first middleware. Second we are registering the course middleware.
[196:24] Third the security middleware all the security headers that we add in our responses. Next the request ID
[196:32] middleware which basically checks for a request ID if it is coming from the load balancer. If it is not then it creates a
[196:39] new request ID using uu ID package and it adds it into the context. Next we are adding the new relic middleware which
[196:47] keep tracks of different different metrics and connectivity and all other logging monitoring and observability data. Next up enhance tracing tracing
[196:55] related data things like span ID etc into our context. Then this middleware basically enhance context. It creates a
[197:04] transaction using New Relic transaction and it adds that also to our context.
[197:10] Finally, we have our request logger which basically logs all our requests and the recover middleware which helps
[197:18] us recover from panic and helps us avoid crashing our main go routine. After we use all our middleares here, finally we
[197:26] are registering our system routes which is the open API handler, our health check handler and our static handler.
[197:32] Then we are creating a new route group is /v1. We don't have any routes for our business logic yet. But uh this is a
[197:39] boiler plate. So we'll next time we create a project we'll be starting from this point and we'll be adding all our business route after this. And that completes our router implementation.
[197:51] Next I have created some files for all our testing needs. These are some functions which are going to help us
[197:58] with the assertions that we are going to use repeatedly while we write our tests and this is the actual implementation of
[198:07] containers using our test containers for a posgress database. Then there are some helpers here so that we can set up a new
[198:15] test and perform database cleanup and some of the utility functions. Here we have a function that creates a server
[198:22] for our testing workflows. And here we have some utility functions for our tests. We're not going to go too deep
[198:31] into all these functions. Now we'll understand these when we are actually writing our tests. Okay. Now finally we
[198:38] can move on to our main.go file. We have all the other dependencies already implemented. So we'll write the final
[198:46] function which is going to bring all of these together and it is going to start our server and it is going to start serving requests that are reaching our
[198:55] back end. This is what our main.go file is going to look like. First we are defining a timeout value is going to be
[199:04] 30 seconds. First step, we load our config which takes all the variables from our NV and loads it into a strct
[199:13] which is going to be loaded inside this cfg variable. Then we take that config and we start our new relic logging
[199:21] service by passing the observability related config inside this logger service. Then we finally take this
[199:28] logger service and pass the observability related config here and we have our logger logger that we are going
[199:36] to use across our app. Then here what we are doing if this is not a local environment if we are in a prod
[199:43] environment or a staging environment we are taking all the database migration files that we have written here and we are applying them because in local we
[199:52] can just learn a CLI tool and apply migrations apply rope but in production everything has is already tested and we
[200:00] just want to take all the migrations and apply them that's what we are doing here next we are starting a new HTTP server
[200:07] from our server package and storing it here by passing the logger the logger service and our configs. If this fails, we just panic and crash our server.
[200:18] Since this is our main go file, there is no returning any error. If anything does not work, it's a fatal error and we want
[200:25] to crash the server. Want to stop the process here only. Next up, we are initializing our repositories, initializing our services and
[200:34] initializing our handlers. So all the things that you are seeing this is called a dependency injection pattern.
[200:41] You initialize all your dependencies in one place and you pass them around as instances throughout your application
[200:50] instead of declaring a global variable and importing it directly. So we have initialized our repositories, services and handlers. And also we started our
[200:59] router instance. We started our HTTP server by passing our router inside it.
[201:04] Then this part of the code is basically our graceful shutdown. What we're doing, we are listening for signals. Signals
[201:12] like control C or any kind of close signal. If we find any signal, what we're doing, we are giving our server 30
[201:20] seconds and under 30 seconds it has to do all the cleanups. Cleanups like database cleanup, radius cleanup, our
[201:27] observability service cleanup and finally our HTTP server cleanup. And when we say grace willful shutdown, what actually happens is let's say you are in
[201:36] production and you are shutting down your server. All the requests that are currently getting processed, they will not drop. They will get processed.
[201:45] That's why we are giving it a 30 seconds of timeout. But any new request is going to get dropped. We are not taking any new requests. We are just trying to
[201:54] finish whatever our job is. And we are trying to make sure we clean up everything, all the resources before we
[202:01] finally stop our server. And that's our final main.go file for starting our server and putting together everything
[202:08] that we have written so far. One piece that is still due is our environment file, the env. We have to put all our
[202:17] variables here. So I'll just go ahead and paste it here and explain the structure of them. And this is what our
[202:24] environment variable file envile is going to look like. This is the structure that I was talking about when we're creating our config.go file. This
[202:32] is our prefix, the name of our app so that we don't clash with any other environment variables when we deploy
[202:39] this in a server environment where other applications are also running. After this, this is the name of the variable
[202:47] and the first part is the name of the strct that you want to load it into. And the second part is the name of the variable right you have and we have
[202:56] defined all the values that is suited for a local environment. So let me just take this and paste it intov.sample
[203:04] because env is going to be get ignored and it will not get pushed into the GitHub repository.
[203:14] Will be pushed. So you can just copy this and create av file and paste it and make changes according to your own
[203:21] needs. So let's just go ahead and create a database and we can check if our server is running fine or not. So let me
[203:28] just come here. I am using table plus by the way managing my database. I'll create a new database boiler plate which
[203:35] is the name of our app and we'll open that. Going back let's just say and our
[203:42] server is up. You can see that our database is successfully connected. The background job server is running. That means radius is also successfully
[203:51] connected. And finally our server has started in the port 8080 boiler plate for our go back end. Now
[203:59] one final part that is due is setting up email workflow and our open API contract
[204:06] generation workflow and our zord schema workflow. So let's get into that then we can wrap up this video. Next up for the
[204:14] packages that I had mentioned, we are going to use a couple of workflows, a couple of packages from Typescript
[204:23] ecosystem. I have a lot of experience in the TypeScript ecosystem. I started as a Typescript back end engineer. So over
[204:31] the years, I have a couple of my favorite workflows and when I started working with Go, I was really missing them. So with this whole monorreo setup, I found a way to still make use of them.
[204:43] It does not take too much of an effort to make it all work. Okay. So first let's take a look at how we are creating
[204:51] our emails or our email templates. How we are maintaining them. First inside packages we have a folder called emails.
[205:00] And inside that we have a tsconfig.json file. Since it is a TypeScript package, you can explore what all this config
[205:07] means by looking up, but we'll not be covering that here. Then we have a package.json file. The name of the
[205:14] package is boilerplate/ emails. And we have a description here and the type is module since we are going with ES
[205:21] modules not common JS modules. And we have two scripts here. one script to run a server, a development server so that
[205:30] we can see the preview of the emails and a second script which basically converts all the emails into HTML and saves them
[205:39] inside our backend templates and emails folder so that our back end can take those HTML file and inject data and send
[205:48] those emails which we have already seen and written the code for. But now we'll see how we can create those emails.
[205:55] We'll be using this package called React email. This package uh comes from the same team which has created resend the
[206:02] email sending service that we are using and it is a very useful package. It offers a very modern design and a very
[206:10] smooth workflow since I come from a front-end background as a react engineer. They provide you workflows so
[206:18] that you can write react, you can write tailwind but the final generated email template will be in pure HTML and CSS is
[206:27] very convenient since I don't like those no code workflows that these services offer. Services like Bravo, Mailchimp or
[206:35] whatever email sending email campaigning service that we use. They offer this no code workflow where you can drag and
[206:43] drop different different elements to create your email from scratch. That does not really feel very intuitive to
[206:50] me. So I like this workflow. I like being able to code every single part of my email instead of just drag and drop.
[206:59] Right? So we'll be using React and React email package to create and maintain our emails. That's pretty much it. This is
[207:07] what our email template is going to look like in React code. So we are importing a couple of components. Now these
[207:15] components are coming from React email package and when we actually export these emails, these components get
[207:24] transpiled into pure HTML and CSS and they all follow best practices so that our email does not break and it looks
[207:33] perfect in mobiles, in desktops, in laptops, in all different screen sizes.
[207:38] It is automatically responsive and it is automatically accessible. Now in the props we are mentioning what are the
[207:46] parameters that we are going to receive for this particular email template and there is a reason we are using this
[207:53] particular pattern here because when we go to let's say what is the file client
[208:00] here when we actually do template.execute what happens this package this HTML
[208:07] template package it looks for all the places. So let me go to the let's just
[208:14] do one thing cd into the packages /s sorry I think I put an s and let me run
[208:22] this export command when we run this export script what happens when we go to our backend templates emails folder a
[208:30] new HTML file is created and when we take a look at this this is a pure HTML CSS implementation of how a email
[208:38] template should look like But the part I want you to focus here is this. This is a placeholder that we have manually
[208:46] injected in our react code in our email template code. So that when our go back
[208:52] end go HTML template package reads this HTML file, it will look for this particular placeholder and whatever
[209:02] first name the user we pass in the Go code, it will replace the whole thing with the user's name and it creates this
[209:09] smooth workflow between React and HTML and Go and it just works out for me,
[209:16] right? It's very intuitive and very less friction. That's the reason in React code, we have written the format like
[209:24] this. Next up, it's just normal React code. If you are not from a front- end background, this might look a little
[209:31] complicated. But again, you can take the help of any LLM. Since this is pretty basic, you can take the help of Vzero to
[209:39] generate these kinds of templates. But if you don't like this workflow at all uh writing this code for generating your
[209:46] email template then of course you can go for those no code solutions that these email providers offer providers like
[209:54] Brebo, Mailchimp and whatever we have Postmark right and we have here we have wrapped the whole thing in Tailwind so
[210:01] that we can use Tailwind classes and that will be converted to raw CSS in the final HTML format. As we can see here
[210:10] all these classes. Okay. And there is not much here apart from that. We have a very basic template and we are providing
[210:19] some preview props so that when we start the development environment for our email we can see what the first name is
[210:27] going to look like. So let's just do that first. We can create a new terminal and let me just run bund. Now when I ran
[210:36] bundev in the root of our project, it actually went into the package.json and
[210:43] it used this command which is turbborde dev. And what turborundev does, it goes through the package.json of each of our
[210:51] packages. So for this we have a dev command. For this we have a dev command and for our emails package we have a dev
[210:58] command. It starts the dev server for all our packages and this is very convenient with one single command you
[211:06] can start the development server instead of CDing into every packages and manually starting the development server. Anyway, since we have started
[211:15] the development server of our emails, let's just go ahead into this link. This is our development server. And if we click, let me just move this so that you
[211:24] can see how this looks like. Right? If when we click on welcome, you can see this. We have a preview of our email.
[211:32] Move it back. This is what our email is going to look like. Is very convenient.
[211:37] You already know what is your email going to look like in mobile phone, in desktops, in laptops, etc. And you can develop your templates accordingly.
[211:46] That's pretty much all about how our email generation flow is going to look like. The next part is one of my favorite parts which is the open API
[211:54] contract generation workflow. For that we are using a couple of integrations.
[212:00] So the first thing is we have a zord package. We have again a dsconfig.json file with appropriate configs. Then we
[212:09] have a package.json file. The name of the package is boiler plate zord. And this package will be imported into the
[212:15] open package using this name. Since we are using a monorreo with workspaces, we can import internally other packages
[212:24] inside other packages. We have three scripts here again. One to build this, one for starting the development server
[212:31] and one to clean it. And we are exporting whatever we have inside index.js from here. And we have
[212:38] installed a couple of packages. One is this Zord open API which provides some good integrations on top of ZOD using
[212:46] some metadata and we also have ZOD. ZOD is basically a validation library in Typescript ecosystem and it has first
[212:54] class support for JSON schema. JSON schema is again used in open API.json.
[213:00] That's why it's a very clean a very smooth integration. I'll show how that works. So next we have a utils file
[213:09] which we are going to use later on when we build responses which have pagenated response. Second we have an index.ts
[213:17] file where we are just exporting everything from. Then finally we have a schema file. Here we are declaring a
[213:26] sort schema. And this schema is exactly the response type of our health check handler. So if we go to our health check handler, let's just keep it on the side.
[213:36] And here I'll open the health check. So this is our health check handler. And as you can see, we have the one to one
[213:43] mapping from our go based response and our zord schema. And this is important.
[213:48] Uh this is important because when we finally build our types API client using ts rest or when we are generating our
[213:56] open API schema using ts rest, the typing has to match. So this is the only effort that we have to put manually.
[214:04] Everything else is automated and as compared to the comment based approach using libraries like swagago in the go
[214:11] ecosystem. I like this much better. So we have a status field which is a enum type. It can be healthy or unhealthy.
[214:19] Then we have a time stamp which is of type datetime. Then we have environment.
[214:24] It can be a string. Then we have checks which is an object. Inside that we have a database object and a radius object.
[214:34] For both of them this is the same schema which is status which can be either healthy or unhealthy. What is the response time it took to connect to the
[214:43] database or the radius and if there is an error what is that error and this is the return type of our health check
[214:50] handle and we have recorded that as a zord schema. Okay. Now when we are developing our back end for example if
[214:58] we are building a to-do application so we'll create a file called todo.ts we'll record all our backend models as zord schemas in that file and export them.
[215:08] This is going to be the source of truth for our open API and our typesafe front-end client generation. That's all
[215:16] about the zord package. And finally we have the open API package where we are
[215:23] maintaining and generating our open API contract. Again we have a package.json file with the name of the package and a
[215:31] couple of scripts. This gen script is for generating the open API.json file and the dev script is for when we are
[215:39] running the development server. Again it exports the contract so that in our front-end codebase. We don't have a front-end codebase yet, but when we do,
[215:48] we can import this contract and generate a completely types safe client, which is very useful if you have worked with
[215:55] front-end codebases before. Then we have installed ts rest, which is going to be the library that we use for writing our
[216:02] open API contracts and generating the final open API.json file. Then inside src, we have a couple of files. There is
[216:10] a util.ts TS file where we are exporting the security related since we are using error token workflow for our
[216:18] authentication needs. We are exporting that from here. Then we have a gen.ts file and this is the logic that we are
[216:27] using for generating our open API.json file. Don't have to understand it. You can just copy paste and use it all the
[216:35] time. This is not a function where you need to make changes frequently. Then we have the final index.ts file where we
[216:43] are using some of the functions provided by ts rest for example the generate open API etc. And finally we are adding some
[216:52] metadata about the security schemes the name of our application the version and what is the URL of our server. Now the
[217:01] metadata about our server and finally inside our contracts we define all the contracts that we need and that should be converted into a open API.json file.
[217:12] So index.ts TS is basically the place where we merge all our contracts into a single file and export from there. And
[217:20] there are other files in this folder where we actually define the contracts.
[217:24] Since we only have a single handler which is the health handler, we are defining the contract for that here. So
[217:32] what it does this is the name of the operation which is the operation ID. Get health is the summary field which gets populated into the open API.json.
[217:42] Same way this is the path, this is the method, the description of the whole operation and the type of the response.
[217:50] All these things are used to generate the final open API.json file. So let's just go ahead and I'll just cd
[217:59] packages/open API and let's just run the bun gen command. What it does, it executes this
[218:08] particular file and generates an open API.json JSON file. One version is written inside this package open API
[218:16] package. This is the completely generated open API.json file and another version is written inside our backend
[218:24] static folder which our back end will take and host it in the /docs endpoint.
[218:30] So now if we start our backend server and we go to this particular port here we have our UI which comes from scalar a
[218:39] modern alternative to swagger. So if we come to this endpoint, the endpoint that we just defined get health endpoint, we
[218:47] can see we already have the response type which is the exact response type that we are expecting and it only
[218:54] happened because if we check here in the zord package inside src inside health we have declared this schema this zord
[219:02] schema and we are importing this schema inside our open API contract from here since this is a monor repo and we are providing that as is a response to here.
[219:12] That's why we can see the complete schema what our response is going to look like. Now if you go to test request and send it. This is the response of our
[219:22] health check. It is returning the environment as local. The status is healthy since we are successfully able to connect to both to our database and
[219:30] radius. This is the time stamp the current time stamp and says that this is the response time. the 8 milliseconds for our database and 8 3 milliseconds
[219:39] for our radius. So using this whole TypeScript ecosystem based open API contract generation don't we don't have
[219:47] to write those ugly comments on top of every single handler in our go code. We can keep our go code clean but on one
[219:55] condition that we have to maintain a single source of truth in our Zord schema and inside our open API contract.
[220:02] The contact format as you can see is not very long. In fact, it is more readable as compared to the comment-based contra
[220:09] open API.json generation. And we'll also see in the future this particular workflow also gives us a complete types
[220:17] client which we can use in our react typescript code to get autocomplete and all the types of nicities inside VS
[220:24] code. I think I also forgot one last thing is implementing our base models.
[220:31] So let's just do that and we can wrap this up. Let's create a file called base.co. And inside this, we'll keep a
[220:38] couple of strcts and data types which we will be reusing across all our models.
[220:44] When we actually create our database tables and map those tables in our go strcts as models, we'll be reusing these
[220:53] basically a utility strcts. We have a base strct which has the ID and created at and updated at field. But if you only
[221:02] want the ID field, we can use base with ID. If you only want created at, we can use this. If you only want updated at,
[221:09] we can use this. If you want only two of these, then we can use two of these. And we also have a strct for our pagenation
[221:17] based response. And we are going to use this base model in all of our database models. And with that, we have completely finished our go boiler plate.
[221:29] This boiler plate is going to be the starting point in all our future projects. So that all this 3 4 hours of
[221:36] explanation we can completely skip and directly write our business logic, build features, build really interesting
[221:43] features and learn more things instead of focusing on the boiler plate. That was the whole point of making this video. it it is a one-time effort and
[221:52] I'll be pushing all of this code that we have written today into a GitHub repository and it'll be a public repository. So every time you are
[222:01] starting a new project, you can just clone it and start from there. And whatever customizations that you want to
[222:08] do on top of this codebase, you can do obviously since it's not necessary that everyone will like this particular
[222:15] structure or this particular way of organizing code. But I feel this is a very good starting point for any kind of
[222:22] small to medium scale projects. So that's all about this video. In the next video, we'll be actually using this
[222:29] boiler plate to build a production grid
