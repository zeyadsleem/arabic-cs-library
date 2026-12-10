---
title: "Cron jobs in production"
lang: en
chapter: part4
slug: cron-jobs-in-production
order: 12
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=2363s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=2363s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[39:31] name will be weekly reports. We want to set the first ground job which is weekly reports and the start command will be

[39:39] when we were deploying our backend application. We built both of our executables. If you go here and go to

[39:46] nxpax.comtoml inside our back end we built both our API service the executable for that and

[39:53] also the executable for our chron service. And after it is built we'll have an executable called chron. And we

[40:01] can directly call that and pass whatever arguments that we want to pass. So the start command will be something like

[40:07] chron. And we want to trigger the weekly reports job weekly reports. And for the

[40:14] interval we want to send a job every week. For that we can provide this expression which shows us that the next chrona will run at August 17th, 2025.

[40:25] And the instance size we can keep as hobby. And let's click on create. And with that, our first chron job is

[40:34] created. So for this to work, let's go ahead and deploy the changes. And if we come to overview now, we can see that we

[40:42] have added this chron. And now if we go to processes and click on run now because we cannot really wait for it to

[40:50] get triggered automatically. We can test if this is working fine by triggering it manually. So let's click on run now. And we can see that this crown job trigger

[40:58] was successful. Let me check if I got the email or not. And here if I click on this, I got this weekly report email and

[41:06] it says one task is completed, one is active and zero overdue. Great. So our chron job is also working fine. And the
