---
title: "Frontend API contract benefits"
lang: en
chapter: part4
slug: frontend-api-contract-benefits
order: 4
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=286s"
---

> **Chapter source**
>
> Video: [Deploy a Full Stack Task Management App Go + React (Backend, Frontend, Postgres, Redis, Cron, S3)](https://www.youtube.com/watch?v=wdoIff5GjFc&t=286s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[04:47] go into apps then front end. This is what the front- end code base looks like. There's a simple react app. We are

[04:54] using beat and react router. And if we go inside API and inside API we have a file called index.ts. And in this file

[05:02] we have a custom hook called use API client. And what it does it uses this function called init client which is

[05:11] coming from ts rest. And using this function we can pass our API contract which is coming from our open API package. Since we are using a monorreo

[05:19] setup. This is the benefit of that we can import different different packages to our apps or into different different packages. We are importing our whole

[05:27] contract which is this contract which contains all the other contracts like health, to-do, comment, category etc. We can import that and first what we are

[05:36] doing we have a hook called use API client. We are retrieving our token using this get token function which is

[05:43] provided to us by clerk. Clerk has a lot of useful functionality when it comes to a react app. So we are using this custom

[05:52] hook called use o which provides us a function called get token using which we can retrieve our current token and

[05:59] inside this init client function. The first parameter is API contract. Of course, the whole uh TS rest base

[06:06] contract that we are passing. In the second parameter, we can pass a few configs. For example, the base URL, the

[06:14] base headers. The base URL is empty here because that is coming from our contract. We don't have to pass anything here. Same way base headers by default

[06:22] it is application JSON. Since most of our API data is going to be dealt with JSON. Then we have a third entry which

[06:29] is API. Inside this also what we're doing we are retrieving a token and we have a function called make request which basically does an axio request by

[06:38] passing all the configs from our contract for example the method the URL which is coming from dstructured

[06:46] arguments is path method headers and body and after we have all of these we make the request and whatever data that

[06:53] we get we return it to whoever is calling this function. Now after we have this set up, let's see how we are using

[07:01] this. We go inside hooks. Let's say use to-dos query. Let's get rid of this since we are not using it. And also I

[07:08] guess this one and this one, right? Let me show you how we are using it. We have a function. Let's say we want to take a

[07:17] look at this function. If we want to call the API of getting all to-dos, basically the pagenated response of

[07:24] getting all to-dos. This is how we can use react query to even add more features on top of our DS restbased

[07:32] setup. So we have a custom hook here which is called use get all to-dos which takes a query query parameter which is

[07:40] coming from the caller whichever react component is using this hook. It can pass an optional object called query and the type for that query is derived

[07:48] directly from the contract. So if we click here this is the type of this query. This is coming from T requests.

[07:53] Now what is T request? If you go here, we have a utility type called server infer request which is coming from our

[08:01] DS rest package. And inside that when we pass our API contract, it gives us the types of all our requests, all our

[08:10] requests from all our APIs. And all of that is saved in one single type which is called T requests. Then we use this T

[08:16] requests here. And if we want to derive what is the type of the query parameters of our get todos API then this is how we

[08:26] can do that. Inside t request we pass to-do then get todos and then query. If you hover over this we have the type

[08:34] which we defined in our open API contract. Okay. Now going back this is the type of this. Here we are initializing our API client which we

[08:42] defined in the index file. And finally this is our react query hook. The query key we have defined elsewhere is just a string called all to-dos. And we are

[08:51] passing query for caching purposes. And this is our function. The query function which is actually going to run. And if we click on this is what it looks like.

[09:00] It uses this API client that is passed to this function. And inside this it's accessing the to-do object inside that

[09:08] get to-dos and then it's passing the query. If the response is 200, it is returning rest.body body otherwise this

[09:16] throwing whatever error is coming from here and if you hover over rest dot body it's the type that we had defined in our response schema and this is what I was

[09:25] talking about let's say from API you want to check what all endpoints are available then when you type dot these are all the endpoints that we can access

[09:34] from this singular API object the frame so from here we can enter to-do then again we have access to all our API

[09:42] endpoints that we had defined And in our open API package here we can pass get to-dos then the query object. And this

[09:49] is the benefit of setting up our open API contract. This way we have multiple benefits. The first one is of course the

[09:57] automatic open API.json generation using which we have a very clean interface using scalar to test our APIs before we

[10:05] even have our front end. Second when we have our front end we can use the same contract. It's a onetime effort. We can use the same contract to get this very

[10:14] nice types safe experience throughout our front- end application. Great. And that's pretty much all about front end.

[10:19] We are not going to discuss more on that. So let's get on to writing our integration tests for to-dos module. For
