---
title: "Paginated list"
lang: en
chapter: part2
slug: paginated-list
order: 7
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=1786s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=1786s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[29:46] Moving on the next method that we need is getting a list of all to-dos which we have already declared that DDTO for here

[29:54] which is basically this. And this is going to be a pagenated response. So that's how we have to structure our

[30:01] database query. On top of that, we also have to take into account all these different different filters and sort parameters that we're getting in our

[30:09] query parameters. So for this, we'll be dynamically constructing our final database query. Once we have our base query, the base query is going to look

[30:18] pretty much the same as the get to-do by ID query is getting the information of a single to-do. And here we are just doing

[30:26] the same thing but we are collecting multiple to-dos right. So the query is going to look pretty much the same but

[30:34] we have a lot of dynamic parameters to take into account. Now this is the signature of our get all to-dos

[30:41] function. The name of the function is get todos. It is taking the context the user ID and the DTO object which contains all the pination parameters

[30:50] filter sort and everything. And in return we are returning a pagenated response which we have defined here in

[30:58] the base model which is a generic type which takes the type of the data and it returns page limit total and total

[31:06] pages. Some of the parameters that uh we typically use while we are performing pagation. In the second value a potential error and as I said the query is going to look pretty much the same.

[31:17] Here we again have prompt statement starting with the to-dos table. Then we're joining with categories. Then a self join with the to-dos table itself.

[31:26] Then the comments table. And finally in the select statement we are doing the same thing. First collecting all the fields for the to-dos row. Then the

[31:35] category information, the children information and the comments information. The query is pretty much exactly the same. But the important part

[31:43] is taking into account all the different parameters that might be coming from our front end. Since all the parameters are

[31:49] optional, for each parameter, we have to check the existence of it and then add that into our main database query. So

[31:58] for starting out, we have some base values which are these user ID which we are going to pass in the PGX named arguments in our final database query.

[32:08] and the first condition. Now we are dynamically creating a slice of conditions which will in the end convert

[32:17] into a single string and add to our database query. But for starting out this is the first condition. The ID of

[32:24] the user should be the same as the current user that has made this particular request. And these two are the base conditions. Now we can go

[32:33] through each value that might be coming from our client for our get to-dos dt.

[32:39] The first thing is status and here we check if the value of the status is not nil. Since status is a pointer type in

[32:47] our get to-dos query dto we can check the existence of it by performing a nil check. We are saying that if query dot

[32:55] status is not nil that means the user has passed some value inside the status filter for our get all to-dos endpoint.

[33:04] Then we come inside what we do we add this condition into our slice of conditions which is t dot status should

[33:13] be the same of the name parameter status and in the arguments map we also add the value of that status which is coming

[33:20] directly from our client. And we can do the same thing for for priority and for category ID. The same pattern keeps

[33:27] repeating. Then we can also go ahead and add the remaining filters. If the user has passed a parent to-do ID, then we

[33:34] have to add that into our database query. Otherwise, we don't have to think about this parent children relationship.

[33:41] We can just say that the parent to-do is null. Same for due from and due to. If the user wants to get a list of to-dos

[33:49] from this particular date to this particular date, then they can pass these two query parameters which is due from and due to. And this is how we add

[33:58] the filter in posgress which is just a very straightforward greater than equals to or smaller than equals to. Next up uh

[34:06] we can add three more filters which is overdue. If the user has passed the value of overdue which means that uh

[34:14] give me all the to-dos which are past their uh due dates and the condition for that is all the to-dos which are created

[34:23] before this particular time stamp and the status is not completed which means they are not done yet. They are pending

[34:30] and same for the completed check. If we want the to-dos which are not completed then we add this particular filter. If we want the to-dos which are completed,

[34:39] then we add this statement. Then if the user has passed a value in the search

[34:46] query parameter, then we want to only return those to-dos which have a some

[34:53] kind of match with the search value that the client has passed. And for that we write the query like this. I like

[35:01] basically means that case insensitive like. So it does not matter whether the client has typed uppercase lower case.

[35:08] We are just taking the letters into account. We are not taking the case of those letters. Then we are searching by the title of the to-do and the

[35:16] description of the to-do by whatever the client has typed in the search value.

[35:20] And with that all our optional query parameter handling is finished. We can finally go ahead and construct this

[35:28] final database query which is simply going to be a string join. Then we check that if the length of the condition

[35:35] slice is greater than zero then we construct our final database statement which is take whatever our base database

[35:42] statement is which is this that we have written in the first line of the function. We take that and we concatenate using a wear clause by

[35:51] joining all the conditions with and. And since this is a pageated response, we also need to collect information about

[35:59] how many total to-dos are there and the information of the current page and what is the number that we are going to return for this particular page etc etc.

[36:09] So we have to add those statements also.

[36:12] The first thing we want to collect the number of to-dos that match all these particular conditions so that we can return the total number of to-dos in the

[36:20] page response. For that we need to add these statements. We are writing a simple count statement which is select count star from to-dos t and we are

[36:29] adding all those conditions that we constructed above by checking all the parameters conditionally and if there are any errors we return from here

[36:37] otherwise we proceed. From this point we also add a group by statement. As I said uh in Postgress if you are performing

[36:46] some kind of aggregations you need to add a group by statement with the primary keys of those tables that you

[36:53] are aggregating by. Otherwise you'll get an error from your database. That's why we are adding this. Then we are handling

[37:00] the sort is basically if the client has passed any requirements for sorting then we come inside this. Otherwise by

[37:07] default we order by the created at and in descending order. So basically the recently created to-dos will be returned

[37:14] first by default. Otherwise if the user has passed any requirement for sorting then we construct the sort requirements

[37:22] accordingly. And finally we create our pagation parameters by passing limit and offset to our database query. Limit is

[37:29] going to be the same which is coming from our client. basically how many entries the client needs in a particular

[37:37] page and the offset we can calculate from this formula and we pass this as a parameter a named parameter in our

[37:44] database query and finally after we have all this we can execute our database query if there are any errors we return

[37:52] from here otherwise we call the pgx collect rows as I said if we only need one row we can call the function pgx

[38:00] collect one row if there are multiple rows we can use pgx collect rows and you pass the strruct type where you want to

[38:07] des serialize all the rows into and this will be a slice of strcts by default returned to us by pgx and here we add a

[38:17] check which is if there are no to-dos with all these conditions will throw us an error which is error no rows and if

[38:25] we let it pass it'll get caught by our global error handler and it will be flagged as a 500 which internal server

[38:34] error. Even though that is not the case here, it is not really an error. If the user does not have any data and that's

[38:41] the reason if we get PGX no rows error then we catch the error at this point and we return an empty page response.

[38:50] Basically in the data field we'll return an empty array and all these fields will be zero or whatever value that the user

[38:58] has passed in the query. If it is not of the type no rows then we go ahead and return from this point and return the

[39:05] wrap error. And finally if everything goes right we return an instance of the pagenated response strct. The data type

[39:13] is going to be populated to-do. It is a generic and it is taking a type parameter with this pattern. And finally

[39:20] in the data we pass all the to-dos that we collected. Page and limit is going to be the same as what came from the

[39:27] client. The total that we fetched here at this step using query row and scan and the total pages is going to be this

[39:35] formula. And now that the same patterns are repeating again and again, we can pick up our pace and go ahead and

[39:43] implement all the repository methods quickly without going through every single line for every single method. So
