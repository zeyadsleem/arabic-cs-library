---
title: "Modeling data and choosing a database"
lang: en
chapter: databases
slug: data-modeling
order: 36
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=660s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=660s)
> — from 00:11:00 to 00:33:10 of the recording.

[11:05] of customers and each order will have some kind of payment information how much was the order etc etc right and in the database we are storing the payment amount as a number so it's the responsibility of our database management system or our dbms software
[11:23] to maintain the Integrity of the data so that no one can insert anything in that field if we have a payment field then for this field we want only number data
[11:36] Ty right we want some kind of numerical amount so someone if someone tries to
[11:43] store a string something like let's say something and if they try to insert it here that should fail the dbms software should not allow it because it's their responsibility to maintain the Integrity of the data the correctness of the data the validity of the data right it has a
[12:01] lot of meanings in a lot of contexts but this is what it means the data has to be accurate the data has to be consistent now fourth is security which basically means protecting the data from
[12:14] unauthorized access databases dbm softwares have different different users different different roles etc etc for
[12:21] the sake of protecting the access to data right so that's a very high level overview of what are the different responsibilities of database management system now here we have a question why do we need these dbms softwares why not
[12:37] use just simple text files or any kind of file and store all our data in text format inside it and when people were
[12:45] coming up with these concepts of databases or before people came up with these concepts of database management
[12:52] system this is how people started with they try to store all the data in text files right now the problem with storing your data in text files is there are a couple of problems first thing parsing
[13:05] so if we are going to store our data in a text file every time you wanted to find a specific data point let's say it's a customer database and you are storing all the details of your customer
[13:18] in your database inside that text file as plain text and every time you want to find a specific customer you'd have to write code application code it it can be any programming language python Java JavaScript go rust it can be any programming language you have to write
[13:36] code in that programming language in your application Level in your backend code to pass the text file split the
[13:43] lines so if we have a text file and we have different different lines you have to pass all the entries of this text
[13:50] file and we have to split these lines and we have to compare each field and this whole process is very slow if you're familiar with passing data from our file system in different different programming languages languages like rust are relatively faster when it comes to passing kind of uh operations but
[14:09] languages like JavaScript python are relatively slower as compared to rust right they are fast but compared to a highly performing language like rust they are relatively slow so if you're programming language is something like JavaScript or Ruby then you'll also face
[14:28] a huge performance hit right and also doing all this passsing thing is very error prone if
[14:36] something goes wrong you can corrupt your data you can provide wrong information to your customers etc etc like parsing itself is not an efficient solution because how slow the operation is and how error prone it is the second thing is there is no structure text
[14:52] files do not have a formal structure you cannot enforce that data has to be in
[14:59] this particular structure in this file right text files are very fluid you can store any amount of text in any format you just have to dump it there right there is no structure and that makes it very difficult to enforce consistency in data you cannot enforce something like this particular field will only have
[15:22] number you cannot enforce that rule right since it is all text file since it is all string it will take any kind of data and it will put it there right it cannot promise any kind of data consistency third thing concurrency by concurrency what we mean what happens if
[15:40] two people at the same time try to update the same taex value right whose update is going to be considered as legit and whose update is going to be going to get discarded obviously the last one who updated this text file only their update is going to persist because let's say we have a text file and we
[16:02] have an entry let's say amount right amount and we have something like 40 two
[16:09] people are trying to access it for the sake of modification they want to modify this field called amount so the first thing they will do obviously is read the file right they need to read the file before they make any changes they cannot
[16:22] just put some arbitary amount they want to increase the amount so one person wants to increase the amount by 20 another person wants to to decrease the amount by 20 now what happens both of them read the data right both of them
[16:35] read the data at the same time they start their operation at the same time okay they both have the initial entry of 40 so the first person they increase the amount so they do 60 and the second person they want to decrease the amount so they do it 20 and they save it now
[16:52] even though both of them started at the same time because it was a read operation when they save it of course there is going to be some kind of first comes first Ser kind of situation you cannot tell beforehand that this update is going to persist or this update is
[17:08] going to persist it all depends on what CPU cycle it is running and and thousand different parameters right so depending
[17:16] on the environment of the system at the end of this operation at the end of both of these operations the value it might be 60 or it might be 20 right there is no consistency here that's what you mean by concurrency when two different users
[17:35] try to do some kind of modification at the same time to the same data you need some kind of concurrency mechanisms inside that software inside that database software to efficiently to
[17:48] accurately manage the whole interactions to provide a consistent result right and a simple text file simply cannot do that so these are overall all the the challenges that people faced and if you try to do that today you'll also face the same challenges after some time after your data Grows Right and because of all these challenges because of all
[18:11] these limitations of Simply storing your database in a text file people came up
[18:18] with softwares like dbms and now that we are talking about dbms we have finally reached the stage where we can talk about different types of dbms software on a very high level we have two types the major two types one is relational
[18:36] and the other is the opposite non- relational relational database basically means a database system which organizes
[18:43] data in tables rows and columns okay and
[18:51] relationships between different different tables are defined using Concepts like foreign key Etc right so
[18:58] of the key features of relational databases data is structured and data is inserted into a
[19:06] database which have predefined predefined schema you cannot just
[19:13] arbitrarily insert or push any kind of data into your database that particular data should have a particular schema which basically means it should have a corresponding table and that table will have a very strict schema you have to
[19:31] beforehand Define All The Columns of a table and all the data types of those columns right everything has to be pred decided you cannot do anything on the
[19:44] flat it is a very strict system and because of that strict schema enforcing the advantage it offers is data Integrity which basically means at any
[19:57] point of time you can bet on the state of your data you know what is the data
[20:04] type of a particular column is what are the different relationships between different different tables and a lot of different things the data in your tables always have a consistent State they'll always have an accurate State similarly
[20:18] we have non- relational of and next in order to interact with this database we generally use the language SQL also known as structured query language in the same way we have non- relational databases so some examples of relational
[20:36] databases which you might have already heard MySQL postgress SQL Server etc etc right we have a lot of different different relational database types similarly we have non- relational you must have heard about mongod one of the most famous databases in the non- relational domain and the difference between these is while relational databases force you to have a consistent
[21:02] schema a very expected schema before you can put data inside your database right
[21:10] you have to have a predefined schema but non- relational databases do not enforce anything such as that right you can put any kind of data and two entries of a
[21:24] same table we don't use the term table in the non-relational domain but if you're doing a side by-side comparison then a table is called a collection in mongod right and inside a collection each entry in relational it is called rows and in non- relational or
[21:42] M it is called a document in relational domain each row will have the same kind
[21:49] of data the structure of the rows will always be the same right but in non- relational domain each document can follow different data structure okay that's the primary advantage but
[22:03] sometimes disadvantage when it comes to the no SQL domain the advantage is obviously it has a very flexible schema
[22:10] so if you're doing some kind of prototype you want to move fast you don't want to spend time figuring out
[22:17] your database schema enforcing the schema maintaining it etc etc then you can go with something like mongod and
[22:25] move very fast without thinking about your database schema you can you can push data on the Fly you can fetch any kind of data ET Etc right the flexibility can be an advantage in some scenarios so if you want to take an example let's say we have a CRM CRM also known as customer relationship management software and inside this what
[22:45] usually happens is it needs to maintain accurate and consistent data about customers data like contacts and all the
[22:53] sales opportunity details etc etc right and this data this critical data is more suited to be inside a relational system a relational database like postgress is a very good choice because it provides
[23:06] strong data integrity and allows for complex queries and analyze relationships between customers so a CRM
[23:13] system is a very good candidate when you are trying to decide between a relational database and a non- relational database in the same way if we want to find a use case for a non- relational database we can take an example like CMS also known as content management system so content Management
[23:33] systems are used to push content from a remote site to different different content distribution system for example let's say you have a blogging platform
[23:46] so every time you want to add a new article to your website you don't want to open your code base and write a new
[23:53] file and push it to GitHub and deploy it Etc ET right you can pull that data in your website dynamically from a Content management system it can be something like sanity Etc ET like we have a lot of cmss in the market so you can pull that data from a Content management system and you can render that data so every
[24:12] time you want to add a new article you just have to log into your CMS system and write that blog or article in the
[24:20] markdown format and save it and the next time someone refreshes your website the new article will be fetched so when you have a use case like this the content that scms needs to store that is not really structured so an article can have an image it can have a code blog it can have a YouTube embedding Etc ET like the
[24:44] content can be of a lot of types so a non- relational database something like the mongod makes a lot of sense when you don't know beforehand what are all the different types of data that are going to be stored here you just want to take everything and dump it here right so in
[25:03] these use cases mongod makes a lot of sense but even though databases like mongod they offer a lot of flexibility they can also present challenges in terms of data Integrity which is a very important concept when it comes to database systems and because they often lack the strong constraints and relationships of relational
[25:27] databases is EAS easier to introduce inconsistencies into the data since the schema of the data the Integrity of the data is not enforced at the database level you have to do it at the
[25:39] application Level which adds more complexity to your code and of course it is more error prone since application
[25:46] code is generally changed a lot and it's very easy to miss something right to introduce new bugs to your code base so now we have to make a choice right we are going to learn about databases and there are a lot of options in the market we have relational we have non-
[26:02] relational in inside relational we have MySQL we have postgress we have site and SQL Server a lot of different different products and all of them pretty much offer the same kind of features and all
[26:15] of them can scale when it comes to implementing in in your production systems so we have to make a choice here
[26:22] what database are we going to proceed with and when you have a situation like this going with postgress makes a lot of
[26:29] sense why a couple of reasons one it is open source and free right it is not a
[26:37] proprietary software it is completely open source you can go and look at the source code of the postgress even though you won't necessarily be doing that but still it is an open- Source software and a lot of companies prefer open source softwares so that they can host it they can deploy it in their own premises in
[26:56] their own servers etc etc right second the postgress dbms system it sticks to
[27:03] the SQL standard so you can take any SQL query and you can run it on a postra system and it will perform the same way it performs in a different database system like MySQL or SQL Server because the postgress database system sticks to the SQL standard so in the future if you want to migrate your database to a different system then you won't have to
[27:27] do a lot of work let's say you want to migrate to myql for some reason right so since postgress is SQL compli and you have written all your migration statements all your create update statements and fet statements in standard SQL format then you can just
[27:46] change your database and do some minor changes and you can easily switch from postgress to myql right that's one of
[27:53] the other reasons to go with postgress it is very easy to migrate to a different system if you need it three it
[28:01] is very extensible which means it offers a lot of features if you go to the postgress documentation it is around, 1400 pages long and it offers a lot of features pretty much covers every single use case a typical SAS might encounter
[28:19] right and it also has a very good extension based system so you can customize it depending on your own needs fourth it is known for its reliability and scalability and fifth I think this is the one thing that makes it easy to make the decision it has very good Json support now as we discussed just before
[28:43] this that one of the primary reasons to go with something like mongod a non- relational database is you can take any
[28:51] kind of data so when we say any kind of data we mostly mean Json any kind of Json because in Json you can Prett much store any kind of data right it can be number it can be string other Json that
[29:04] are embedded inside it arrays etc etc right so you can store any kind of Json as a document in a no SQL database in a mongod database in the same way since postgress offers a Json data type and it has very good indexing and query
[29:21] capabilities for Json Fields there is no other reason to go for a different database just for dynamic data right you can use postgress with Json fields for your needs of dynamic data as we saw in the previous examples of a Content management system if you have some kind
[29:40] of content that you're getting from the user and you want to save it in your database and you don't have a strict schema for that content you can go with a typical Json schema and dump whatever content that is coming from the user there and you when you want to render it you can fetch it from there and you
[29:57] render it right there is no need to switch to a non- relational database just for the needs of your Dynamic data
[30:05] right and because of all these features postgress is pretty much the number one choice when it comes to at least what I
[30:12] have seen a lot of startups and a lot of big companies also stick with postgress and postgress is usually their first
[30:20] choice and even though if you do your own research you'll find a lot of Articles where you'll see my SQL has a lot of performance benefits etc etc right but until you are serving millions of users and you want to optimize a very
[30:34] specific bottleneck of your application you don't really need to think about whether you should go with mycle or whether you should go with posg right since the rich set of features and the very good Json support of postgress postgress should be your first choice in
[30:50] pretty much all your projects and that's the reason in this video we are going to go with postgress whatever all we are going to learn about databases we will learn in the context of hress and with that I want to give a note here that
[31:07] there are already thousands of free resources available on YouTube elsewhere like Udi you have paid resources and you have hundreds of free resources that cover the basics of SQL and postgressql right SQL is when we say SQL it is the
[31:25] language that you use to query and postgress is the database system the software on which we execute our SQL queries right so there are a lot of courses pre courses available right in YouTube for both SQL and postgress right so instead of repeating the same thing instead of doing the all the create table select the basics of Order byy
[31:50] Group buy right all the basics of SQL and the basics of postgress again in this video we are going to save some time and we are only going to stick with some Concepts that are very relevant
[32:02] when it comes to backend systems and we are going to leave the basics so that you can learn it elsewhere so if you
[32:09] want you can pause this video right now and just search in YouTube SQL Basics
[32:16] you will get videos from 1 hour to 20 hours and same for postgress Basics so you can choose a video according to your own Comfort what amount of comprehensiveness that you need you can watch a video of 1 hour and come back to this video or you can spend a couple of days learning
[32:34] about SQL Basics and postgress Basics and come back to this video right so that is one of the prerequisite before you proceed to the next section so we're going to skip all the basics so that you can do your own research this is table
[32:48] plus it is a graphical software for interacting with your databases and it
[32:55] has a very modern UI fill and this is the software that I use on my day-to-day basis for all my database query operations and exploring Etc ET right so we'll be using this in this entire video to go through different different demos and to explore different
