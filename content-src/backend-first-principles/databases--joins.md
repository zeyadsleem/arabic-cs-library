---
title: "Joins and what they cost"
lang: en
chapter: databases
slug: joins
order: 41
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6300s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=6300s)
> — from 01:45:00 to 01:50:50 of the recording.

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
[110:49] data and the user profile data from a single database call okay using joints
