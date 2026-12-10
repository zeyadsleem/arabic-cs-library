---
title: "Serialization on the wire"
lang: en
chapter: serialization
slug: on-the-wire
order: 17
source: "https://www.youtube.com/watch?v=vzg90tY3uM0&t=1014s"
---

> **Lesson video**
>
> [7. Serialization and Deserialization for backend engineers](https://www.youtube.com/watch?v=vzg90tY3uM0&t=1014s)
> — from 00:16:54 to 00:21:48 of the recording.

[16:54] one and let's expand this and go to the request and L this is a post request and we are calling this path API SL books this is the data that we are sending so let's just focus on the request first here we can see our earlier discussed
[17:11] Json format we have a crais and we have all the keys that are double CED and those are strings and we have a number here and two strings like ID title and author this thing gets transmitted over the network so now one thing that I want
[17:29] to mention here is if you went deep into the OSI model so you must have come across that from application layer to it gets converted into Data frames and etc etc it gets converted into IV packets and there is transmission layer and in the end it gets converted into bits with
[17:48] 0 one 01 stuff stuff Network related stuff right so as a backend engineer the thing you have to focus here is the mental model you should have is you can assume that you have this client and you have this server right the client has to
[18:06] adhere to a particular standard let's say this is Json and the server has to understand this standard called Json we transmit this the server understands this and returns some data again in Json format with respect to your knowledge of OSI model which has different different
[18:25] layers which the data gets converted into different different formats from data frames to IP packets to physical bits that gets transmitted D with voltage signals over Optical F etc etc the mental model to have is in application layer gets converted into Json as a backend engineer you don't
[18:44] that's all your responsibility is does not matter what format it gets converted into after this point that is not of your concern so it gets converted into different different formats and then in the end 0 1 01 and then again it reaches the server reaches 0 1 01 that's it
[19:00] reads all the bits and does all the network related stuff then it again gets converted into Json only in the server side also does not matter what the intermediary steps convert the data into that does not matter before receiving before in the receiving end of the
[19:16] server the data again gets converted into this Json format only and the server only gets to read the Json so you don't have to worry about all the intermediary steps now that's clear this is the request Json that the client sends and the server understands this
[19:35] and it takes this ID and all these information and adds it here and responds with another Json right it's another Json so again we have the opening calias and ending calias we have one key which is an array and each array has an object
[19:55] again it is also in Json format you can see all the keys are in double codes and it has values in number and string formats and this is an array and it's received by the client and the client understands it and if you see here we
[20:11] are rendering it here so the client is able to receive this data from the server and it is able to make sense of it it is able to pass it and it is able to render it in its own way right in this case it is Javascript but it can be
[20:26] PHP also etc etc right this is how Json flow looks like in client server model in real life scenarios it does not have a lot of Concepts realizing in dis realization do not have a lot of Concepts it is a phenomena in the backend world that that exists you have
[20:44] to know that it exists and Json getting transmitted by the client to the server the server passing it understanding it making sense of it and responding with appropriate data to the client and again the client passing it understanding it making sense of of it this whole flow is
[21:00] called serialization and der serialization so again to summarize serialization and deserialization are the techniques using which data is converted into a common format a standard format so that clients can send data to the server in that format and the servers can receive that data make
[21:27] sense of pass it and perform the business logic and send the data again in that common format so that the client can again do the same thing realization and dation are basically dealing with standard format so that data is understandable across domains and language that's all there is to it in
[21:45] serialization and deserialization
