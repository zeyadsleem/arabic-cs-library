---
title: "Database schema design"
lang: en
chapter: part1
slug: database-schema-design
order: 8
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=1546s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=1546s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[25:50] Since it all starts with the structure of your data, we'll write our first migration, our database migration so that we can apply that migration and

[25:58] create what are all the needed tables for our to-do management app. So if we go to our database and migrations, this

[26:06] is an initial setup of how your migrations files are going to be stored.

[26:12] As I've already mentioned in the boil plate video that we will not be writing down migrations, we'll only be writing up migrations. So let's just clear this

[26:20] whole thing up. And for the first migration file, I want to create two functions. Functions that we are going

[26:26] to use repeatedly. I'll just paste it here. And I'll explain why we are creating it and why do we actually need it. This is one function called camel.

[26:36] And we have another function called trigger set updated. Now the first function camel. You don't have to understand this syntax. Even I did not

[26:44] write it myself. I took it from stack overflow or some cloud or something. But this function the whole purpose of this

[26:51] function is it will take a particular row from a table and it will convert all the eels of that row to camel case. So

[27:00] usually the style we follow while we are creating our database schema is lower snake case. So if we have a field called

[27:08] first name, this is how we will be storing it in our database. This is the name of the field. But when we actually

[27:16] send data to our front end to our client, the usual convention of JSON structure is we want to follow camel

[27:25] case because that is the standard structure we have in our JavaScript ecosystems. When we are sending it to front end or any client, we convert it

[27:34] to camel case. So it is going to look like this first name, right? And that is the whole reason we are creating this function called camel. When we are

[27:42] fetching rows, we will pass our particular row or a couple of rows into this function and it will take in this

[27:49] format all the fields and it will return in this format all the camel case.

[27:53] Right? That is the use of the first function. Then we have a second function called trigger set updated. Now this

[28:00] function is basically for creating a trigger for a particular table. Let's say we created our table called to-dos.

[28:08] Now for that table what we want to do we have a field called updated at and every time we update a particular row either

[28:17] the name of the to-do the description of the to-do we want to update the timestamp of the field updated at for

[28:24] that particular row to the current time stamp and we can of course do that in our code whenever we do some kind of

[28:31] update we also update the updated at field manually but if we create this particular trigger In case we forget to

[28:40] do in our code, it will be automatically managed by our Postgress database.

[28:44] That's the content of the first migration that I want to keep. Then let's go ahead and create a new migration. CD apps and back end again.

[28:53] And this is the command for creating new migration. By the way, for this to work, you will have to install this CLI tool

[29:00] called task. You can look that up. And also the CLI tool called turn. If we go to the task file, we are using this

[29:08] particular tool called turn which is a CLI tool and it is created by the same creator who has created the database

[29:16] driver called PGX that we are using in our project and this tool is used to manage uh migrations for a posgress database. It is limited to posgress.

[29:26] Since we are using Postgress, we can use this particular tool to create a new database migration file. We can write

[29:33] task migrations new and the name will be let's say todos and that in turn will

[29:40] create a new migration file which is called todossql. Let's clear that up and in this migration file we'll finally

[29:47] write all the database tables all the indices and everything that we need for our whole to-do management system. The

[29:56] first thing that we need is a to-dos table. But before that, we also need a to-do categories table. And since our

[30:04] to-dos table will have a field called category ID, which will store the category of the to-do, first we'll need

[30:12] to create the to-do categories table, which will be unique to each user. So each user will have their own set of categories for their to-dos, right? So

[30:21] this is what our to-do categories table is going to look like. Let me just disable my cursor suggestions. that is

[30:28] right now we are creating a new table called create table to-do categories now this is the style we are going to follow

[30:36] every time we create a table it will be plural and if it is multiple words we'll separate them using an underscore and

[30:44] these three fields are default fields which will be present in every table that's why we are keeping them

[30:50] separately the ID it will be a UU ID and UU ID this is what a UU ID looks Like if I just paste it here, this is what a

[31:00] sample UID looks like. And each row of our to-do categories will have an ID in the format of a UU ID which looks

[31:07] something like this which is unique universally. Right? So we are creating the first field with ID which is a UU ID and this is also the primary key for

