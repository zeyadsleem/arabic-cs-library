---
title: "Stats and category repository"
lang: en
chapter: part2
slug: stats-and-category-repository
order: 9
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=2622s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=2622s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[43:46] showing how many to-dos do we have total how many are in draft how many are in active how many are completed or how many are in archived and how many are

[43:54] overdue. So for this we'll need to add a strct which we have not added which we can in our to-do model. So let's just go

[44:03] inside the to-do model using this and below here we can add a strct. This is going to be very basic strct with all

[44:11] integer types which is total number of to-dos total that are in draft total active total completed archived and overdue. And these are the JSON tags that we need for sending to our client.

[44:21] Now going back to our repository method.

[44:24] If we take a look at the database query is the only important part because this part will keep repeating in every single repository method. So we don't need to

[44:32] explain this again and again. But the database query is also pretty straightforward. We are taking entries from the to-dos table where user ID is

[44:40] this. That is our base condition. And what are the things that we are selecting? First how many todos there are which is the count star is the total

[44:49] number of to-dos. Then we have different different count statements as you can see and inside count we are basically

[44:56] checking how many are in status draft, how many are in status active, completed, archived and how many are in

[45:03] overdue. Then finally we run this query by passing the named arguments and collect whatever information that we get

[45:10] into this to-do statruct that we just created inside to-do model. And with that we have all our repository methods that we need for our basic to-dos module that takes care of our to-do repository.

[45:22] We have an error here which is follow Google. Next we can go ahead and implement our category repository and
