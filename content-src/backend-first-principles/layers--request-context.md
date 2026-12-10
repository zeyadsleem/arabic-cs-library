---
title: "Request context"
lang: en
chapter: layers
slug: request-context
order: 28
source: "https://www.youtube.com/watch?v=hyc-7w3pee8&t=3074s"
---

> **Lesson video**
>
> [10. What are controllers, services, repositories, middlewares and request context?](https://www.youtube.com/watch?v=hyc-7w3pee8&t=3074s)
> — from 00:51:14 to 00:59:57 of the recording.

[51:14] okay and that part is called a request context is called a request context request context is also something that you will see in a lot of backend applications uh does not whether we are using nodejs or goang or python etc etc every framework every language every
[51:32] Library provides some kind of request context implementation uh request context can be an abstract concept um but it it is also a concrete implementation the implementation logic might vary depending on what language or environment that you're using but this concept kind of Remains the Same across
[51:52] different different languages so what is this concept exactly request concept is basically some kind of storage or some kind of state that is scoped for a particular request that is scoped for a particular request that is limited to a particular request so each request so
[52:10] let's say you have a server you have a client a client across the worlds you have hundreds and thousands of clients and each of them send different different different different requests hundreds and thousands of requests for each client each of these API calls each
[52:24] of this request will will have a context attached to them depending on the implementation of your HTTP server okay each of them will have some kind of context and why do we have this context so that we can have some kind of storage or some kind of state attached which is
[52:46] accessible across our middleware and Handler boundary so as you saw somewhere early here when the request reaches here and until the response is sent back to the client there are different different function boundaries usually we have different different middlewares that are processing here there's a course
[53:04] middleware there's a logging middleware then we have routing then we have authentication middleware then we have some kind of middleware that is limited to the application okay some kind of permission checks then we have the Handler logic then at the end we have Global error handling mod etc etc until
[53:20] response is sent back to the client we have different different middlewares now a context a context is typically some kind of storage usually a key value pair we store some kind of key value pairs inside the context so that this information is accessible by all these
[53:39] different different execution environments it is accessible in all these middlewares now this middleware can set some value in this context now this value will be accessible to this middleware at this point without explicitly passing those values directly with without coupling the system together too closely that's the reason
[54:00] we have some kind of state which is accessible by all these middlewares and all these handlers all of them receive this context this context or also called as a state which is limited to this request and is accessible by all the execution environments all the
[54:15] middlewares all the handlers etc etc okay so that our system is not closely coupled we have this state this is accessible by all of them which is modifiable by all of them some kind of storage for the sake of convenience so in this example what we did in the
[54:33] authentication middleware what we did we verified the credentials of the user if it was a login attempt it was the first time the user was logging in we verified the credentials the email and the password and and if it was successful we created a user if it was an already
[54:52] existing user we took out the user ID and we also took out the role the role can be user or admin or sales any role right depending on your RB implementation we have already discussed RB in our authentication and authorization video from there you can
[55:11] uh understand what are roles and why do use them and also about different different authentication methods okay so we have some kind of authentication mechanism and using which after the authentication is successful we have different different information you have the ID of the user for our platform we
[55:27] have the role of the user whether it is a user it is admin Etc have a sales or different permissions whether the user has read permission for the resource whether it is a write permission etc etc all this metadata about the request and it is only limited to this request this
[55:47] particular HTTP request this will be store in the context so that let's say your authentication middleware set these values in inside the context so later on Downstream your handlers your handlers which is going to insert so it is a API which is a post API to the slash books
[56:08] endpoint so what your Handler can do somewhere Upstream your authentication middleware uh verified the credentials of the user verified the token of the user and it found out these information and it saved those information in the request context now what happens in the Handler
[56:27] when the execution reaches your Handler the Handler can take out this information the user ID the user role etc etc and what it can do it want to insert a book it want to insert a book into the database so a book table might have a field called
[56:44] user ID so instead of taking the value of user ID from the client from the user payload instead of doing that what we do we take the user ID from the authentic ation information from the result of the successful authentication we can take out who is the user that is making this
[57:03] API call and that's how we take the user ID and we insert that into the database and why do we do this because if we take the user ID from the client a client with a malicious intent client with a malicious intent can send the user ID of
[57:18] some other user to do unexpected operations in our server that's the reason when we want to access the user ID we want to store or when we want to check different different user related information we take that information out of the authentication middleware we save
[57:33] that into a context and in the downstream methods in the handlers and in the next middlewares we take that user ID and we perform different different permission checks in the database layer or in different different RB layers depending on that information whether the user has permission to
[57:50] insert a book or not we can take that from this if the user is an user if the user is an admin so all in all a context is just a shared state that is accessible to all the middlewares and handlers so that our
[58:05] system is not closely coupled and we have some kind of state some kind of storage that is limited to one request similarly uh we can use uh the request context to store the request ID so initially somewhere Upstream we can have a middleware which let's say somewhere
[58:24] here we have have a middle a somewhere here where we generate a unique ID let's say a uu ID we generate a uu ID and save that in the context so throughout the execution of this request life cycle we use this particular ID we take that out
[58:41] from our context and we use that in different different information we can log the ID here and we can use the ID to make API calls to different different uh Services let's say it's a microservice architecture so we can take that ID and we can
[58:56] call that API with this ID in somewhere in the header let's say x request ID or something like that so that when we are auditing our logs or when we are reviewing our logs when we are debugging something we can trace the request where
[59:12] it started from which service it started from all all the services that it called etc etc right and we can do that because we have a shared state which is called request context where we can save information for that request okay that is another example of when we
[59:28] use request context request context we also use to send cancellation signals and abort signals and deadlines to our Downstream external services so that our service does not hang up perpetually these are all the use cases of request contexts that we typically have in a backin server so that's all
[59:51] about uh handlers Services repositories middlewares and request context
