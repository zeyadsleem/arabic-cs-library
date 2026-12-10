---
title: "Routing maps an intent to a handler"
lang: en
chapter: routing
slug: index
order: 12
source: "https://www.youtube.com/watch?v=SubuU1iOC2s&t=0s"
---

> **Lesson video**
>
> [6. What is Routing in Backend? How Requests Find Their Way Home](https://www.youtube.com/watch?v=SubuU1iOC2s&t=0s)
> — from 00:00:00 to 00:09:13 of the recording.

[00:00] next we have is routing in the previous video we talked about different HTTP methods and how they are important in the HTTP semantic so in a way all these HTTP methods they describe your intent which we already talked about and you can say these HTTP methods they express
[00:17] the what of a request your intent your action what do you want to do on that particular resource or what do you want to tell your server that your intention is whether you want to fetch some data or add some data or update some data or
[00:34] delete some data and the role of routing is it expresses the where of a request where do you want to send your intention where or which resource you want to perform your action or your intent on you need to tell the server where do you
[00:51] want to go for example you have a request and the method is get right your intention is fetching or getting some data from the server and your route path or the URL path is slash users and the server sends you an array of users okay so what you're saying is I
[01:16] want to fetch some data you want to fetch some data your action is fetching and from where or what kind of data right this is the resource this is the route whatever you want to call it and the combination of these two your intention your action and your route the
[01:37] URL parameters the address the server takes this and this and Maps it to a particular Handler or a set of instructions and it performs all the business Logic the database operations and whatever is needed and returns you the data and to summarize it you can say
[01:55] that routing is basically mapping URL parameters to a server side logic and and that's all there is to it and here we have our familiar BB Suite interface and we have a react app which we will use to demonstrate some of these routing Concepts so I'll just go ahead and fire
[02:12] some apis and then we can jump in and do some analysis so the first request was a get request and if you look at the request and response this part we are already familiar with this is the HTTP method this is our intent or the action
[02:28] we want to perform which is get or patching now the this part this is what we call the route right the address of our request where do you want to go in the server which is in this case / API SL books books is called a resource and
[02:47] we'll learn more about resource when we study about rest API concepts for now we can just assume this is a route right and this is a route so this is our action this is the address you want to go to in the server and when we send
[03:00] this request and the request goes through the server responds with this data right whatever the responses it does not matter and for the sake of this demo we are just sending some fillers but typically this is what happens you send a request the server does some kind
[03:15] of authentication if it's there then it sends the data and then in the next request which is a post request here the intention is post the HTTP method is post the route is still the same/ API SL books the request goes through it creates another book or whatever the
[03:33] resources and it returns all the resources again in the response right so if you notice here in the previous request and in this request this route part is the same so what happened is in the previous request the request was a get method and the route was SL API SL
[03:52] books and in this request it's a post method right and the route is still the same/ API Das books so what happens in the server is these two things the method and the route these two things are kind of a key which map to a
[04:09] particular Handler in the server right the server first checks what the method is then it checks the route and it concatenates these two and forms a unique routing logic right this is a unique path and this is another unique path these two will never Clash right
[04:25] these methods they differentiate between the two routes and now that we know what what basic routing is we can jump into different types of routing right and the first two examples that we discussed the/ API SL books for get and post these kind of routing or routes are called
[04:43] Static routes right and why are they call static routes for obvious reasons because they don't have any variable parameters inside the route and what do I mean by variable for example this part SL aa/ books this will stay consistent this is a constant right we don't have
[04:59] to think about a dynamic parameter inside this route this is constant we are always going to use this string / API / books whenever we make the request nothing changes in that and it is always going to return this kind of response that's why it's called a static route
[05:16] it's a constant or it's a particular string which never changes and it always returns the same kind of data so in that case what is a dynamic route so let's fire these two requests now and if we look at the first one so here
[05:32] if you see the method is get and the route is/ API SL users sl12 3 and in this case this is supposed to express the ID of the user the application of this API endpoint is we can fetch details of a one particular user using
[05:47] the ID of the user inside the route parameter and when we make this request the server can extract this particular ID from the route path and it can do whatever operation it wants to do like fetching the user from the database and returning the details of the user in
[06:03] this case we just the server is just fetching the user ID and returning it in the response to express that it got the user ID from the route since in this video we are not going to get too much into the code and we just want to
[06:16] understand the concepts behind it but just to give you an idea this is what the the route matching part in the server looks like the server is basically saying let's say the Handler is called route or let's say it's called R right R do
[06:33] get and in the matching part it is saying it's a string slash API SL
[06:42] users slash colon
[06:49] ID this part matches the method in the server and this part this part matches the route so the server is saying if any request with the method get and with the route slash API SL users and in the next part any kind of string
[07:07] right this Fallen ID it basically means any kind of string that comes in this format routed to this Handler whatever Handler is waiting to respond to that kind of route right so the thing to remember is uh this convention you'll find in any kind of servers it does not
[07:22] matter it's Java or python or nodejs or goang rust it does not matter this just a convention find this is what I've seen the industrywide practices mostly colon which says it's a dynamic parameter that the user is going to send in place of ID
[07:38] the use of this is when the request comes in our case request was / API SL users and /1 23 the request got routed to this part it matched with the get right we we were sending a get request and in the next part it matched the
[07:55] first / API then the next one/ users and it's a string right it looks like a number but in route parameters or in route paths whatever uh number special characters everything is converted into a string so this thing this gets inserted into this slot this Dynamic
[08:15] parameter slot which we are calling as ID if you read it it's clearly readable right you can read it like you're saying patch me some data because it's get and where is that data that is in/ API SL user and whose data that is it is with of the
[08:32] user with ID 1 2 3 right it's clearly readable that's the whole idea of rest apis because it it it provides a human readable construct to routing this is called a dynamic route and the terminology that we use is this part is called a route parameter or path
[08:50] parameter that is something to remember we have like two different types of parameters that's a little confusing one is these kinds of parameters these kinds of dynamic parameters are called path parameters because they go right after the forward slash right it is part of
[09:05] the route that's why they are called path parameters or route parameters and the next one we have query param so for this we can just type out something
