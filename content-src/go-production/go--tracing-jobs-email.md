---
title: "Tracing and middleware setup"
lang: en
chapter: go
slug: tracing-jobs-email
video: E4CSP_KixPM
start: 4430
end: 7510
source: "https://www.youtube.com/watch?v=E4CSP_KixPM&t=4430s"
---

[73:50] a new strct which is going to have a field called tracers which is going to take a slice of any type. Now on this
[74:00] tracer multi-racer we will create two receiver functions so that we can manually trigger the tracing part for
[74:08] both our development tracer and production tracer using the new relic part. I will create two functions. One
[74:15] is trace query start and the second is trace query end. This will be triggered when the whole transaction the whole
[74:23] trace starts and this is when we are returning from the function. They'll take a couple of things. One is the context. Go has this feature called
[74:31] context. So you can think of context as some kind of memory, some kind of storage which can contain all the
[74:39] information for a particular request starting from the first point of entry.
[74:45] We can keep some of the things inside context and throughout the life cycle starting from our validation logic, our handler, our service and our repository.
[74:55] Throughout all these components, we can share some amount of data so that we don't have to pass that data manually to
[75:03] each component. We can store that in context and we can take them out and share with other components. Then it
[75:11] also takes a connection which is of database driver connection pgx.connection.
[75:17] Then another strct called trace query start data which will have an SQL string and all the arguments all the parameters that we are passing to our SQL query.
[75:28] Then it will return a context by adding all this information inside the context.
[75:32] Then we are looping through all the tracers the development tracer and the production tracer. We are type casting into this interface and then finally we
[75:40] are returning the new context. Same way we are doing the same steps for the test query end part. Now finally we'll write
[75:48] the function which is actually going to create our database connection and it will have our loggers and tracers integrated inside it. We are going to
[75:57] call the function as new and it is going to take a couple of parameters. First one is our config the main config the
[76:04] parent of all configs. Then an instance of zero log logger then an instance of new relic logger. We have two types of
[76:12] logger service. One is our application logger. The second one is the new relic logger. Since to avoid name clashes, we
[76:20] will just import it by naming it as a logger config. And the name is of course
[76:27] boiler plate. Boiler plate. Go boiler plate. Right. I'll just run go more tidy once so that we can get rid of any
[76:34] errors related to packages and fetching them. We are getting an error here because we have a clash for V4 of PGX
[76:41] and V5. Just delete the V4. Then we need another import for PGX0 which is basically an integration between PGX our
[76:50] database driver and zero log. This integration which is NRPGX5. This is an integration between PGX our database
[76:58] driver and New Relic. And this is for our production setup. And for our development setup, we have this PGX0
[77:07] which is an integration between zero log and our database driver. We'll have to give it a custom name so that they don't
[77:14] clash. And let me just run go by ID once so that it fetches that package also.
[77:20] And the error is gone. Now let's see what's exactly happening inside this function. How are we creating a new database which is of type strruct with
[77:29] two fields. One is a database pool. the actual pool of connections and the second one is the logger for logging
[77:37] different operations or in our database connections. At the start we are taking the host from our configuration and the
[77:44] port. We are converting the port from a number into a string and we are passing both of these into this function which
[77:51] is join host port which basically combines the host and port so that we have a structure like this which we can
[78:00] reuse again. Now here we have our host and port. Next we are taking our password and we are escaping all the URL
[78:08] encoded stuff. Uh if you don't do it, you might face some issues because you actually have to URL encode your password before you can use it. Then finally we are building a string.
[78:18] Whenever you see fmt sprintf which basically means that we want to format a particular string and we want to return
[78:26] that and store it in another string. So this particular method can format a string and returns a new string and all
[78:34] these percentage s are basically placeholders and you have to provide the values in the same order as you are
[78:42] writing this percentage s the first one this is the posgress scheme to connect to the posgress database first we're
[78:50] passing that username second the encoded password the URL encoded password then
[78:57] at host and port. This will have your host name and port joined using a colon.
[79:04] Then the name of your database. Then whether SSL is enabled or not. For local connection the SSL will be disabled. For
[79:12] production SSL will be enabled. Then finally we have a URL of this structure with all the appropriate values. our
[79:19] username, password, host, port, the name of our database and then we pass that particular string inside this function
[79:28] which is parse config which basically builds a config which is suitable for
[79:34] our database driver and returns it into this pgx pool config. Since we don't want to create a normal database
[79:43] connection, we want to create a pool of connections. That's why we have to pass this DSN inside this function so that we
[79:50] can create a pool. If there are any errors, we return here and don't proceed. If not, then we proceed. At this point, we are saying that if we
[79:58] have a New Relic application already, then for the tracer part of our PGX pool config in our database driver, it
[80:07] natively supports integrating other tracer whether it is development tracer or production tracer like New Relic or Open Telemetry. we can create a new
[80:16] tracer and pass it inside our database driver and it will handle instrumenting different parts uh different components
[80:23] inside the database driver. So if the new relic application exists here it means that we have enabled it in our environment variable and it can add a
[80:31] tracer there. Then as I said we have different different configs for development and production. So if we are in local what we're doing we are getting
[80:39] the log level whether it is debug usually for local it is debug then we are creating a new pgx logger which we
[80:47] created a function in our logger.go go file and we get that instance of pgx logger here. Then what we are doing if
[80:56] new relic configuration is enabled for this environment we are passing two different type of tracers inside this
[81:04] one which is the new relic tracer which we inserted here that we are reading the value and passing at the same time. The
[81:12] second one is the local tracer and the priority of new relic will be more than the local tracer. That is assuming the
[81:21] new relic configuration is enabled for this environment. If not, we are just building a local tracer and passing it as a value for the pool config tracer.
[81:31] And after all this done at this point, we are creating a new config with a new context. We are not taking or deriving
[81:40] from an existing context. We are creating a new context. When you say context dot background, it means you are creating a new context. We're passing the config that we have built so far.
[81:50] And finally, we get a pool. If there are any errors creating this pool, we return from this point. Otherwise, finally, we
[81:58] create our database struck. In the pool field, we pass the created pool. And in the log field, we pass the logger. Now
[82:06] that finally we have a database pool, we want to check whether we are able to connect to our database or not and we do
[82:15] that using the ping function. The whole purpose of this ping function is basically acquiring a new connection and
[82:22] keeping it inside the pool and also running an MTSSQL statement just to verify that we everything is working
[82:29] fine or not. Since in a pool based setup we are creating a lot of connections and keeping them in hand. That's what ping
[82:36] does. It creates a new connection and inserts it inside the pool. And we are creating a new context with a timeout of
[82:44] 10 seconds. Here we created a variable here. We should take this variable to the top. Let's say we keep it here. We
[82:51] created a variable of database ping timeout of 10 seconds. which this basically says that if for 10 seconds we
[83:00] are not able to connect to our database then we will error out and we'll return an error that failed to ping database.
[83:08] If not, we are successfully connected to database and we finally return the database strct that we created here
[83:15] which contains a pool of connections and a logger. And finally, we also need a method so that we can close the database
[83:23] connections. Since we have a pool of all database connections, if we abruptly end this process, then there might be some
[83:30] memory leak and there might be some corruption. That's why we need a proper method, a proper function to gracefully shut down all the database connection.
[83:40] That's why we create another function called close which just logs a new message closing database connection pool. Then calls the close function
[83:48] which is provided by PGX poolool and then it returns nil. And that's how we connect to our database with all our logging, tracing, monitoring configured.
[83:59] We also need a second file which is called a migrator. I'll explain what this does. migrator.go.
[84:07] This is going to be the content of uh this migrator.go. I have already explained that we have installed this
[84:15] command line tool which is called turn from the creator of pgx only. This is a CLI tool which will take whatever we
[84:23] should also create a folder here for keeping all our database migrations. we have this whatever SQL files that we add
[84:30] in this folder inside migrations. So let's say we run a command we have already added a task command for
[84:39] creating a new migration. So let's say we run a command called migrations dot new. Now it shows an error that we also
[84:47] have to pass a name. Inside name we say let's say setup. And when we run this it created a file called setup. And this is
[84:56] the structure we have to follow when writing migrations. This comment has to be here because whatever we write on top
[85:03] of this will be the up migration and whatever we write below this it will be the down migration. When we are talking about database migrations we have two
[85:12] types. One is up one is down. We use up migration when we want to go ahead of our schema when we want to create new
[85:21] changes. And down migrations are basically for roll back purpose. Let's say you messed up some migration and
[85:29] something broke in your production. Then you want to go to the previous version of your database. That's where roll back comes in handy. But in my experience in
[85:38] the last few years the down migration, the trend of down migration has significantly come down. These days
[85:45] people only do up migrations. So if you need some change which makes you think that you should go one level back one
[85:53] schema back of your database then you should consider that as an up migration and create another pile and apply on top
[86:01] of that. Instead of going one step back you just add that as a new change on top of your database. So we will not be
[86:08] writing down migration we'll just write up migrations. So we won't have to worry about this. Now coming back we have a
[86:16] CLI tool which is turn when we run migrations up it takes all the SQL files from this folder migrations folder and
[86:24] it applies that migration on our database but when we are deploying to production we want to have a setup that
[86:33] after deployment when our app is starting up we want to auto apply all the migrations instead of creating an SSH connection to our server and
[86:42] manually installing turn the CLI tool and applying migrations there. We want to just apply the migration through our
[86:49] code when our application starts and that is the purpose of this file which is the migrator.go. It has one function.
[86:57] I'll explain what it does. First, we are embedding all the migrations. So this syntax when we say go col embed and the
[87:06] path of the folder and all the files that it should include define this variable as of type embed.file file system. This whole thing what it does is
[87:15] it takes all the files inside this migrations all the SQL files and when we build our project when you run go build
[87:23] it gives you a binary depending on what operating system that you are running on in Mac on Linux and Windows it gives you
[87:31] exe etc. It gives you a binary and when you use embed all the files all the SQL
[87:38] files inside migrations will be embedded will be saved inside that binary so that we can use it later when we are applying
[87:46] the migrations in our production and that's the use of this. Now we have a function called migrate. It takes three
[87:53] parameters. One is a context so that if you want we can return early and things like that. then a logger and our main config and it returns an optional error.
[88:05] If we face any error, it returns an error otherwise we return null. Same way the connection step that we are doing in
[88:12] the database.go file. We do the same thing here also we create a DSN. DSN is basically the URL of the final database
[88:20] connection that we use to connect to the database. But now at this step, we don't really create a pool. Since this is a
[88:28] one-time execution, we don't really need to hold different connections for applying migrations. When our application starts up, we create a new
[88:37] connection to our database, apply the migrations, and close that connection.
[88:40] That's a one-time thing. Every time you deploy your app. That's why we are not creating a pool. We are just creating a new connection. And when this function returns, we are closing that connection.
[88:51] That's why you use defer. Then we install this package called turn which is a package which gives you programmatic access to all the functionalities of the turn CLI tool.
[89:02] You can do all those things in code also. Then we just create a new migrator. We mention what is the field in our database which contains your
[89:11] schema version. Then we read all the files inside our migrations using using the file system standard library
[89:18] package. We all load the migrations, get the current version and then we finally migrate. Every time we apply a new
[89:25] migration, the database it has a table called schema version where it tracks what is the latest version of the
[89:33] migration that we have applied. So at this step what we are checking if the schema version has incremented or not.
[89:40] If it has not incremented which means that there are no new migrations to apply. If it has, we say that migrations
[89:48] has incremented from version two to version 3. And this is the reason every time you deploy, you should try to
[89:55] create a new migration file. Even though it sounds obvious, sometimes what we do, we just edit the existing migration file. If you do that, that migration
[90:04] will not be applied because the CLI tool turn whatever we are using it records what is the latest version of the
[90:10] migration and it will not scan the new changes in an existing file. it will only look for new files in your
[90:18] migrations folder. So always try to create new migrations every time you are thinking of applying a new change on a
[90:25] database. With that all the database related logic is done. Then we can move on to other modules. Before you continue
[90:32] let me tell you a little bit about the sponsor of this video. Savala basically is a platform as a service provider. If you have used platforms like Versel and
[90:42] Netifi Heroku before then this is a very good alternative to that. All these other platforms all the platform as a
[90:49] service providers they charge you and your team per seat but Seala is one of the only platforms which does not have a
[90:58] seat based pricing. So you are going to get a very good cost effective bill. You can host anything on seala whether it is
[91:05] your application or your databases your object storage. One particular feature that I personally use is the native
[91:14] posgress extension. So if you are building with AI applications, you are building things like rag applications or
[91:22] recommendation engines or semantic search. You get native vector operations with similarity search functions. Also
[91:30] with extensions like postjs integration, you can handle spatial data for location aware AI applications. The managed
[91:38] databases they handle backups, autoscaling based on CPU, RAM and storage all independently as your data
[91:46] sets grow. On top of that, Savala runs on Google Kubernetes Engine with around 25 data centers globally and it also
[91:55] makes use of Cloudflare edge network with 260 plus points of presence around the world. So you get native edge speed
[92:04] in all your applications. It also handles horizontal autoscaling automatically. If you are building something like compute inensive model
[92:11] inference, it scales with demand without manual intervention and no per se pricing also means that your entire
[92:19] machine learning team can collaborate freely and that kind of pricing based on compute is perfect for AI workloads. And
[92:28] since Seala uses Cloudflare R2 behind the scenes for their object storage service, you get zero egress which is
[92:37] ideal for large model files, your machine learning model files or your training data sets. So, if that sounds
[92:45] interesting to you, then you can click on the link that you can find on the top of the video or in the description of
[92:53] the video and you can claim $50 worth of credits so that you can try out all the
[93:00] services and see for yourself if it suits you and your team. Next up, let's move on to our errors package. Inside
[93:09] this we'll keep all our utility functions, all our variables so that we can create and send errors instantly
[93:18] from anywhere in our application instead of doing all the boiler plate thing again and again. We'll create a file called http and we'll create another
[93:27] file for creating the types of errors and this is going to go in our http.go file. So the whole point of this file is
[93:37] we want to create a custom error type instead of whatever error type is provided to us by libraries like PGX or
[93:45] Echo. We want to create our own custom error type solely for the purpose of sending to our client. Now the client
[93:53] can be a postman or insomnia client or a front-end web application or later on when we integrate our open API
[94:00] contracts. It can be our open API testing interface whatever client that we are using to test our APIs so that uh
[94:08] the client gets a meaningful and a clear message and actionable steps they can
[94:14] use to fix their errors or if the error is from our side then they'll know that
[94:22] information. So there are a couple of types that we are creating here. Let's go through them one by one. This one
[94:28] field error this is a strct and we are creating this so that if we have any form interface in our client and the
[94:38] user has typed something let's say we have a form where we are taking name email password address and all the
[94:46] information about the user. So when that form is actually gets submitted and an API call gets made, we'll obviously
[94:55] validate that. We have not gotten to the validation part yet, but we will validate that particular payload. And
[95:02] after validation, we will if all the data is correct, all the data is exactly in the format that we are expecting,
[95:09] then we'll let the request go through and the handler will process it and forward it to service and repository
[95:16] etc. But if there are some errors, let's say the name, the minimum number of characters for a name should be three
[95:24] characters but the user has sent two characters, then we want to send a message to the user that for this
[95:31] particular field. So inside field we'll keep the value as name for the field name. This is the error and in the error
[95:39] we'll write whatever meaningful message that the length is too short. The minimum number of characters should be
[95:46] more than three. Whatever message you want to send, the field error basically deals with all our form based errors.
[95:52] And this is usually an array you can send. This is the final error strct which we are sending. And inside this we
[96:02] have a field called errors and inside this we have a slice of field error. So if we have errors from multiple fields, we can send all those errors at one go.
[96:13] Next up, we have an action type. This is useful in scenarios where let's say the
[96:20] user session is expired. And for that we have sent an error code of 401. But we
[96:28] also have sent an action this action which is another strct and this has a type, a message and a value. If a user
[96:37] session is expired, we want to send a 401 unauthorized error. And for that in some cases, in some particular cases, we
[96:47] also want the user to get redirected to another route. And we want to send that piece of information through our error
[96:55] strct. That's why we have kept action related information in this. So this is a pointer to a strct which basically
[97:03] means that for most of the errors we are not going to use the action field. We'll mostly use the first four fields. Again
[97:10] this is also a slice and since the zero value of a slice is nil this also will go as nil if there are no errors. So the
[97:18] first four are going to be present in all our errors. Now the first one is code. Code is basically some kind of
[97:27] uppercase code. For example, let's say we are building a to-do application and inside that we the user has requested
[97:35] for a to-do with an ID which does not really exist. So we want to send an error which looks like to-do not found.
[97:42] We want to send a string in this format with uppercase snake case format. So that in front end we can have a logic
[97:51] where the front end will go through these codes and depending on this code the front end can show a more userfriendly message a more personalized
[98:00] message. That's the whole idea of sending a code. Otherwise the front end has to show the message and usually the message that we send from back end.
[98:10] Sometimes it is user friendly. That's our idea. But sometimes we want to keep it short and let the front end and let
[98:18] the client handle it. Especially if it's a front end back end kind of setup. For that we use the code field so that the
[98:26] front end can parse through it and depending on that it can show a personalized message. For message we are sending whatever the description of the
[98:35] error message is to do not found whatever in a readable format instead of a uppercase snake case format. Then we
[98:43] have the status. Status this will be the HTTP uh response status code whatever 4 0 0 2000 0 201 etc. Then we have another
[98:53] field called override. This override field is not used all the time but we have added this so that for some cases
[99:02] let's say we have a email OTP based authentication
[99:12] process in our front end and for that particular workflow we are limiting how many times a user can type a wrong OTP.
[99:22] So let's say we have kept that limit as four. You can only type the wrong OTP four times. After that your account will
[99:29] be blocked for the next 24 hours. Now the first time the user types a wrong OTP. We want to send an error. Of course
[99:38] the error will be something like 403 forbidden.
[99:42] And with that error we want to send a message that you have typed a wrong OTB once you have three more attempts.
[99:50] Right? it it it is a message that is coming directly from the back end and only we have that data that the user has
[99:58] three more attempts remaining the front end does not know it. Now for these kinds of cases what we want to do we want to override the message the
[100:07] userfriendly message that the front end is trying to show we want to override that we are saying that we are already sending a user friendly message so you
[100:14] don't need to parse the code and show another message we can directly show whatever message that is coming from the back end so for this kind of
[100:23] collaborative workflow between the front end and the back end we have kept a field called override. Next we are creating a receiver method called error
[100:32] on our HTTP error. And this is how we can convert a particular type whether it is a strct whether it is any other type.
[100:41] We can convert a particular type into an error type. If we add a error receiver
[100:48] with exactly this structure and whatever string that we want to return that is up to us. We can let's say we can merge e
[100:56] dot message with say e do code right we can also do this but we have to return some kind of string that will be the
[101:05] error that the go process will detect then we are also defining a receiver method called is this is for comparison
[101:13] purpose we'll see how it works later on and these are some ud functions now moving on let's define what are the different types of error now there are a
[101:22] lot of different types of error codes in a typical back end.
[101:27] But there are a few codes which get used a lot around let's say 95% of the time
[101:34] and for that we want to create a few utility functions so that we don't have to write the whole thing again and again we can just call these functions and
[101:43] pass around some defaults and that will create a full instance of our HTTP error. For that I have created a few types paste it here. These are all the
[101:51] types that we need. If you are already familiar with some of the basics of response codes in a HTTP back end then
[102:01] this will be very familiar to you. First one is a new unauthorized error. This is a function which takes a message and a
[102:09] value for overriding whether you want to override or not and then it returns an instance a pointer of HTTP error. In
[102:17] code we are basically taking the HTTP status unauthorized which is 401 and we are fetching the status text for that.
[102:26] So for 401 what we'll get is unauthorized. We'll get something like this unized. First one this gives us the
[102:35] number 401 and when we pass 401 into this function HTTP status text this gives us this string unauthorized. Then
[102:43] we are using our utility function that we just created here so that we can convert it to uppercase with snakeist.
[102:52] So this will get converted into this and that will be the final value that we want to send in our code. In the message
[102:59] we are passing whatever message that we got whoever called this function. Then in the status again we are passing 401
[103:06] the status unauthorized who has a very readable list of these status codes. We don't actually have to write 401. We can just use the readable text. And then we
[103:15] pass whatever override value we have got from the caller of the function. Same way we are defining a utility function
[103:24] for forbidden error which is basically 403 and a bad request error which is 40
[103:31] 0 and a not found error for 404 and finally an internal server error which is basically all the errors that is
[103:40] caused from our side and that is of 500 and we have another utility function for returning a new bad request error.
[103:48] Especially we use this for validation related purpose and we use this one the new bad request error this one for all
[103:55] the other purposes and that's about all the custom error types that we are going to use in our application. Next up
[104:03] inside lib we want to create a folder called utils and inside that another
[104:09] file name utils.go O and here we want to keep some of the UTD functions that we'll be using which does not really
[104:18] belong to any other module that's why we are keeping it inside the lib folder and for now I just have one function that I
[104:26] frequently use which basically takes any interface so it can be a strct it can be
[104:32] a map or any other type or a slice then it just marshals it into a JSON and it
[104:40] just prints it with proper indentations and etc. So if we just want to take a quick look at what are the contents of a
[104:48] strct, what are the contents of a map and what are the contents of a slice, then we can use this function so that we can instantly take a look instead of
[104:55] debugging manually. Since we are already working in lib directory, let's jump into our module for handling background
[105:03] task. Now we need background task for things like sending a notification, sending an email. Since these are
[105:10] asynchronous operations and so instead of blocking a particular request, we can just delegate that to a background job
[105:19] handler that we can instantly process a particular request, return the response and on the background we can start
[105:27] another process, another task which will actually send the email. So we can definitely do that with a go routine. We
[105:34] can process the request, send a response and spin up a go routine before we return that response. That will work and
[105:41] that might even be a good solution for a lot of cases. But since as we are going with a production based setup, I wanted
[105:50] to make this a little more robust. So we will be using a library called async Q.
[105:55] This is a library which uses radius behind the scenes to process background
[106:02] jobs to execute them to resend to re-execute with exponential backoff and a lot of features. It offers a lot of
[106:10] features but we'll just keep it simple and initialize a server and use that server to perform whatever background
[106:17] jobs we have. For now we will just keep it for sending our email. Let's create a new folder inside lip called job. And
[106:26] inside this we will have a file called job dot. This file will contain the
[106:33] service the service provided and managed mostly by the library asyncq. So the first thing that we need is define a
[106:41] strct which will contain the instance of the library. So let's run go id once. So are gone when we install the library.
[106:50] Okay. Next up, we need a function which will actually create the instance of the library and it will return an instance
[106:59] of the job service which will contain client the asyncq client theq server and a logger for logging any critical
[107:08] details and informations. So for defining the function this is what it is going to look like. We take a logger. We
[107:16] are basically following I have not mentioned this particular term so far but we are following this pattern called
[107:23] dependency injection. And dependency injection basically means instead of importing global variables. For example,
[107:31] if you wanted, we could have declared a variable called logger inside our file which is logger.go here and we could
[107:40] have imported that file everywhere for example here. But instead of doing that we want to take the logger as a
[107:48] dependency through our parameter through our function parameter and that's how we want to use it and one benefit of that
[107:55] is when we want to test our application different different modules either unit test or integration test since we are
[108:03] not using any global variables we can specifically control what kind of logger that we use in our test environments. So
[108:11] if you want we can create a different instance of the logger which is specific for our test environment and we can pass
[108:20] that. So that is one advantage of dependency injection. Second is it makes your application more explicit and less
[108:29] buggy. It's a good pattern and we'll try to follow it as much as we can. Second, it also takes an instance of the config
[108:36] so that we have access to all the variables. For example, our radius address the URL where our radius instance is running on and we return an
[108:46] instance of the job service. First up, we take the address of our radis URL and we save it in a variable. Then we
[108:55] initialize a new client in asyncq client which is coming from this library by passing the address of our radius
[109:02] instance. That's all it takes. Second, we also have to create a server. So the client is the one using which we will
[109:10] insert task insert background jobs but the server is the module which is actually going to execute the jobs. So
[109:18] for our server also we'll pass radis address and some config. For example we want to keep the concurrency parameter
[109:25] as 10. So at a time 10 concurrent jobs can run at the same time. And we are defining three different types of cues.
[109:33] One is for low, one is for default, one is for critical. So if we have different different types of jobs. Let's say for
[109:40] one we have our email job. A job which sends email to a particular address.
[109:47] Then let's say we have other jobs. For example, we have a job which triggers when a user wants to delete their
[109:54] account. So if a user wants to delete their account, we don't really just take that particular request payload and
[110:01] instantly delete all the user data. That might work if your app is small and you are working in a development
[110:08] environment. But in production environments, if you have noticed this before, what usually happens is in any SAS whatever service that you're using,
[110:18] most of them follow this pattern that if you want to delete your account, you just register a request and you will be logged out and it takes some time to
[110:27] actually delete all your data and actually delete your account permanently and that happens through a background
[110:34] job. So for that kind of task, for that kind of jobs, we will use the priority as critical. But something like email,
[110:43] we can keep the priority as default or low depending on our use cases and how critical is sending the email. And at
[110:52] last we pass all these initiated configs and the client and the server and the logger and return a new job service.
[111:00] Then we need two different functions.
[111:03] first to start our server and second to stop our server. Again as I have mentioned before throughout our
[111:12] application we'll have different modules we have database we have radius we have this background job processing and all
[111:19] of these services they need to be properly shut down instead of abruptly shutting down all our services we'll
[111:26] follow good patterns we'll follow the actual recommended way to shut down these services so we'll create two
[111:33] functions one for starting the server which will basically create a new sermax and it'll register a handler. We have
[111:42] not created the handler yet. We'll create that soon. Then we log a message that we are starting our server and here we start our server. Similarly for stop
[111:51] we just call this function called shutdown. We log some message and we close the client. So let's go ahead and create these handlers and these task
[112:00] types. So for a task let's create a new file called email. And here also the
[112:08] package will be job and we are creating a variable called task welcome and it is
[112:14] a job of type email and the key is welcome and the payload we are going to pass is two. Inside this we'll send the
[112:22] email address where we want to send the email and then the first name in case we want to add the first name to customize the email a little more. Then we declare
[112:31] a function called new welcome email task which takes the email address that we want to send to the first name that we
[112:37] want to customize with and it returns a new instance of asyncq task. This comes from the library asyncq or an optional
[112:46] error. One thing to keep in mind is error always comes in the second position. Wherever we have this pattern where we in the first position we return
[112:55] the data in the second position we return the error either an actual error or nil if there are no errors. The first we want to convert whatever payload we have received we convert it into JSON.
[113:07] First we load it into a strct which is the welcome email payload and then we marshall it into a JSON string. That's the input type we need for creating a
[113:16] new task. And at last we create a new task which is of type task welcome. So instead of using hard-coded strings we
[113:23] have created a new variable so that it's easy to read and it's easy to maintain.
[113:28] The task is task welcome and this is the payload which is the stringified JSON.
[113:33] It's basically in go uh it's a JSON bite. And these are some configs. The maximum amount of times we want to retry this task in in case it fails is three.
[113:44] We'll try three times and then we'll stop trying. And the queue it will go is default. Since it's not a very critical task, we are putting it in the default
[113:52] queue. So that if there are tasks which are in critical queue, they will be executed first. And the timeout of this
[114:00] task is 30 seconds. Thus the email task type when we want to send a welcome email to a user. And then at last we
[114:08] want to create the handler which will actually process the task. So for this let's create handlers and this will be the content. We have not created this
[114:17] email module yet. So let's get to that first and come back to this file once that is ready. So inside lib let's
[114:24] create a new folder called email and inside this again a client.go. Now this
[114:30] file will contain the actual logic which will send the email. Now the background job that we created its task is to
[114:38] trigger the function which will send the email. It cannot actually send the email. It's just a background job processor. It can run all types of
[114:46] tasks. But to actually send the email we need an email client, an email service. So for that we will be using resend.
[114:54] I've mentioned this at the start of this video. Uh resend is a modern email provider. You can register here, get your key and put it in the environment
[115:03] variable. I'll show you what the structure of the environment variable looks like. But after that, you can use the service. I'll not be going through how actually you can do all those steps.
[115:14] You can just follow the docs. They have very comprehensive docs. You can go to the section on go and you can follow the patterns here. Right now going back,
[115:23] let's first declare a new client for sending our email. For this we'll need to use the version two and let's just
[115:31] run go mod id so that this library is installed. Next we need a function a an initializer function so that we can
[115:40] return a initialized an instance of this client strct that let's declare a function is new client and it will take
[115:48] our config instance and it will take our logger and it will return an instance of this client and we'll just use this
[115:55] syntax to initialize and return a new strct. In the client section, we are using recent SDK with the new client
[116:03] function and passing our API key and the logger. I actually forgot to add the integration in our configuration. So
[116:11] let's go back config. We'll have to create a new strct here. So let's create a new strct here which is called
[116:18] integration config. Inside this we'll keep the recent API key and this is what the environment variable is going to look like and we'll pass it here.
[116:28] Migration config. Now going back there is no error. We have this config here and we are returning a new client. Next we need a function which is actually
[116:36] going to use this recent SDK this initialized SDK. This initialized client of recent and it is going to send the email. So we'll need a couple of stuff
[116:45] here. The email address that we want to send to the subject of the email the name of the template. We will create this variable after this and the data.
[116:55] And data will basically keep some of the parameters. parameters like what is the redirect URL, what is some kind of data
[117:03] that we want to show, whatever any kind of template params that we want to keep or send in the email, we'll just pass it here and it can return an optional
[117:12] error. So in the first line, what it it's actually doing is it's reading all the emails from this particular path is
[117:20] templates/ emails. But we don't have a templates directory yet. So what we will do let's just go ahead and create a new
[117:29] folder inside back end called templates and inside that another folder called emails and inside that we will store all
[117:38] our emails. We have not gotten to how we can actually create and format and store
[117:45] the email. We'll be using React email for the whole workflow. I'll show how that works. But for now let's just create the folder and keep that empty.
[117:54] and finish this integration module.
[117:56] First, we'll declare the template variable. So for that, let's just inside the email folder, let's create a new file and we'll name it templates.go.
[118:07] So as we create more and more email types, we'll add more templates here, but we're creating custom type of type
[118:15] string, but we are naming it template so that it's type safe and it's easier to understand what type we are referring
[118:23] to. Going back we don't have any error now we already have this template variable declared in this file and since
[118:30] the package of both these files here the package is email and here also the package is email and that's why we can access the variable that is declared in
[118:39] a different file in this file in case you are confused about that. Okay, next up we are reading this particular path
[118:46] which is templates/ emails and the template name. Whoever calls this function, it will pass the name of the
[118:53] template. For example, it will pass this one, right? Template welcome. Then we are using this package called HTML
[119:02] template. Now it provides some useful functionalities so that we can parse HTML and we can pass some data in the
[119:11] placeholders. I'll show how the whole workflow works. Once we generate our template, but for now, let's continue
[119:19] with the integration. If there was some error while parsing this template, we'll send a meaningful message and return
[119:26] here. Then we are creating a new buffer and we are actually executing this template with whatever data is passed.
[119:34] So we have an HTML file and it has some placeholders and whatever data that gets passed inside this function we want to
[119:43] inject that data inside the HTML. That's why we are doing this step which is template.execute. If we get some error
[119:51] while doing this we are returning another error and we are stopping the execution of this function here. And finally we are creating a format of
[120:00] recent dot send email request. Here we'll be passing from and here let's the
[120:07] line boiler plate it will be in this format which is basically boiler plate and inside the angular braces this will be the email onboarding.resend.dev.
[120:17] So while you are in the development environment when you're using recent you can use this particular email to test
[120:24] out how your email delivers how it looks like and all the workflows. When you go to production, you can go to your recent
[120:32] dashboard and you can configure your custom email, whatever domain you have.
[120:37] Inside two, we are passing a slice of strings for all the addresses that you want to send this email to. In the
[120:44] subject, whatever subject that is passed to this function. And finally, inside HTML, inside HTML, we are passing this
[120:53] body, the body where we injected all our data and we created the final HTML. And finally we are sending the email and if
[121:01] we face some error we return here otherwise we return null. This is the whole send email function that actually sends our email using the resend go SDK.
[121:12] Now another thing that we need for testing purposes is a preview data. So let's create a file called preview.go
[121:19] and inside that we'll keep a map. So for welcome email we are using this preview data which is user first name and the
[121:28] value is John. And finally we want to create a utility function to send different different kinds of emails.
[121:34] Instead of using the send email function in all places we'll just create one utility function so that it's easier to
[121:42] call and we can keep the scope limited to this package. So the file name will be emails.go Go. And inside this we'll
[121:51] create a function called send welcome email which will take the email address that we want to send to the first name
[121:58] of the user and it creates constructs a map using the variable name user first
[122:06] name and passes whatever first name that it has received and it triggers this particular function which is send email
[122:15] and we pass the two email address the subject which is welcome. Come to and template welcome which is this variable
[122:24] and the value is welcome here and whatever data that we receive which is this part so that uh it can be injected
[122:32] which we saw in this function at this step. This is the complete implementation of our email sending logic. Now we can go back to our
[122:40] handlers. The error is gone now since we have created our email sending logic.
[122:46] Now that we have our email client declared, we can go ahead and implement our final background job processing handler, we create a variable called
[122:54] email client and we'll initialize the email client and assign the value to this particular variable. We have a function called init handlers which will
[123:03] initialize all the handlers and assign the value of the client to this particular variable. It is a receiver so
[123:11] that we can directly call it on the job service. Then finally we have the task which we used here handle welcome email
[123:20] task. When the task type is this is task welcome if you click on this which is the email colon welcome when this
[123:29] particular task is triggered this handler will be executed. So now this takes two parameters. One is a context
[123:36] so that the caller can pass any additional data or it can control whether the execution should continue or
[123:44] should drop etc. and a SNQ task instance and returns an optional error. So first
[123:51] we create a new payload which is of welcome email payload which has a two email address and a first name. Then we
[123:59] take the payload which is assigned to this particular task which is saved inside this particular task which we can
[124:06] get using t dot.p payload and we unmarshall that. So this has a marshall JSON a stringified JSON and we load that
[124:15] inside this particular strct. We take the data from the JSON and we load it inside this particular strct. And the
[124:23] reason we stringified the JSON, we convert it into bytes is we send the data. We send the payload from the
[124:30] client to server. It has to be serialized. And when the server finally receives the data, it will des serialize
[124:37] into this particular strct. Before it can read the value, it can pass the value to the appropriate parameters.
[124:44] Then we log the event so that we can later see and debug whether the email actually went through or not. And
[124:52] finally we call this particular function which is send welcome email. We pass the two email address and the first name. If
[125:01] there was some error we log the error and return it. If it was successful then we say email sent successful and we
[125:08] return nil. And with that we have our background job processing module ready for sending emails. Later on, if we have
