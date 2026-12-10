---
title: "Attachment repository and service"
lang: en
chapter: part3
slug: attachment-repository
order: 2
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=885s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=885s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[14:49] object from our object storage because when an attachment is deleted we also want to free up some space from our object storage. That's why we are adding

[14:58] this method. This is pretty simple. We take the context and bucket name and the key name and we just call the delete object method of our S3 client. Then we return nil since the object is deleted.

[15:09] There is nothing to return here. And that's pretty much all about our S3 client. Now let's go to our AWS clients

[15:16] so that we can initialize our S3 instance there. Here we also create another strct for our AWS client. We

[15:23] name it as AWS is and inside this we'll embed our S3 client. S3 it's going to

[15:30] hold a pointer to S3 client. After we have this, we need a function to initialize client. This is going to look

[15:38] like this. This is the signature of the function. We take the instance of the server and we return the pointer to our initialized AWS which will have the S3

[15:47] client inside. The first thing that we need to do is initialize the config. But we have a couple of errors here. First is the import error. So we need to run

[15:55] go ID once. Go id. And after that the import errors should go away. Then we have a error here because we have not added our configs for our AWS configs.

[16:06] Let's go inside our config and see inside our config. We need to add another strct here which is type it will

[16:15] have region access key ID secret access key upload bucket and endpoint URL. If you have followed the first video where we copied all this information from

[16:24] seala dashboard then you should already have this in your here. We are just reading it into a strct and in the

[16:31] primary config. Let's just embed it AWS which will be of type A as config and

[16:38] this is going to be the tag. Now if you go back this error should go away now that we have configured our configs for

[16:44] AWS. At this step we are constructing our config. This snippet is taken from the AWS talks using go SDK. Next up,

[16:53] since we are not actually using AWS S3 for this project, we are using several object storage is compatible with AWS S3, but it is not actually AWS servers.

[17:03] That's why we need to add another step so that we can configure a different URL, a different server URL for our

[17:11] object storage, which is going to look like this. If it is AWS S3, then we won't provide an endpoint URL and this

[17:18] step will not be run. But if it is something like seala or cloudflare r2 then we need to configure this so that

[17:25] we'll have a different URL from AWS servers and finally after we have configured the URL we'll load the config

[17:33] and we'll pass whatever config that we have created and finally we'll return the initialized AWS strct with the

[17:40] initialized s3 inside and using this AWS service we can add upload and download functionalities in our app but before

[17:48] that we need to initialize this AWS service first. So let's go to services and here after we initialize our o

[17:56] service we also need to initialize our AWS client. For that we'll just like this we import our AWS package and we

[18:04] create and initialized a new client and we'll pass that client to our to-do service. So here in the end we'll pass

[18:12] AWS client which we are going to use in a bit but for now we'll just pass it so that we don't have to come back here

[18:20] later on. With that we are ready to work on our repository methods for to-do attachment. We'll add the repository

[18:27] method in our to-do repository only since it is part of the to-do module. So let's go to to-do repository which is

[18:36] here and in the end we'll add all the methods for attachment. The first function is going to be get a particular

[18:42] attachment of a to-do and this is what it's going to look like. We take the ID of the to-do the ID of the attachment and we return an instance of the to-do

[18:51] attachment model. And the query is pretty straightforward. Select star from to-do attachments where to do ID is this attachment ID is this. Run the query. If

[18:59] error handle it here otherwise collect the row and store it inside the attachment strct. If there are no rows
