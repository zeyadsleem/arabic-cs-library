---
title: "Reminder email job"
lang: en
chapter: part3
slug: reminder-email-job
order: 5
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1980s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=1980s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[33:06] is the status should not be either completed or archived. And the next is overdue which is which is the same as

[33:13] active but the due date is already passed for that we collect all these metrics and store it in this particular struct and return it as a response here.

[33:23] Similarly for the next function we are fetching all the completed to-dos for the user but except this time we are

[33:30] returning all the populated to-dos instead of the lean format and we have already seen this query which is pretty much the same as get to-do by ID. So

[33:38] this is collecting all the to-dos. It's also collecting the category, the populated category, the children and the comments of that to-do. Next, we have a

[33:47] function for fetching all the overdue to-dos for a user. In the previous one, we are fetching all the to-dos which are completed. But in this this one, the

[33:55] data structure is pretty much the same, but here we are fetching all the to-dos which are overdue. With that, we are done with all the repository methods

[34:03] that we are going to need for implementing our chron process. So next up we should go ahead and implement email templates that we are going to

[34:12] send to our users. For that we'll have to go to our packages and inside emails we'll be creating new templates. For now we only have welcome only one template.

[34:22] We'll add more templates here just now.

[34:24] So we'll need three more different types of templates. The first one is due date reminderx and we are going to define it using

[34:33] react email. And this is what the whole email is going to look like. I'm not going to explain how React email usage works which you can explore yourself.

[34:42] But this we are going to compile it so that it generates a pure HTML template which we will be able to send using our

[34:51] recent Go SDK. Let's check if replace all the instance of Alfred with tasker

[34:58] and that should be enough. Next up, we also need a template for overdue

[35:06] notification. And this is what it's going to look like. Let's also replace this with tasker. And the third template

[35:13] is our weekly report. Weekly report dot dsx. And this is going to be the content of that. Here also we can replace it.

[35:22] Great. With that we have defined all our templates in react email. And to generate the HTML templates, we have a script here which is the export script.

[35:33] So let's cd into our packages/ emails. And let's run one. And after we

[35:40] run this, if we go to our backend folder, which is templates, here we have all the newly created HTML files, which we'll use to send our users the emails.

[35:53] Perfect. Now that we have our templates ready, we can go ahead and work on our background job processing for sending

[36:00] these emails. We have kept all our background job processing config inside lib inside job. So first let's define

[36:08] our task. For now we only have email welcome task. We'll need two more tasks.

[36:14] One is for reminder and one is for weekly reports. Then we also need to define the data structure for our

[36:21] reminder email task which is going to look something like this which should be Google. For our reminder email task, we

[36:29] have a user ID, the to-do ID, the to-do title, the due date and the type of the task which can either be due date

[36:37] reminder or overdue notification. Both come under the same reminder email task.

[36:42] And to run this task to push this task into our queue, we need a function for that which is going to be this. It's

[36:50] going to take an async client, our background job processor. The task of type reminder email task that we just declared here, the strct. Then it's

[36:59] going to marshall the whole strct into a JSON, a bytes format. Then it's going to create a new task with maximum three

[37:07] retries, default Q and the timeout of 30 seconds with the task type of reminder and this is the payload and it is going

[37:16] to push this particular task into our queue. Same way we also need a strct for our weekly reminder task which is going to be this one. It has a user ID the

[37:24] week start and weekend. When do we consider the week to be start and end?

[37:29] The different different counts for example completed, active, overdue, and also information of our completed to-dos and overdue to-dos, which are going to be the populated to-dos struck format.

[37:40] And after this, we'll also need a function to push this task into the queue. And this is going to be NQ weekly report email. This is going to take an

[37:49] async client, a task of type weekly report email task. Then it is going to convert it into JSON bytes. Create a new task and push it finally into the cube.

[37:59] With that we have defined our email task. Now we also need to define the handlers. The handlers which are
