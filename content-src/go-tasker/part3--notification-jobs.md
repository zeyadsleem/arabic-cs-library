---
title: "Reminder and overdue notification jobs"
lang: en
chapter: part3
slug: notification-jobs
order: 8
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3000s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3000s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[50:03] So for the name and description we can define it like this due date reminders.

[50:08] That's the name of the chron job and this is the description. What does it actually do? And for our run method this is what it's going to look like. But

[50:15] first we have to define a couple of configs for our chron jobs. So let's open config and we'll create a new

[50:24] strct. Let's say somewhere here which is going to hold all our configs related to how many days do we want to wait after

[50:32] we automatically archive all the completed jobs of the user. Then what is the maximum batch size when we are sending emails to the users? What is the

[50:41] default reminder? and then the maximum to-dos per user notification. How many todos that we want to cover for a user

[50:49] notification when we actually send the email. So these are the parameters that we want to control from our environment.

[50:56] We can go ahead and declare a default config for all all this which is going to work pretty much the same in all the

[51:03] environments. Archive DS for archiving we take 30 days. Batch size will be 100.

[51:10] Reminder hours will take 24 hours. In the last 24 hours, we'll take into account and the maximum to-dos for user navigation is going to be 10. And

[51:17] finally here, if the chron config is not passed, we can go ahead and add it here.

[51:22] For that, we need to add chron here. And this is going to be an optional config since we have a default config here. And

[51:29] finally, this error should go away. And here if the chron config is not coming from environment variable then we are initializing from this function which is

[51:38] going to pass all these values. Now going back if we go to jobs the error should go away. Then we can explore what we are actually doing here. Now when we

[51:47] actually run this particular chron this is due date reminders. What happens?

[51:52] First we fetch all the to-dos that are due in the last 24 hours. We have already defined this repository method

[51:59] and we can see it here. We just defined it in the start of this video. And we call this particular repository method which returns a slice of to-dos. Then we

[52:08] log some information. How many to-dos that we got? What are the hours which is going to be 24 hours in this case? And some message. Finally, we need to create

[52:17] a map because we want to send this email to a lot of users and to keep track of the users and the to-dos, we need to

[52:25] create a map. And finally, we are looping through all the to-dos that we got. And for each to-do, we are keeping count that whether we have already

[52:33] exceeded the maximum amount of to-dos that we want to cover for a particular user. In this case, which is 10. After we have covered 10 toos, this will not

[52:42] allow more to-dos for that particular user. That's what we are doing here.

[52:46] Then we create a new task which is reminder email task and the task type is going to be due date reminder. Then we also add all the necessary information

[52:54] like user ID, the ID of the to-do, the to-do title and the due date. Finally, we put this task inside our queue using

[53:03] this NQ reminder email function. If there are any errors, we log the error and we skip that and we continue the loop instead of breaking out of it.

[53:12] Finally, we increase the NQ count variable so that we can keep track of how many jobs that we put inside the

[53:19] queue for this chron job. Then we log the information and more information.

[53:24] And finally for each user we log the information that this is the user ID and these are the number of reminders and

[53:32] this is the count of the reminders that we added and a message for that and that's about our due date reminders.

[53:38] Similarly we can go ahead and create other chron jobs. The next one is going to be overdue notification for a particular user. This is what the whole

[53:46] thing going to look like. We start from here. Let's add a comment. This is a completely different kind of chron job.

[53:54] The name is overdue notification job and this is what the ID of the name is we can say. Then this is the description.

[54:01] And we are going to use this name and description in the end when we finally construct the executable command so that

[54:08] the user can print all this description if they are confused about it. Finally, this is the run method which is actually going to execute the chron jobs. First,

[54:16] we fetch all the overdue to-dos for all the users. We print how many did we find. Then we create a map. Same way here we are keeping track of whether we

[54:25] have already exceeded 10 d todos for that particular user. Then we create a new task of type overdue notification.

[54:31] Then we put that task inside our background job processing server. We increment it to keep track of how many tasks that we have put inside the queue.

[54:41] And finally we log the information here that for this user ID this was the overdue count for all the users. And we

[54:48] are going to do something similar for the weekly reports also. Let's add a comment here to divide that. And this is for the weekly reports. Here we have a

[54:56] strct called weekly reports job. Then we have a name, a description. Then actually the run function. We want to

[55:03] get all the statistics for all the users starting from current time stamp up to the last one week. And we log how many

[55:11] did we find. Then we loop through the stats and we collect different different information. For example, get all the completed to-dos for that particular

[55:19] user and also all the overdue to-dos for that particular user. Then we create a task which is the weekly report email task. And we put that task inside our

[55:28] job queue with all the information it needs. The completed count, the active count, overdue count and the slice of all the populated to-dos here. And then

[55:36] we increment here and print the information about the users here.

[55:39] Similarly, our last chron job is going to be about archiving. After 30 days, all the completed tasks of a user should

[55:46] be put inside archive status. For that, we are going to use this method and we need to separate it out with a comment.

[55:55] Great. We create a new strct. The name is going to be auto archive. The description is going to be archive all completed to-dos. Then we calculate the
