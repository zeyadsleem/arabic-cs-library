---
title: "Client validation for people, server validation for integrity"
lang: en
chapter: validation
slug: client-vs-server
order: 25
source: "https://www.youtube.com/watch?v=qedj_JjjL-U&t=2333s"
---

> **Lesson video**
>
> [9. Validations and transformations for backend engineers](https://www.youtube.com/watch?v=qedj_JjjL-U&t=2333s)
> — from 00:38:53 to 00:42:48 of the recording.

[38:53] which means user experience frontend validation is not for security or data Integrity it is for user experience we want to give some immediate feedback to the user that something is wrong with the data and the data that we are expecting does not match the data that
[39:11] you have provided it is not about security backend validation which we do that is for security and data integrity that's the reason it does not matter what kind of validations your front end does whether it does or whether it doesn't because a typical server can
[39:36] have different different clients it can have a uh very convenient web app which can do different different types of validation but as we saw it can also have a API client based interface for example something like Postman or something like insomnia right there there is no concept of validation right
[39:54] because we are directly interacting with our apis there is no front-end interface that acts as a proxy to our API which acts as a user interface right in that case there is no front- end validation at all so if the backend depends on the
[40:10] front end validation for security purpose or for the data Integrity purpose our server will break when the client changes that's why this is a very important concept when we are talking about validation and transformation it does not matter what the client is when you're designing your apis you have to
[40:30] be as strict and as specific as possible in your server side validation logic without thinking of what the client validation will look like because as I said client validation is for the user experience but server validation is for security and data Integrity now for all
[40:48] the API examples that we saw earlier in the API client insomnia we also have a we also have a complimentary front end interface to deal with those apis for all the different different types syntactic semantic type uh transformation and complex now let's see how front end and backend validations
[41:08] work together now inside this let's provide some email let's say some email let's provide wrong values first then we can see whether it works or not the phone number also let's provide some 1 2 3 4 5 and date we already have a date
[41:27] set Lector so we can choose any date now let's do submit in this case we did not make any API calls yet because the front end detected that there is something wrong with this field and it is a front end side validation it is the client
[41:42] side validation now to satisfy this we have to make this a proper email we can WR this gmail.com and then when we do submit we do a proper API call and when we see the payload it is sending the this and in the preview it is getting this and it is
[42:00] a getting a 200 response is a success response this is how client side validation and server side validation work together the client side validation provides a proper user experience provides immediate feedback to the client to the user and the server side validation performs different different
[42:21] Security checks and it is a mandatory validation which has the purpose of security and data Integrity but the front endend validation has the purpose of user experience and providing immediate feedbacks now that's pretty much all there is to talk about validations and transformation it's not
[42:37] a very complex topic or a very large topic just a set of rules and guidelines to follow when you are designing your apas
