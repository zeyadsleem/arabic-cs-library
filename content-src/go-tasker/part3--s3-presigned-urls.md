---
title: "S3 client and pre-signed URLs"
lang: en
chapter: part3
slug: s3-presigned-urls
order: 1
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=300s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=300s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[05:06] default validation logic here. Apart from this we'll need two more endpoints.

[05:10] One to delete our attachments and one to download our attachment. And for downloading a particular attachment,

[05:17] we'll be using a a pre-signed URL flow which basically means that if we want to download a particular file, we will

[05:25] request the front end the client will send a request. It will make an API request to our server to our back end

[05:32] and our back end in turn will make a request to S3 storage or seala object storage or cloud R2 whatever that you

[05:39] are using. The kind of setup we have, you can use any of them, but our back end will make a request to the object storage and it will retrieve a

[05:47] pre-signed URL and we'll send that URL to our front end and then our front end, our client can make a request to that

[05:54] URL so that it can finally download that file. So these are the two details that we are going to use. First is the delete

[06:03] attachment. For this, we'll expect both the ID of the to-do and the ID of the attachment in our path parameter. Then

[06:12] comes our validation logic. Next up, for getting the pre-signed URL or for our download endpoint again is the same. We

[06:19] are expecting to-do ID and attachment ID in the path parameters. That's pretty much all the details that we need for our attachment module. Next, we need to make some changes to our existing stuff.

[06:31] So here if you see in the populated to-do strct when we are fetching the information of a single to-do now we

[06:39] also need to send all the attachments of that to-do. So here we need to add another field called attachments which

[06:46] is going to be the type to-do attachment strct and the tags are going to look

[06:54] like this. This will be attachments and this also will be attachments. We have updated our populated to-do this part.

[07:03] Then we'll also need to update our repository method where we are fetching all the attachments for a particular to-do. So if we go back to to-do

[07:12] repository repository, we need to update two methods. One is get to-do by ID.

[07:18] Here we'll need to add the information about our attachments. Now also get all to-dos. Need to update both the methods.

[07:25] Now going back to our query here where our from statement ends. We need to add one line which is another joint with our

[07:34] to-do attachments table which is going to look like this. Whatever we have up to this point we join that as a left

[07:41] join with todo attachments table. We name the alias as at the condition is at do.do id should be the same as t do ID.

[07:50] Now to fetch the attachments we need to add another section here. So let's add a comma here and enter. Again it's

[07:58] performing the same kind of operation that we have here. But in this case we are fetching all the attachments related to a particular to-do. Same way in get

[08:08] all to-dos API. Let's add a comma here and enter. Paste it. And for this the same thing. Now it will also return all

[08:15] the attachments. For that if you want to test that out first thing we need to up the migrations. So let's expose the

[08:23] variable which is tasker dbdsn. Then let's run migrations. Yes. And our attachments table should be ready. Want

[08:32] to check that out. Let's go to proxmox in the database. Let me select tasker.

[08:37] And here you can see there is a table called todo attachments which means that our migration is successful. Now if we

[08:44] go back let's come here in our scalar interface. If we run this API again

[08:51] first let's start the server run let's come back and send this again and when we do this we'll get another field

[08:58] called attachments for now the array is empty because we have not created any attachment but at least we are fetching all the attachments related to this

[09:06] particular to-do and sending a field and same for get all to-dos API there is a field called attachments next we also

[09:14] need to update the zord schema because that is directly linked to our contract.

[09:20] So if we go to our to-do index.ts in the populated todo zord schema, we need to add the support for attachments here.

[09:27] But before that, we need to create a schema for our attachment. So this is what the schema of attachment should look like. Z to-do attachment and these

[09:36] are all the fields of our attachment which is directly mapped from our database table and our go data structure

[09:44] which is the go struct our model basically. Then let's come here add a field called attachments. This is going to be a dot array of Z to do attachment.

[09:54] And once we add this we should go ahead and generate a new contract a new open APA.json JSON file basically so that it

[10:03] is visible in our scalinder because for now if you go here let's close this and

[10:09] in the response type if you check we are getting comments and children category but there is no field called attachments

[10:19] so we need to update the contract for that let's run genen once we have done this let's open the network tab make

[10:26] sure the cache is disabled then let's refresh after refresh once If you scroll, you should see that the attachment fields is added and this type

[10:35] is also correct. Great. Now that our setup is ready and we have created our model, we have created our DTO. We have

[10:42] added support in the get to-do APIs. The next thing we need is a module which is

[10:49] going to be used for uploading files and getting pre-signed URLs. So for that we need to create a functionality inside

[10:58] lib right and since we are using AWS SDK for the whole thing whether we are using several object storage or cloudflare R2

[11:05] let's name this as AWS so we'll create a folder called AWS and inside this we'll create a file called AWS dot and we'll

[11:15] also create a file called S3 dot which will contain all the logic for dealing with our object storage. Now this the

[11:22] package will be AWS and we'll create a strct for including our S3 client and also an instance of our server so that

[11:31] we get access to our logger our config and DB instance whatever we need. So let's create both of these. This is our server instance. We have created a strct

[11:39] called S3 client and embedded both our server instance and S3 client instance. And this is our initializer function.

[11:46] This is giving us error now. So let's run go mode ID so that the error goes away. Back in stop our server go ID and

[11:55] once that is successful these errors should go away. Actually this is the wrong package. The actual package that

[12:01] we should be using is the v2 one. So in the end let's write v2. Now we have our strct for s3 client. Now here we need a

[12:10] couple of functions. The first function is of course to upload a file and this is what it is going to look like. The name of the function is upload file.

[12:19] This is a receiver method on top of our S3 client. And it takes a context, a name of the bucket, the name of the file

[12:26] and the actual file. And it returns a string and an optional letter. The string will be the key that we finally

[12:33] get after an object or any file is uploaded into our bucket. The first thing that we do is create a unique key

[12:41] for our file. And we do that using a time stamp in the Unix time stamp and embedding it into the end of the file

[12:48] name so that every even if we upload the same file multiple times the names will always be unique. Next up we create a

[12:56] variable for a new buffer and we copy whatever the content of this file into this buffer. And finally we call this

[13:04] method called put object which is coming from our AWS S3 client. and we pass all the required parameters. The parameters

[13:12] are first thing the name of the bucket which we have in our config in our env file. Then the name of the file the key

[13:20] of the file basically which we created here. Then the content of the file which is provided in bytes. Then the content

[13:27] type which we automatically detect based on this detect content type. And finally we execute that. If there are any

[13:35] errors, we return that error. Otherwise, we return the file key that we generated. And this file key will be useful when we want to actually download the file or we want to delete the file.

[13:44] So the next method should obviously be how to download the file. So as I said to download the file, we'll use this workflow called pre-signed URL. And this

[13:53] is how we'll do it. This is the function which is create presigned URL. Takes a context, the bucket name, and the key, which is the key that we generated here.

[14:02] and it returns the string which is basically the URL the pre-signed URL that we get from the AWS server the

[14:11] Savala server or the Cloudflare server we create a new pre-signed client we set an expiration which is around one so

[14:18] this link this particular URL will be valid for the next 1 hour and the client whoever has access to this URL they can

[14:26] download the file they can access the file up to 1 hour using this URL then we just call this function This is pre-sign get object and we pass all the

[14:34] parameters the bucket name the key name and the expiration. If we have any errors we return that otherwise we return the URL that we got from the

[14:43] pre-signed URL. Now that we have upload and download functionality the last thing we need is some way to delete the
