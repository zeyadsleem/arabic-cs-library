---
title: "Attachments models and DTOs"
lang: en
chapter: part3
slug: index
order: 0
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=0s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=0s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[00:00] In this series, we are building a task management application. And in the last video, we finished our repository layer,

[00:08] our service layer, our handler layer. We also created Zord schema and Open API contracts. And we finally generated our

[00:16] Open API.json file. And we tested most of the APIs in our Scalar interface, which is this one. And in this video,

[00:23] we'll continue our project. And the plan for this video is to wrap up whatever is

[00:31] remaining in our whole project. And there are still quite a lot of modules that we need to add. But the majority of

[00:40] them are the first the ability for to-dos to add attachments which means that we need to add the ability to

[00:47] upload files and download files. And for that we'll be using an S3 compatible storage which is seala object storage.

[00:56] We have already created our keys and added it in ourv file in the first video. So in this one we can directly

[01:04] proceed to our implementation of upload download functionality and also all the endpoints the repository methods

[01:12] services handlers dtos models etc whatever we need for our upload and download feature. After that, we'll

[01:20] proceed to add our crown processes. As I mentioned before, uh it is a to-do management application and you want to

[01:27] set up some crown processes. Processes like every day we'll send a report to our users that uh you have these many

[01:36] tasks that are overdue and we'll also send a weekly report to our users showing them the summary of all the

[01:43] tasks they finished, all the tasks that are pending for the last week. So a couple of chrome processes and the last thing we also want to add some

[01:51] integration tests integration tests using test containers and posgress for testing our repository layer and with

[01:59] that we can finish our project in this video and in the next one we'll go ahead and deploy our project on the cloud so

[02:07] that your users can access it using whatever domain you provide. So let's jump into it. The first thing that we need for our attachments module is

[02:16] creating database support. For that, we'll need to add migrations. Migrations to support attachment feature to our

[02:24] to-dos. So, let's get stop this server and create a new migration migrations

[02:33] new and the name is attachments. This will create a new file. Let's clear that. And the first thing that we need

[02:40] is create a new table called to-do attachments which is going to look like this. Again, it has a couple of default fields which all of our tables have.

[02:50] Then the to-do ID which references the primary key of a row in our to-dos table. The name of the attachment

[02:58] basically the name of the file uploaded by the user who uploaded this file.

[03:03] download key which is the key that we'll get when we upload our file to S3 or several object storage or Cloudflare R2

[03:10] whatever object storage that you use then the size of the file the m type of the file which are not mandatory we have kept it in case we want to record the

[03:19] metadata after this we also want to add a couple of indices and also the trigger so that this field updated at is

[03:26] automatically updated to the current time stamp every time we update our row for that we have created two indices,

[03:34] one on the to-do ID and one on the uploaded file. Next, we have added our trigger to automatically update our updated ad field. The next thing we

[03:42] should do is create our models and videos. So, for models, let's go to our

[03:49] model and to-do. Inside that, we'll create a new file called attach.go.

[03:55] The package will be todo. And this is what our model is going to look like.

[04:00] The model base will embed all the default fields that we need. ID created at and updated at. Then these are all

[04:07] the fields. Since file size and my type are optional fields, we are adding the pointer type here. All the other fields

[04:14] are mandatory. That's why they are of value type. We have to do ID, name, uploaded by and download key. Once we have our model, we can add all the

[04:22] details that we need for our upload and download functionality. So let's go to our DTO and on the bottom here we'll add

[04:33] all our DTOs for our attachments. The first thing is of course we need an endpoint so that we can upload our files

[04:40] to our server and attach it with a particular to-do. For that this is the DTO that we are going to use this upload

[04:48] to-do attachment payload. In the path we are expecting a to-do id and this will send the data the file data in a

[04:56] multi-art form. That's why we are not validating anything here. We'll validate that in our handler layer where we can access the data of our form. Then our
