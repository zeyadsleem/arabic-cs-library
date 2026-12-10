---
title: "End-to-end run with the API tests"
lang: en
chapter: part3
slug: end-to-end-run
order: 10
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3660s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3660s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[61:03] for all the email delivery tasks we actually need a valid email. For now, we have only created a dummy email. So,

[61:11] let's see if we can add a proper legit email. Going back to users. Let's create a user. The email should be I'll provide

[61:20] my email one com. The password let's say stronger password. Okay. I have added

[61:27] myself as a user manually for now. Then I actually need to log to my account.

[61:32] Since we don't have a front end here, we can impersonate this user using the earlier method that I showed. Let's open the console. And what was the name?

[61:43] This is going to be API test. And when we run this, we'll get the token. And using this, I'll create a couple of

[61:50] to-dos so that in my email when it sends me, it has some kind of content. So,

[61:56] let's go to our API testing and let's replace this token with this one. And let me run get all to-dos. Server is not

[62:05] running. So let's start server. Then let's run this. And we get empty because this is a completely new user as who has

[62:13] not created any to-do so far. So let me go ahead and create a new to-do. I'll create title as task one. Another one with task two.

[62:25] Then let me fetch all the to-dos. And for task two, let me go ahead and complete this. So let's open the update

[62:33] to-do status. We are going to make as completed completed. Let's leave the other two. Let's run this. And we can

[62:41] see that completed at is set and the status is completed. And now I have two to-dos. One with the status draft and

[62:49] another with the status completed. Now what we can do? We can trigger our chron jobs. Even though we have not configured

[62:57] any kind of timer or chron process but since this is an executable we can test whether it is running fine or not. So

[63:05] for that we need to keep our background server running because this is where our background job consumers are running. So

[63:12] if this is not active we cannot test this out. And let me go ahead and from clerk I'll delete this one otherwise we'll get error that this email is not

[63:21] valid. So I'll delete this user. Then next tab we'll need to run our chron. Let me go into back end apps / back end.

[63:31] From here we can say go run cmd/ chron.

[63:36] And if you don't provide any kind of arguments here, we get a very informative help screen where we can see

[63:45] what are the commands available and what should we try etc etc because we had created all that in our registry. You

[63:52] can check here now what we want to do we want to trigger this one the weekly reports. So let me go run cmd chron. We

[64:01] are executing this executable and we want to run the weekly reports chron job and let's hit enter. We got an error

[64:09] that failed to collect complete to-dos for use this cannot find field attachments in return group. All right, I think I know what's the error. So if

[64:18] we go to to-do repository here I think in the populated to-do we expect a field called

[64:26] attachments which we are not providing here and that's the error. So if we go

[64:32] the top and we can copy this part can reuse it down here it here we can go

[64:39] ahead and paste this and we also need to join this field. So let me also add this one and add the join field here. Great.

[64:48] And we need to do the same thing for this. The join statement and also attachment is already here. Okay. Oh, I

[64:56] think I messed up. Attachment for this is not present. All right. Let me add this here. Okay. Let's restart our

[65:04] server and try it again. Actually, no user was found. Great. So let's stop our

[65:11] server and let's just go and clear out some of the data of our test user so

[65:18] that we don't get errors. Let me create let me delete this attachment and also this category and also let's just push

[65:25] this first. Nope. First I guess we need to delete the attachments. Then let's try to delete the category. Nope. We

[65:35] first need to delete the to-do with that. Inside to-do, we have three different ones. Let's sort them by

[65:43] created at where is that? And we want to delete the last one, right? The sample to-do. Let's delete this. And then let's

[65:51] come to categories and delete that also which was created by the test user.

[65:56] Okay. Now we'll restart our backend service and we'll try to run this chron job again. Okay. I think it was

[66:05] successful. We are getting some logs here. Let me check my email. And this is the email that we get. There is an issue

[66:13] here if you're able to identify it. But I'll show what the issue is now because

[66:20] of the way that we are exporting our email templates which is compile time.

[66:26] So we take this react email defined email templates and we convert them into HTML templates right because of that

[66:35] when we actually pass these values which are days until due etc etc when we actually trigger the job this logic does

[66:43] not really run because we have already compiled it into HTML before we even had access to this data and that is the

[66:52] reason whatever logic that we have written in these templates Whether it is overdue message or weekly report etc. None of these actually work.

[67:02] One way I can think of to make this work is we can move all this logic whatever we have here into our back end and we

[67:11] take all of this as parameters here as different different props and we don't

[67:18] give any dynamic values here. That is the only way I can think of to make this workflow work because this whole resend

[67:26] and react email integration. They work pretty nice when you are building a back end in NodeJS or next.js etc because

[67:34] they have a function using which you can generate the HTML template during runtime. You can actually pass a React component when you are sending the

[67:43] email. But since we are using the Go SDK, we don't have that kind of luxury.

[67:47] So the only way to make this work is move all these dynamic elements into the props and format it like this and pass

[67:57] all these values from our back end. And that is the reason this report that we see here. Even though these values are correct, this is not working properly.

[68:06] Ideally, it should show 50% and also some of the other elements are missing because we are depending a lot on the dynamic elements. So if you are

[68:14] following this video and you want to actually work on this project, you can go ahead and make the changes and raise a PR and I'll be happy to review it and

[68:23] merge it or you can just do it in your local and keep it to yourself. No need to raise a PR or anything and you can keep it as your own learning experience

[68:32] whatever suits you right. So with that we know that our chron executable is working fine but for testing our chron

[68:40] processes we actually have to go through our deployment process which we will do in the next video and I think we should

[68:48] end this video with this. In the next video there are two remaining tasks.

[68:53] one, we are going to add the integration test which we were supposed to do in this video, but since this has already

[69:00] been so long, I'll keep this for the next video. So, in the next video, we'll add all the integration tests and we'll

[69:08] deploy our project in Savala. And that's all for this
