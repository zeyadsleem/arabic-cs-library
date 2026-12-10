---
title: "Update and delete"
lang: en
chapter: part2
slug: update-and-delete
order: 8
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=2390s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=2390s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[39:50] the next method that comes is the update to-do and this is what it's going to look like. Again the same pattern. We

[39:57] have a base statement which is an update statement for the to-dos table. And here we have created a base string. From this

[40:06] point on we'll be dynamically constructing our update statement. And finally we'll execute that query depending on what the user has passed.

[40:15] Since this is going to be a patch endpoint, we are not replacing the complete resource. We are just updating all the fields that the user has passed.

[40:24] So these are our base conditions. Then we check if the user has passed the title. Then we update the title.

[40:31] Description. Then we update the description. Then if the user has passed status. Here we add an additional check that if the user has passed the status

[40:40] is completed then we also set the field completed at for the current time stamp.

[40:45] If the status is not completed then we set completed at field as null. Right?

[40:51] Same thing for priority, due date, parent to-do ID, category ID, metadata.

[40:56] Basically, depending on the presence of what the client has passed in the payload, we add those conditionally to

[41:04] our clauses, our update clauses using which we'll be constructing our final database query. The same thing for category ID, metadata. And in the end we

[41:13] check that if the user has not passed any update clauses then we throw an error that you have not passed any

[41:21] fields to update you have just called this particular endpoint for no reason.

[41:25] If we have some conditions user has passed some value to be updated then we just join that using comma because

[41:33] that's how update statements work. If you want to update multiple fields for a particular row then this is going to be our filter. The ID is going to be the

[41:41] to-do ID that the user has passed. The user ID is going to be the user ID that we extract from our O token. Then we

[41:48] return star which basically means after we update the particular row, we want to get the value of the updated row so that

[41:56] we can return to the user. Then comes our basic repeated error handling and dialization and returning our final

[42:04] updated to-do. Next up, we have our delete to-do method which again takes the context user ID and to-do ID and is

[42:12] a very basic delete statements. We want to delete all the rows from the to-dos table where the ID is this and the user

[42:19] ID is this. And here we use the method exec because we are not expecting any kind of dialization. We are not

[42:26] expecting any kind of rows since the rows are deleted. That's why we are using exec here. Mostly in case of delete statements, we'll be going with

[42:35] the exec method. We pass the to-do ID and the user ID using the named arguments. We check for error here.

[42:41] Finally we reach here and here we add a check that if the affected rows after we

[42:48] perform this exact statement inside result we'll be getting this function

[42:55] called rows affected calling which we'll get the number of rows that got deleted because of this statement. If that

[43:04] number is zero, which means that these two conditions that the user has passed, they do not match any of the entries in

[43:11] our table, which means that we can send an error, a not found error that this particular to-do that we are trying to delete does not exist in our database.

[43:21] And finally, we return nil. Since it is a delete endpoint, we do not return any kind of value. We do not return the

[43:29] deleted to-do. We just return a 204 status code which says that there is no content but the operation that you're trying to do is successful. All right.

[43:39] The next method in line is get to-do stats. Now this is the API that we are going to use for our dashboard for
