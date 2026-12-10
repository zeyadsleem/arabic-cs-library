---
title: "Comment and category logic"
lang: en
chapter: part2
slug: comment-and-category-logic
order: 10
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=2728s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=2728s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[45:30] our comment repository which are going to follow the same pattern. So I am going to skip explaining a lot of details so that we can move on to more

[45:39] interesting parts which is we also have uh file upload support. We also have background job processing and adding chron processes. A lot of interesting

[45:48] stuff. So we won't waste a lot of time explaining database queries. So we create a new file called comment.go

[45:56] which is going to be our comment repository. The structure is going to be same. The package will be repository.

[46:03] Then we have a strct which is comment repository and an initialization function for initializing a new comment repository. Then we come to repositories

[46:12] strct. We add support for comment here comment and this is going to be an instance of comment repository and to

[46:19] initialize that we also need to pass here it's going to be new comment repository and we pass the instance of the server that takes care of our

[46:27] embedding repository strct. Then we go back and implement all the methods of our comment repository. The first method

[46:34] that we need is of course to create a new comment. For that we add a method which is called add comment. takes a context, user ID, the name of the to-do,

[46:44] the ID of the to-do, where we want to attach this comment to because every comment is attached to a particular to-do. They have a one to many

[46:52] relationship and finally the payload for comment which has the content inside it, right? And this is the database query which is a very simple insert statement.

[47:02] We insert into this table to-do comments. These are the three fields that we're inserting. ID of the to-do,

[47:09] the user ID, who created this comment, then the content of this comment, and these are the named parameters. And we are returning whatever row, the new row

[47:18] that was created because of this insert statement. Then we execute this particular query by passing all the named arguments. We handle the error

[47:26] here. Otherwise, if there are no errors, then we get the new comment d serialized into this truck and we return this

[47:33] finally created comment. Similarly, we have a repository method for getting all the comments for a single to-do and it

[47:42] takes a context, a user ID, the ID of the to-do, and it returns a slice of the comment strct and of course an optional

[47:50] error. And the database query is pretty straightforward. Select star from to-do comments where the ID of the to-do is this and the user ID who created the

[47:59] comment is this. and order all those comments in the ascending order of the created at. Basically in the order that

[48:07] the comments were created instead of showing the recent comments first which will be in the descending order but in the ascending order the oldest comments

[48:14] will be shown first. Then we execute the query handle error then decentralize it into the comment using collect rows

[48:22] function and return that. Then we have the get comment by id function which returns the information of a single

[48:29] comment by taking the user ID and the comment ID and returning a pointer to a comment. This is the query. Select star

[48:36] from to-do comments. The comment ID is this and the user id is this. Then execute handle error d serialize then

[48:44] handle any error if here otherwise return the comment. So you can notice that the same pattern keeps repeating

[48:51] but the only thing that changes mostly is this part the database query and if

[48:57] it is a update statement or a get statement of an array type basically a pagenated response or get all type of

[49:06] statement then we might have to handle all the optional query parameters or in the update statement all the optional

[49:14] payload types of the request body otherwise it's mostly the same. We are repeating the same pattern again but

[49:21] conditionally we either use collect one row or collect rows. All right, moving on. We have the update comment method

[49:30] here which is update uh the table to-do comments. In case of a comment, the only field that we can update is of course

[49:37] the content of the comment. That's why we are updating the content here. And this part we don't really need because

[49:44] we already are adding the triggers so that it will automatically update this field updated at field every time we

[49:52] change something. That's why we don't need to add this here and we can simplify the query a little bit. Then we have the wear conditions and the same error handling and d serializing step.

[50:02] And finally we have the method for deleting a single comment which is delete from the comments table where ID

[50:09] of the comment is this and user ID is this and pass the arguments here. If rows affected is zero then we return an

[50:17] error that comment not found because we cannot find a comment which we can delete which matches these two

[50:24] conditions. With that we are done with our comment repository and our final repository which is the category repository. So let's go ahead create a

[50:33] new file called category cate the same pattern package is going to be repository and we'll need a strct and a

[50:42] initialization function for that strct is going to be this category repository and new category repository and we of

[50:50] course have to add that here it's going to call it as category pointer new category repository and here of course

[50:57] we have to provide the initialization function this new category repository and pass the instance of the S. Now we can go ahead and implement all the methods of the category repository.

[51:08] Since the same patterns are repeating here, I'll just go ahead and paste all the methods and we can take a very high level overlook. But uh we should not

[51:17] waste more time uh explaining the same patterns again and again. So starting from here the first method that we have

[51:24] is create a single category. Again this is a insert statement. These are all the values that we are taking into account

[51:31] and we execute the query return the des serialized strct. Same way to get a single category by the ID of it. This is

[51:39] a statement we run select star from two categories where ID is this and user ID is this. Next up get categories. Again

[51:45] this is a get method and we are returning an array of categories. That's why we are returning a pageated response

[51:54] because there can be hundreds and thousands of categories and we don't want to read all the categories at once and return all of them in a single

[52:02] array. We want to pagionate that we are returning a pagated response. This is our base statement. We select star from to-do categories and the user ID should

[52:09] be this. After that we are taking into account some query parameters. For example, if the user is passing something in the search parameter, then

[52:18] we are searching by that value which is a case insensitive search of the value that the user has typed. Then we are

[52:26] handling the sort. By default, we are sorting by name in the order of ascending. Otherwise, if the user has passed something, we take that into

[52:35] account. And finally, these are all our vision parameters. After we have this, we execute our query and collect the

[52:43] rows here in the categories table. Then since this is a page response, we also need to collect how many total values that we have for these conditions.

[52:52] That's why we need to run this statement which is a count statement which runs for all the conditions which basically in this case is only for the search

[53:00] condition. Then finally we collect the total value in this integer type variable and return a page response from

[53:08] here. Also I forgot to add one more error check here which is this uh when we are collecting the rows if the error

[53:16] is of pgx no rows then we have to return an empty array instead of raising a 500 internal server error. And finally we

[53:24] return the page needed response of all the categories. Next up, we have an update category method where we take the payload and we dynamically construct the

[53:33] update statement. This is our base statement is update to-do categories table. Then if name is present, we add that to the slice of clauses. Color,

[53:42] then we add that description, we add that. Finally, we check if there are no conditions. The user has passed zero

[53:50] update conditions. Then we throw an error that uh there are no fields to update here. Finally, we join all the

[53:57] update statements using string join with this comma separator and add the rest of the database query statement. ID of the

[54:05] category should be this. User ID should be this. And we want to return the updated row. Then we execute the row here and collect the updated row here

[54:14] and return it. And finally, we have our delete category method where we are just deleting the particular category that the client has passed the ID of. If we

[54:23] cannot find something with that condition, we just throw an error that category not found. And with that, we are done with all the repositories that

[54:31] we need for this particular module, this particular video. Now we can move on to our service layer which is going to call
