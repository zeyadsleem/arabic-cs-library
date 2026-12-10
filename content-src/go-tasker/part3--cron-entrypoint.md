---
title: "Cron entrypoint and registry"
lang: en
chapter: part3
slug: cron-entrypoint
order: 9
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3360s"
---

> **Chapter source**
>
> Video: [Part-3: Task Management App in Go (File Uploads, E-mails and Cron Jobs)](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=3360s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[56:03] cutff date depending on our config which in this case is going to be 30 days.

[56:08] Then we log the information, get all the to-dos of the last 30 days which are of completed status. Then again we create a map. We keep track of all the to-dos.

[56:18] Then we finally execute this repository method which is going to take all the to-dos for all the users which are in completed status for the last 30 days

[56:27] and it's going to change the status to archived. And with that we have covered all the chron jobs. And the last file

[56:34] that we need is to some way of orchestrating all this different different modules of chron. For that we'll create a file called registry dot go. The package is going to be chron.

[56:45] And in this file we are going to keep all our initialization logic for our chron job. So it has a strct which is

[56:52] called job registry which is a strct and inside this we have a field called jobs

[56:59] and that is a map where the key is the string type and the value is a job type.

[57:04] So inside our new job registry initializing function. The first thing that we do is we create a new job

[57:11] registry. We provide it an empty map and then we register each of the jobs that we created inside this all four of them.

[57:18] And for each of them we call this register method which does nothing but takes this job and adds this inside our

[57:26] jobs map. And we do the same thing for all four of them. After that we have a couple of functions here the help get

[57:34] and list. And we are going to use this when we are defining our commands for our chron executable which we are going

[57:43] to do next. Inside the cmd directory we'll create a new folder which we are going to call as chron and inside that we'll create another file called main.

[57:56] Now in our codebase currently we have two separate main.go files and the reason for that is the first one the

[58:03] tasker main.go Go. This is our whole backend executable, our backend application. But this new thing, this

[58:11] new chron module that we created, this is a completely different executable itself, which is going to get triggered

[58:19] by our chron process which is going to run in our infra level, not in our codebase level. But for that to work, we

[58:26] have to expose an executable, expose a path, expose a command using which the chron process can trigger the job. And

[58:35] that's exactly what we are doing inside this main.go file. And this is going to be the content of this main.go. We have

[58:42] a import error here. For that, let's run go tidy first. Japa server mod tidy. And the error is gone. Here we are using

[58:51] this package called Cobra. Cobra is a Go package using which you can build interactive command line applications.

[59:00] It has a lot of utility functions, a lot of workflows which makes building CLI very easy. For us, it is a very simple use case, but using Cobra, you can build

[59:08] a lot more complicated use cases. For now, let's replace all the instance of Alfred with Tasker. The first thing what we're doing, we're creating a new

[59:17] command type is the root command. And this is going to be our job runner. And the command is chron. And inside this

[59:26] root command, we are creating a list command. And the list command internal is going to call this help method which

[59:34] is going to print this available chron jobs. And it is going to loop through all the jobs and it is going to print all the description of each of the jobs.

[59:45] That's what we are doing here. And then we are adding this list command inside our root command. Then we are creating a new job registry which we created here.

[59:55] The registry is the file which is going to orchestrate which is going to configure all our chron jobs into a single executable. And that's exactly

[60:03] what we are doing here. And we are looping through all the chron jobs that we have defined in our registry using a list function. So list basically goes

[60:12] through all the jobs and it returns the names of all of them. For each job we are retrieving job using the get method

[60:21] which we defined here which basically takes out the job from the map and returns it. And then we create a new

[60:27] command for that job type using its name and we add that inside our root command so that we can run commands like chron

[60:36] space due date reminder chron space weekly reports etc etc. And finally we are executing the command. And we have a utility function called run job here

[60:44] which is going to create a new instance of the job runner. And it's finally going to call this method which is the run method which is the final method

[60:52] which is actually going to run the job that we have defined in our chron jobs.

[60:56] And with that we are done with our whole chron module. But if you want to test this out we cannot do that now because
