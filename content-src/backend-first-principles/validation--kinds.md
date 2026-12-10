---
title: "Syntactic, semantic and type validation"
lang: en
chapter: validation
slug: kinds
order: 23
source: "https://www.youtube.com/watch?v=qedj_JjjL-U&t=660s"
---

> **Lesson video**
>
> [9. Validations and transformations for backend engineers](https://www.youtube.com/watch?v=qedj_JjjL-U&t=660s)
> — from 00:11:00 to 00:21:49 of the recording.

[11:00] and the repository method executes the database query it's some kind of insert query and it inserts this name into the new books table because we are creating a new book with the name that the user has provided with now usually in relational databases we have data type
[11:20] constraints when we are creating a table we usually tell the database what the type of the data is going to be for that field now when creating the books table we must have done something like this we created a column and the name of the
[11:37] column is name it's a bit confusing but for the sake of this example the name of the column is the string name and the data type for this is let's imagine it's a postgress uh database we can say the data type is text and it is not null
[11:54] okay and since this is the database level constraint for the data type which is a expecting a string in the postgress nomenclature it is expecting a text data type now since we are inserting a number data type since the client provided us with a number value we executed this
[12:14] insertion operation with the value zero now what happens the database call fails of course postgress uh validates all the data types before doing any kind of operation and the database called fails depending on the error handling situation of the server the client will get a 500 which means internal server
[12:38] error which basically says something went wrong in the server something unexpected happened in the server now that is a very poor user experience to have in a basic form API now this is why we want to make sure whatever data that the API needs that the service method
[12:58] needs we want to make sure at the entry point that it is of the exact same structure of the exact same restrictions that our business logic needs before we do anything significant with it so that if the data does not satisfy those constraints we can send an error code of
[13:19] 400 which means bad request by the client we can say the data that you have sent does not satisfy our constraint so you have to read try with the appropriate data formats that is the need of validations to show a simple example of how validations look like we
[13:39] have a server running in this address in Local Host and we are making an API call this is insomnia we can use this tool to make API requests and we are making a post request to this endpoint / API / valid SL syntactic and in the body we
[14:03] are sending a empty Json payload now if we execute this we get this error which are a set of values in an array it says it the API is expecting three Fields one email one phone and one date and all of them are required and since we are
[14:22] sending an empty Json payload the API is throwing as an error right away that these three fields are required and you are not providing them now if let's go ahead and provide these fields so we write email let's provide some random string for the email part and then we
[14:44] have phone the phone also let's do some number random number and then we have a date the date let's provide a date let's say a date 2025 11 5 01 11 and if we execute this we get two errors that the email is invalid
[15:12] invalid email format and in the phone field it's saying it's expecting a string but it received a number okay so let's go ahead and satisfy these constraints for the email structure we can just do test.com let's go ahead and now the email field is satisfied it just says
[15:31] for the phone now for the phone let's make this string and if we run this the success code is 200 now there are different types of validations and these are not strictly the types there could be of course more number of types depending on the requirement but
[15:51] overally these are the three types that you will encounter most of the times the first one is syntactic what is syntactic IC validation in here we have validations like validating whether a provided string is an email or not which means the validation algorithm whatever
[16:11] depending on the whatever language you using whatever library that you are using that validation logic that validation algorithm will check whether the provided string satisfies this particular structure emails have this particular structure that there is this initial value let's say this called First and there is
[16:32] this character special character which is at the rate and there is a domain which typically follows some name followed by some top level domain which can be Orco doin anything there are like thousands of different types of domain name the email follows a typical
[16:53] structure like this so This validation algorithm will check whether this provider string for follows this structure or not if it doesn't it throws an error similarly validating phone numbers also follow into syntactic validation because that also has to follow a particular structure it can be
[17:12] the country code followed by a 10 digigit number and it can be any country codes a list of country codes all over the world and depending on the country code how many digits follow the country code those types of valid they fall under syntactic validation in the same
[17:31] way we have let's say dates dates also have a particular structure and they also fall under syntactic validation whether a provided string falls into this structure whatever structure that AP is expecting let's say it expects in this format the year then month then day
[17:52] so whether this string follows this structure or not these are the some examples of syntactic validation then we have semantic validation semantic validation basically means whether the provider data makes sense or not for example let's say we have a form for data birth in the front end and the user
[18:13] can provide it the data worth and the back end will save that in database through the API call now we want to make sure that whatever data that user provides whatever date the user provides it makes sense in a semantic way which means user cannot provide a date which
[18:33] is in the future let's say today's date is 111 2025 and if the user provides a date is like 1301 2025 which does not make sense right your date of birth cannot be in future so validating these kinds of patterns in data falls under semantic validation we
[18:57] want to make sure that the data whatever the data is provided by the user makes sense in a semantic way in the same way if we have a field called age which takes the age of the user and if the user provides an age let's say
[19:15] called 365 so our validation pipeline should reject this because an age 365 does not make sense at least not yet it might in the future but as of now this a does not make sense in a semantic way so these kinds of validations follow under
[19:33] semantic validation now the third type is type validation type validation is our basic validation of validating whether the data type match or not so whether the particular field is a string or not whether it is a number or it is a bullion or it is an array or a custom
[19:55] Json payload and that Json can have other primary data types like string number bullion array etc etc so these kinds of validations are called type validation so overall these are the different different kinds of validation that you will encounter uh while you are designing apis and as I said these are
[20:16] not things that you should that you need to understand or you need to remember these are the things that you just have to keep in your mind while you're designing your apis like how strict you want to be with your data and how strict you want to be with your
[20:34] validation Pipeline and how specific you want to be and since the title of the video also contains the term transformation let's talk about transformation now as I said before reaching before reaching our controller layer whatever data that is coming from the user needs to go through this
[20:56] pipeline is called the validation and transformation pipeline now validation we have already understood which basically means uh confirming whatever data that the a is expecting the user data satisfies that structure and validations can be as specific as possible and as lose as possible depending on the requirement now that is
[21:21] validation now transformation means we want to execute some operations on the data that is provided by the user depending on the success or failure of the validation pipeline or any other default executions now that is a little complicated to get our heads around so
[21:40] let's see an example so in a typical pated API we send different different query parameters in the API in the query
