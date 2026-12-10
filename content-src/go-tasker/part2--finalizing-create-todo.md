---
title: "Finalizing create todo"
lang: en
chapter: part2
slug: finalizing-create-todo
order: 4
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=966s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=966s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[16:08] line we do if error is not nil then we return an empty instance of todo.do which is basically nil and a wrap error

[16:17] and we are saying that fail to collect row from table todos for user ID this and title this and we wrap the original

[16:24] error. Finally, if there are no errors and we have our to-do item, then we just return the pointer to do item and for

[16:33] error, we return null. Since we have declared in the signature that we are returning the pointer, that's why we have to return the address of the newly

[16:40] created to-do strct. And that is our whole create doodoo repository method.

[16:46] Moving on to our next method which is going to be get to-do by id. And this is for when a user wants to fetch all the
