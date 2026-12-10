---
title: "Where validation sits in the request"
lang: en
chapter: validation
slug: index
order: 22
source: "https://www.youtube.com/watch?v=qedj_JjjL-U&t=0s"
---

> **Lesson video**
>
> [9. Validations and transformations for backend engineers](https://www.youtube.com/watch?v=qedj_JjjL-U&t=0s)
> — from 00:00:00 to 00:11:00 of the recording.

[00:00] validations and transformation this video is just about keeping a set of things a set of rules or guidelines in mind while you are designing your apis these are mostly related to data integrity and security that's where validations and Transformations come into play so let's understand where
[00:22] exactly do we use it this we have already discussed in a typical backend architecture we have different different layers of execution so the bottom layer is mostly called the repository layer which mostly deals with database connections and database uh query executions and insertions deletions and
[00:44] everything uh related to data it could be a traditional relational database or it could be redis or any other kind of database a some kind of persistent storage and above that we have our service layer service layer and this layer typically deals with executing
[01:04] your business logic different different things that you might do in a typical API execution right so it could be calling one or two repository methods and sending a notification to different different devices and sending an email to users and storing data and making a
[01:28] web hook call etc etc service basically defines all the functionality that an API call usually has a typical service method calls one or more methods from repository layer to interact with the databases above that we have our we have controller layers okay and in this layer
[01:52] uh it calls whatever the method that is defined in the service layer which executes all the business logic it calls the itory methods uh and it sends email notifications whatever everything that an API is expected to do and all the data that the API is expected to return
[02:10] so all of that responsibility falls upon the service layer and the controller layer calls the service layer whatever method that is associated with that particular API it calls that method and whatever data is returned from that service method is returned to the user in that HTTP connection the reason we
[02:34] separate out controller layer and the service layer is because we want to keep the HTTP related stuff in a different layer HTTP related stuff as in uh what error code to return or what uh success code to return to the client and what what format the data is expected to be
[02:55] returned in that API and what are the validations that we need to do that we'll see soon and all this data related stuff and all the HTTP logic related stuff we want to separate out into a different layer that's why we keep the controller layer it deals with all the
[03:14] data that comes from clients and all the data that goes out to the client and internally it calls the service layer and service layer internally might call the repository layer and it might not depending on the requirements and that's how a typical API call looks like it it
[03:33] reaches the controller layer and controller layer interacts with the service layer service layer interact with the repository layer and whatever data is returned from the service layer is returned to the user whoever is making the API call this is a very simplified execution call now where
[03:50] exactly do we have validations and transformation ideally validations and Transformations happen somewhere here at this point point the the point where the data that is sent by the client it is typically a Json payload and the point where the data reaches the server which
[04:15] is the control erer it first it goes to the route matching algorithm whatever route is matched it calls the respective controller method of that route whatever controller method is assigned to to that route matching pattern now after the route is matched and before we start
[04:36] executing whatever business logic we have in the controller layer the first step that we do is the validations and Transformations at this point at exactly this point before any significant logic is run or executed in the controller layer before calling the service methods or before executing the business logic
[04:56] this is where we do validations and transformations what is the idea behind validations and transformation why are we talking about it so imagine this is our server and we have different different clients all over the world different different users and all of them make API calls they make HTTP
[05:18] connections and they make API calls to the server now the idea behind validations and transformation is whatever data whatever Json payload these clients are sending whatever query parameters whatever query parameters these clients are sending or whatever path parameters also any kind of data it
[05:39] can be Json payload it can be query parameters it can be path parameters it can be headers whatever all these kinds of data before they enter into our server the first entry point which uh as you know after the route is matched and it calls the associated controller
[05:58] method before before that happens we want to make sure all this data the Json the query parameters the path parameters all these data are in the expected format they are in the expected format which means we want to make sure that whatever data this particular API needs
[06:16] the user is sending that data in the exact format that the API expects in which means let's say it's a Json payload and we want a field called name we want to field call named and we have this requirement for this API we are
[06:35] expecting one Json payload in the request body and inside the Json we are expecting a field called name which is a string and there could be other restrictions also we want a string whose length is between five characters to 100 characters and it we can be as specific
[06:55] as possible but that's the basic idea now if if we have an API that has a requirement like this we want to make sure that when the data reaches and before we start executing before we go into the service layer before we start calling the database methods we before
[07:12] we do anything significant we want to make sure that the structure of the data is in the exact format that we expect so when the Json reaches at this entry point we execute our validation and transformation pipeline so which is basically basically a middleware
[07:30] function or some kind of utility function that we use that we reuse in every API and we provided a a particular schema that we want to validate against which makes sure it goes through all the fields of that Json so we are saying we
[07:47] are expecting field call name so it checks whether there is a field call name in that Json payload then it sends an error right away to the client that the name field is required which is not provided in the Json payload in the same
[08:01] way if the name field is present then it goes one level deep it checks the value of the name it checks whether the name field is a string or not whether we are sending an array uh in the name field when the AP is expecting a string then
[08:16] it checks the type of the data if the data is string or not if it is string then it continues if it is not a string then it sends an error message to the client that they're expecting a string but you are sending an error you are
[08:29] sending a bullion whatever the data the client is sending out then if that value of that name field is string then it goes inside it checks the length of the field uh the length of the value so our requirement our the Restriction that we
[08:45] have put on this field is the length should be five characters to 100 characters and if the condition does not satisfy if the client is sending a huge field if it is sending a whole paragraph then we immediately send an error that the length is too long similarly if the
[09:04] client is sending a two character string then we also send an error that the expected length is not matched whatever the customized error message is now the whole idea is with this example we just made sure that this payload this data structure that this API needs to do
[09:25] whatever uh database operation it needs to do to execute what whatever business logic it uh needs to execute we just made sure that the data is at least in the expected format and the reason we do it at the entry point is because we
[09:41] don't have any unexpected state or our system does not break under unexpected circumstances and by unexpected I mean let's imagine we did not have this validation Pipeline and the client sent this payload we the client sent this Json with name as value zero instead of a
[10:03] string it send the value name as zero now what happened as in our previous demo as you know here we are doing validations let's say we did not do validations here so the data reached here the Json with this value name as zero the data reached here in the
[10:24] controller layer and since we are not doing validations the controller layer in turn call a service layer and It executes Whatever the business logic is and the service layer in turn calls a repository method we are uh creating a new document we are creating a new row
[10:40] in the database for some kind of entity let's say it's a book name so we are expecting the name of the book and depending on that we are creating a new row in the database now because we did not do validation at the entry point of
[10:54] our server now what happens is the data reaches here up to the repository method
