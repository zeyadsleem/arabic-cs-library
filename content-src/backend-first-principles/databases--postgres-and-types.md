---
title: "Postgres and the types that fit"
lang: en
chapter: databases
slug: postgres-and-types
order: 37
source: "https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=1990s"
---

> **Lesson video**
>
> [12. Mastering Databases with Postgres](https://www.youtube.com/watch?v=F7Vwp2Xo5Do&t=1990s)
> — from 00:33:10 to 00:55:30 of the recording.

[33:12] different concepts now starting with what are all the different different data types that we have available in
[33:19] postgress I just want to bring this even though just before this I mentioned that we won't be covering the basics of
[33:26] postgress and basics of SQL this video but I feel this is an important piece of information that we have to cover before
[33:33] we proceed so that we don't have to repeat this again when we are actually talking about our backend system right
[33:41] now we won't be going very deep into each data type we'll just do a very high level introduction this is a create table query if you're already familiar with the SQL language then you'll
[33:54] recognize this this is how we create a table in any relational database whether it is POG gra myc etc etc right now we are creating a table whose name is data types demo and these are all the fields which basically means these are all the columns that are going to be in this
[34:11] table for each row right so starting with we have serial what does serial mean it is just an integer data type but each time we add a new entry into the
[34:24] table this will increment the value so by default let's say it starts with zero right the next time you insert a row and if you omit this ID field in your insert
[34:37] statement value of this column for that row is going to be one same way the next time you enter something it'll be 2 3 4
[34:45] right and usually we use serial or big serial so there is another version which basically has more capacity the maximum number that you can store in big serial is a lot higher when it comes to serial so usually when you're dealing with production systems we go with big serial when we want to make ID as our
[35:08] primary key so primary key is basically a unique field using which we can identify a particular row in a table right now serial is an integer which is going to be automatically incrementing with each entry in our table then we have small int we have big int and we
[35:27] have integer all these three are basically integers just that the capacity as I said the maximum number
[35:34] that you can store an integer so this is how the scale works we have integer Which is less than small end Which is less than big end so depending on your need you can either go with integer
[35:48] small end or big end same way we have decimal and numeric which are mostly considered identical you can use either
[35:56] of them they pretty much much behave the same way right and the purpose of this
[36:03] is what does this 10 and this two means is it basically says you can store a
[36:10] number you can store a number in this format right on the right side of the decimal point there will always be two numbers right that's what this two means on the right side of the decimal point there will always be two numbers and what do 10 means is across all these
[36:29] numbers in this complete number across all these numbers in this numerical repes representation the maximum amount you can store is 10 so you can store
[36:41] something like 1 2 3 4 5 6 7 8 dot 9 0
[36:48] right now if you count it we have 10 numbers we cannot store something like three here we cannot add something like this because the maximum we can store is 10 numbers across this whole numerical
[37:01] representation right and on the right side we have two numbers this is what this means and the question mostly people ask is what is the difference
[37:14] between decimal or numeric something like this as compared to something like real or double Precision or float right
[37:21] now the difference is a little complicated floating Point numbers they can be real double float whatever you
[37:28] call them they are represented in a very different manner as compared to the decimal counterparts which we have in decimal and numeric so the thumb rule that you should have is if accuracy is an important aspect for that field so
[37:47] let's say you are storing an information like price for a field like price accuracy is very important right because
[37:54] it is going to be involved in a lot of calculation and a lot of things can go wrong if you have different different representations of the same number in different different systems etc etc right the
[38:07] accuracy is very important when it comes to a field like price so in this case you should always go with decimal right
[38:14] you should always stick with either decimal or numeric but standard says you can go with decimal right so if accuracy
[38:21] is an important aspect then always go with decimal because floating Point representation can have different different values across different different systems because of the way they are stored
[38:33] because of the way they are processed they have a very different algorithm when it comes to rendering or at the
[38:40] same time let's say you have a field like size right and it is a size of a
[38:47] area it can be something like five 67. 8987 something like this right some fractional number some floating Point number where accuracy let's say if 89 87 turns into 9 or 8 9 67 something like
[39:09] this very small discrepancies in the accuracy or the representation of the number does not impact a lot of difference in your systems when you have numbers like this you should go with floating points right now if you have a question like if decimals are always accurate then why shouldn't we always go
[39:31] with decimals and the reason is because decimals always have accurate representation of their value and because floating points don't have that kind of accuracy floating points are considered faster when it comes to storage when it comes to performing different different calculations etc etc right floating points are very fast that is the reason in a lot of scientific
[39:54] computation based domains roting points are preferred as compared to decimals or
[40:01] decimal representations so you should always evaluate what kind of value that you're going to store and if it is not something that is going to have a lot of impact if there are small discrepancies
[40:13] in the representation of the number then you should go with float because they are very fast to process and very
[40:20] preferable in these kinds of scenarios but if it is a value like price or
[40:27] something something very critical where accuracy matters a lot then always go with decimals right that covers pretty
[40:34] much all the floating Point data types then we have a very interesting category which are string categories and we have
[40:42] three types in that we have care V care and text now all these three data types store text that is the similarity between the three data types the difference is when we say car 10 and
[40:56] inside this field if he says store something like AB if you store something like this inside a data type which is declared as this and the length is defined as 10 then what the database system will do is it will pad extra eight spaces in that field before saving because we have defined the length is 10
[41:21] and it is a care data type right that is the property of character data type whatever length that you have defined does not matter the actual value that
[41:34] you're are trying to insert it will always try to store the same length if you don't provide the same length then it will just pad some empty spaces right inside whatever way it is represented it will add some empty spaces and it that's how it will store it and that is the
[41:51] reason people came up with another standard which is called Vare also known as variable character now the way it works is when we say the length is 255 what it means 255 is the maximum length
[42:05] that you can store in this field but if you store something like this AB then
[42:12] the length will be two right it won't add Extra Spaces just to make a for this 255 length if you store a smaller value
[42:20] then it will be two if you store something like a b c d then it'll be four etc etc right depending depending on what Valu are actually being inserted into the database it will adjust itself just that the maximum amount the maximum
[42:38] number that you can store is 255 you cannot exceed that if you do then you will get a database level error now the
[42:46] last thing is text which is a very modern alternative to Ware so imagine Vare without any length field basically any amount of text a text of any length that's what text means you don't enforce any length on
[43:04] this field you can store a text of any length usually it has some kind of upper limit like 250 MB or something something you can do your own research for that but yeah and when we say 250 MB of text it is very very very long text right
[43:22] usually we won't be needing that much but that's what it means now the question is when you want to store a
[43:29] string which one you should go with the first thing is never choose care right it it is a very old standard people used to do it way back so either go with varer or text you can use care if you know beforehand that the length is
[43:47] always going to be the same right it cannot be variable so let's say you are storing the codes of all the days of a week so the values can be M Mo or Tu or
[44:01] W Etc you get my point right if you have a requirement where you know that you have all these values and all of them have the same length then you can go with a data type like Car 2 and this way you won't be wasting a lot of space
[44:20] because of the variable length of different different entries of the data right only go with care if you have a use case like is but if it is a general text let's say name of a customer name of a product etc etc or a description Etc ET then either go with Vare or text
[44:38] now how do you choose Vare versus text what I believe personally is you should always go with text because if you go explore the documentation of Whois they
[44:52] themselves recommend that always use text which is the model alternative of Vare without length because most people
[45:00] what they confus with is if you use Vare with 255 this is going to perform better
[45:08] as compared to a field like text or you cannot index a field uh we'll cover index shortly but people believe you cannot index a field of type text there are a lot of misconceptions around this because other databases databases like MySQL SQL Server sqlite they have
[45:26] different different conventions the way they operate the way they function are very different from postgress and when
[45:34] people switch between different different databases they get confused or they are misguided so if you explore the
[45:41] official documentation of postgress they recommend that always go with text there is pretty much no performance difference
[45:48] between Vare or text and the second thing which is my personal opinion that using something like Vare 250 which is by the way a convention from myql that people from myql which was a very popular database and that has a
[46:07] Convention of using Vare 255 and that's the reason a lot of people still use this and
[46:14] 255 is at least when it comes to postgress 255 has a meaning in the
[46:21] context of a mySQL database but when it comes to postgress people just use the number 255 as a random number right it has no meaning whatsoever in a postgress
[46:33] database and people just use it without thinking just because the way it has always been done and that's why I personally believe instead of going with a random number like 255 go with text
[46:47] and and the reason is let's say later on you want to increase the length for some use case let's say you are dealing with a field called description and you just set the length is 255 as V so later on
[47:03] you want to increase the length so to cater to that requirement you have to do a database level migration which affects
[47:11] a lot of data and a lot riskier of course migrations are performed on a day-to-day basis but still you should always avoid a database level migration if you can right and that's the reason using something like text and enforcing the length for whatever it is on your
[47:27] application Level and since we are not in the data engineering domain we are not in the data analyst domain people in
[47:35] those domains they usually deal with SQL directly right they have some kind of interface and they write SQL directly and they see the result of the SQL data directly etc etc right SQL is their first point of interaction but as backend Engineers when we are dealing
[47:52] with backend systems we usually interact with SQL databases through a driver right we have different
[48:01] different drivers depending on what programming language that we are talking about and that's how we interact with the database through a driver and we have a lot of application code when we are dealing with the data that's the
[48:14] reason we can enforce the length or whatever constraint it is on the application code so that our database migrations all the database system database statements are simpler to read and simpler to maintain so let's say someone new someone new comes over and
[48:33] they look at this they see vat 255 and they think that this has some meaning even though the person who just created it they just added it without thinking
[48:46] right it is just a random number for them but if someone new comes over they will think there is some meaning to this number or there is some meaning to this 10 number they will try to understand and where this is coming from and since
[48:58] there is no documentation they'll try to dig through the code Etc ET there's a lot of headache that comes with it
[49:05] because a number a number like this a number like this this represents that it has some kind of meaning even though it doesn't most of the times right so instead of this if you go with just text then it is a lot simpler to read a lot
[49:23] simpler to write these migration statements all the SQ statements because you won't have to think about these lens
[49:30] and all and if someone new comes over and they read it they just think that it is a text field it is a character field right there is no extra meaning to this so those are some of the concepts surrounding string Fields string data
[49:42] types in post moving on we have Boolean we can store true or false in this field
[49:49] we have date we can just store the date in this and we have time where we can store the time right in hour minute
[49:57] seconds format then we have time stamp for storing the information of date and time at the same time then we have time stamps with is extra Zed at the end which just means store the time zone information also in this so it will store time stamp and a time zone
[50:16] information then we have interval for storing like 10 days or one week etc etc right those kinds of datas then we have uu ID U ID is a very a popular choice when it comes to making table primary keys right because of their Ur flend and
[50:33] their unique nature so that's the reason posg offers a native uid type right inside the database then we have Json
[50:40] and Json b as I have mentioned before postgress offers native Json and we have an extra type which is called Json B also known as Json binary and the primary difference between Json and Json
[50:53] B is when we use a field called Json this will be stored as a plain text a
[51:01] plain text with the key value format that we usually see when we are reading Json but when we use this Json B this
[51:11] will be converted into a different format postgress will serialize it into its own native Json format for efficiency purpose so that it can perform better it can perform a lot of query capabilities etc etc right there something that is limited to postgress it is not an SQL standard and most of the times you should go with Json B because of the performance advantage
[51:35] that it offers then we have the aray types you can store an arrow of different different data types right store an arrow of integer you can store an AR of Json date time Etc whatever all the different different data types that we have then we have some other random data types like storing Network addresses Mac addresses and geometrical
[51:54] points XML etc etc that we don't really use on our data basis but if you do want to use it you can explore the official documentation and you'll find more information on that and this is how we insert data into our database we write insert into the table name and the Order
[52:12] of the all the fields that we want to insert the data in and then we provide all the values in the same order that we wrote Our fields in right and this is how we are inserting all the data this
[52:25] is an example example small integer this is an integer big integer as you can see it is a lot higher than a normal integer then we have decimal we have real double Precision which basically floating Point representations then we have character Vare and text and we have bullan we can
[52:45] either pass true or false here we have date we have time and hour minute seconds format we have time stamp where we have the date and the time we have time stamps you have date time and the
[52:57] time zone information then we have interval have uid this this is what a typical uid looks like we have Json Json
[53:04] B and while inserting even though Json and Json B looks the same but postgress serializes Json B into a different format for faster processing and faster retrial right then we have array then we
[53:18] have IP addresses Mac addresses geometrical points and XML etc etc right all the data types that we basically saw
[53:25] and that's pretty much all about about all the data types that we are going to deal with as backend engineers in a typical database system next up what we are going to do is we are going to design the database of a project management platform in the previous
[53:44] video we created the apis we designed we modeled the apis of a project management
[53:51] platform similarly to understand different concepts of databases and and different relevant Concepts not just theoretical concepts are very Advanced concept that we don't necessarily use on a day-to-day basis but very relevant Concepts in database systems especially in postgress we are going to design a
[54:09] database of a project management platform and we are also going to write queries for different different apis
[54:16] using the same databases now before we get into that just want to bring up one topic which are known as migrations in systems especially in production systems
[54:29] you don't necessarily just open a software like table plus and you just
[54:36] start writing queries right you cannot do that because if something goes wrong or even if something does not go wrong but there is no way to track what all changes that are applied to a particular databas over time or who applied it right there is no way to control the version or the control the state of the
[54:59] databases across different different times right and that is the reason most database systems follow something called
[55:06] as database migrations now database migrations are basically different different files let's say we have 1. SQL we have a folder which are called migrations inside the folder database right you have a folder structure like this you have DB folder inside that you have migrations and inside that you have different different files you have 1
[55:29] dsql you have 2. SQL you have 3 dsql etc etc right and in each file you have a
