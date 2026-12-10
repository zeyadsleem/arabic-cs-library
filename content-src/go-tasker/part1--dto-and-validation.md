---
title: "DTO and validation"
lang: en
chapter: part1
slug: dto-and-validation
order: 10
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=3230s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=3230s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[53:57] our business logic. And we create different different repository methods so that we can run different different types of queries. But we'll keep it as

[54:05] unit level. The service methods can call different different repository methods depending on our data needs. But we will

[54:13] try to keep our repository layer as unit layer as possible. So it should be doing one thing and only one thing. But before

[54:21] we start with our repository layer, the next thing that we should tackle is our DTO layer. Now DTO is also known as data

[54:31] transfer object. DTO we call basically everything that comes inside our app through either through body or path

[54:40] parameters or query parameters. and whatever that goes out of our app, whatever we send in response. And before

[54:47] we start with any feature or with any module, we should ideally think about what are the endpoints that we are going

[54:54] to expose and what are those endpoints are going to send. So we should know

[55:01] exactly the kind of data that we are expecting from our client and the kind of data that we want to send to our

[55:08] client before we actually implement that logic of sending or receiving data. We should clearly define our data types

[55:16] which gives you a very accurate mental model so that you can design your repository service and handler layer

[55:23] accordingly. Let's go ahead and finish all our DDS, all our input and output data types for all the endpoints. Then

[55:31] we can jump into our repository layer, implement, write our database queries and finish our business logic. Now let's

[55:38] get started with to-do details. All the API endpoints that we are going to expose in our to-do model. So let's

[55:47] create a file inside our to-do folder where we are going to keep our DTOS.

[55:51] Call it DTO.go. The package will again be todo and here we'll write all our input strcts whatever that we are

[56:00] expecting for each endpoint. Now the first one is obviously going to be our create to-do endpoint naturally. So let

[56:08] me just add this comment here so that we can separate different different details appropriately. And this is what our

[56:15] payload is going to look like which is called create to-do payload. Now let's go through it to understand what exactly

[56:23] are we doing it so that from the next time on all the details we can create quickly. Again the same logic applies

[56:30] here. This is exactly the structure that we are expecting from our front end from our client and since this is a create

[56:39] endpoint method is going to be post and in post naturally we send our data in our request body. So we are expecting

[56:47] all these fields in our request body and since this is a ghost strct and we have used JSON tags here. When we read

[56:56] whatever request body that is coming from our client and des serialize into our ghost truck the client will send us

[57:03] fields which look like this right which are lower camel case but when we access those fields we'll be accessing through

[57:12] our struck fields. So these JSON tags are important and they have to match the format the client is sending us data in.

[57:20] Next is the value versus pointer thing.

[57:22] Again we have the same logic here. All the fields which can be null which are

[57:29] optional for us. It does not matter the client sends us or not. Those we'll keep as pointer so that we can differentiate

[57:37] between whether the client sent us a null value, a null value or they sent us a zero value but they still send us some

[57:46] data. For example, in the description field, if the client sends us an empty string and we use a value type here,

[57:55] there is no way for us to know that whether the client intended the description to go empty or they just did

[58:02] not send anything and since go follows this zero value principle, the description field remained as empty

[58:09] string. Right? Because of those reasons, we are keeping it as pointer because it'll be easier for us to understand the

[58:16] intention of our client. Similarly, for all the other fields, priority, due date, parent to ID, category ID, and metadata. All these fields are not

[58:25] mandatory. The only thing that is mandatory for creating a to-do is the title of that to-do. And that takes care

[58:32] of this part and the JSON tag I have already explained. Then comes the validation. Since we are using this

[58:39] package called go validator which comes from this we can pass our validation rules using a tag which comes under

[58:48] validate and we can write our rules here. So for the title we are saying minimum it should be one character maximum it should be 255 characters.

[58:57] Same for description but before that we are adding one value here which is called omit empty which basically means

[59:04] that if the field is not present if the client has not sent this field in the first place then let's not validate that

[59:12] because obviously the validation will fail there since it's absent. That's why for all those fields which are of pointer types we also need to add this

