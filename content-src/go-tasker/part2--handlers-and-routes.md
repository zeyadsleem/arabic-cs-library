---
title: "Handlers and routes"
lang: en
chapter: part2
slug: handlers-and-routes
order: 12
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=4094s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=4094s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[68:22] first thing we'll do is go to handler create files is the first one is todo go. The package name of course will be

[68:29] handler and then again we'll follow the same pattern. We'll define a strct called to-do handler. We'll instantiate that strct with a initializer function.

[68:38] And this is what it's going to look like. We have declared a strct called to-do handler and this is where we are instantiating. Another thing to notice

[68:46] here is we have a strct called handler here and this is coming from our base where you can see here and this

[68:54] particular strct has a couple of receiver functions and to initialize this particular strct we are using this function which is new handler. So coming

[69:01] back to our handler we are embedding this so that we can have access to all the receiver functions of this truck.

[69:08] Then we are also embedding the to-do service since to-do handler is going to call all the methods of the to-do service and we are passing it and

[69:17] returning a new instance of the to-do handler. Now coming back we have to define different different methods for different different endpoints. So this

[69:25] is what the structure is going to look like for pretty much all the handlers.

[69:29] I'll show you one then we can quickly move on to other ones. So this is the handler of create to-do API. It takes

[69:36] one parameter which is echo.context returns an optional error. And here we are calling this function which is

[69:44] handle which we can go inside. This is a handle function and it does a couple of things. It takes the handler that we

[69:52] want to execute the status that we want to send the payload of the request that we want to validate against and the base

[70:00] handler. Right? So if you come back and take a look at this, the first parameter is the handler strct which we are

[70:07] accessing from edge is the instance of the to-do handler.

[70:12] Second, this is the logic that we want to execute for this handler which is take the echo.ontext for having access

[70:19] to all the context values. Then the payload which we are passing here which we'll come back to next and the return

[70:26] type vision instance or a pointer to the to-do an optional error. Now using this utility function called get user ID

[70:34] which is coming from our middleware package. We are taking out the user ID from our context. Then we are calling our service method for creating a to-do

[70:42] and returning whatever response comes from it. And you're passing the whole thing as an argument to handle as a second argument. Right? Then the third

[70:52] is if this is successful then what is the status code that you want to return for in this case we want to return 201

[70:59] because this is a created status. Now finally what is the input that we're expecting for this particular handler.

[71:07] What should we validate against? And that's what we are passing here a initialized instance of our create to-do

[71:14] payload which we had created earlier when we created our dus. Right now this pattern will keep repeating for every

[71:21] single handler is a very nice way for abstracting out all the logic of logging and validating and all the things that

[71:29] happens in a handler layer and just calling a single function is very easy to read and easy to debug. So let's go

[71:36] ahead and add all the other handlers which are going to follow pretty much the same pattern. If you go here, I've added all the other handlers which is

[71:43] get to dodo by id takes a context then pass the handler strct this is the logic is just calling the service method for

[71:52] get to do by id. The status that we want to return is status okay which is 200 because is a get endpoint. Now this is the payload that we want to validate

[72:00] against. Now one thing that you notice is this what are we doing here? We are using this particular pattern because if

[72:08] we don't the context that we get here it forms a closure and two different requests will have some kind of clash when it comes to the validation rules.

[72:19] So by doing it here every time a new request comes we are creating a new instance of the context and passing the fresh context instead of passing the

[72:27] context of the earlier request. Same way we have a handler for get todos. Just calling the service method for get todos

[72:34] and the status code is status. Okay. And this is the input type. Same for update to-do, delete to-do and get to do stats.

[72:43] The handle layer is one of the most simplest implementation in the whole codebase. So there is nothing to discuss

[72:50] here. So we can go ahead and create the other two handlers. There is the comment handler and category. comment go and

[72:58] category dot the package name is handler and this is what the whole handler is going to look like we're creating a new comment handler strct this is the

[73:05] initialize function and this is all the declaration of different different API endpoints for different different handler methods which are all following the same pattern embed the handler strct

[73:14] call the service method define what status code that you want to return if it is a success finally what is the

[73:21] strct that you want to validate against same pattern everywhere same way for category package name is handler and

[73:28] these are all the handler methods we have create category get categories update category delete category it and

[73:35] with that we are done with our handler layer so next is our routes for routes we are going to establish one pattern
