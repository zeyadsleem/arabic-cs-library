---
title: "Versions and breaking changes"
lang: en
chapter: openapi
slug: versioning-and-evolution
order: 121
source: "https://www.youtube.com/watch?v=CwKsU84jIWs&t=1900s"
---

> **Lesson video**
>
> [29. OpenAPI: The universal contract between clients and servers](https://www.youtube.com/watch?v=CwKsU84jIWs&t=1900s)
> — from 00:31:40 to 00:38:20 of the recording.

[31:40] same page of how this API endpoint should work, how it should behave, what it should take and what it should respond with. Once you have the contact in place, you can start two parallel agents and one is going to work on the server side and one is going to work on
[31:53] the client side on your front-end code and they do not block each other. So first let's take a look at how code first looks like and we'll do the exercise on our tasker app one of the apps that we built in the production grade go from scratch playlist. We will
[32:07] start from there. So here we have our zord schemas which define the open API schema but in a more code first way in a more structured way because we are using objects here. Then we have our ts rest contract. What it does it attaches those
[32:21] set of schemas to paths and methods and so on. Then we have this generator function which takes the contract and it returns or it generates an open API.json JSON file and then our go server it serves that file for the interactive API documentation or whatever other purpose.
[32:38] But the point here is we don't really write the open API.json file by our hand and this is one of the reasons I did not go too deep into understanding every single feature of the open API specification. There are a lot of features there. But the thing is in
[32:54] today's times there are a lot of libraries ts rest is one of them which make it so streamlined that the only thing that you need to understand is the API endpoint the path the inputs which means it can be your query parameters it can be your request body path parameters
[33:09] headers whatever and the response what kind of schema that you are going to respond with and what is going to be the status code right very intuitive three different things only the things that we care about that's the only part you need to be able to write and that also you
[33:25] don't have to remember any particular schema it is all JavaScript you can just add a JavaScript object either JSON schema or zod which makes it even shorter now this implementation of code first is very different from what I explained what code first is where by
[33:40] code first what we meant is you are going to have your handler code your backend code and on top of the handler you will have some kind of comments describing that and those comments are going to be passed first to generate the open API.json file that is also another
[33:55] implementation of code first practice but this is a different way of doing that which I personally feel is more convenient because you are not depending on comments you are depending on code which is much easier to maintain and much harder to get around in a lot of
[34:13] scenarios. Similarly, Python if you know the fast API framework it has a very native integration with the open API.json JSON file where the handler code itself gets parsed by the framework which is the fast API through annotations and then it generates the open API.json file behind the scenes and
[34:30] it also serves that based on everything in the code of your handler not any separate comment. Then comes design first. If we take a look at the task board application that we built for our realtime video this does not have any kind of open API description yet. So in
[34:46] this scenario we can do design first. Why? because this is a very small application. So this is one of those scenarios where the project is very new and there are not a lot of API endpoints. In that case you can go design first and you can establish that
[35:00] as your practice which makes a lot of things much easier down the lane. So what is the pipeline of design first going to look like? First stage is going to be a llinter. The same way we have llinters for code we have eslint we have
[35:13] golang llinter we have python llinter. Same way we have a llinter for open API. What it does? It reads the file and it throws error if you have made any mistakes anywhere regarding the formatting of the file. For example, if you have a missing description or if you
[35:28] have an operation which does not have an operation ID or if you have a response which does not have any schema. In these cases, you will get an error. So the llinter that we are going to use is called spectral which has all the rules
[35:40] of open API inbuilt. So that it is very easy to check by running this program whether all the specifications are satisfied by our file or not. Here as a demo you can see that we have the llinter and it is reading the file and
[35:53] it is throwing three errors. There is no contact on the info object and there are two operations which do not have any descriptions in them. And if you fix them and run it again this time it passes. Then we have second stage which is a mock server. What it does? It reads
[36:09] the specification. You have already written the specification first without implementing the actual backend code. Then it generates a fake server which responds to every single request or at least the request that you have already documented in the specification file. And how does it respond? It responds
[36:27] with the examples that you have already documented in the specification file. And you can have this before the actual implementation exists in the first place. So what happens if you have the specification file and if you have a mock server the front-end team if they
[36:42] are different from the backend team they can take that specification and they can take that mock server and they can build against the mock while the backend team writes the handlers they do the whole implementation end to end. So for that we have a library or a tool called
[36:57] prism. So here if you see we only have this file and if we try to run it the board that gets returned it is the example that we have specified in the file. Similarly if we try to do a move operation it accepts the schema that we
[37:12] have already mentioned in the file. Then comes stage three which is the client. For that we have a tool called open API TypeScript assuming that your client is in JavaScript. So for that we have a tool called open API typescript and another tool which is going to work with
[37:27] that is called open API fetch which is actually going to make the API calls. So if we provide this file to this tool what it does it converts our schema or whatever specification that we have defined into actual TypeScript types that our front end can use in during
[37:44] runtime. And this generation that we have this knows every single path every single endpoints that we have every single field and their type and their conditions everything. So if we misspell any kind of field or we pass a wrong data type by mistake the compiler is
[38:01] going to catch it and it is going to throw some error. And then we have stage four which is the server side. For that we have a tool called O API code gen. It takes the file and it converts that into go interfaces and our handler code
[38:15] whatever that we are writing it has to satisfy that interface which means we