[59:22] rule that leave this field from our validation pipeline if it is not present. Then comes our priority. We are using this rule called one-off. You can

[59:31] refer to the documentation of go playground validator to understand what are the different different types of rules that are available to us. But

[59:39] these are some of the common ones. The required which means that this field has to be present. Then comes the oneoff which basically an enum validation

[59:47] logic. You can provide a couple of values which are separated by space. And whatever the client sends in this field, it has to be one of these three values.

[59:58] It can be low, medium or high. If it is anything other than that, then they'll get a bad request error. For due date, we are not adding any validation rule.

[60:07] For parent ID and category ID, we are saying omit empty since this is a pointer type. And if it is present, then

[60:15] it should be a valid UU ID. For metadata, again, we are not providing any validation rules. After we create our input strct, this is a strct that we

[60:23] are expecting for the create to-do endpoint, the create to-do API. For each strct, we have to add a method, a

[60:32] receiver method. So that our utility function which I had explained in the boiler plate video. this util function

[60:41] any strct which has a method called validate then it can take that strct and it can call the method validate on top

[60:48] of that and whatever error is returned during that validation it will be formatted using this function and will be returned to our client because of

[60:57] that we have to declare a receiver method on this truck called validate and inside that we have to provide some

[61:04] validation executions so we'll write something like this for each step in our input we have to do this step which is

[61:12] basically a receiver method the name will always be validate inside this we are creating a new validator instance

[61:19] and we are validating this particular strct whatever we are getting from P and that takes care of our first DTO the

[61:27] create to-do API now that I have explained it thoroughly I can speed up it little and create all the other

[61:35] details quickly now the second one is update to-do This we'll use for our patch endpoint. If we want to update a

[61:44] particular value of a to-do then we can use this endpoint and we can provide any

[61:51] of these values. As you can notice all of these fields are of pointer types which means that we are not expecting

[61:59] any of them. None of them are mandatory and depending on presence of a field we'll be conditionally updating it. And

[62:06] we'll see that when we implement the repository method. But from the DTO we can see that all of them are optional fields except for this one field which

[62:15] we are not expecting in our request body. As you can see the tag here is not JSON. All the other fields have the tag

[62:23] JSON and validate. But the first field that we have declared here has the tag param. We are using echo native binding

[62:32] here. If we go inside the utils.go go file. Here in the first step you can see that we are calling this method called

[62:39] bind which comes from echo. In this particular method bind what it looks for? It looks for different different

[62:45] tags. For example, if a data is coming in the request body then it will try to take the information from the JSON tags.

[62:54] Similarly, if a data is coming inside a path parameter, then it will take param tags into account. Similarly, if a data

[63:02] is coming inside our query parameters, then we'll have to name the tag as query, right? So, there are three major tags for making our binding logic work.

[63:13] One is JSON for loading our JSON data, our request body data. Then param whatever is coming from our path

[63:20] parameters. Then we have query which we will see in the get all to-dos endpoint, get all to-dos API. That is the reason for the first field we have written as param because this is part of the URL.

[63:31] It is part of the path parameter. And the same way we have different different validation rules. The first one is required and it should be a valid UU ID.

[63:40] Then title and description if they are present then they should follow these rules. Minimum one maximum 255 for

[63:48] description maximum is 1,000. Status can be one of draft, active, completed or archived. priority, low, medium, high,

[63:56] due date. There is no such rule. And for parent to-do ID and category ID, there have to be a valid UU ID. And again for

[64:04] making our validation flow work, we have to declare a receiver method on top of it called validate. And inside that, we'll create a new validator instance

[64:13] and validate this particular strct that we get from here P. Since this is a receiver method, let's divide it

[64:20] appropriately so that file does not look very cluttered. The next endpoint that I can think of is get all to-dos. Right?

[64:28] We have created an API at least the DTO for create a to-do then update a to-do.

[64:36] Then we'll create an API for getting a list of all to-dos. Of course, every time we are thinking of creating a list

[64:43] endpoint which basically returns an array of any kind of data structure, the first thing that we should take into account is whether we should implement

