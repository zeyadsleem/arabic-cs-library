---
title: "Migrations, constraints and triggers"
lang: en
chapter: databases
slug: schema-and-constraints
order: 38
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=3330s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=3330s)
> — from 00:55:30 to 01:17:00 of the recording.

[55:36] couple of SQL statements normal SQL statements nothing fancy right you have create table or create index or drop
[55:44] table etc etc and with that you have a tool usually it's a command line tool we have a lot of command line tools for performing migrations and maintaining migrations for example Le we have dbate
[55:58] or we have go migrate right a lot of this famous tools now what this tool does it goes to this location DB migrations and goes through all these
[56:11] files in this sequential Manner and because of that we write the names of these files in a sequential manner either we perform some kind of numerical series 1 2 3 or we add dates uh timestamps and since time stamps follow
[56:29] a single uh flow that's the reason we get sequential files right okay now what
[56:36] this tool does it goes through all those files in that sequence and applies all the SQL statements basically executes all these SQL queries on that particular databases whatever database that you have configured in your environment it executes all this SQL statements on that
[56:55] data database inside migration also we have two kinds of migration we have up migrations and we have down migrations
[57:03] now some of the modern approaches of handling databases they don't really believe or they don't really Implement down migrations but this is the standard way of operating right you have up migrations up migrations are basically
[57:16] whatever change that you want to do you want to create a new table so you write create table etc etc you want to create a new type let's say you want to create a new enum type you write create type enom etc etc then you want to create
[57:29] some indexes whatever all the create statements you write one by one right with proper SQL syntax or postgress
[57:37] syntax then depending on the tool let's say a tool like dbate what it does it
[57:44] divides the same file the same SQL file let's say 1. SQL into two sections one section with a comment for up migrations and another section for down migrations now the purpose of down migration is whatever change you did in your up migrations whatever change you applied to the database in the down migration you have to revert all those changes so
[58:09] that the reason for having this feature called down migration is let's say you applied some migrations you applied some changes to your database systems and something goes wrong right or something
[58:22] breaks in your production system or anything can go wrong what what you want to do you want to roll back to previous version of the database without any changes right the state has to be the same for that to happen you have to have
[58:35] down migrations so that all the changes that you did in your up migration the down migrations can rever that so that
[58:43] you can go to a previous state you can roll back okay that's how a migration workflow works you have a tool and that tool usually creates a table called SK
[58:56] scha something like that in your database and using which it tracks that which is the current version of the database right let's say you have 1 SQL 2. SQL 3. SQL right then in your schema
[59:10] table you will have something like four right current schema is four because four is the latest changes that you have
[59:17] applied on your database when you come back and you want to add another file. 5. SQL before you apply that file before you up that migration your current data schema will still have four right that's how the tool works you have a migration tool which goes through all your SQL files applies all the SQL queries on
[59:35] your databases one by one if it is an up migration then it applies all the changes if it is a down migration it reverse all the changes for that version now the question is why do we need migrations there are a couple of reasons
[59:46] one reason as I've already mentioned you cannot just open a graphical tool and execute SQL statements because that's very hard to keep track of what are the all the changes that you made right unless you want to save it to a particular file and you want to commit to git etc etc and after all those
[60:03] things you will come up with your own migration system that's why we have this concept called migrations couple of advantages of using migration is one as I said keeping track of database changes keeping track of database changes over time right you have a file you have a lot of files in a
[60:22] particular folder which is committed to your version control system let's say it's git or git lab bit bucket whatever
[60:30] platform that you follow to Version Control your code usually your migration statements stay with your code and you commit it to get GitHub whatever platform you follow and over the time you keep adding new migration files to
[60:43] the same folder and that's how you keep track of all the changes that are happening to your database schema second is roll back as I already mentioned if something goes wrong you can roll back
[60:55] to a particular version so that's pretty much all there is to it migrations are a system using which you apply new changes
[61:02] on top of your databases you can add new tables you can modify tables you can create indexes you can create triggers
[61:09] etc etc right whatever change that you want to perform on a database you have
[61:16] to create a new migration for it because relational databases follow a particular
[61:23] strict schema you cannot just insert data randomly into the databases you have to follow a particular schema
[61:30] that's the reason we have this migration statements to make changes to the database over time using any command line tool now we will start modeling our database for our project management platform and for that we'll write
[61:43] migrations okay here I have my vs code open this is where we'll write all our SQL statements to model our database right so for the sake of migration we are going to use d mate it's a command line migration tool that helps applying all the changes to your database right and for that we have to provide the URL
[62:05] of our database to the tool and for that we have to create a new environment file. EnV and inside that we can create
[62:13] a variable called database URL and the tool will pick up the value of our
[62:20] postgress database URL from this location okay so to create our first migration dbate offers a command you can write dbate new create users St that sounds right so press enter it creates a new folder called DB inside that another folder called migrations and inside that a migration file so as I said it can
[62:44] follow a sequential number like 1 2 3 4 5 or time stamps whichever sequence that you want to prefer right in this case it's adding a time stamp then the name of our file which is created users table for now it's empty we'll add our migration statements here pretty soon so
[63:01] this is how as I mentioned this section is for writing out down migrations whatever SQL statements that we write after this comment are considered as down migrations and whatever SQL statements that we write before this down migration and after this up migration are considered as our up migrations right now to save some time
[63:24] I'll just paste all the SQL statements and then we can go through that one by one right I've pasted all the SQL
[63:31] queries that are needed to perform this migration the up migrations and create all the necessary tables so let's explore all the statements one by one to understand all the concepts surrounding it the first thing that you notice is we are creating some data types called as enums right now enums are basically all those
[63:57] values for which you have a predefined set of allowed values for example we
[64:04] have a field called status in the projects table and for that we only want to allow these three values the project status can either be active or completed or achieved active or completed or archived right in the same way for tasks
[64:23] in the task table the task status either can be pending in progress completed or cancelled same way for members they either can have the role owner admin or member the reason for using a data type called enum instead of just going with our standard text because first thing data Integrity data Integrity when we
[64:47] say in the context of databases we mean we leave the responsibility of checking the validity the checking the accuracy of the data to the database instead of our application code because we created
[65:00] types these enum types and we used these types let's say we created this type
[65:07] called project status and as you can see we used it here right in the status field that's the type of the status field is our custom inom type which is project status because we did this whenever we insert data or whenever we are trying to update data in the
[65:24] projects table and and in the field of status if we try to insert any random string or let's say we try to install we have active completed or archived we try
[65:37] to inster something something if we try to insert some random string like this we will get a database level error we don't have to check this in our application code we can leave that responsibility for the database we can check it in our application code that is just decreasing the scope of the error
[65:56] but still to make it more robust to make it more secure we can provide a set of allowed values and we can use that custom type for any field then whenever we insert some data whenever we update some data the database will check whether that data whatever value that we
[66:16] are providing for the Project's status whether it is one of these if it's not then we'll get a database level error okay the first thing is data Integrity the second thing is documentation and I
[66:29] think this part the second point is more important than the first point because the first point data Integrity this we can do in our application code right we since we are talking in the context of backends we have a programming language in our hand and we can validate whether
[66:48] whatever status that is coming from the user that is coming from the front end or whatever application code whether it is one of these strings or not completed or archived we can do that in our application code but another advantage
[67:01] of using enums in our migration statements is when you're going through your old migration statements for debugging something or let's say you are unboarding a new team member into your team and they are going through the database migration statements to understand what all changes that the project went through over the last
[67:19] couple of months or the last couple of years and they want to understand right what is the state of the database what are the past states of the database what changes happened over the time etc etc right and when they are doing that when they are going through all the database migration statements if they come across
[67:37] this table called projects and they see the field status and if it is of type text but in our application code we are only doing active completed archived now
[67:50] there is no way for them to find out this piece of information that you cannot put any arbitrary text into your status field it has to be either of these three right so to find out that piece of information they have to go through all the application code they
[68:06] have to see what what are all the places where this field is used and to track down all those use cases then they can boil it down to these three values which is a lot of headache right so using enum type provides some kind of documentation
[68:24] for you for your team members for your future team members so that at one glance you can tell what are all the
[68:31] allowed fields that can be in a particular field which makes everything very easy to understand right so that's all about enum fields we are creating three enum types and this is a syntax we write create type the name of the enum and we write as enum and inside the braces we provide all the allowed values we create three types three enum types
[68:55] and we are going to use this in our future tables now moving on we are creating a users table since it's a
[69:02] project management platform of course we'll have users right so that's the first table we are starting with we are creating a table called users and if you notice this each table has some default fields we have ID we have created it we have updated it same for user profiles
[69:20] you have ID created at updated at for projects we have ID created at updated so each table has this kind of metadata
[69:27] kind of field the ID is not really a metadata it is the primary key and by primary key I mean using this ID we can
[69:36] uniquely identify a particular Row in this table right let's say we want to find out or let's say in our backend API we have a requirement that we want the information of user okay since it's a uu
[69:50] ID let's generate a random uu ID and let's paste it and a comment here here
[69:58] okay now we have a requirement in our back end we have a API which takes the user ID in a dynamic parameter and we have to return the details of that user so this is the ID of that user and we have to find out the information of the
[70:15] user using this ID now if we don't make a particular field let's say the ID field primary key okay we don't assign the condition primary key to a particular field there's a couple of things that can happen this primary key property has
[70:34] some implicit properties those properties are if you write primary key for a particular field that field cannot
[70:41] be null not null and it also has a unique constraint so relational databases have this concept called constraints right you can apply a particular condition particular property
[70:54] to a field and that property or that condition will protect that field from going corrupt okay that's a very high level definition we'll see what that means when we encounter more examples so when we say primary key it means it implicitly has these two properties not null and unique
[71:13] though so this field cannot be null and this will always be unique if there is another entry with the same value gets inserted into this table we'll get a database level errors and because of
[71:26] this implicit properties and some other foreign key Behavior we use this property called primary key for our ID field so each table will have a field by convention called ID and we will assign the property primary Q to that which will help us fetch different different information of the user okay now what we
[71:49] are saying we have a field called ID it is of type uu ID and it will be a primary key for this table and by default if the ID is not provided when
[72:02] an insert statement is executed by default generate a random U ID okay this is what this means this is by default natively provided by postgress so if we don't provide the ID field which we generally don't we leave it to postgress the database system to generate a random
[72:20] ID for us and to assign it to that R next we have another field called email and it is of type text it is not null one thing to keep in mind is by default all the fields in a postgress table can have null values unless you explicitly
[72:38] specify that it cannot have null values More than 70% of your tables Fields should have the not null constraint right because this not null constraint enables the database to have a consistent state if you don't add this then the application can push null values into the table even though you don't do it uh intentionally because a
[73:03] lot of database interactions are also dealt with automated scripts so that script can have a bug and you'll end up with a lot of null values in your database which makes things very very difficult right so for a lot of reasons like that always try to stick to n Nal
[73:21] okay unless you have a reason for that field to be null okay that's the reason
[73:28] we are writing not null here we have a field called email it is of type text and it cannot be null and we have
[73:35] constraint called unique but this means is each door of this table will have a unique email the moment you try to push another row with the same email address that already exists in the table we will
[73:47] get a database level error that it violates the unique constraint okay and since email is something that we don't want to create two users with the same email we are applying this constraint
[74:00] called unique next we have a field called full name it is of type text again not null then we have password hash it is again of type text and not null since we don't directly store the plain text value of the password we hash the password and store it this it's called password hash just a name then we
[74:19] have two other fields create at and update at and the reason is we want want to know when this user was created okay when was the first time this user was created in our database that's the reason we maintain this field called created it and usually we don't manually insert it we are providing this default
[74:40] property and we are saying if created is not passed by default you can take the current time stamp and you can put it in that row okay and it is of type timestamp with time zone okay this is of type time stamp with time zone this will
[74:58] have the date the time and the time zone information same way updated it we create this field so that we can keep track of when was the last time we updated some field of this row okay and
[75:11] that can have some use cases for example if you have a table in your front end and you want to display all the users in
[75:20] the order of when was the last time their name was updated something like this right so in that case you can use
[75:27] this updated it property to sort by and that's all about users table some of the other things to notice here is all our tables have this plural form right we have users we have user profiles projects and that is a standard a lot of people also prefer the singular form
[75:46] user user profile project Etc ET it's a matter of what your team has decided and
[75:53] what your company has decided but the industry standard is to mostly stick with the plural form second thing all the table names and all the field names will be small case and snake case and by that I mean if it is a single word it
[76:11] will have small case of course as we have users ID email right all small case if it has multiple words let's say full name password hash created it update then we'll use snake case if you are
[76:24] coming from other progr programming languages or Etc you might have the instinct to go with uh camel case right
[76:31] you might want to write something like full name with n capital and you want to merge and get rid of the snake case but that is not a good idea because in postgress everything is case insensitive
[76:43] by Nature so even if you write camel case postgress will take it as so if you write something like this will name pogress will understand this will name
[76:56] unless you write it like this full name with quotes and when you're writing your
