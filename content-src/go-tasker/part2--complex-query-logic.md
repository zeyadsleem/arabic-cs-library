---
title: "Complex query logic"
lang: en
chapter: part2
slug: complex-query-logic
order: 6
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=1202s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=1202s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[20:08] just bear with me. I'll explain every single line and this is the final database query that we are going to need. So let's go through this query and

[20:16] understand what's exactly we are doing here. So we can start from here. So which is a more intuitive starting point as compared to the select statement.

[20:27] Right? The first thing we're doing from to-dos table. So we are executing a select statement and the table that you

[20:36] want to extract rows from is from to-dos. So that's where we start. From the table to-dos, we are giving it an

[20:43] alias so that when we are doing join operations, we don't have to repeatedly write to-dos again and again. We can just write t. And we are joining the

[20:52] table to-dos and we are performing a left join with the table to-do categories. And the condition is inside

[20:59] the table to-do categories the id of that should match with the category ID of our to-dos table. So basically we are

[21:08] performing a left join with our categories table so that for a particular to-do we can fetch what is the corresponding category information

[21:17] for that to-do and the condition is obviously inside our to-dos table we have a field called category ID and we are using that ID as a condition for our

[21:26] join so that we can fetch that information from the categories table right and again uh we are also adding a condition that the user ID should also

[21:34] match so that one user cannot fetch the information of another user. Similarly, after this join, we are whatever result that we get from this particular join.

[21:45] Again, we are performing another left join with the to-dos table. Now, this is a self join because for a single to-do,

[21:52] if it is a parent to-do, then we want to fetch all the child to-dos of that to-do. And for that, we have to perform a self join. And again, we have the same

[22:01] condition inside our uh to-dos table. We have a field called parent to-do id and using that we can fetch all the child todos from the same table. Again the

[22:10] same user ID check that we have for safety reasons. Third we are again joining with the comments table so that

[22:18] for a single to-do we can fetch all the comments related to that. All of them pretty much follow the same pattern. So nothing to explain here. And at last we

[22:27] have this uh to-do attachments join also. But we'll come back to this after we have our to-do attachments table. For

[22:34] now we have not created it. We are just finishing our basic modules. So we can just go ahead and remove this. Right?

[22:40] That is our prompt statement. And then comes our where part in our SQL query where we are saying that the t dot id

[22:48] basically the to-do that we are interested in the to-do that we want to fetch the information for is placed in this id named parameter that we are

[22:57] going to pass when we finally execute this database query and also again another safety check for our user and

[23:05] finally we are grouping by t dot id and c do ID basically uh todos do id and categories do id. If you don't do this,

[23:14] we'll get an error that in the select statement you are performing some agreed operations. So group by statement has to contain these two fields. Now that we

[23:22] have the bottom part clear, let's go to our select statement so that we understand what is the type of data that we are fetching from all these tables

[23:30] after performing all the joins. Now the first thing is t dot star. So from our to-dos table we want to fetch all the

[23:37] fields, right? That is the first requirement and that is the base requirement. We want all the fields of this particular to-dos tables row. Then comes our category information. Right?

[23:48] This part here what we are doing since category ID is a optional field inside our to-dos table. That's why we are

[23:56] performing a case statement here. And what we are doing inside if C do ID is

[24:02] not null. So here C basically means the alias for to-do categories. Since we are performing a join here, L a left join.

[24:11] If there are no categories for this particular to-do ID using the to-do category ID field from our to-dos table,

[24:18] then C do ID will be null, right? And since C do ID is null, we'll land in the else case and we'll be returning the

[24:26] value null. If C do ID is not null, that's what we are handling here. If C do ID is not null, then take whatever row that we are getting for categories.

[24:36] That's the value of C. Pass it in the camel function. If you remember in the first migration statement, if you go inside migrations, we created this

[24:44] function called camel. And that's what we are using here. Whatever row we get for category, pass that row into this

[24:52] camel function. So that all the fields are in camel case. Then convert that into a JSON. That's what this doing here

[24:59] to JSON binary. And finally whatever we get we name that whole thing as category. Now category can either be a

[25:08] null or a row from the to-do categories table. That's the use of this part. Now moving on we need the children field. So

[25:18] for children field we are performing this logic. Now starting here we have a cos. Now in posgress quas basically is a

[25:27] function using which you can provide some default value. So if this part is null then an empty array will be

[25:34] returned for the children field. So that is the first thing and then we land here. This is the actual logic. If this

[25:43] is null then we'll return an empty array. Here what we are doing we doing a JSON aggregation a JSON binary

[25:49] aggregation but a JSON aggregation. And what are we aggregating here? We performed a self join using left join with the to-dos table for collecting all

[25:58] the entries for the children to-dos of a particular to-do using the field parent to-do ID. And here after we have all the

[26:07] rows what we're doing we are passing each row to this camel function so that the fields are formatted as camel case so that we can easily send to our

[26:16] client. Then we are converting that into JSON. Finally here we have an array at

[26:22] this point. Now we are ordering all the entries of that array using these two rules. The first rule is sort order

[26:31] should be in ascending. We have a field called sort order and it has values like 0 1 2 3 etc. That should be in

[26:38] ascending. And the second parameter is the created at field that should be also in ascending. Right? That's how we are ordering all the entries in our array.

[26:48] Finally, we also have a filter clause here. Before constructing this array which is a array of child to-dos we are

[26:56] filtering if the child ID is not null then only we'll proceed with this part.

[27:02] So if for this particular left join there are no values then we'll land here and we'll be filtering out all the null

[27:10] values from this. And finally we are using JSON B aggregate. So we can collect multiple JSON entries using this

[27:17] function. And then in the children field, we'll have an array of to-dos.

[27:23] Either that or an empty array because we are using the coless function. That takes care of our children field.

[27:29] Similarly, for the comments field, we are pretty much doing the same logic after performing a left join with the comments table. We'll have all the

[27:38] comments rows that are associated with a particular to-do and we are converting that into an array of comments. And we'll do the same thing for attachments.

[27:48] But now that we don't have attachments, let's get rid of this. And that is our whole query. After we have our whole query, the rest of the things are pretty

[27:56] straightforward. Don't have to repeat the same thing since this will be the common part which we'll be doing in pretty much all the repository methods.

[28:05] First, we'll call this query method.

[28:07] Either it can be query or query row or exec. The difference is when we are using query we'll be getting a list of

[28:15] rows that later on we can collect into a particular strct or an array of strcts.

[28:20] If we are using either exec or query row then we won't get rows in return. That is the difference between query exec and

[28:27] query row. Again same we call this query function. We pass the named parameters which is the ID of the to-do that we are

[28:35] getting from our payload from our client. then the user ID that we are extracting from our context. Then after calling this query function, if there

[28:44] are any errors, we return a wrapped error. If there are no errors, then we use this PGX collect one row to convert

[28:51] whatever row that we got as a result and we d serialize into a populated to-do strct and finally we return that strct

[28:59] back to our client. After this, we need to create a utility function which is going to be used by our service layer to check whether a particular to-do exists

[29:09] in our database or not. We'll see how it gets used later on. But for now, let's just go ahead and declare this so that later on we can use it in a service

[29:17] later. And this is a pretty simple query. So there is nothing to explain here. We have this function. It takes a context user ID and the ID of the to-do

[29:26] and returns a particular instance of the to-do. And this is a statement. Very simple statement. Select star from todos where id is this and user ID is this.

[29:33] Pass the value of these two parameters using pgx.named arguments. Then if there are any errors we return from here otherwise we collect a return row into

[29:42] this to-do strct and we return that strct. Right? Pretty straightforward.