[31:16] this table. And if we don't provide our own id when we are creating a new row then we are asking our database server

[31:25] to create a new uyu ID and assign the row that particular ID that's what this function does by default if no ID is

[31:33] provided default generate a UID and assign to that row same way we are creating two fields one created at and

[31:41] second is updated at. Now created at will be pretty much fixed. The first time that we create a new entry in a

[31:48] table, a new row. For that row, the created at will be taken as the current time stamp. The current time stamp when

[31:54] the row was created and that will be its value. So instead of writing like this what we can do we can select and we can

[32:02] write time EZ which basically means time stamp with time zone which we need if you want to appropriately format our

[32:10] times and dates as per different different users from different different regions. Now the second field updated at now this field will be updated every

[32:18] time we update a particular field for example name or color of a particular category. These are the default fields or default columns of our to-do

[32:27] categories table. Then comes the columns that we need. User ID which is going to

[32:33] be a user ID clerk and the data type we are providing is text and it is not

[32:40] nullable. We have to provide a user ID for each row. Then the name of the category again that is also not null.

[32:48] The color by default we are providing this gray kind of color for a category.

[32:52] then description which is optional which means it is nullable we can provide a description or we can completely skip it. Now let's just create two indices so

[33:02] that any kind of operations that we perform on these categories are more efficient. Indices help us query better

[33:09] and when we are performing different different joins inner joins left joins indices help improve the performance.

[33:16] The first index that we are creating is on user ID. We are just naming it something and it is created on the field

[33:23] user ID so that every time we join the to-do categories table using the field user ID or we fetch our to-do categories

[33:32] using the field user ID it is a little faster that's what we are creating this index for similarly we are creating a

[33:38] unique index so that a user can create only one category using a particular name right all the names of the

[33:46] categories have to be unique that's why you are creating a unique unique index on todo categories table using user id and name. After that as I have already

[33:55] mentioned we created this function called trigger set updated at and using which we can set a trigger on our

[34:04] updated at field so that every time we update a particular row the updated at field is automatically set to the

[34:11] current time stamp. For that we can use this particular statement which says this is the name of the trigger and it performs an operation which updates the

[34:21] updated at column to the current time stamp using the function that we wrote in the first migration. Now that we have our to-do categories table created, we

[34:29] can move on to our to-dos table. This table is also going to follow a similar structure. We have our default fields here. An ID created at and updated at.

[34:39] Let me update this with the same thing.

[34:41] True. This will be time. After our default fields, we have a couple of fields here. First is the user ID, the ID of the user, the clerk user ID of the

[34:50] user who created this to-do. Then title which is of data type text. The description which is nullable title and

[34:58] user ID mandatory fields that's why we have written not null here. Same way status will have different different

[35:04] status for example draft, active, archived etc. that we'll maintain in our own code. But for now we have given the

[35:12] data type as text. Same way priority will have medium, low, high. The default priority will be medium. We have two

[35:19] timestamp types for due date. When is this task due and the completed at every time we check the field completed it.

[35:28] For example, we have a to-do and we want to check the mark so that that to-do is marked as completed and we'll record

[35:34] when exactly we marked a particular task or to-do as completed. Same way we have created this field called parent to-do

[35:41] ID. In case one to-do can have multiple subtoddos. If you want to build a feature like that in the future, we have

[35:49] added this another field called parent to-do ID which is basically a foreign key of itself. Then we also have a field called category ID which references

[35:58] to-do categories. The table that we created first is a foreign key referring to the to-do categories table. Then we

[36:05] have a field called metadata and the data type is JSON B. Now JSON B is a binary JSON data type which is provided

[36:13] exclusively by Postgress which is a more efficient format of JSON when we are serializing and deserializing it. Then

[36:20] we have sort order. If we want to sort the to-dos in a particular order using drag and drop then using this particular

[36:28] field we can implement that feature. And after this, we'll also need a couple of indices for our to-dos table. And these

[36:35] are user ID. If you want to fetch our to-dos using user ID, that's why we have created an index on user ID, then using

[36:45] category ID or parent to-do ID or using a particular status or a particular priority or a particular due date etc

[36:52] etc. Right? Now I have created all these indices since it's not clear that what is the query type that we are going to

