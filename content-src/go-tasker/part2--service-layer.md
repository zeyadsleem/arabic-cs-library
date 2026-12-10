---
title: "Service layer"
lang: en
chapter: part2
slug: service-layer
order: 11
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=3274s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=3274s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[54:38] all our repository methods and then we'll move on to handlers, routes, z schema, and open API contracts. So for

[54:45] the service, let's open this folder and create a new file called to-do.go. The package name will be service and this is

[54:53] how we are going to structure all our services. Now service methods are pretty straightforward since the complicated

[55:00] part usually lives in the repository layer because you have to deal with database queries and constructing dynamic query statements and dealing

[55:08] with transactions and different different types of errors etc. But in all the layers that come on top of

[55:16] repository layer there we don't really have that much heavy logic because it's mostly orchestrating all the repository

[55:23] methods and adding a little bit of business logic depending on our requirements. So we can quickly finish the service methods and the handle

[55:30] methods for this module. The first one is the create to-do API. So let's create a method for the create to-do endpoint.

[55:39] This is what it's going to look like.

[55:41] should be E4. We have a method called create to-do on which is the receiver which is a receiver method on top of

[55:49] to-do service. Now it again takes echo.context user id and payload from our handler. Right? Yeah. The first

[55:58] point of contact is of course our handler and it's taking all these values from our handler and returning an instance of the to-do which we are

[56:05] getting from our repository layer. Now the first thing that we are doing is we are extracting the logger that we had stored in our middleware. So if you have

[56:14] watched the boilerplate video where we create a middleware which is enhanced context middleware there we create a new

[56:22] New Relic logger and we store it inside our context so that in all the downstream layers we can extract that particular logger and add more context

[56:31] to it so that all the logs are connected with each other. So if you want to take a look, we can go here and this is the middleware enhance context. And if we

[56:39] come to this line, this is where we are storing the logger inside our context and we have also created a utility

[56:47] function so that it can take a context and it can use the logger key and it will return us the enhanced logger so

[56:55] that we don't have to write all this logic repeatedly and that's what we are using in our service layer. We come back in the first line we are extracting the

[57:02] logger so that we can enhance it so that we can add more logs to it and connect all of them with one stream. First we'll

[57:09] have to do a couple of validations. The first one is if the client has passed parent to-do id means it is a parent

[57:16] child relationship that the client wants to establish. Then the first thing that we do, we call this check to-do exists repository method that we just created.

[57:26] And using this, we check if the parent to-do ID that the client has passed that

[57:33] to-do exists or not. If that does not exist, then we return here and the client will get a to-do not found error

[57:41] in the form of bad regression which is 400. Next, we are checking another thing which is if this particular to-do that we just retrieved using this check to-do

[57:50] exists method because our requirement is all the to-dos which already have a parent which means that they are already

[57:57] subto-dos or subtasks and that means they cannot themselves have more subtasks. That is one of our business

[58:04] requirements and that's what we are checking here. If the to-do that we fetched here that the client wants to

[58:11] assign as a parent to-do. If that to-do is already a subtask then we want to throw an error that this is not allowed.

[58:18] But before that we have to declare this method. So we can go to the to-do model and down here we can declare two

[58:26] receiver methods which we can use in our service layer to make it more readable.

[58:30] And these are those two. First one is is overdue. For a task or a to-do to be considered as overdue, this condition

[58:38] should be true. The a due date should exist for that task and that due date should come before the current time, the

[58:45] time when we are checking the overdue or not. And then the last one is it should not be completed. If all these conditions are true, then it is overdue.

[58:53] Similarly, this function which is can have children. This basically checks that this parent to-do ID is nil or not.

[59:01] If it is nil then it is a subtask which is not already part of a parent which means it can have children but if it is

[59:09] not nil then that means that it is already a subtask and it cannot have children anymore. And now we can use that here in our service layer

[59:18] validation. Next moving on if category ID is passed then we try to fetch that category. If that category does not

[59:26] exist then we return an error here. Then finally after all the service layer validations we go ahead and call our

[59:33] create to-do repository method. We pass the request context by converting the echo context to request context. Pass

[59:40] the user ID which we get from our handler layer. We also pass the payload.

[59:44] If there is some error which we get from our repository layer, then we just return that error and we just log it once. And finally, if the to-do is

[59:53] successfully created, we add a comprehensive log here which will be useful to us when we are exploring our

[60:01] New Relic dashboard. This part of our whole logging, monitoring and observability setup. And this is an extensive log. We are saying that an

[60:09] event with the name to-do created happened. The ID of the to-do is this.

[60:13] The title is this. And the category ID is this. This is the priority and the message to-do created successfully. And when we are exploring our logs, we can

[60:21] check this to have a better idea about our business metrics. Great. That's all about create to-do endpoint. Moving on,

[60:28] we can add two more methods. The first one is get to-do by ID to fetch the information of a single to-do or a single task. And the return type is of

[60:37] course the populated to-do that we just created in our repository layer. Again, the first thing that we do is we extract our logger from our context using this

[60:46] utility function. Then we call our repository function. If there are any errors, we return here. Otherwise, we return the to-do that we fetched. Pretty

[60:54] simple. And same for the get to-dos endpoint. We extract the logger, call the repository method, and return the

[61:01] result. Next up, we have our update to-do endpoint, which basically validates the same kind of parameters

[61:09] that we validated in our create to-do API. So, starting with we extract our middleware. Then we check if parent

