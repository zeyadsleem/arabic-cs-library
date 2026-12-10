---
title: "Get todo by id"
lang: en
chapter: part2
slug: get-todo-by-id
order: 5
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=1007s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=1007s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[16:55] details of a single to-do. They can pass the ID of that to-do in the path parameter and they can fetch the details

[17:02] using this particular API. But for this API, we cannot just send them the value

[17:09] of the to-do in this format which is the to-do strruct. And if we go inside to-door, it has all the fields. But when

[17:19] a user wants to fetch all the details of a particular to-do, they also want extra information like what is the actual

[17:27] category of that particular to-do. Now here if you notice we are storing the ID of the category. But if we just send the

[17:35] ID of the category while we are sending the information of the to-do then there is no way for the client to show to the user that what is the name of the

[17:42] category or what is the color of the category when it was created. all that information which is stored in the categories table for this particular

[17:51] category ID primary key. So when we send the information of a to-do the complete information we have to take into account

[17:59] that what are the extra pieces of information that a client might need for this particular to-do. That's why we

[18:07] have to define a new strct which is going to embed the existing to-do strct but it is going to add some extra fields

[18:15] for sending those extra pieces of information. So let's do that first.

[18:19] We'll do type and we'll name it as populated related and this is going to be strruct and the first thing we do we

[18:26] embed the existing to-do strct so that we have all these fields and we'll add more on top of this existing ones. The

[18:35] first thing as I said is going to be the category information and this is going to be a pointer to our existing category

[18:42] model is category dotcategory and we'll also need the str tags for this for example sending the serialized value to

[18:51] our front end and reading data from our database that's why we add these tags after category we also need to send if

[18:59] we have a to-do and it has a couple of child to-dos or subto-dos whatever that you're calling in your client. Then for

[19:07] a particular to-do, we also want to send an array of all the subtoddus for that particular parent to do. And that's the

[19:15] next thing that we are going to add here is going to be children. And inside children, we are passing the type as the

[19:22] slice of to-dos. We don't have to populate the subtoddus. The parent to-do populated one is enough. So for the

[19:29] child to-dos, we are sending the unit value of the to-do without any information. And similarly all the strs we also need to send all the comments

[19:38] that are created for that particular to-do. And this is how we do that. We pass a slice of the model comment

[19:45] comment. And later on when we have created our attachments module we'll come back and we'll add attachments

[19:52] here. But for now we can leave it and go back to our repository method and finish implementing that. So that type error is

[20:00] gone. Now we can implement get to-do by id database method. Now this query is going to look a little complicated. So
