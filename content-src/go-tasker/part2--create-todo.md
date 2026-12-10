---
title: "Create todo method"
lang: en
chapter: part2
slug: create-todo
order: 2
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=213s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=213s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[03:36] first endpoint if we go to the dto here the first one is create to-do payload and this is the data that we are expecting and And that's the first

[03:44] method that we'll create for our repository. And this is what the function signature is going to look like. This is a receiver method on top

[03:53] of our to-do repository strct. And in the first parameter, we are taking a context. So that from the parent

[04:01] wherever we initialize a new context which in this case comes from our echo instance. Since we are using the echo

[04:08] framework, echo gives us a new context every time a new request comes in. So we'll be passing around that context

[04:16] from handler to service to repositories to our database queries so that if a request is cancelled midway then we can

[04:25] also cancel our database queries and we don't waste any of our computing resources. So you'll see in most of our

[04:33] repository methods the first parameter is going to be a context. Then we are taking the user ID. Now the user ID

[04:40] comes from the token that the front end is going to pass. We are using clerk for our authentication. So from that token

[04:49] our backend authentication middleware which is here o middleware. If you check here, we are trying to parse our token

[04:58] and do some authentication checks. And finally, if everything is successful, we are embedding the value of the user ID

[05:05] inside our context. We are also embedding the user role and the permissions. Now going back in our service layer we are going to extract

[05:13] the user ID from the context and we are going to pass that into our repository method so that when we create a new

[05:20] to-do we can pass which is the user who created this particular to-do instead of depending on the front end to pass the

[05:27] ID of the user which is not a good pattern for security right anyone can pass any other user's ID and that to-do

[05:37] will be assigned to that user so that's the reason We are going to extract our user ID from the O token instead of

[05:45] depending on the client to pass the ID of the user. And in the last parameter, we are taking the payload instance which

[05:53] is the instance of the DTO that we created in the last video. And this is the type of that we have title, description, priority, due date, parent

[06:01] to-do, ID, category, and metadata. And in return, we are returning an instance of the to-do, a pointer to that. and an

[06:10] optional error. If any error occurs in the first one, we'll be returning nil.

[06:15] And in the error, we'll be returning a value of an error. But if there are no errors, then we'll be returning an instance of the to-do. And the error

[06:24] will be nil. Now that we have our function signature, we can jump into writing the database query. And this is what the database query is going to look
