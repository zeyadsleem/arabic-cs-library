---
title: "Normalization, enums and referential integrity"
lang: en
chapter: databases
slug: relations-and-integrity
order: 39
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=4620s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=4620s)
> — from 01:17:00 to 01:40:00 of the recording.

[77:02] application code using double Cod again and again can be very difficult and make the code very ugly that's the reason we always try to stick with small case we make everything small case and if you
[77:14] have multiple wordss we stick with snake case so that we can avoid using double codes to make postgress understand case
[77:21] sensitivity okay that's some of the things that you have to remember moving on we have another table called user
[77:28] profiles now if you check the commment it says one to one relationship with users now you might have a question like
[77:36] why are we creating a different table for storing information of the user right why don't we store all this information in the same table and the reason for that is you when you're designing a database you have to take into account some of the different different situations that you might modify your data in so if you think
[77:56] about a user the only times you are going to make changes to a users entry
[78:04] in the users table is when they are modifying their profile and their profile can have lot of other information for the sake of this example we have just limited it to their image URL their bio their phone number but
[78:17] user can have other fields also right they can have their social media accounts and they can have their websites and their projects etc etc a
[78:29] lot of different information a user profile can have and because of that we in the future we have to make a lot of migrations to the user table itself and we have to constantly modify the users
[78:42] row again and again and we don't necessarily have to do that if we abstract out the users profile information into a different table which can scale over time which can get bigger
[78:55] over time and which does not affect the primary users table directly these are
[79:02] some of the bu cases that we go with one to one relationship for storing users profile information for storing user
[79:09] preference for storing metadata etc etc right this is a common convention that you will see when it comes to modeling your database so we have a table called user profiles inside this we'll store the information of the user for this what we can do is we don't necessarily
[79:27] have to create another ID field because there is a one to one relationship with another table each entry of that table
[79:35] or each row of that table will only have one row in this table that's why it's called one to one relationship and because of that we can get rid of this ID and we can make the user ID which is the foreign key in this table as the
[79:53] primary key so we can write uu ID then instead of not null we can write primary
[80:00] key and we can also get rid of this unique thing now this user ID field is both the primary key and the foreign key in this table and we have some other fields for storing the image URL the bio
[80:14] the phone number and if you notice we are not writing notal here because these can be optional Fields a user can choose
[80:21] not to have a bio they can choose not to provide the phone number or to have a image customized image etc etc right
[80:29] that's the reason we are not writing not n in these fields okay moving on we then have another table called projects now the same thing happens here we have a primary key with ID and we are generating a default random ID each time we enter a new project into the database same way we have the name of the project
[80:51] which is not null and we have the description of the project which can be null we don't care much of the description but we have to have the name of the project that's why we are writing not null here same way we have a status
[81:04] field which is using our custom enum type is project status is not null and
[81:11] if you don't provide any value for this field by default it will be in the active State okay usually when we are
[81:18] going with enum types we provide a default value with one entries of that enum to make easier for us so that we don't have to explicitly push that value from our application code then we have
[81:30] an owner ID which is a foreign key and we write it like this it is a not n level field and says it references the users table and this is a constraint
[81:44] that on delete restrict and this is what it means this owner ID is the foreign key for stable and it references the user table and usually this is how we write users ID and because the ID field is the primary key in the users table we
[82:02] can omit this part and we can only say references users like we are doing here and it means owner ID references the ID field in the user table users table okay
[82:17] now the second part we are putting a condition here saying that on delete restrict this is also known as refer
[82:24] differential Integrity which basically means that we can protect the data across different tables using the
[82:32] relationship between those tables in this case what we are saying if someone deletes this particular user which user the user whose ID is in this table the
[82:44] project table as the owner ID so let's say we have a users table and we have
[82:51] projects table in ID field we have for the sake of this example let's say we have ID is one and in projects field we have another entry owner ID in this row owner ID is one so this user has created a project that's why in the
[83:09] projects table we have a row which has a field called owner ID and the value is one when we write on delete restrict what it means is if someone tries to delete this user this user whose ID is one the database system will check
[83:27] whether this user has some corresponding rows in projects field since it has what
[83:34] it will do is it will check what is the referential Integrity constraint what is the condition we are mentioning here since we are saying restrict it will fail that operation you cannot delete a user unless you delete the project first that's what it means using referential
[83:51] Integrity we can put some restrictions on some operations on some tables using
[83:58] the relationship between those tables and inside referential Integrity we have couple of constants one is on delete restrict second is on delete Cascade and
[84:10] what on delate Cascade means let's say if we had instead of on delate restrict we had on delate Cascade so when someone deletes a particular user the database system will check if there are entries
[84:24] in the projects table which has owner ID as one it will also delete those projects instead of restricting it will Cascade which means it will delete the user and all the associated projects from the projects table they also have another con condition called set null and set default which basically means if
[84:42] someone deletes a particular user then owner ID in case of set null will be set
[84:49] null but since we are saying not null here and if you try to set null then we'll get a database level error and this operation will not go through same way set default will try to set the default value if some default value is
[85:02] provided while creating the table these are pretty much all the referential Integrity constraints that we use on a day-to-day basis to protect our data from going corrupt to protect our data from going inaccurate right so this basically means we cannot delete a user as long as they have some Associated
[85:21] projects in the project table because of this statement on delete restrict and owner ID is a foreign key and similarly
[85:28] we have created it and updated it moving on we have tasks which another table and
[85:35] in the same way we have a primary key called ID and we have a foreign key here called project ID it is a type uu ID because the primary key of projects is
[85:48] ID and ID is of Type U ID and since we'll be storing the values of ID here this is is also U ID and we are saying not n which means there cannot exist a
[86:00] task without an Associated project ID that cannot be an orphan task that's what we are saying here it cannot be null then we have the foreign key constraint the referential Integrity thing you're saying it references projects and since we have AED the field it will check which is the primary key
[86:18] in Project table since ID is the primary key ID is the forign key here then we have the referential integrity constraint we are saying on delete Cascade now as I've already mentioned on delete Cascade means if we have a
[86:31] project with ID one and if we have a task with id2 and project ID 1 this is a
[86:39] projects row there is a task row and if we delete the projects row with ID one it will check that project one has Associated tasks in the task table so what it will do is since we are redit in on delete Cascade it will delete all the
[86:57] tasks which are associated with the project ID one because of referential Integrity this is a very useful Concept in relational databases then moving on we have the title field is of type text
[87:09] and not null and description which can be null and of type text then we have the priority which is an integer we can only store 1 2 3 4 etc etc and it cannot be null by default if we the application does not pass any
[87:26] values we are setting the value one then in the end we have a constraint of check in po or any relational systems we have
[87:34] different different constraints one we have already seen is unique so for that field in the whole table you can have only one value for a particular field and that value will be unique across the whole table then we have not null which enforces the condition that you cannot set null in this field similarly we have
[87:57] another constraint these are called constraints or conditions that we are putting on a particular field similarly
[88:05] we have check constant which basically using which we can put a particular condition on a field a custom condition and the operation the transaction will only go through as long as this condition is true that's what check means so if we see here you're saying
[88:26] when we are trying to insert the priority field if you do not pass anything set the default as one but if you do pass anything we are checking that the value should be either 1 to five that is the condition that we are putting here the value of priority should be 1 to 5 so that no one can insert some random value like 55 into
[88:44] the priority field we're only considering from value 1 to five moving on we have a field called status and
[88:52] this is a custom enum type and which we created at the start is of task status and it can have pending in progress completed cancelled so the status will have our custom type task status it
[89:05] cannot be null and by default the application if does not pass anything we are setting the value of pending here then we have a due date which is of type date we not considering time here or time zone we're just considering date here then we have assigned to we again have a foreign key condition so assign to is a foreign key which references
[89:25] users ID from the users table and the constraint the referential Integrity constraint that we are putting here is if the user of that ID is deleted and that users's ID is present in the assigned to field in the task table then for that row we are setting the value of assigned to as null that's what this means and similarly we have created it
[89:48] and updated it the nice thing about the foreign key constraint is because you have written that assigned to or in this case owner ID right since these are
[90:00] foreign keys and by default relational databases have this constraint called foreign key constraint because of that you cannot enter anything into the assigned to field if you try to enter some random string or some random uu ID it can be a valid uu ID but that U ID
[90:18] has to be present in the users table as a valid ID if that is not present then your insertion will fail okay that's what we mean by Foreign key constraint if you write references users this make sure that this U ID whatever uid that
[90:35] you are passing for this field this has a corresponding user entry in the users field another thing to notice here is
[90:42] this pattern is called one to many because we are writing project ID here which is a foreign key which references the ID field in the proess table which basically means that if we have a project with id1 that can have multiple tasks right multiple tasks in the task
[91:01] table which refers to this project using the field project ID in the task table
[91:08] right it can it will be one here and same way it will be one here it will be one here it will be one here right one project can have multiple tasks in the task table that's why it's called one to many relationship and this is how we implement it
[91:24] the first kind of relationship which is one to one relationship the way we Implement that is we take the primary
[91:31] key of the main table and we create another table and we make the primary key of the main table as the primary key of the second table also but instead of writing just ID we write the name of the table with ID so because we had the
[91:48] table called users for a one toone relationship with the user profiles table what we did we wrote ID and we
[91:56] used the users primary key from this table as a primary key in this table and instead of just writing ID we wrote it
[92:03] as user ID is the primary key in this table this is how we implemented one to one relationship and the way we
[92:10] Implement one to many relationship is we take the ID field and we create another table but we don't make that as a primary key we keep that as a foreign key only and we refer to that using the
[92:24] ID primary key right that's how we Implement one to many relationship in the next one we'll see how we Implement
[92:31] many to many relationship so moving on this is the last table it's called project members the reason we are creating this table is we want to keep track of what are all the projects that
[92:43] a user is part of at the same time we also want to keep keep track of what are all the users that are associated with the project so you can look at it both ways and when you have a condition like that when you have a condition when you take the same thing and you can look at
[93:02] it both ways and it makes sense that's how we know that it is a many to many relationship because if we have a user that user can be part of multiple projects at the same time right you can be part of multiple projects at the same time same way if we have a project that
[93:19] project can have multiple users at the same time right a project can not be limited to a single user same way user
[93:26] cannot be limited to a single project that's why projects and users have many to many relationship and we want to keep track of that relationship by creating a different table and usually we call this table as linking table and we implement this pattern when we are implementing many to many relationship okay by
[93:49] creating a different table for the sake of maintaining the relationship with between two tables that's why it's called a linking table and this is how we do it okay we have to make some changes to that instead of creating an
[94:02] ID here what we'll do we'll remove this we'll remove this row we'll take foreign
[94:09] keys from both the tables so what we'll do is we have project ID here and we have user ID here project ID is a reference to the ID field in the project table and we are seeing on delete Cascade as the referential integrity constraint same way user ID is a foreign key which references the users table and
[94:29] the referential Integrity constraint is the same thing on delete casket which basically means if the project is deleted delete all the entries in the project members table same way if the user is deleted delete on the ENT in the project members table okay and in the end what we'll do instead of writing unique we'll write primary key primary
[94:48] key and what this means is this is a composite primary key in the Technic terms so it is a combination of two fields which are foreign Keys referencing primary keys of two other
[95:00] tables and we take those two and we create the primary key so if a user is
[95:07] part of a project then that will have one entry in projects members table let's say you have users table and you have projects table okay and you have
[95:21] users 1 2 3 and projects 1 2 2 three and we want to maintain the relationship that let's say through some user Journey user one was added to project and we
[95:33] want to maintain this relationship in our projects members table what we can do we take project ID since it's a many
[95:40] to many relationship what we do we take the project ID which is two okay this is the project ID and you take the user ID which is one right take the user ID is
[95:53] one and this combined will have one entry in the project members relationship because user one being part
[96:02] of project two is a single event right that cannot be duplicated user one cannot be part of project two multiple
[96:09] times same way project 2 cannot have user one multiple times okay that's the reason what we did we took this combination project two and user one we took this we said that these two combined will be the primary key for this table because primary key implicitly enforces some constraints
[96:32] constraints like unique and not null so what we are saying this combination can
[96:39] only have one entry in this table which will be a unique entry and that cannot be null and because it is a primary key using this combination we can uniquely identify this Row in this table okay
[96:52] this is the CR of how we Implement many to many relationship in postgress or any relational database using a linking table which will have a composite primary key of the two tables that we
[97:05] are trying to link the rest of the things remain same we have created it and updated that and we have a role field which is again a custom enum so we are saying it is a member role which we have created if we go to the top you're saying member role it can be either owner admin or member Okay so
[97:24] if a user is part of a project in that project whatever characteristics that user will have or whatever project characteristics for that user it will have all those informations we can store in the project member St and because role is specific to the situation where a user is part of a project that's why
[97:45] we have we have kept the information of role in this table okay and by default we are setting the role member and that that's pretty much all our up migrations same way as I mentioned we have to mention our down migrations all the changes that we did we created a couple
[98:03] of types we created a couple of tables now in the down migrations what you have to do we have to revert that so that
[98:10] when we want to roll down to a particular version using these statements our database can do the roll back okay we have to explicitly say that these are the down migrations that the database tool the migration tool can use
[98:25] to roll back to a previous version okay and we are simply dropping all the tables and after dropping all the tables we are dropping all the types in the reverse order that we created them that's pretty much all the tables okay so let's go ahead and apply these
[98:41] migrations to our database so that we can see if it works or not and to apply it dbat has a command you can write DB M
[98:49] and you can write up okay and here applying this migration file and it says applied in this milliseconds and then we go here if we do a refresh and you can see you expand
[99:02] it a little bit these are all the tables that we just created you can go here and you can check the schema it has project ID user ID role C project all the schemas right since we have not inserted
[99:14] any databases yet all these entries are empty all these tables are empty and you can also see there is a special table called schema migrations and this one is created by dbit as I've already
[99:28] mentioned all these migrations tools they have to keep track of what is the current state of the database so that they can decide what migrations to apply
[99:40] right so after this after our first migration if you create a different file the database tool will check what is the
[99:47] current version and it will start applying the migrations from that point on instead of duplicating the Mig s and
[99:55] because if it tries to execute the same statements again it will get an error from postgress that this table already
