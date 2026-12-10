---
title: "Indexes and the cost of reading"
lang: en
chapter: databases
slug: indexes-and-performance
order: 41
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=7400s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=7400s)
> — from 02:03:20 to 02:45:23 of the recording.

[123:20] sort conditions now the first thing is we want to check let's say sort by you check if this query parameter is present or not if this is present then we consider that as a sorting parameter usually we don't allow the user to pass any field as sort parameters uh we give
[123:40] them some options that you can either pass let's say full name or by email or
[123:48] by created ad okay we give them some options some fields from the table that
[123:55] we allow user to pass and depending on that we give them the result and the last thing that we allow them is sort order what is the order that you want your results in whether it is ascending
[124:08] order or descending order now for these two Fields what we do we check if the user has passed a sord by parameter then we need consider that for the Sorting mechanism if they have not by default we take creat at as the default sorting
[124:25] parameter same way we check if they have passed sort order or not if they have we consider whether it is ascending or descending if they have not by default we take descending so if the user has not passed any of this what do we end up with we end up with these query parameters by default we set the pages
[124:45] one limit as 10 sld by created at and order by descending right by default we anyway give them results as per this but we also give them the option to customize how they want the results right now with that let's see how we can
[125:04] construct the query we have our filter which we are considering as the first letter of the name we have our sort and
[125:12] we allow them to sort by email or full name or create at and we also uh want to
[125:19] pigate this since it is a list of all users whenever we are creating list apis we should most of the time try to pigate it unless we have a particular reason we have a particular user interface where we don't want to Pigeon it but most of the time we should pigeon it okay now
[125:39] going back to our query we have this normal query now what we want to do we want to add some more capabilities to this so the first thing is we want to add the filter condition you want to give users the ability to filter by the
[125:56] first letter of the name of the user so what we can do we say where U do full
[126:03] name I like I like means the SQL operator like but it is case insensitive
[126:10] so it does not matter is upper case or lower case it will still try to match the pattern okay I like and inside this
[126:19] what we do we pass a parameterized query and the parameterized query will be say letter okay then we concatenate with let's say the percentage sign let's run
[126:31] this query and let's provide the letter G and let's run this and we are getting
[126:39] two results because these two users have the first letter of the name starting with J that's why we're getting these two results now let's try to run this with another letter let's say x for this
[126:53] we don't get any results because we don't have any users who have names starting with x same way if we try to
[127:00] run it with something like a we get the user Alice Brown right so the filter part is working as expected and for those uh who are not familiar with the basics of SQL what this we are doing is we are taking the parameterized query
[127:17] whatever is coming from the front end and we are concat erating that with this symbol this percentage symbol what this means is take the letter whatever the first letter is so if we pass J this is what happens J and the percentage symbol and this goes to the I like pattern matching so what we're saying give us
[127:41] all the names which is starting with the letter j but we don't care whatever comes after that okay that's the reason we are getting all the users who have the first letter with J okay now we have
[127:54] our filter condition implemented let's go ahead and Implement our sort conditions so as you can see we are adding the default sort condition created at descending here now what we
[128:07] want to do we want to make it Dynamic so we want to say order by this is a parameterized query we want to say Do by and as order we also want to make it a
[128:20] parameter they're saying sort order okay we have our sort conditions let's check this and we have three parameters to fill now so let's provide it as J and for the sort by in the back end we have to construct this parameter in a way
[128:36] that it matches the existing query since we are using Al SS in our existing query we have to provide the sort condition in the same way what we want to do we want to sort by the emails of the user so so the parameter we should pass is U do
[128:55] email right because we have to match the alas that is existing in this query same way sort order we want to say descending and let's run this and we are getting two results John do and Jan Smith and this is how it is sorted John comes
[129:13] first then comes Jan so let's try to run this again but this time make it ascending now Jane comes first and John gum second so our sort conditions are also working as expected now the last thing we also want to pigate this query
[129:31] since it is a list of all users we want to pigate this query now in the end we can write the user is trying to fetch
[129:38] page one we have page and limit for the concept of page if you want to fetch the first page in the query we have to add something like offset it and we want to take also a parameter for here so we write page page range you want page now
[129:55] the second thing is we also want to take the limit and for the limit we also take a limit parameter and now let's run this we have two more parameters for now we want page as zero now in the actual back end the user will pass pages from one to
[130:15] whatever the maximum amount and we are setting also the page number is one but since we we are talking about the actual database query here we have to pass the first page as zero right the offset
[130:27] starts from zero that's how we want to differentiate between the actual database query and whatever is set for
[130:34] the experience of the user the we want to start from the offset zero then the limit is one since we are only getting two results for this query we want to check if the pation is working as expected or not that's why we are setting the limit is one and when we are run this we getting Jan myth as the
[130:51] first result and when we try to run this again but this time we wanton page the second page in the backend concept it is
[130:59] the page two and in the database concept it is offset one and when we run this we getting job okay so the page ination
[131:06] concept is also working and as I mentioned these things will change a
[131:13] fair amount when you are actually writing the EXL query in your back end because you have to construct all these queries dynamically you using your programming language but to understand what happens at the database level this
[131:26] example is pretty much enough so far we have seen what the database query looks like for this API get all users and this API get a single user now let's proceed
[131:39] to creating a user which is post / aa/ users let's see what the query for this
[131:46] will look like now if you're already familiar with SQL basics this is a simple insert operation what we want to
[131:54] do is want to do an insert call insert into users you want to insert into users
[132:02] table and what are the columns that we are passing we are passing email and full name and the password hash which we'll create in our backend code but for the sake of this example we are just passing the password hash second we want to pass the actual values and let's use
[132:20] parameterized queries here for email then for name and then for
[132:28] password and this this camel case password hash and in the end we want to
[132:35] return what all users that were created using this query for that we can do
[132:42] returning Stu so return all the users all the rows that were created using this query so let's try to run this we have to pass all the parameters and in single codes since these are all strings right so for email we can do something like test at
[133:01] gmail.com and for the full name we can do test test and for the password any
[133:08] random stream right for the sake of this example then let's run this and we run
[133:15] it we are getting a single row as a result because we are doing returning star and we just created one user we are
[133:22] getting a single user entry a new user was created and we're getting all the information for that user and when we go to the users table we can see that a new user with test at gmail.com is created and is in the table okay okay and this
[133:38] is corresponding to the post / API SL users API since we are creating a user
[133:45] so we did a insert operation and created a user and return the response in this API next now let's get to update a user
[133:56] now going back let's go to our query editor minimize this now as I mentioned before in our actual backend code we will be constructing these SQL queries dynamically depending on what are the parameters that is passed from the user
[134:14] okay so for the for the update API what the API usually looks like is it is a patch API and we are giving the user to update certain properties of their profile okay
[134:28] we are trying to update the user profiles table and we are giving the user a form some kind of form in the UI to update their profile so they can update their bio they can update their phone number or they can update their image URL in the field Avatar URL for
[134:45] this we want to make the payload partial and by that I mean they can pass either
[134:52] all the three fields or they can pass a single field but depending on what are the fields they are passing we only have
[134:59] to update that field for all the other fields we don't touch that okay so in the programming language depending on what you're using we check what are the fields that the user has passed and from a set of allowed Fields so let's say we
[135:15] check if bio is present then take the latest entry what the user has passed the latest value of bio and update that in the database same way we check if the phone number is passed update it but
[135:28] Avatar URL is not passed then don't touch it keep it the same okay so with that understanding going back to our SQL query editor what query we can write is after going through our backend code we have seen that the user has only passed bio and phone number so this is what the
[135:47] query is going to look like after getting constructed okay we say update user profiles then set bio equals to this is going to a parameterized query bio equals to bio comma they have also passed phone number and phone equals to phone we're going to
[136:10] pass these values in our parameterized queries and we also have to pass for which user we want to update uh usually
[136:17] we'll take this as a dynamic parameter from the URL as as you can see here we're taking the ID of the user from the URL so that's what we will pass in our database right and we want to update the
[136:30] information the profile information of a single user right so we have to pass that in our parameterized query for that we can write where user ID which is a field in the user profiles table equals to a parameter called user ID and in the
[136:48] end we are saying whatever row that you have updated return the latest value of that row and then let's run this and for
[136:55] Bio we are seeing updated bio for phone number we passing a new phone number and we run this and when you check it you
[137:03] can see the bio is updated and the phone number is also updated this particular user and that's how an update user API will look like now I want to show something else if you notice here we
[137:16] have a field called updated at and the purpose of keeping this field in a table
[137:23] is every time a particular row is updated we also have to update this field corresponding to that row to the current time stamp the time stamp when the row was updated and if we check the field this is same as the created it this is the same as when the user was first created it is not updated since we
[137:45] just updated the value uh right now this should have the current time stamp which it is not now usually there are two ways of achieving this first is the manual way every time you are doing an update operation you can explicitly set the
[138:03] value of updated column to the current time Stam using your application code you can pass another parameterized query and you can say updated at equals to updated at okay you can do that or you
[138:16] can use another feature of databases called trigger and what triggers do is you can set a
[138:23] particular condition and when that condition is met you can perform some action that's the whole idea of using triggers at database levels so what we are trying to do here is we will set up a workflow using which what will say is
[138:42] every time we are updating a particular Row in any table we want to set the
[138:49] updated at field of that row to the latest time stamp using triggers okay we want to make that change so that we don't have to manually change the updated at field every time we update
[139:02] the information of a particular user okay for that we have to write another migration that is one change that we
[139:09] want to make the second thing that you should know about which is very important concept is indexes or indices what is database indexes is right this
[139:21] is a very important concept and it affects the performance of your queries a lot okay so we have to understand what
[139:28] is indexing and we have to implement it in our own database using a migration now let's understand what indexing is in
[139:35] the first place so going back to our earlier query so if we go to the history tab here and let's check what was
[139:45] earlier query so let's say this one okay and let me close this and on this this
[139:54] one right there is a select query for for the list of all users okay and if
[140:01] you notice here we are using some conditions here let's try to find out what are conditions that we are using
[140:08] the first thing that you notice is we are joining with another table and here we are saying the ID of the users table should be same as the user ID in the
[140:21] user profiles table this is the join condition here and it is an equality condition okay same way another thing that we are doing here is we are sorting
[140:33] by the email field in the users table and we are sorting in the order of ascending this second thing to notice and I'll explain why we are drawing attention to this part right now these are the two things now coming back to
[140:47] what are database indexes index is basically means by the normal definition
[140:54] if you are familiar with the index section of a book so we Google it let's say book index this is a typical index section of any book and what we see here is the writer of the book or whoever the
[141:12] publisher is they have created an index section where we they are saying you can find chapter one starting from page it
[141:20] and and chapter 2 starting from page 29 chapter 3 starting from page 35 etc etc right all the chapters are
[141:28] given here and the corresponding page number where you will find the starting of that chapter and because of this index section if someone wants to directly skip to chapter 4 they don't
[141:41] have to open the book and they don't have to go Page by page page by Page let's say the book has around so it says 82 let's say the book has around 100 pages so to find the chapter 4 the user does not have to go through 50 pages one by one in order to reach
[141:59] chapter 4 just to find the location of the chapter 4 they don't have to manually scheme through 50 pages just for the sake of finding the location of a certain page right they can directly
[142:12] refer to the index they can see that chapter 4 starts from page 54 and they can directly jump to page 54 right in the same way when we are talking about databases going back to our earlier tables this is the task table we have a
[142:30] bunch of tasks and every task has a single ID right and we can see all the results in this particular format because it is a software which fetches all the rows from our database and shows us in a sequential manner but when the database stores our data it is not in a
[142:48] sequential manner right every entry in a row might be somewhere else since in the earlier part of this video we have discussed that the databases that we are talking about relational or non relational these are disk based databases which means the database takes our data and stores it somewhere in the disk somewhere right it can be anywhere in a very efficient format it follows a
[143:12] lot of algorithms a lot of complex systems goes behind where to store which data etc etc but on a very high level on
[143:20] a very simple way of understanding we can assume that each row is stored somewhere in the disk right if we have a query where we want to find out the
[143:32] information of this particular task with this particular ID which we can pass in a parameterized query and you want to fet the information of this particular task what is the Brute Force without thinking about indexes what is the Brute Force way the database system has a bunch of tasks and it has has stored all
[143:51] the task in different different locations right in in a physical hard disk when it gets a query which says that we want the information of this particular task what it has to do it has to go through all the task one by one to
[144:05] find out if the ID matches this if the ID matches this if the ID matches this etc etc and finally when it reaches this
[144:13] ID okay it it has a match it can see that the ID that we have passed it
[144:20] accurately matches this particular ID and then what it does it Returns the information of this particular ID to us and we have our result now what happened is we sent a query the database did a sequential scan okay it went through all
[144:39] the tasks one by one in different different locations of the disk as I said the database system has a very
[144:46] complex way of storing the data in database right and it when it went to all those locations and it checked
[144:53] whether the ID matches this item whether the ID matches this item etc etc and until at the end it found a match and it
[145:01] returned the information which as you can already see is a very tedious and a very time-taking and a very inefficient
[145:08] solution okay now since we only have around six entries in this table it
[145:15] might not seem a lot uh it is a lot fast but imagine if we had add a, entries or a million entries or a billion entries in the table then going through all those items one by one and checking from
[145:29] different different locations of the disk can take a lot of time and can make the query very inefficient so for that purpose what the database offers is a
[145:42] feature called index what index does in the same way a book index gives us all the page numbers for a particular chapter if you want chapter 4 we can directly see that it starts from page 28 same way on a very high level not to go
[145:59] into the technical Deep dive of how indexes work how B tree Works etc etc which you can do your own research for
[146:06] but just for understanding the Practical purpose of index why we use indexes for each ID so we'll understand how index is actually implemented practically but for each ID so we can index a particular field of a particular table let's say if
[146:24] we index by ID so what an index contains is for each ID you have the location here okay for each ID like this okay for each ID from here for each ID it has an table for each ID it has the corresponding location of the row right where exactly
[146:44] in the disk in the hard disk the information of this particular task is stored so it has another table a lookup table where it stores the ID of the task and
[146:56] the location of the task same the ID of the second task location of the second task etc etc now that it has an index
[147:03] like this when it gets a query which says that we want the information of this particular task what it does instead of looking through all the items all the tasks in the disk from different
[147:15] different locations one by one what it does it refers to the index it tries to check whether this exists in the index
[147:22] or not so as you can see the index is a direct access it is not stored in different different parts of the disk it
[147:29] is stored at one place in sequentially so it does it is very fast to go through all the entries so it checks whether it matches the first one the second one the third one the fourth one the fifth one and it finally finds that this entry so it is somewhere here this one matches it
[147:47] so it directly finds this entry in a very short time and in the corresponding lookup value it finds the location where
[147:55] exactly the information for this task is stored in the hard disk and it gets the location goes to that location directly and returns whatever value is stored in that location directly to our user whoever made the database query in the
[148:08] first place now as you can see compared to the previous operation which was a sequential lookup going through different different locations across the hard disk and trying to find out whether the ID that we have passed matches the
[148:21] current ID or not etc etc and finally return the result as compared to this approach where we have a lookup table
[148:28] where we are storing the ID of each item and the location of that item okay and we are directly giving the result of that to the user and that is the purpose of index index is basically a lookup table you can imagine it as a lookup
[148:46] table which has information for a particular field and the location of the particular Row for that field now that is the first property of the index it has a lookup table and it can directly
[148:58] access whatever value that you have passed from this table and it can find the corresponding location of the entry it can return you the result the second property of the index is the order of the index it can be either ascending it
[149:11] can be descending so if you remember in the previous query where we are saying we want to return the list of all users sorted by descending order right now for that query to perform as efficiently as possible because we have a requirement like that what we can do first thing is we want to create an index on created at
[149:34] right we want to take the field instead of ID we are taking the index created at and we want to index that field so that
[149:41] when we execute that query the database can instantly find all the created at fields and the corresponding Row for the that created at field and it can return it the second thing is because the sort order is also in the picture we also have to decide in what order we want to index either ascending or descending or
[150:04] both of them okay we can create different different indices but it all depends on our requirement so as you can
[150:11] see by default we are returning the descending order of creat De so when creating the index we can say that we want to create an index on the field created at in the descending order so that when we execute that query which has order by created at and descending the index can quickly go through all the
[150:34] created at field that is already ordered in descending order and it can quickly return that result instead of if it had all the creat FI in ascending order then it will have to go through all of that
[150:46] and you have to rearrange and do a sort and then return right depend depending on our requirement we can customize the behavior of the indices okay that's a very high level introduction to indices so what you have to remember is every
[150:59] time you are using a wear clause or a join condition and depending on what is the frequency that you are doing that but is the frequency that you're doing the join condition or the we Clause you can decide to create an index on that
[151:12] condition so that the subsequent queries are faster because how the database does the lookup so the two two things that we saw one thing is we have to create trigger so that the updated at field is automatically updated every time we update a particular row of the user
[151:30] second is we have to create indexes so that the join conditions and the wear Clauses and the Sorting conditions are
[151:37] faster okay so let's go ahead and create a migration which covers all these I have gone ahead and created a new migration file using dbate and pasted all the uh index create statements and the trigger statement so let's go through and understand what's Happening Here what are we exactly doing here so
[151:55] in the first section you can see in the up migrations we are creating a bunch of indices the first one we are creating an
[152:02] index on the email field in the users table because we have let's imagine we have an API where we have to find a particular user by the email or we have a database query we where we are joining the users table with the task table
[152:21] depending on the email of the user right in the join condition we have the condition where we are matching the email because we have a requirement like that we decided that we want to index the email field of the users table so that in join conditions and in the wear Clause we can quickly find the
[152:40] corresponding user given a particular email using the index and that was the reasoning behind using email or index
[152:49] ing email from the users table so this is the syntax looks like this is a generic SQL syntax same way we are
[152:57] creating an index on the created field for the users table in descending order because if you remember the select query the get all users API where we are by
[153:10] default returning all the users sorted by the created field in descending order since we have an API like that and it is pretty free frequently called that's the reason we want to optimize the query
[153:24] execution of that particular database query by creating an index on the created at field in the descending order
[153:31] so that the database can do a fetch operation very fast as compared to FH operation without using indices okay same way for the task table we are creating an index on the project ID so if you remember going back to our first migration where we created the table we have the task table and we have project
[153:55] ID here okay and this is a foreign key so imagine we have an API where we are fetching all the tasks of a particular project right and for that APA we have
[154:08] to create a database query where we have to take the projects table and we have to join it we have to left join it with the task table depending on the it ID field of the project table and the project ID field in the task table that is going to be our join condition right
[154:26] these two has to match now as I said that whatever field is involved in your join conditions or in your wear Clause if you index that field that operation is going to be much faster now by
[154:39] default whatever field is the primary key of the table that is by default automatically indexed by your database right you don't have to manually do it so in the join condition two fields are involved the ID field and the project ID field from Project table and the task table so since ID field is the primary
[154:59] key in the projects table we don't have to think about this this is automatically indexed by the database but in the task table we have the field project ID is is a foreign key and this is involved in the join condition and since it is involved in the join condition we want to index it because it
[155:17] is not index by default since it is a foreign key it is not the primary key in this table so that is the reasoning behind indexing in this migration we are creating an index on the project ID field on the task table because we have a join condition where we want to fetch
[155:35] all the task of a particular project right for that we have to make a left join in the left join we we have a condition where we are matching by the project ID and that's the reason we want to make that operation little faster
[155:48] that's why we are indexing by project ID field in the task table same way in the task table we have an assigned to okay this is also a foreign key so imagine another API where we want to fetch all the task of a particular user so this
[156:06] assigned to is a foreign key which references the users table so this will have a corresponding entry in the user table with ID of that user right so to implement that a what we have to do we
[156:19] have to take the users table and we have to join it with the task table on the condition that assign to has to match users. ID right since ID is the primary key of the users table we don't have to think about that but in this table assign two is a
[156:36] foreign key right so we have to Index this field to make the join operation of
[156:43] joining users table with task table a little faster that's why we are creating an index on the assigned to field in the task table okay next we are creating an index on the created at field in descending order in the task field because the same reasoning if you want to return the list of all tasks to show
[157:05] it on our front end by default the API returns all the tasks sorted by the created at field in descending order because we want to return all the latest tasks and we can fetch all the latest
[157:18] task by sorting all the tasks in descending order and to fetch all the tasks in descending order to make that operation a little faster we are creating an index on the created it
[157:30] field in the task table in descending order right same way we are creating an index on the status field because in the get all tasks API let's say we have a filter condition in the filter condition what we are doing we want to fetch all
[157:43] tasks so if we go to task status we are creating an custom ENT type and we have four types of status pending in progress completed and cancelled now let's imagine in the get all tasks API we want
[157:55] to fetch all tasks which have the status pending okay we have a requirement like that and the front end the user can pass any Dynamic status right the pending progress completed whatever right and we want to quickly fetch all the tasks depending on what is the status of the task and because the status field was
[158:17] involved in a wear Clause what is the condition for creating an index or what is the thumb rule if that field is involved in join condition or in a wear clause or in a sort condition okay these three are your primary guidance on when you should consider creating an index
[158:35] for that field okay since status field is used in a Weare Clause we can
[158:42] consider creating index on the status field in the task table now another thing is you should not create an index right away whenever you have a condition that field is used in a we clause or a join condition or a s by you have to see
[158:57] and you have to evaluate how frequently that query is being called or if the performance trade-off is worth it or not since to maintain an index the database at all times has to take that field let's say you have the project ID field in the task table project ID and in the
[159:17] lookup we have all the locations of the task right we have all these entries to maintain this index to have the latest
[159:25] state of all the tasks in that index what the database has to do every time you do an insert task or every time you do an update task this index has to be
[159:37] accurately maintained and to maintain that every time you do an insert or update the database has to do some kind
[159:44] of operation to store the latest state of the task in the index table right and which adds some kind of overhead some kind of overhead even
[159:56] though it is not a lot and it depends what is the size of your database how many entries you have in your database index operations them CS can add some kind of overhead so as a backend
[160:10] engineer you have to evaluate these conditions that whether creating an index is worth it or not whether the
[160:17] overhead of maintaining an index IND is worth it or not and that depends on how frequently your database query is executed and what kind of user experience that you want to provide at a tri you have to consider a lot of
[160:30] parameters but on a very high level without thinking about all this micro optimizations you can take these three parameters that whether that field is involved in a join condition or a wear clause or a sort operation if it is and you see that that query is frequently
[160:46] called then you can go ahead and create an index on that and if you in the future you see that that query is not being frequently called then you can just go ahead and delete that Index right okay but as a start you can consider creating it and monitoring your performance etc etc same way we are creating an index for project
[161:05] I in Project members we are creating an index on user ID in Project members etc etc right the same logic the same kind of reasoning applies everywhere okay that's pretty much all about index now coming to the triggers part as I said we
[161:18] want to automate the operation of every time we update a particular Row in any table we also want to update the updated
[161:26] field of that row so that we don't have to do it manually from our application code for that what we are doing we are creating a function in postgress we have the ability to create custom functions
[161:39] and we are creating a function and we are naming it something and we are seeing it returns a trigger and we are starting a transaction okay and what we are saying is take the row and the updated field of that row and update it to the current time stamp and return the
[161:56] new row whatever with the new value of the updated field and now we have a custom function that is ready to use
[162:03] okay next what we are doing we are creating Triggers on different different tables right we are taking all the different different tables users user profiles project tasks and we are creating Triggers on each table what we doing we are naming the trigger something so that it is easier to drop the trigger later on in in our down
[162:21] migrations okay and what you are doing you're saying every time we are doing some kind of update operations on this
[162:28] table go to that row whatever row is updated in that operation and execute this function and what this function does it takes the updated field and sets it to the current time stamp okay and with that setup what happens every time we do an update operation this will automatically update the updated at
[162:47] field for that r okay now that's pretty much it we are creating triggers for all the tables and in the down migrations we are deleting all the triggers we're deleting the function and we're deleting
[163:00] all the indexes that we created then we can go ahead and execute these migrations for
[163:07] that we can do dbate up and this is applied now going back to our table plus
[163:14] let's do that update operation again right so we remove this this this was our earlier update operation right and let's execute this say updated bio 3
[163:28] okay and let's apply it and go to this Row And now when you see the updated at
[163:35] field you can see that this is the current time when I am recording this video and this is the current date and time the time stem accurately matches so our trigger accurately worked right we did some kind of oper update operation
[163:48] on this particular row and this field is automatically updated and that's the use of triggers now with that we have created database queries for all these apis okay now going through each of these apis and creating a database query is going to take a lot of time at least a few hours more and I don't want to make this video longer than what it
[164:12] already is so you can go ahead and with all the uh reasoning that I have explained here and all the SQL Basics and the postgress basics that you have already learned you can go ahead and create the database queries for all these apis right and you can see how the
[164:29] join conditions work how the indexes are coming into place how the triggers are working etc etc etc right and that's
[164:36] pretty much all you need to know and of course that's not all you need to know but that's pretty much 80% of what you
[164:44] are going to be doing as a backend engineer while you are dealing with databases okay you're going to take apis and you're going to analyze what all payload is coming from the user and you have to construct a dynamic query
[164:57] depending on that you have to use parameterized queries to securely pass whatever user value that you have and
[165:05] you have to execute that query and you have to return the data right that's a very high level work through of what you're going to be doing as a backend engineer when it comes to databases of course there are a lot of other things but this pretty much covers on a very high level the most of the things that