[36:59] use heavily. But once you are clear on your business requirements that using this particular field users are most

[37:07] likely to query their to-dos then you can optimize accordingly. You can drop a couple of indices and prioritize the indices that are used more frequently.

[37:16] Then in the end we'll also create a trigger for this so that every time a particular row of a to-do is updated we also update the updated at field using

[37:26] the current time stamp. Similarly we also need another table for our to-do comments. If we want to add comments to

[37:34] a particular to-do over the time that's why we are implementing this feature and this is what it is going to look like.

[37:40] We have a field we have this create table statements and we call this table to-do comments. These are the default

[37:47] fields ID created at updated at. Then it references to-do using this foreign key called to-do ID. And if a particular

[37:55] to-do is deleted, then all the comments related to that to-do will also be deleted. And that happens using this

[38:03] particular statement which says that this field refers to a particular row in the to-dos table. And if that row is

[38:11] deleted also delete all the rows related to to-do ID in this particular table.

[38:16] Then we also have user ID which user created this comment and also the content of the comment whatever text

[38:24] that we place inside the comment. And we create two indices one using to-do ID and another using user ID and a trigger

[38:31] for our updating needs. And that's pretty much all our tables that we need for our initial version of to-do

[38:38] management system. In the end, we also want to add a couple of constraints which is on the table to-dos. We want to

[38:46] add a constraint with the name no self parent which checks that a particular to-do cannot be its own parent. So every

[38:54] time we create an entry create an entry in the to-dos table or update a particular entry it will check this constraint will run and it will check

[39:02] that the parent to-do ID field and the ID field can never be the same so that a to-do cannot be its own parent. That is one safety check that we are adding.

[39:12] Another for hierarchical queries when we have parent to-dos and subtoddos we are creating an index so that we can retrieve all the to-dos of a particular parent using the sort order field.

[39:24] Similarly another composite index that we are creating for these three fields which is user ID, status and priority.

[39:32] Again these are the indices that you have to optimize after you are aware of your user interactions. So since we have

[39:40] already integrated our metrics integration which is the new relic integration using that you can learn more about your user behaviors your

[39:49] database query times and all these things and accordingly optimize your queries with different indices. You can drop these existing indices if you find

[39:57] out that these are not really useful for your use case and you can create new indices depending on your user behavior.

[40:04] With that all the migrations that we need are complete. And to apply this we need two things. Let's figure this. Make sure you are inside your backend folder.

[40:15] And there we need to run task migrations up. And we have a confirmation screen here. And when you run it, you'll get an

[40:23] error that a connection string is needed. So if you go to your task file and the migrations up command, it needs

[40:31] a environment variable which is called tasker dbdsn which we have declared here. So we need to expose an

[40:39] environment variable named tasker dbdsn which will contain our old database URL using which our tool which is the turn

[40:47] cli tool. It can apply all the migrations on our database. For that we can run this export. Now this is a

[40:55] command for Mac for your operating system. You need to figure out what works. This is what it is going to look

[41:02] like. The name of the database will be tasker and for you the host name will be different which will be something like

[41:09] local host. But here I have provided my host which is the prox host. Then the name we want to keep is alfred tasker.

[41:17] And this looks good. Let's enter. We have exposed our environment variable.

[41:22] Now let's go ahead and run this previous command again. And if you see this screen uh which is just printing all your migration statements and there are

[41:30] no errors here then that means that your migrations have been applied successfully. So if you go back to our table plus and we refresh we can see

[41:39] that we have created two functions camel and trigger set updated at and we have all these tables called schema version

[41:47] to-do categories to-do comments and todos. Schema version is the table using which our tool the turn migration tool

[41:54] it keeps track of what is the current migration schema that is applied since in our migration file if you go see the

[42:02] current schema the latest migration schema is the number two that's why we have the number two here now every time we apply a new migration it will check

[42:11] what is the current migration schema number and what is the latest one it if the current one is the lowest one then it will try to apply that That's how the

[42:19] whole migration thing works. And similarly, we have other tables. There are three tables. To-dos, to-do comments, and to-do categories. And these are all the fields. Since we don't

[42:27] have any data, it's empty now. But we'll come back when we are testing our modules. And with that, we have set up our database needs for our to-do
