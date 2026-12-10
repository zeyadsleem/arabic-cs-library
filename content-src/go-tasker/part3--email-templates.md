---
title: "Email templates with React Email"
lang: en
chapter: part3
slug: email-templates
order: 4
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1620s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1620s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[27:04] also need to start our server and that starts our server. Let's go to our scalar interface which is this and let's

[27:13] refresh. Disable cache is on and let's hit refresh. And here we have our endpoints for uploading, deleting and

[27:21] getting the preset URL. So let's upload a new document and see if it's working or not. First we need to add the token here. So the previously copied token

[27:30] start here. Paste the token here and send it. Great. invalid UID length. We

[27:38] need to pass the id of the to-do. We do get all to-dos. Let's copy the ID of a particular to-do and let's pass it here.

[27:47] Then we are getting the error that no file found of course because you have to upload a file. Let me add a file here

[27:55] and hit send. And we can see that the file is uploaded and we have got the key of the file and it is assigned to to-do.

[28:05] So now if you go to get all to-dos and run this in the attachments we are getting our file the mime type is PDF

[28:12] the file size is this is the download key etc. Now if you want we can go to our seal dashboard the dashboard let's

[28:18] go to object storage section tasker and in todos attachments you can see our file here it's working and let's see

[28:27] pre-signed URL flow also. So, if you go here, we need two things. One is the ID of the to-do. Let's paste that here. And

[28:36] also the attachment ID. Copy that and paste it here. And let's send it which gives us a URL. Let's copy that. And

[28:45] let's see if we can paste it here. We have to get rid of the extra characters.

[28:50] And also, great uh we can access the file here, which means the whole upload download functionality is working. And

[28:58] with that we have finished our attachments module. For the chron process the requirement is we want to send our users daily report daily

[29:06] reminders for their overdue tasks and also weekly report of what are all the tasks they completed this week what are the tasks that are pending etc. And we

[29:15] need a couple of modules for the whole thing to work. First thing is we need to create all the repository methods so

[29:23] that we can use that to fetch the data that we need which we can send to our users. Once we have that the next thing

[29:30] that we need is we have to create a couple of email templates that we can send our users and after that we have to create email jobs or background

[29:39] processing job which is actually going to send the emails. Then finally we'll have to create our chron registry. This is going to trigger the background job.

[29:48] Then background job is going to send the email to our users. Let's start with the repository method so that we have an

[29:57] idea of what is the data that we are sending to our users. So let's go to the bottom of our to-do repository. We'll

[30:04] add all the functions that we need for our requirements. Great. The first function that we need is this one which

[30:13] is get all the to-dos due in ours. So we'll pass a value for this hours variable and by default it is going to

[30:21] be 24 hours and what this method is doing is we are fetching all the to-dos of all users basically and the

[30:30] requirement is there should be a due date. Due date should not be null. In that case, there is no sense in getting the overdue to-dos. Right? We cannot

[30:38] know that the due date should not be null and we are fetching all the to-dos in the last 24 hours which are not in

[30:47] the status of completed or archived. And that's what this query is going to return us. And this is as we already

[30:54] know is the boiler plate to finally load our fetch to-dos into this variable which is to-dos which is a slice of our to-do strct. That is the first function.

[31:03] Then we also have a similar function which is get overdue to-dos which is almost the same as the above function but in this case we don't have the

[31:11] requirement of hours which are basically fetching all the to-dos before the current time stamp which are not in the

[31:18] status of completed or archived. Next we have a function called get completed to-dos older than and the requirement

[31:26] for this is we are passed a particular time a time stamp which is a date and a time and we are fetching all the to-dos

[31:34] that are older than that particular time stamp. That's the use of this function.

[31:40] The next function is pretty straightforward. We pass a slice of a bunch of to-do ids and for all those

[31:47] to-dos we make the status as archived and we don't need the updated now since we are already doing that using a

[31:54] trigger. So that's pretty much all this function does and we use this because we want to provide users a functionality

[32:02] that after 1 month all their to-dos which are in the status of completed they automatically are converted to the

[32:10] status of archived so that they don't clutter their dashboard. Next up, we need a function for fetching all the data that we need to send a weekly

[32:18] report for all users. And this is what going to look like. But first, we have to create the strct to send this data

[32:25] in. So let's go to our to-do model and somewhere let's paste. We have this strct which has user ID, created count,

[32:35] completed count, active count, and overdue count. Basically different different parameters for the number of to-dos that the users have. Now going

[32:42] back this error is gone and in this query what we are doing we are passed a start date and an end date and for that

[32:50] time frame we are fetching different different metrics. The first metrics is basically how many to-dos are created in that time frame. Similarly the next

[32:59] metrics is how many to-dos are completed in that time frame. Next one how many are active and the definition of active
