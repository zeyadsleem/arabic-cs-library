---
title: "Sample data, parameterised queries, pagination and filtering"
lang: en
chapter: databases
slug: transactions-and-queries
order: 42
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6650s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6650s)
> — from 01:50:50 to 02:03:20 of the recording.

[110:54] another thing to notice here is whatever data whenever we run a particular query in any relational data the data that we
[111:03] get returned is in a random format they don't follow any particular format so because of that whenever we run a select query whenever we are returning a list of data points into our front end we have to sort it by default using some column and usually what we do we sort it by the created it column because we want to
[111:25] return the data in the reverse order of when they were created so that the user can see all the latest users so for that
[111:33] what you can write order by U do created at you want to take the created at field from the users table and we want to sort by that and we want to sort by descending because we want the latest entries and when you do that and run it we get all the users in the reverse
[111:51] order of how or when they were created okay and this is what the query for an
[111:59] API of get all users looks like so if we have an AP something like this
[112:06] slv1 SL users if we have an endpoint which is a get endpoint our backend can
[112:14] use a query like this a database query like this to return all the data to the user of course there will be other processing that will happen this the serialization Der serialization depending on what language that you are using if you're using something like JavaScript or typescript or nodejs then the serialization overhead is not that
[112:32] much but if you're using something like go then it has to deserialize into its own struct then that struct will be sent
[112:40] by serializing into a Json format before it gets sent over the Internet to our front end right this is what a typical get all users endpoint looks like now let's see another end point which is
[112:53] something like slv1 SL users SL a particular user ID okay so we'll write it as user ID we'll get it as a dynamic parameter in our API and we can pass that user ID to our database query as a parameterized query we'll see what parameterized query means but if you don't understand this part please was
[113:16] the previous video where we have done a deep dive on API designing and what are Dynamic parameters how we design these API end points etc etc so let's jump on what this query will look like catching the information the profile information and the user information of a particular user given a user ID from our Dynamic parameter before we get into that let
[113:41] understand what is a parameterized queries parameterized query is basically a safety mechanism provided by databases which basically means before running a query you can provide a particular slot can provide a
[114:00] particular slot and you tell the database that this is your query and at
[114:07] this position there is an empty slot but before I execute this query I will provide the information in this slot now the catch is whatever information I provide here it will be a string you can
[114:22] cannot pass it you cannot pass it to render it as a database action call
[114:30] right it will just be a string so if someone passes something very dangerous like so we have a query and inside the slot if you pass like let's say delete from users a query which deletes everything deletes all the users in the database that will not be considered as
[114:49] a SQL query because the way parameterized query works is whatever you pass in this slot they are considered as a string okay they are escaped in the technical term and it is
[115:01] a safety mechanism to avoid situations avoid vulnerabilities like SQL injection
[115:08] where if you are constructing your query instead of using parameters you are constructing by concatenating Different Different Strings you constructing your SQL query instead of using parameters
[115:21] then you can be a victim to SQL injection okay so this is a very important concept you can do your own research to understand how SQ injection Works etc etc but to simplify everything
[115:34] whenever you have a dynamic value in this case we want to fetch the information of a single user using the
[115:41] ID of that user so the ID of the user is the dynamic value here so what we want to do we want to keep a particular slot in our query and we tell the database that when we run this query we are going to provide the ID of the user but for now it is just an empty slot and when we
[116:00] provide the ID it will it should just be considered as an user's ID just a simple string nothing else no more power should
[116:07] be given to this particular string okay that's the use of parameterized query it
[116:14] makes your query more secure to execute and most of the times whatever database driver whatever library that you are using whether in nodejs or go rust python whatever it is your database
[116:27] driver your OM they have capabilities to handle all these slots with parameters and etc etc since we are not getting into code or any specific programming language here we'll be looking at how parameters work in the SQL editor itself
[116:45] fortunately the this table plus the software that we are using to write our queries and to see our results etc etc they are providing an interface to provide parameters to our query so we
[116:58] can see how it works but in real world when you're actually building backend you'll handle parameters using your library using your driver whatever driver that you are using okay with that
[117:11] let's write our query to get the information of a single user for that we don't really need to change much we
[117:18] still want all the information of the user from the users table we still want all the information of the user from the profiles table using this Json
[117:25] conversion the only thing that will change is we want to filter by users's ID when a single users information now
[117:32] for that we want to add a where clause and write where users ID u. ID is equals
[117:39] to a parameter so this is where we are assigning a slot an empty slot we are telling that this is the name of the
[117:46] variable is called user ID and this is the whole query and we are saying that this is the query and this is an empty slot and when we run this query we'll provide you the value of this slot so that you can do your comparison and show us the results so let's run this and we
[118:06] are shown this dialogue so that we can pass the actual value of the user ID but as I said in your actual backend environment you'll be handling this in code in your particular driver or Library so for this let's let wrap this we have to wrap it in single codes right all the strings in SQL have to be
[118:31] wrapped in single code to be interpreted as strings that's why we are wrapping it in string and we are pasting The UU ID of the user okay this is the U ID I have pasted it here and then let's run this and when we run this we get the
[118:48] information of a single user and you can check this is the user ID we still getting all the information from the users table and we're still getting all the information from the profile table but in this case we are only getting the
[119:01] information of a single user using our parameters with the same query so this
[119:08] if you remember was for the endpoint V1 SL users SL colon user ID so ideally
[119:20] while routing when the front makes the API call with the appropriate U ID value
[119:27] this will be routed to your particular Handler the Handler will pass it to your service the service will pass it to a repository and it will pass the user ID the actual U ID you'll take the U ID and you pass it in the appropriate parameter
[119:39] using the slot thing that I mentioned and after you get this result you'll get the result like this and this will get serialized and transferred over to the friend end in Json format going back to
[119:52] the get all users API the get all users query what if we want to provide some Dynamic filters or some Dynamic sorts usually in apis like these where we
[120:05] fetch an array of entities like get all users get all projects get all task in the same API we also have to support some kind of dynamic sorting or some kind of dynamic filtering or both at the
[120:18] same time now the problem is without you using these queries without constructing these queries in a proper orm or using a programming language constructing the SQL query ourselves showing that part of the mechanism in a SQL editor is a little
[120:38] difficult but we can imagine how the query might get constructed in an actual programming language when we are actually writing our backend code and we can focus on just the SQL query part
[120:52] without focusing too much on how we are going to construct the query so if you want to go back to the earlier query which was get all users so when we remove the Weare clause and when we run
[121:05] this we're getting all the list of all the users just as we had before now we want to add some Dynamic sorts and some Dynamic filters now let's see what all fields we have in the users table we have ID email full name password hash
[121:21] let's say we want to add a filter condition and we want to filter by the name and our condition will be we will
[121:29] pass a first letter of the name and we want to return all those users who have
[121:36] the first letter add that particular letter whatever the front end is passing that is going to be our filter condition
[121:44] and for sort we want to take the sort order from the user and we want to take this field by which the user wants to
[121:52] sort the result okay and as I said it's a little difficult showing how the quer is going to be constructed because what happens in an actual backend is let's say this is our query this is our query payload and it's say p generated query
[122:08] right so user can send these all query parameters they can send a page query parameter if they don't send it by default we are going to set pages one same way they are going to send a limit parameter if they don't send it we set
[122:25] it as something like 10 or 20 whatever makes sense in your use case then we come to the filtering part so as I said for the filter we want to filter by the
[122:38] first letter of the name so let's say we take a query parameter called letter and
[122:46] if they don't pass it then in this case we don't set any default if they don't pass it then we set it as null or in an
[122:55] actual backend system we don't include this in our query itself okay when they constructing our query dynamically we check that if the user has passed this query parameter or not if they have pass
[123:08] we include it in the we Clause if they have not then we don't include it at all okay that's how we do it in an actual backing system same way we check the
