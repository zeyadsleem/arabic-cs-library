---
title: "Transactions, joins, pagination and filtering"
lang: en
chapter: databases
slug: transactions-and-queries
order: 40
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6000s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6000s)
> — from 01:40:00 to 02:03:20 of the recording.

[100:01] exists you cannot run the same statements again that's the reason the migration tool maintains a table call schema migration and in that it has a
[100:13] single field called version and it keeps tag of what is the current version of the migration that we have now that we have our tables ready we want to insert some data into it now in production environments when you actually deploy this back end you will have normal user flows right people will come to your
[100:31] platform they'll use the front end to sign up with forms and they'll create projects with different different forms you have this pre defined flows when the data will come into your database but
[100:44] when you're creating your backend when you're modeling your data for a backend engineer when you want to test all those
[100:51] changes then you want to see how the user interactions will look like basically for testing purposes in
[100:58] development environments you want to put some test data into your database so that you have something to test with before you deploy whatever changes that you made in the database for that purpose we have a concept called as seeding and seeding basically means you
[101:16] write some script usually you create another migration or you can put it in the same migration also but the best practices say you create different migration file for seeding data seing
[101:29] test data test data into your database and it's called sitting basically seting means putting some test data into your database for testing purposes in development environments so let's create
[101:41] another migration file with the command dbate new seat data SE data and when you
[101:49] press enter it creates another file called the time stamp stamp and the seat data because this time stamp is greater than the previous one these will be sequentially arranged and now this is end empty what I'll do is I'll again
[102:03] paste some SQL statements to save some time then we can go through what's happening there how we are inserting the data for seeding purposes these are all the SQL queries using which we are putting some test data into our database into our tables so there is nothing special here basic SQL queries if you
[102:22] have already explored the basics of SQL the basics of postgress they'll you understand it if you not then please do it it'll make understanding this video much easier so what we doing we are using a CT also called as common table
[102:35] expression to make it more readable so we are creating an intermediate table called inserted users and in that we are
[102:43] inserting some test data into the users table taking some sample emails some names some password hashes and we're
[102:51] inserting it and we returning two fields for this SQL query execution the IDS and the emails of the inserted users and we are taking that and this is an intermediate tib called inserted
[103:05] profiles what we are doing here is we're taking the inserted users table and using this from inserted users we are doing select select the ID of the user
[103:18] and we putting the image since the Avatar URL you have mentioned here we are putting some static image URL and
[103:26] for the bio we are doing a case wi so if email is something like this then put this bio if email is something like this then put this bio for this put this bio otherwise put some logic to put
[103:39] different different bios for different different users then for the phone field we are just inserting some random phone
[103:47] number then moving on same way we are inserting some project and etc etc using SQL queries just normal CD so let's go ahead and apply
[104:01] these migrations on our database so that we have some data to test with for applying the migrations we can do dmate
[104:08] up and we do it it applies seeds all the data into our database and we can go to
[104:15] our tool and we can open any table so as you can see projects has some entries
[104:22] you can click on a row projects project members users all the tables have some some
[104:29] entries and you can check the entries of the table for users we have this ID this email this full name password hash for the second user we have these entries when you go to user profiles we have
[104:42] this user ID after URL bio for the second user this is the BIOS third user this is the bio etc etc like same way we also have projects right so our CD is successful and we have some data so that we can start testing now now let's say
[105:01] we have created the tables we have done some seeding and now we want to build
[105:08] some apis for the first API that you want to build is you want to fetch the list of all users and you want to send
[105:15] it to the front end for that we can write a simple query and do select from users and we can execute this and we'll get all the entries right the all the users that exist in the users table now what you want to do is for each user we
[105:32] also want to send the profile information which is on a different table right we have the user profiles
[105:39] table so for each user we want to fetch the profile information from the user profiles table and you want to embed
[105:46] that into the user row and you want to send it to the front end in a single API call we use we don't want the user to make a different call for fetching the profile information that's why we are embedding the profile information before we send it so let's write the query for that usually when we write SQL queries
[106:06] always start from from section right instead of the select section so that you know exactly where you are drawing your data from so we write from users you and this is called an Alas and
[106:21] assigning an alas usually a one letter or two letter alas to a particular table name inside an SQL query makes it more convenient to refer to that table again and again in that query right that's why we use Al SS now from users table we
[106:37] want the information of the user next thing what we want is we want user's profile information which is in a different table okay and it is in the user profiles table now the thing that connects these two tables as you already know is the foreign key so each user profile entry each row in the user
[107:00] profiles table has a field called user ID which is a foreign key which refers
[107:07] to the primary key of the user table so what we can do we can use the join operation to join the users table with the user profiles table on a condition which is the user ID should be the same okay and to write that we can say left
[107:23] join and the reason we are using left join is because for some reason if the user profile in the user profiles table there is not an entry for a particular user okay it is possible in our in our backend system it is possible that the
[107:40] user has never edited their user profile that's why we have never created an entry for them in the user profiles table so in these situations if we go with inner join we will get an mty
[107:53] result because what inner join does each condition for a particular condition there should be an entry for both the tables okay since in this case we want the user information in any case right
[108:06] in any case does not matter whether they have the profile information in the user profiles table or not but we want the user information anyway that's the reason we are going with left joint so that even if there isn't an entry in the
[108:19] user profiles table we'll still get the value of the users information from the users table okay that's the logic behind
[108:27] going with left joint and most of the times we'll be using inner joints and left joints then we are writing SQ queries those are the mostly used joints you want to join with the user profiles
[108:39] table and we'll name it alas up and the condition for the joining is on the join
[108:47] condition is u. ID the ID field in the users table should be the same as the
[108:54] user ID field in the user profile table this is the condition okay this is the condition on which we are joining both
[109:01] these tables now we know where we are drawing our data from okay we have joined two tables we have an join table
[109:08] and now what we can do we can select in the select phase we'll see what are the data that we want to fetch now that we know where we are drawing our data from we'll see what data we are drawing from
[109:20] what we'll do we want to fetch everything from the user R so we'll say U do star comma we want to add another field in each row called profile okay so
[109:35] for that field what you want you want the corresponding Row from the user profiles table and you want to convert
[109:44] it into a Json and we want to embed it into a field in the user row called as profile okay for that what we can do we write 2 Json B which basically converts
[109:58] a particular row into a Json it is a inbu function provided by pogress and we can use that to convert it and we can write take up. STAR which means take the corresponding Row from the user profiles table convert it into a Json and name it as profile before returning okay we have
[110:18] our query now now let's try running it okay and when we run it let's see what
[110:25] the data looks like and this is what the data looks like we have all the fields from the users table we have ID email full name password hash created at updated that and we have an extra field
[110:37] called profile which is a Json and that has all the information from the user profiles table okay now using this query in a single API we can send the users
[110:49] data and the user profile data from a single database call okay using joints another thing to notice here is whatever data whenever we run a particular query in any relational data the data that we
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
