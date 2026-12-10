---
title: "SQL query implementation"
lang: en
chapter: part2
slug: sql-query
order: 3
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=386s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=386s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[06:33] like. Uh this is a very simple SQL statement. If you're not familiar with SQL then you should go ahead and brush up on your knowledge a little bit. We're not doing too much of advanced stuff.

[06:43] But these are the basic SQL statements which you should be familiar with if you are going to work with back ends. Now there's a basic insert statement. We are

[06:51] saying insert into this to-dos table and we are trying to insert these PH user ID, title, description, priority, due

[06:59] date, parent ID, category ID and metadata. Basically all the data that we are expecting from our DT we're inserting into a new row in our to-dos

[07:07] table and then in our values we are adding all these named parameters. Now posgress uh if you are working with any

[07:16] of the posgress driver then most of the drivers provide this feature called positional parameters and it is

[07:22] advisable that whenever you are constructing a dynamic query the way that we are constructing here right this

[07:30] is a dynamic query because we don't know the value of the user ID at this point we are just including a placeholder here

[07:37] and we'll take the value of the user ID from here And we'll insert that into this statement where before executing.

[07:46] And if you wanted what we could have done, we could have also made this as a string template. And we could have

[07:55] string concatenated all these values which is a very big security threat. If you are familiar with this thread called

[08:02] SQL injection, then string concatenation while or before executing your database queries is one of the biggest reasons

[08:11] for SQL injection attacks. So never do that. Always try to use positional parameters. Now the driver that we are

[08:19] using which is it offers both kinds of parameters. One is positional parameters and the second one is uh named parameters. with positional parameters.

[08:28] What you have to do? You have to write these like this. Dollar one, then dollar two, then dollar three. And then you

[08:36] have to pass all the values of the parameters in that order, which in my opinion is a little verbose and a little

[08:44] errorprone if you got the sequence wrong. I like the name parameters more because it is pretty clear what are the

[08:51] parameters that we are expecting and the order does not really matter and the way we pass the values that is also more

[08:58] intuitive than passing in a particular order right and this is our final SQL statement. Now that we have our

[09:06] statement, we have to do a little check which is if the user has not passed the priority because if you check our data

[09:14] type the DTO the priority is an optional field. So if the user has not passed the value of the priority we want to set a

[09:22] default value for that. We could have set it in our DTO also but we can set it here also. For that what we are doing we are creating a new variable with the

[09:30] value of priority medium. this particular string medium. But since we are following this enum pattern, it's a

[09:38] good practice to use those enums instead of the hard-coded strings. So that in the future if you want to change the

[09:46] value of a particular string then you can change in one place and it will be reflected everywhere. We create a new variable with the value priority medium.

[09:54] If the user has passed a value of priority then we assign that to priority otherwise our default value is the

[10:02] priority medium. Now here you can see that since we have used pointer types for optional fields in our DTO here we

[10:11] can check safely that whether the user has passed a particular value for this field or not. We don't have to worry

[10:19] about the zero values of the fields of the strct. Now that we have all the values for all our parameters, we can

[10:28] finally execute this query. And this is how we execute using pgx. We call this function called query. Now where does it

[10:36] come from? Inside our repository instance, we have embedded our server.

[10:40] If you check here, we have embedded our server. And server in turn contains a lot of other services. And one of those

[10:48] is the DB service. And that's what we are doing here. We are trying to access the server instance from our repository instance, our to-do repository instance.

[10:58] From there we are taking out the DB instance. Inside DB we also have a pool instance which is the connection pool

[11:05] that we are using. And finally we are calling this particular function called query. And this takes a couple of

[11:12] arguments. The first one is of course the context that we got from our parent.

[11:18] Second, the statement uh that statement that we built here, the insert statement and finally all the arguments that we

[11:25] want to pass into our query which basically means that the value of all these parameters we are saying that these are the placeholders that we are

[11:34] declaring. But when we execute our database query, we are saying to our driver that we will provide the values

[11:41] of all these parameters. And that's exactly what we are doing here. And one thing to keep in mind is this structure and this structure has to match. You

[11:49] cannot do snake case here and do camel case here because this is a named parameter. So the name has to match.

[11:57] Same way for title, description, priority, all of the parameters that we had declared above, we have passed the value for those. Most of them are coming

[12:05] from our payload. The payload that the user has passed. But priority we built here to handle a default case and user ID is coming from our service layer.

[12:16] Right? This is all the data that we need to create our to-do and we are executing at this line. After execution we get

[12:24] potentially two values. One is the result of this query. All the rows that were returned after the query was

[12:32] executed. Since we are doing return star, this means that after a new row is added into our table, return us the new

[12:41] row so that we can send the values of that new row to our client. So this new row entry will be stored inside rows and

[12:50] the error if there was any kind of error while we are executing this insert statement then this rows will ignore and

[12:59] we'll check what is the error and we'll handle accordingly and we'll return from that point. So that's exactly what we are going to do in the next line. In the

[13:08] next line we are checking that if the error is not nil if there is some issue while we are executing this particular

[13:15] database query then we want to return from this point and what we are returning for the to-do instance we are returning nil because of course the

[13:23] database query was errored out so we don't have an entry for the newly created row and in the error you are

[13:30] wrapping the original error that we got from here using fmt error f and using

[13:37] the percentage w value. We can embed an original error inside the wrapped error and we are providing a uh user friendly

[13:46] message that fail to execute create to-do query for user ID this and title this and passing the value of user ID and title and finally the original error

[13:54] right this is the pattern that we use for wrapping an original error and returning a wrapped error to our caller basically the parent who called this

[14:02] repository method if the error is nil which means that our database query was successful then We go ahead and des

[14:10] serialize the newly created row into a gostruct so that we can return that to our client. And at this point if you are

[14:18] already familiar with how to perform database queries etc in go if you have already worked with the back end in go there is an existing pattern which is

[14:27] basically you do something like defer rows dot close and after that you go through rows next and you loop through

[14:36] all the rows and you derize whatever value you're getting into your own strct by initializing the strct yourself.

[14:43] There's a lot of verbose code with that workflow but we are using PGX and PGX provides some nice primitives nice

[14:51] workflows so that we can get rid of most of the boiler plate code that comes with database queries while working with go.

[14:58] We can perform all those workflows with one line which is this. And this is the important function here which is collect

[15:04] one row and this is provided to us by PGX. And what this function does it automatically closes our rows. So we

[15:13] don't have to manually do defer rows.close. And then it takes our strct whatever strct where we want to des

[15:21] serialize our newly created row into and it passes that into this generic type which is row to struck by name and it also takes our rows the return results.

[15:31] And finally it returns us a newly created strct with the d serialized value of all the rows that were

[15:39] returned. And but in this case since we are only expecting one row that's why we have used the function collect one row.

[15:45] There is also a function called collect rows that we'll use when we are dealing with array values when we are expecting

[15:52] multiple rows. Right? Finally if you hover over this we have a to-do strct which is something that we want to

[16:00] return to our client. But again at this point also we can get an error. So we have to handle that also. In the next