[64:51] pagionation for that or not. And most of the cases we should apply pagenation because it reduces the size of the

[65:00] response and we don't overwhelm the client with sending all the data that we have in our database. So pagenation is

[65:09] mostly a good idea and because of that we'll be using pagenation for our get all to-dos API and this is what the DTO

[65:18] is going to look like. As I said, this is a get endpoint. That's why we don't have a request body. And all of the tags

[65:26] follow this particular name called query. Because this is a get endpoint and whatever data that we want to send will be coming from the query parameter

[65:35] and because of that all the tags have the name query. Again, none of them are mandatory. we can function even when

[65:43] client does not send us any query parameter even when they just call the API without any parameters we can still function that's why all of them are

[65:52] optional all of them are pointer types and we have different different validation rules for each of the fields now here something interesting is

[65:59] happening inside our validate method in the previous ones what we used to do we used to create a new validator instance

[66:07] and we used to return whatever the result of our validation back to the next middleware. Here what we are doing we are creating a new

[66:15] validator instance and we are validating our strct. If there is an error then we are returning from that point. If there

[66:22] are no errors then we are setting some defaults. If after getting data from our client, if either of these four fields

[66:31] are not provided to us, then we are setting some default values before forwarding this whole data, this whole

[66:38] strct to our repository layer. And what are the fields that we are setting? We are setting the page. If page is not provided, then by default we are setting

[66:46] the page number as one. The limit we are setting as 20. The sort parameter, the default sort parameter we are setting is created at and the default order of the

[66:55] sort is descending. Which basically means that if the client does not provide us any kind of pagenation

[67:02] parameters, we are sending maximum 20 values and the first page of those 20

[67:09] values and all those values will be sorted in descending order as per the created at field which means that we'll

[67:17] be sending the most recent to-dos on top in that order. The oldest to-dos will be on the bottom and that takes care of our

[67:26] get all to-dos API. And similarly, I'll go ahead and paste all the other details. Next one is get to-do by ID. If

[67:33] we want to fetch a single to-do, then we have to pass that in our path parameter.

[67:38] And here there is no query. There is no request body or anything. We are just providing the ID of the to-do. And we

[67:47] are returning the response. And this is how we are validating it. Again, same for delete to-do. We are just providing the ID of the to-do and we are

[67:55] validating it whether this particular ID is a valid UU ID or not. Then we have another API endpoint which is called get

[68:03] to-do stats which basically sends some overall data some statistics about how many to-dos that we have created, how

[68:11] many of them are in backlog and how many of them are completed. So in a single view because when we open our dashboard

[68:19] we can get an highle idea that these are the numbers that we have for this week or for this month etc. Right? That's

[68:26] what we are using for this particular API. And with that all our details for our to-do APIs are complete. Next up

[68:35] let's go ahead and create all the details that we need for our comment APIs. Right. So inside comment, let's create a new file called DTO.go.

[68:47] And we'll need a couple of APIs here.

[68:51] First to fetch all the comments of a particular to-do. Then to update a

[68:57] particular comment, then to delete a comment or to create a comment. So those

[69:05] are all the APIs that I can think of which is pretty straightforward. So let me just paste it here. The package will

[69:13] be comment and these will be the 10. So be 10 and these will be the all the details which is very straightforward.

[69:22] So I'll just go through them once. You can separate them out better here and right. Okay. So quickly let's just go

[69:30] through them. First we have the create comment payload. Again to-do ID. We need the ID of the to-do and this will be the path parameter that we'll be sending in.

[69:42] And we just need the content of the comment which will be a text field and the maximum number of characters can be

[69:50] a,000 characters. Pretty straightforward. Then we are applying our validation here. Similarly, to get all the comments of a particular to-do,

[69:58] we are using this particular DTO which will take the ID of the to-do and the path parameter. That's why we are providing param here. It should be a

[70:07] valid UU ID and it is a required and then the validation. Same way for updating a comment. We need the ID of

[70:15] the comment which we are taking in our path parameter using the param tag. Then the content of the updated comment. Then

