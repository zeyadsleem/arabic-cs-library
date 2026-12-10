---
title: "Text and binary formats, and the rules of JSON"
lang: en
chapter: serialization
slug: formats
order: 16
source: "https://www.youtube.com/watch?v=vzg90tY3uM0&t=620s"
---

> **Lesson video**
>
> [7. Serialization and Deserialization for backend engineers](https://www.youtube.com/watch?v=vzg90tY3uM0&t=620s)
> — from 00:10:20 to 00:16:54 of the recording.

[10:20] have a lot of different types of databases we have relational right we have non- relational in relational we have postgress we have MySQL we have sqlite right same way in non- relational we have mongodb we have Dynamo DB from AWS a lot of different options for
[10:50] databases but in this playlist we'll go with post gra right it's one of the most popular relational databases and is used by a lot of companies and mostly the first choice these days for a lot of startups and Enterprise servers in the same way we have different types of
[11:10] serialization Standards serialization standards and we will go with a popular one the one that gets used I won't give a number but if I had to given number I'll say 80% of the time which is Json is one of the most popular serialization and deserialization
[11:38] standards that gets used for client and server communication we have other standards for serialization der serialization that does not necessarily gets used for HTTP communication but definitely gets used for serialization for example we have yl we have XML and inside serialization standards these three including Json and
[12:04] XML yaml these things are called text based serialization right we have another type of serialization standard which is called binary format binary format and in binary format we have all again different types and the most popular one is called protuff we have other formats also like
[12:37] a etc etc for serialization standards we have text based and binary format and inside text base we have different types called Json yaml XML and for now we will only focus on Json since that's the most popular choice for sttb based communication between clients and
[12:56] servers now that's clear let's jump into Json and this is what a typical Json object looks like so to give you a little context Json stands for JavaScript object notation and you can read more about Jon's history and its Evolution from other resources but just to give an idea
[13:20] of Json from the looks of it and from the behavior looks very similar to a JavaScript object and and that's why you can understand why it's name like that JavaScript object notation but it is not limited to JavaScript and it is used everywhere you
[13:39] will find Json in configuration files and of course uh during HTTP rest API transmission between clients and servers you will find Json in log file Json is a very popular choice for logging application data or server data during runtime it has a lot of use cases for
[13:56] this use case we are going to focus on transmission of course this is what a typical Json looks like in the looks of it you can understand it's completely human readable and that is one of the strong points of Json it was made to be
[14:08] human readable and the data types are also pretty fundamental if you are even a little familiar with different programming concepts for example things to focus here is we have a starting CIS and then ending one and all the keys are inside double codes so this is one rule
[14:26] you have to follow the keys will be inside double Cotes and they will be strings you cannot make any other data type as a key keys will be inside double codes and there will be strings and in the value it can be a string or it can
[14:40] be a number it can be a bullion or it can be an array or it can be another object right Json can be a nested object also for example let's say you have here an address field inside the same Json you have a column here and you can start
[14:57] another crais here you can write country you can say it's a string it's India and your phone number right phone number and it can be a number something 3 4 5 6 and you have to provide an ending CIS right this is the typical structure
[15:20] of Json that's all there is to it uh you would find a lot of Concepts in Json these are the things you have to remember there has to been starting Braes and ending craes and the keys will have to be inside double quotes and
[15:35] there will there will be strings and in the value you can provide an string a number a bullion or an array or a nested object which will again have the same characteristics of the initial object right there'll be Keys which will be inside double quotes and there'll be
[15:52] strings and they will have values again in the same characteristics so that's all you need to know about Json this is one of the most popular serialization standard that we use during client and server communication so let's just see a simple demo in fact
[16:12] let's just see our earlier demo that we saw in the previous video and this time we'll focus on the request and response format the serialization and deserialization format and see how it looks like pretty much looks like the same thing that we saw here but let's
[16:27] just see in a real environment here we have our BP Su interface and this is the earlier demo that we saw in our previous video but this time we'll hit an API and focus on the data format that gets transmitted and the data format that
[16:42] gets received from the client and from the server so let's just hit the post API that was here post books and let's go to http history and open this
