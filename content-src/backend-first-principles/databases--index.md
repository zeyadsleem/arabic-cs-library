---
title: "Why backends lean on databases"
lang: en
chapter: databases
slug: index
order: 35
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=0s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=0s)
> — from 00:00:00 to 00:11:00 of the recording.

[00:00] in this video we are going to talk about databases when you're dealing with backend systems interacting and handling
[00:07] databases is one of the most important and one of the most frequent operation that you're going to perform so
[00:15] understanding all the concepts surrounding it is crucial to be efficient in your job so let's start with the question why why do we need databases in the first place now at its core a database is simp simply a way to persist information across different
[00:33] different sessions to talk in a very high level and what that means is and persistence basically means storing data in a way so that it survives even after the program that created it has been stopped so for example think of your to-do list app right you add an entry and you can check off all the task that
[00:57] you have already finished etc etc like that's the basic functionality and expectation from a to-do app now when
[01:04] you do some operation when you create an item or you when check off an item and you close the app and when you open it again you find all the information the state of the data that you left it it's the same when you visit again when you come back to the app so that's what we
[01:21] mean when you say persistence the information has to be there in the same expected State even after a considerable amount of time has passed or across different
[01:34] different physical locations right that's what we mean by persistence if you did not have persistence every time you open that app You' have to create new to-do list items and You' lose all your progress whatever task you had created previously etc etc right persistence is a very important thing and we use it in our day-to-day lives a
[01:55] lot now what is a database when what do we mean when we say the word database the term
[02:05] database is surprisingly very very Broad in the simplest sense any kind of
[02:12] structured any kind of structured storage can be considered as a database for example you have a smartphone and in your phone you have a contact list right
[02:24] of different different people and that list can be considered as a database in the same way if you are a developer you must be familiar with the concept of local storage uh which is offered by
[02:38] every browser so we can check that out right now if we open this the developer tools and when we go application and we can check the local storage and it has some entries right since we are using this website called xcal draw the website has stored some entries in the
[02:57] format of key Value Store it also has a session storage also has a cookie storage etc etc right all these different different types of storage mechanisms they are also considered as a
[03:09] database and even if you take a simple text file where you just jot down notes and you can refer to those notes later on even that can be considered as a very very basic database so if you try to derive the patterns from all these
[03:27] examples database basically means is some kind of system some kind of persistent system which offers ways to create read update and delete data from it right that's a very basic and high level example of database which is not limited to what we mean when we say database in the context of backend systems database is a very generic term
[03:51] which means a persistence layer which provides operations of crud create read delete and update but when we say database in the context of backend systems in the context of servers right in typical developer context when we
[04:09] mention database there what we mean is disk based databases disk based right
[04:16] and by dis I mean hard disk it can be HDD ssds or whatever modern technology of storage we have available but why dis storage why dis based databases because
[04:30] disk storage whether it's a traditional hard drive or a modern solid state drive or also known as SSD is relatively cheap when compared to other means of storage
[04:42] for example when we consider Ram which is also considered as a main memory or the primary memory when we take into account our CPU unit right if you're from a computer science background you must have known that we have a CPU unit which can access the primary memory and
[05:00] it can also access the secondary memory which we also call as dis based memory right which uses either a hard drive or a SSD now Ram is very fast it's called
[05:12] main memory and it is very very fast as compared to the dis based alternative but the problem is Ram based storage it's relatively costly and we don't have
[05:27] as much Supply as you do when it comes to dis based so if you check the configuration of your system whether it is a Windows Bas Linux Mac does not matter if you check the configuration of your system most people have something like 8 GB Ram or 16 GB Ram or 32 GB Ram
[05:46] or if you are on the higher end of the consumer you must be having 64 or Max to
[05:53] Max 128 GB of RAM right but when it comes to hard disk when it comes to a second disc storage most people since hard discs are relatively cheap these days most people they have storage starting from 5 12 GB up to 2 TB right
[06:10] that's the average storage people have in their laptops in their systems right and you can see the pattern we when it
[06:17] comes to the storage space we have limited amount of ram we have limited amount of primary memory but we have a lot of space when it comes to displaced memory or secondary memory and trade off
[06:29] is RAM is very fast when it comes to data retrieval or data saving and disk
[06:36] based storage is relatively slow because of the way the data is stored and because of the way the data is fetched and that's the reason when we use caching mechanisms either in redis or in memory caches etc etc whenever we talk about caching we talk about storage in Ram or storage in primary memory
[07:00] because fetching data or saving data from primary memory from our cache is very very fast when it comes to fetching data from our databases which are disk based storages also known as secondary storage but when it comes to databases the thing that matters most is we need
[07:18] more space and we can do a fair amount of tradeoff when it comes to speed and
[07:25] that's the reason most databases at least when it comes to traditional databases like relational or non- relational databases they are based on disk based storage or secondary storage
[07:38] that's where they actually store the data and the format they store the data the way they store their data all the algorithm surrounding it etc etc that's a very technically deep area and we are not going to cover that in this video we just want to keep this relevant for a
[07:55] backend engineer right on the application Level the only thing you need to know is caching Technologies like redis Etc they
[08:03] store their data in primary memory or RAM and databases traditional databases like POG or mongod Debi which we'll cover next all these relational or non- relational databases they store their data in disk or secondary memory because disk based storages offer more capacity at less price but at the cost of less
[08:26] speed that it is clear we are talking about databases in the context of disk
[08:33] based storage and that too in the context of backend systems right now we
[08:40] come to a term which is known as dbms also known as database management system now what is a database management system just storing our data whatever data we
[08:53] have just storing it in some kind of dis based storage that is not enough of course we also need different different ways of retrieving that data or making changes to that data or deleting that
[09:06] data right all these different different operations that has to be done and that has to be done in a very efficient way since we are talking about hundreds and thousands of GBS of data right so we
[09:19] need these operations create read update and delete operations and that to in a very efficient manner and that's the
[09:26] reason we have softwares we have software systems called as dbms softwares and whose sole
[09:34] responsibility is to efficiently provide all these cud operations to this to the clients or to the users whoever is using it and storing that data of course they also have a lot of other responsibilities like security and scaling the database systems and load balancing etc etc right but on a very high level they have two responsibilities storing the data and
[09:58] providing different different operations to the client or the user primarily CED operations create read update and delete
[10:05] so in a way some of the responsibilities of dbms that we can point out is First
[10:13] Data organization they need to efficiently organize the data so that fetching updating and creating more data etc etc all these operations are efficient second access as I've already
[10:26] mentioned they have to provide methods to do c operations create read update and delete third Integrity now it's a technical term but what it basically means is the accuracy of the data the validity of the data we'll see what all these different different buzzwords mean when we actually go into examples so
[10:49] this just means the data is correct right whatever data that we are storing that data is valid that data is not corrupt so to give you a very high level example it's an e-commerce platform and we want to store all the order details
