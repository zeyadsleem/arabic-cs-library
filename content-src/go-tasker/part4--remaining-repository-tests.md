---
title: "Testing remaining repository methods"
lang: en
chapter: part4
slug: remaining-repository-tests
order: 6
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=1085s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=1085s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[18:05] And these are all the other test cases that we have. The second function that we want to test is get to-do by ID. We are setting up some things here. Then

[18:14] starts our test cases. First we are fetching whether we can get a to-do by ID successfully. We can first we are

[18:22] doing a basic test case whether this function is working as expected or not.

[18:27] And for that to work, first we need to create a to-do so that we can fetch it successfully. We have a utility function here which is create test to-do which

[18:36] creates a payload and some due date and it calls this function which is create to-do and that will in turn create a

[18:44] to-do which we can use for our get to-do testing. And going back once the to-do is created we are calling this get todo by ID. We're passing this test to id.

[18:53] And then we are checking the error should be nil. the result should not be nil and a couple of other checks. Same way we are trying to fetch a

[19:01] non-existent to-do and here an error should be there and the result should be nil. Similarly, we are trying to fetch a to-do with wrong user ID. Here also we

[19:09] are expecting an error and then finally we are trying with a cancel context.

[19:14] Same way other methods also we are proceeding the same way which you can explore on your own. I won't be going too much into detail for that. And the

[19:23] same way you can also go ahead and create two more test files for category and comment. But for now since I have added tests for all the methods in the

[19:31] to-do repository. Let me run the test command once again and make sure all the tests are passing or not. And after a while we can see that all the tests are

[19:39] pretty much passing. Is the last one is for delete to-do and this is for update to-do and these are for get to-dos. All

[19:48] our tests are passing. So with that we can move on to deployment. Let me first add this to git and push this so that we