[61:16] to-do ID is passed. Then we try to fetch that particular to-do which the client wants to make as parent. If there are any errors, we return there. Then we

[61:25] check if the ID of the to-do which the client wants to update and the ID of the parent to-do which the client wants to

[61:34] assign the parent to. If they are the same, then we throw an error which is a to-do cannot be its own parent. Even if

[61:41] you don't do it here, we are already checking this in our database layer. So if you go to our migrations which is this one here we have added a constraint

[61:49] which is an ID of to-do cannot be the same as the parent to-do ID. But since we have already fetched the parent to ID we are just adding a basic validation so

[61:58] that we can catch it early. Again we are checking the same condition if this particular parent to-do can have children or not otherwise throwing

[62:05] error. We are also adding a couple of debug messages. In case we are facing some kind of issue and we are debugging then using this trail of debug messages,

[62:13] we can get a better context because of this debug log level. Our production logging instance will not have all these

[62:21] debugging messages. But in development, we can enable it and see all these debugging messages. Same way if category

[62:28] ID is passed, if the client wants to update a particular to-dos category ID, then we again try to fetch that

[62:36] category, return any error and log a debug message. And finally, we call our repository method for updating our to-do

[62:45] and we log the business metric that a to-do has been successfully updated.

[62:49] These are the last two methods. The first one is delete to-do. Straightforward. Get the middleware.

[62:54] Call the repository method. Return any error. Otherwise, log the business metrics. Same way. Get to-do statistics.

[63:01] Get the middleware. Call the repository method. Then return the results. And with that, we are done with our to-do

[63:09] service. Then let's also finish comment service and our category service so that we can move on to our handler layers.

[63:17] Let's create a file called comment.go.

[63:20] Again the package will be of course service. Then we'll have a strct called common service and an initializer

[63:27] function for that particular strct. And this is what it's going to look like. We have a strct called common service. It has embedded a few fields which is an

[63:35] instance of our server which contains our DB instance our logger our configs etc. Then a comment repository instance

[63:42] and a to-do repository instance for calling different methods of these two repository. Then take all these

[63:49] instances from our caller and return a initialized comment service. And the same way we can go ahead and implement all the methods of our comment service

[63:59] which pretty much follows the same pattern. There is nothing new here but still we'll go through it once. The first method is add comment. We are

[64:07] getting the context, user ID, to-do ID, payload from the handler layer and returning an instance of a comment.

[64:14] First thing we take out the logger from our middleware. We check if this particular to-do exists or not for which we are trying to add a comment.

[64:21] Otherwise, we return early by throwing an error. Then we call our repository method for adding a comment. Then we log

[64:29] a business metric that a new comment has been added for this particular to-do.

[64:32] Then to fetch all the comments of a particular to-do ID, this is the method that you use. Take out the logger. Call

[64:40] the repository method to check if this particular to-do exists or not.

[64:44] Otherwise call the repository method for fetching all the comments of a particular to-do and return the results.

[64:51] Similarly for update comment API endpoint take out the middleware try to fetch the existing comment before we try

[64:58] to update it so that we make sure this particular comment exists or not otherwise we throw an error that comment not found. If it exists we go ahead and

[65:07] update that particular comment by calling the repository method. And finally we log the business metrics. Now one thing that I want to mention is

[65:14] these logging business metrics and logging the errors etc etc. These are not hard and fast rules but it depends

[65:22] on what are your priorities. What are the metrics that you want to log? What are the metrics that are of priority to you and depending on your requirements

[65:30] you can modify these things whether you want to log it or not. But since this is a generic project and one of the first

[65:39] projects using the boiler plate, I just want to go ahead and add as many practices as possible and I'll leave the

[65:46] rest to you and you can take your call that whether you want to keep these logs or remove it and make it as lean as possible with that. Moving on, we have

[65:55] the delete comment method where we take out the logger, check the comment exists or not, then call the delete comment

[66:02] repository method and log the business matrix and return nil because it is a delete method. We don't return any

[66:09] response only 204 no content. Then finally there is an error here. Let's see. All right. Finally, we have our

[66:16] category service. category dot by now you already know the drill so I won't explain it which is package service then

[66:24] creating a strct initializing the str then adding all the methods by calling the repository methods we have create category we are where we are doing the

[66:32] same pattern take out the logger call the repository method then log the business metrics same here take out the logger call the repository method then

[66:40] return the result now since this is a get endpoint we are not logging any business metrics but mostly when it is some kind kind of a create or update or

[66:49] delete kind of activity. Then we try to log that metrics as our business metrics to keep a track. Similarly, we have other methods where we are following the

[66:57] same pattern. Great. Now, if we go to our services strct, we can add those here. First one is to-do is service.

[67:06] Next, we have men, which is an instance of comment service. Next, we have category, which is again an instance of category service. We also have to

[67:15] initialize them here. category is this new category service and what are the parameters it's expecting the first

[67:22] thing is the server instance then category repository that's all so we can do repose dot category and that will

[67:30] satisfy it because this is of the type repository dotcategory repository similarly we can instantiate the other

[67:39] two services the first one is comment and then we have to here we'll have new service And then we'll have a new

[67:47] service. And the requirements for new comment service is comment repository and to-do repository. So here we'll pass

[67:54] comment and post dot and for to-do we have requirement of to-do repository and category repository. The first one

[68:02] should be todo post dot to-do then the category repository. And with that we have finished our services and this is ready for consumption of handler layer.

[68:12] Great. Now let's move on to our handler layer which is pretty straightforward and the minimal amount of code as compared to all the other layers. So the
