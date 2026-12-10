---
title: "Route versioning and deprecation"
lang: en
chapter: routing
slug: versioning
order: 14
source: "https://www.youtube.com/watch?v=SubuU1iOC2s&t=1139s"
---

> **Lesson video**
>
> [6. What is Routing in Backend? How Requests Find Their Way Home](https://www.youtube.com/watch?v=SubuU1iOC2s&t=1139s)
> — from 00:18:59 to 00:24:04 of the recording.

[18:59] fire these two apis and we'll jump into the concept of that okay so if you look into this so this looks pretty much like our earlier request except it has this keyword which is V1 it it says API slv1 SL products and if you look at the
[19:21] second request it says V2 right so this is called route versioning it is a very common practice in API endpoints uh servers which has a rest API uh interface and the the use of this is if we look at these two requests and responses for that we'll understand why
[19:44] do we use versioning in servers right in API endpoints if you look at the response of this we are saying / API slv1 products and this is what the response looks like it has field data and and it has an array and each array
[20:01] has an object Json with ID name price ID name price right and in the second request which is the V2 request we have again data and we have ID title price right in the first one we had ID name price in the second one we have ID title
[20:20] price and now it is a pretty trivial example usually the use of versioning is let's say you have an API endpoint and you are returning data in a particular format right and later on new requirements came in let's say you were earlier serving a web app and future in
[20:37] the future you are serving a react native app right an Android app or a flutter app for that entity or that device you had to change the response of your data so your first option is changing the whole route right changing the whole route matching part so let's
[20:51] say you can say/ API SL new products right or what you can do is you can add that to your versioning you can say in the version one of our API we were serving responses in this format and new requirements came in and in version two
[21:06] we are serving in this format one thing it expresses your intention very clearly you have the version one of response your version one of response and you have version 2f response the second part is you did not have to change your whole route you did not have to do/ API SL new
[21:24] products using this versioning concept you can even eventually deprecate V1 you can let's say uh send a notice to your front end Engineers that after the V2 is released V1 is deprecated so in the next release all the engineers can eventually migrate to V2 so they have this window a
[21:45] particular window where they have the opportunity to migrate the request endpoints to the V2 format and eventually you will completely get rid of V1 and you'll make the V2 to V1 right so you have a very stable and complete workflow to add new structure to your
[22:04] API endpoints add breaking changes to your API endpoints using this workflow and your engineers your client have window where they have the opportunity to migrate into the new structure that's the use of route versioning and deprecation in the end we have something called catch all route so if we hit
[22:26] this and if we look at the request and in response so we what we are doing here is we are sending requests to a route which the server does not serve for right we are doing SL a/ V3 SL products at this point the server does not serve
[22:44] responses for this route right it does not have an Handler it does not cater to requests coming into this endpoint so typically what the server will do is in the end after serving all the different routes and all the methods uh associated with those route in the end it will do
[23:00] is slash star whatever request after going through all the previous route matching algorithms whatever request reaches here this part it will be mapped to a Handler and that Handler will send a userfriendly message that this route which you are requesting this route does not exist right this route are not found
[23:23] so instead of just sending a null response which is the default Behavior if you don't do a catch all handling we are just sending a userfriendly message to let the client know that we don't cater to this endpoint that's all catch all route is about and with that we have
[23:39] covered pretty much all the concepts that one needs to know before diving deep into different kinds of routing and all the components of routing like query parameters path parameters and all the nested Dynamic parameters and that's all pretty much you need to know to get into
[23:57] a backend code base and and understand the routing parts and make changes to it and add new things
