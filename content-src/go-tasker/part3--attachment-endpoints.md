---
title: "Upload, download and delete endpoints"
lang: en
chapter: part3
slug: attachment-endpoints
order: 3
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1140s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1140s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[19:06] send a not found error that attachment not found otherwise return the attachment. Same way we also need a

[19:13] method for fetching all the attachments of a single and for that we take the context take the ID of the to-do and the

[19:21] query is pretty similar. Select star from to-do attachments where to-do id is this and order by created at descending so that we fetch the recently created

[19:29] attachments first and these are the same thing boiler that we have error handling and d serialization and return the result and in the end we also need a

[19:38] function for deleting a attachment for this we take the ID of the to-do the ID of the attachment and we just run a

[19:45] delete statement where to-do ID is this attachment ID is this then we run exec because we don't expect anything in

[19:52] return then if rows affected is zero which means that we cannot find anything with these conditions that's why we send

[20:00] a not found error with attachment not found otherwise we return null and in the end in the handler layer we'll return the status code of 204 which is

[20:08] no content and that takes care of our repository methods next we'll have to go to service the first thing that we need

[20:16] to do is take the AWS kind in to-do service so here Let's create another field called AWS client. This will have

[20:25] an instance of the AWS truck and in the initializer function also we need to take as client which will pass from the

[20:33] services truck. Then in the end here AWS client which will be AWS client. Now that to-do service has access to our AWS

[20:41] client, we can perform upload and downloads. The first function that we need for the service layer is to upload

[20:48] a new attachment. And this is what it's going to look like. We have a method called upload to-do attachment. It is going to take a context from the handler

[20:57] layer. ID of the user, ID of the to-do, and the file which is a multiart file which we are going to send from our

[21:04] client or our front end. Again, the same pattern that we do in our service layer.

[21:08] We take out the logger from our middleware. Then we check that whether this particular to-do exists or not which we are passing from our handler

[21:17] layer. If it exists, we proceed. At this step, we try to access the file, whatever file that we have received in the format of multipart. If we cannot,

[21:27] we send a bad request error. Otherwise, we proceed and we defer the closing of the file so that this statement will run

[21:34] at the end of this function even if we forget to add this at the end. That's the user defer. Then we finally call the

[21:41] upload file function using our S3 client where we pass our context request context. the name of our bucket which we

[21:49] are getting from our config. The name of our file with a prefix of to-do/attachments.

[21:54] Then the file content itself if there is some error while uploading this file then we return here. At the next step we are trying to detect the mime type which

[22:03] is basically what is the format of the file whether it is a PDF whether it is an image we are trying to detect that and after we detect it we store it

[22:11] inside this variable called mime type so that we can store it in our to-do attachment row. And finally we call our repository method to upload a to-do

[22:19] attachment which creates a new row in the attachments table for this particular attachment for which we are getting error because we forgot to

[22:27] create this particular method. This should be todo ID. So let's go ahead and create this method which we forgot to add. Let's go to the end. In the end

[22:36] we'll create this method which is upload to-do attachment which will take all the information that it needs for creating a new row inside to-do attachments table.

[22:45] Then it executes this query and returns the final created attachment. Now we don't have the error here. Then we call the repository method here. If there are any errors, we return and log the error.

[22:56] Otherwise, we log the information that a new attachment is created and we return the new attachment back to our client.

[23:03] After this, we also need a method for deleting attachment, which is going to look like this where first we take out

[23:12] the logger from our middleware. Then we check whether this particular to-do exists or not. Then we try to fetch that particular attachment from our database.

[23:20] If that does not exist, we return from this point. And finally, we run our repository method to delete that attachment from our database. After that

[23:29] is successful, we spin off a new go routine so that asynchronously without blocking the response of this request,

[23:37] we we delete the particular object from our object storage. That's what this part of the code is doing. And in the end we just return nil because we intend

[23:46] to return the response as 204 which is no content. Finally one last method that we need is to get the pre-signed URL so

[23:53] that the front end can implement the download functionality which is going to look like this. First we check whether the to-do exists or not. Then we try to

[24:02] fetch that particular attachment. If we cannot we return from that point. In the end, we call this function that we created in our S3 client to create a new

[24:11] pre-signed URL. And finally, we return the URL back to our client which it can use to download the file or access the

[24:18] file. And finally, we need to go to our handler layer to add the methods there.

[24:24] Going back our handler to-do handler and in the end, we'll add three methods which we just added. The first one is

[24:32] upload to-do attachment. Here we are adding some extra steps. It is not like the other handlers because we have to

[24:40] handle our multiart form here. It's just a couple of validations. First we check if a particular multiart form exists or

[24:47] not. If it does not we send a new bad request error. Then we check whether at least a single file exists or not. If it does not then we send an error there.

[24:57] Then we check if multiple files exist.

[24:59] Since in this endpoint we are only supporting say single file. If the client is sending multiple files, we send an error there. Finally, we pass

[25:08] our to-do ID and the content of the file to our service layer. Here we are getting an error because of a data type

[25:16] mismatch. So, let's go to here. Instead of string, this should be a UU ID dot UU

[25:22] ID. Let's copy that. We'll also need this here and here, here and here. Now, going back to our handler, the error

[25:31] should go away. Then for delete attachment, it is pretty straightforward. We are just calling our service layer method and passing the response. And for getting the pre-signed

[25:39] URL, we're doing the same thing. We are calling our service layer for fetching the URL and we are constructing a new strct which has a field called URL and

[25:48] we are sending that as a response. And that's all about our handler layer. And finally, we'll have to add this in our

[25:55] routes. If we go to to-do route which is this file in the end we can add a couple of routes for our attachments. We create

[26:04] a new new group with the /ash attachments. First endpoint is for uploading a new attachment. Then we have an endpoint for delete and also one

[26:12] endpoint for getting the preset URL for that attachment so that the client can download it or access it. And even though we have created these routes and

[26:20] handlers here, but in order to test this, we have to add these endpoints to our contract that in our scalar interface, we can upload files and check if this whole thing is working or not.

[26:31] So let's go to our contract is todo.s and in the end I'll add all the endpoints for our attachments. First

[26:39] thing is upload to-do attachment and here the content type is multiart form data. That is the only difference and the response is a to-do attachment.

[26:48] Delete the response is a 204 and for getting a pre-signed URL the response is a URL. With that we can go ahead and

[26:56] generate a new contract. So inside open API package we can run gen which will update our open API.json file and we
