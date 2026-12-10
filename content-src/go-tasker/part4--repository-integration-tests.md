---
title: "Todo repository integration tests"
lang: en
chapter: part4
slug: repository-integration-tests
order: 5
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=626s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=626s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[10:26] that, let's go to our back end internal repository. Here inside repository folder, we'll create a new file called

[10:34] todo test.co. Okay. And this is where we'll write all our tests for our to-do repository. package will be repository test and this is the first test suite.

[10:44] Let's see what we are doing here. We have a function here called test to-do repository create to-do which means the first

[10:53] endpoint the first method that we want to test is the create to-do method and inside that we'll have multiple test

[11:00] cases for testing different different scenarios and edge cases. So for starting out we are calling this function called setup test and if you

[11:08] click on this we'll be here in the boiler plate series we had added this testing boiler plate which we can use

[11:16] throughout integration test to abstract out some common functionalities inside setup test we have a couple of logic

[11:24] pieces here by default it gets this testing t which we are passing here then it returns a test database instance a

[11:33] server instance and a function. First we are calling this T.Helper. Then we are creating a new logger using zero log.

[11:40] Next up we are creating a new test database. And if you go inside this we are using this package called test containers. Test containers they provide

[11:48] very good primitives for using different different databases for creating test containers for your integration tests.

[11:56] So inside setup DB, if you check, you're basically creating a new database user,

[12:02] a test password, and a new config for our database container. It's going to be Postgress version 15 and all the

[12:11] environment variables that should go with it. After that, it also has a cleaner functionality here. So that's what this function does. Basically, it

[12:18] prepares our test database. Now, coming back, we are also creating a test server. If you go inside this function,

[12:25] this basically takes our logger and database instance and creates a new server instance and returns that. Okay,

[12:33] going back. This is a couple of cleanup steps that we are doing to clear all our containers and close all our server

[12:40] instances etc etc. Now finally we are returning our database, our server and our cleanup function. Now that's the use

[12:47] of the first line. Then in defer we are calling cleanup so that when this function returns we are by default calling this cleanup function. Then we

[12:56] are creating a new context and we are creating a new instance of our to-do repository. Since that is the repository that we want to test in this function.

[13:04] Now after we have all the setup done finally we start writing our test case.

[13:08] Now this is pretty basic but there are some of the syntax uses that you have to understand. If you have used testify

[13:17] before then these tests are pretty basic otherwise you can read up on this testify package how to write assert statements etc etc. So we are basically

[13:26] testing different different edge cases and different different scenarios. I'll explain one or two test cases then for the other ones you can take a look and

[13:34] understand how they are working. First we are creating a new user ID using this UUID package and we are creating a new due date. Then we are creating a new payload for our to-do repository input.

[13:48] Inside the payload, we are passing some test title, some description, and some priority. And we are passing the due date. And finally, after we have our

[13:55] payload ready, we're calling this create to-do function of our to-do repository, we are passing the context that we created here. Then we are also passing

[14:03] the user ID. Then also the payload that we created here. And then we retrieve the result. Here we are asserting two things. First, there should be no error,

[14:12] which means that this error should be nil and this result should not be nil since that is our expectation from this create to-do function. We are creating a

[14:21] to-do and we're expecting the created to-do strct in return which means the error should be nil and the result should be the expected strruct is the

[14:28] to-do.do our to-do strct. Then we are also testing a couple of other things which is the ID of the newly created

[14:36] to-do should not be nil. Then the user ID should be same as the user ID that we passed and the title should be same as

[14:44] the one we passed. Same for description, priority, due date and our status. Also testing that the completed at field

[14:52] should be nil since when the task is newly created by default the completed at field is nil. After that only we can update the status to completed at. And

[15:00] finally we have this function which is assert timestamps valid. And if we check here which is basically testing if this

[15:08] created at and updated at time stamps are valid or not. Right. And that is our first test case which is creating a

[15:16] to-do successfully. If we can create a to-do successfully using our create to-do method of our repository.

[15:22] Similarly, we testing the same method which is create to-do but a different angle of that, a different scenario of that which is whether we can create a

[15:30] to-do with minimum required fields. And what are the minimum required fields is just title. So inside the create to-do function, we are passing our context,

[15:39] our user ID and our payload which only contains our title. After that we are checking the error should be nil and the result should not be nil. Then we are

[15:47] checking the title should match the title that we passed. The description should be nil and the priority by

[15:54] default should be medium and the due date should also be nil. Okay, that's the second test case. The third one whether we can successfully create the

[16:02] to-do with metadata or not. Here we're creating some metadata then creating our payload with some title and the created

[16:10] metadata and then we are checking whether is the error is null or not the result is present or not and the stuff

[16:17] about metadata. Then finally we have a test case here which checks if the context that you pass to our create

[16:24] to-do function. If we cancel that context whether it is stopping the operation or not. So for that what we're doing we are creating a new context with

[16:33] cancel and we are immediately calling the cancel function which means this context is already cancelled. Then we are creating a new user ID creating a

[16:40] payload with just title and calling our create to-do function of our repository.

[16:44] Then we're checking the error should not be nil and the result should be nil because we have passed a cancel context

[16:53] and this method should not run successfully. And with that we have successfully tested our create to-do method with different different test

[17:02] cases. And if you want to run this first thing we have to do is we have to go inside our back end and let's clear

[17:10] this. And you also have to make sure that your docker instance is running. I am using optack for my docker desktop

[17:19] management but you can also use docker desktop. Important part is your docker engine should be running. Since this is

[17:26] active let's go ahead and try to run our tests. For that we can type go test-en b

[17:34] and which means it will go into every single folder inside our back end and if it encounters any tests there then it will try to run it. So let's hit enter.

[17:45] Let's wait and test results are here and here you can see that all the four test cases that we defined are passing

[17:53] successfully which means our create to-do function is working as expected.

[17:58] This is how we write tests. So now I'll go ahead and paste all the other test cases for all the other methods here.