[70:24] comes the validation. And lastly for deleting a particular comment, we need the ID of the comment which we are taking from the path parameter using the param tag. Then comes the validation.

[70:34] And that's pretty much all the APIs that we need for our comment APIs. And the last thing is category. So let's just go ahead and create a file called TTO.go.

[70:46] Package will be category. And me add a divider here. The first one that we need is creating a new category. For that, of course, this will be a post endpoint.

[70:56] And in post, we need to take data from a request body. So we'll need to keep everything inside JSON tags. And this is

[71:04] what it's going to look like. It's going to be 10. We need we are expecting three fields. Two of them are mandatory. We

[71:11] need the name of the category and the color of the category. And the description is optional for the category. That's why we are using the

[71:18] pointer type here. And again the validation rule for the name is minimum one character, maximum 100 characters. The color it should be a required field.

[71:27] And the format should be a hexadimal value of the color. Same a way description if it is not provided then

[71:35] we are leaving it out. If it is provided then the maximum characters can be 255.

[71:40] Then we apply the validation here using a receiver method. Same way let's apply the divider. We have the update category

[71:48] API. For updating a particular category of course we need to pass the ID of the category in the path parameter. So if

[71:57] you are not familiar with how we design our routes then you can watch the routing video in the back end from first

[72:06] principles playlist that should uh give you enough context about what we are talking about here query parameters path parameters and request bodies everything

[72:15] how to design routes what are the best practices everything surrounding routing now coming back we have our update endpoint here we are passing the ID of

[72:23] the category in the path then we We have three optional fields here. Name, color, description. If the client can pass any

[72:31] of these fields and all of these fields depending on the use case and we'll check the presence of each field and

[72:39] depending on that we'll conditionally update those fields and then we validate this as per these rules. We covered

[72:46] create category, update category. Then comes the get all categories. We need to send a list of all categories. Of

[72:53] course, again since this is a list API, we need to think of pagionation again. So this is going to be the structure.

[73:01] Let's add the divider here. Right now we have a strct here. Type get categories query. And these are all the query

[73:09] parameters that we are expecting. Now one thing to keep in mind is I did not think of mentioning this best practice

[73:16] in the earlier video but whenever you design get endpoints especially get endpoints which return an array of

[73:23] something or a pagenated data of something always try to keep your query parameters as optional. None of these

[73:30] fields should be mandatory. You cannot make the client that it has to pass a page parameter or a limit parameter or a

[73:39] sort parameter. All of these have to be optional. If they are not present then you can take your own same defaults

[73:46] which we did in the last API. For page we took by default the page is one. For

[73:52] limit we took as 20. For sort we took as created at and for the order we took as descend. Same logic applies for all

[74:01] different kinds of get end points. So for all the get APIs always try to keep all the parameters as optional. We

[74:09] should not throw validation errors from a get endpoint. Of course, if they are passing something wrong. If they have

[74:16] passed limit and value of that limit is more than 100, then if you send a bad request error saying that it cannot

[74:24] exceed 100 that makes sense. But us sending a bad request error a validation

[74:30] error because of an absence of a field that is a bad practice and you should avoid that. Now coming back we have a

[74:38] similar structure here. We're expecting page limit sort order and search. So if the user wants to search some categories

[74:47] they can pass that search query whatever the user has typed in this field and depending on that we'll return our

[74:54] results. Okay. Now this part is pretty clear. We have been covering it in every single dio. Then comes the validation. Again first we perform the validation.

[75:03] If we get some errors, we check if error is not nil, then we return the error. At this point, if there are no errors, then

[75:10] we set some defaults. As I said, if the client does not pass anything in these fields, then you can go ahead and set your own defaults. That's what we are

[75:17] doing here. If the client does not pass page, then you're setting it as one. It does not pass limit, we are setting limit as 50. If it does not pass sort by

[75:27] default, we are sorting by the name. And if it does not pass order, we are sorting by ascending. And with that all

[75:34] the details are covered for to-dos and for our comments and for our categories.

[75:40] So from the next video we can go ahead and we can work on our database queries and repository layer, our service layer

[75:48] and our handler
