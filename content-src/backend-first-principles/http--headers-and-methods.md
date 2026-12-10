---
title: "Headers, methods and idempotency"
lang: en
chapter: http
slug: headers-and-methods
order: 8
source: "https://www.youtube.com/watch?v=a3C1DMswClQ&t=549s"
---

> **Lesson video**
>
> [5. Understanding HTTP for backend engineers, where it all starts](https://www.youtube.com/watch?v=a3C1DMswClQ&t=549s)
> — from 00:09:09 to 00:20:07 of the recording.

[09:11] first this is very important since it's the major part of the request here and the responses on a high level what we
[09:18] can see is headers are basically key value pairs key value pairs of different different parameters that is sent over
[09:25] request or received over a response that is the first definition and the next question is why do we need headers why not send the all these values in the you know the URL or we have this request body here why send why create a
[09:41] different section just for sending more information or more met data about the request or the response why create
[09:49] another level of abstraction and in order to understand that let's take a real life example we send Parcels right
[09:56] ciers and we receive them the address of about the phone number of the recipient and different details right the the state the the PIN code and all of these things do we keep it inside the package or do we write it on top and we write it
[10:14] on top why because the one who is taking the parcel from the sender and to the
[10:22] receiver they need to know different informations in order to successfully transmit the package
[10:29] through different modes of transmission and if we kept all those information inside the parcel they have to open that right and which does not make any sense
[10:42] but just for the sake of the example they have to open that and they have to see who is the recipient again and again so let's say another person wants to see the address so again they have to open that so keeping the metadata the address
[10:56] and the information of the recipient on top of the parel uh gives a quick way of checking different metadata about the package sdtp headers can be thought of something like that but they have more uses before we go into the use cases let's see what are some different kinds
[11:13] of headers that we see so as you can see there are a lot of different types of headers so can we categorize them can we
[11:20] categorize them and different types of headers so let's see the first category can be request headers which are sent by the client to the server to provide some kind of information about the request itself it could be user agent which identifies what kind of client is that it is a browser or it is a it is Postman
[11:39] or it is some kind of server or it's a mobile app we have authorization which sends different credentials like bar token to the server to identify the user you have accept headers which provides informations like what kind of content we are expecting whether it is a Json
[11:56] whether it is a text whether it is an HTML file so request headers help server understand the client's environment its preferences and its capabilities then we have General headers which are used in both request and responses which have some metadata about the message itself
[12:15] for example the date of the message and different caching mechanisms like no cache or max age and the connection information whether to keep it alive or to close it so General header have some kind of information about the request message or the response message then we have representation headers which primarily deal with the representation
[12:37] of the resource being transmitted whether it could be a request body or a response message the content type
[12:44] describes the media type of the request or the response it could be Json or it could be HTML the content length describ
[12:52] the size of the resource in bites the content encoding specifies any encoding like G or D flare then we have eag a
[13:00] unique identifier which is mostly used for caching so representation headers provides information about the body of the message or the response ensuring the clients and servers know how to interpret and process request or the response then we have security headers which are used to enhance the security
[13:18] of the request and response by controlling behaviors like content loading cookies and encryption hsts
[13:25] ensures that the client only communicates with the server over https preventing protocol downgrade attack content security policy restricts the sources from which content like JavaScript or css and images can be loaded helping prevent cross site scripting attacks x-frame options prevents the web page from being
[13:43] embedded in iframe mitigating clickjacking attack X content type options ensures that the browser does not try to guess the mime type of the content preventing MIM type sniffing attack that cookie with HTTP only or secure Flags secures cookies by making them inaccessible with JavaScript and ensuring they are sent over https so
[14:02] security headers helps protect the client and server from a variety of attacks by controlling how the browser
[14:09] behaves with resources and enforcing security policies now there are two ideas that we see here while talking about HTTP headers one is extensibility HTTP is highly extensible
[14:23] because headers can be easily added or customized without altering the underlying protocol right we only have to add some kind of metadata and the whole flow of the interaction changes depending on that
[14:37] now headers can be defined and used for various purposes making HTTP adaptable to new technologies and use cases for
[14:44] instance security enhancements as we just talked about headers like strict Transport Security and Force Security connections custom headers developers can create custom headers like X custom header for specific application for
[14:57] their own use cases content negotiation the accept and the accept language and accept encoding headers allows servers
[15:04] to serve different versions of the content depending on the client's preference so the next part is the idea of remote control sgtp headers act as kind of a remote control on the server side they allow the client to send instructions or preferences to the server influencing how the server
[15:22] responds or processes requests for example content Ty negotiations clients can request specific formats using accept header and the server can respond with the appropriate format if the client says I want the HTML format the server sends the HTML and if the client says they want Json then the server
[15:40] sends the Json format then caching and expiration control the server can use headers like cach control or expires to control how long a resource should be cached by the client then authentication the client can authenticate itself to the server through authorization header influencing Access Control decisions right so these provide more capabilities
[16:04] on top of our messages which are very useful in a lot of instances now we have some kind of idea about the headers in HTTP and we will explore them in more depth when we are going through the demos let's move on to the next component of a HTTP message right the
[16:22] HTTP method HTTP methods exist to represent different kinds of actions that a CL client like a browser or an API consumer can request on a server instead of every request doing the same
[16:35] thing methods Define the intent the keyword note here is the
[16:42] intent the intent of the interaction this gives clear semantic
[16:49] meaning to each type of action and it is pretty intuitive in that sense we use get request to fetch some kind of data from the server and it should not modify anything on the server use post to
[17:02] create some data in the server and post request have a body which makes sense because how else would you send the user data to the server then we have patch which is used to update some data
[17:15] for example you have a users profile page where they can update their name and this also has a request body to send
[17:22] the data to the server we also have put which is also used to update data but
[17:29] what sets it apart from patch is whatever data that comes in request body should completely replace the previous
[17:36] instance basically patch can be thought of as an append action or a selective replacement while put is a complete
[17:43] replacement even though a lot of times developers use put when they should be using patch and go against the semantics
[17:51] so the thumb rule is always use patch unless you have a specific use case for put then we have delete method and as the name suggests we use this to delete some kind of resource from the server and one prevalent idea that we have in
[18:07] the context of HTTP methods is the idea of EMP poent and nonm poent and what the
[18:14] idea of important means is these HTTP methods can be called multiple times and
[18:21] we can expect the same kind of result for example we generally consider the methods get or put or delete in the category of it poent methods because just think about it you're trying to fetch some data from the server right it does not matter how many times you fetch it the data should
[18:43] be same you should not be able to modify any kind of data in the server so get is obviously impotent and then we have put because put completely replaces the resource in the server so it does not
[18:56] matter how many times you replace an old with the new data it will the result will be the same right so that is also considered as important then we have delete you can only delete a resource
[19:09] from the server once because after that it is already deleted you cannot perform the action multiple times and expect different results right the result will always be the same the resource can only be deleted once and then we have the
[19:22] idea of nonmutant usually we consider post request to be non important because
[19:30] once you submit a request to create some data let's say uh a user can create a note using
[19:37] your app right they submitted a post request to create a new note and the first time they submit the request the request goes through the response is successful and a new note is created and
[19:50] when they do it a second time we create a new note right there are two different results for the same kind of request so that's why we consider post to be a non-idempotent method because it produces different results for the same kind of request after all the sgtp
