---
title: "OPTIONS and the CORS workflow"
lang: en
chapter: http
slug: cors
order: 9
source: "https://www.youtube.com/watch?v=a3C1DMswClQ&t=1207s"
---

> **Lesson video**
>
> [5. Understanding HTTP for backend engineers, where it all starts](https://www.youtube.com/watch?v=a3C1DMswClQ&t=1207s)
> — from 00:20:07 to 00:38:51 of the recording.

[20:08] methods we have one other method which is called the options method and this has a very interesting use case which is
[20:15] used in the course flow right we discussed this before in brief the
[20:22] course flow which is part of the same origin policy which browsers have now options method this method you probably won't use directly as a developer but you will see them once in a while in your browser network tab in pre-flight requests so the options method is used
[20:40] to fetch the capabilities of the server for a cross origin request also known as
[20:47] course which is used because browsers have same origin policy which means by default browsers follow the same origin policy which restricts web pages from making requests to a domain different from theirs different from the one serving the web page and course is a security mechanism enforced by browsers
[21:09] to control how web applications interact with resources hosted on different domains which are cross origin and without course browsers block
[21:21] the request made from a web application running on one origin like example.com to a different origin like API another
[21:29] example.com for security reasons course allows servers to specify who can access their resources and how in a cross origin request there are primarily two types of flows one is a simple request
[21:42] flow and another one is a pre-f flighter request flow first let's look at the simple request imagine our client our frontend is at the Domain example.com and our server is at the Domain api. example.com and we make a get request which looks something like like this this is how the flow looks like the
[22:00] client sends a request the browser automatically adds the origin header to indicate the origin of the request the
[22:07] request uses a simple method which are usually get post or head and then it reaches the server the server checks for the origin header against it C policy if the origin is allowed the server includes the access control allow origin header in the
[22:26] response and it sends the response response the server responds with the resource and includes the necessary course headers for example Access Control allow origin header and this is what the response looks like it has the appropriate course header which the browser looks for while it passes the response it sees that our domain which
[22:45] is the example.com is different from the host domain which is the api. another domain.com and since these two are different the browser checks whether the server's response has this header or not whether it responds with this particular header Access Control allow origin if the server responds with the domain of
[23:06] the client example.com or it could also respond with star which means allow all Origins right if either of those two conditions are true then the browser lets the response go through to the client to whatever the JavaScript client requesting the resource and imagine
[23:25] imagine if the response looked like this the client sent the request the server got the request and assuming the server
[23:32] did not add the corresponding course headers or assuming the server did not allow this particular domain as the client then what the server does it excludes this particular header from the response so the response looks something like this and when the browser finally
[23:50] parses it it sees that it sees the absence of this header and what it does it blocks the this particular response
[23:58] from being passed you will get an error in our console and we will see the error in the network tab as a course error and
[24:06] this is how a simple request flow looks like next we have a pre-lighted request flow for a cross origin request and how does a browser distinguish between a simple request flow and a pre-lighted request flow so these are the three conditions the browser checks before it
[24:25] decides it has to do a PF flight request which basically means it has to do a request before the original request to inquire some stuff to inquire some capabilities and to let the server know
[24:37] about some capabilities right and when does a request qualify as a pre-lighted request one is the method is not get post or head example it is a put request or a delete request and it is a either or situation right it either of these
[24:54] conditions have to be true then it will be considered as a pre-lighted request so the first condition is obviously it has to be cross Surin request which means our domain and the server domain has to be different and the second condition is one of these three and after that it will be a c request and inside that it will be a pre-lighted
[25:13] request so the first condition is it has to be either a put request or a delete request or the request includes some
[25:20] nons simple headers nons simple headers are basically anything apart from our general headers or request headers so one example could be an authorization header or some custom headers right and
[25:33] the third one is or the request has a content type other than application form
[25:41] URL encoded or multiart or text plan these are called General content types
[25:48] or simple content types so if assuming our application our client request the
[25:55] data to be in Json in that case it will be considered as a pre-lighted request and if you are a
[26:02] frontend engineer or a backend engineer you know that mostly we deal with Json data right so most of our requests are considered as a pre-lighted requests these are the three conditions either of them have to be satisfied before we move
[26:16] on before the browser moves on to make a pre-flight request what does a pre-flight request looks like this is
[26:23] when we finally see the use of options method right a pre-flight request is made with an options method and pre- flight request looks something like this it has the method as options it has the
[26:36] appropriate resource URL and the HTTP version it has the host header which is the header of our API the origin the domain of the front end and this header Access Control request method so it is basically asking the server whether this method is supported for this URL or not so it is saying I am making a cross
[26:59] origin request and do you support this put method for this route right and it
[27:06] also asks whether you support this particular header or not if it is needed and the browser sends the options request to the server the request does not include actual data right this does not include any request body or anything it is just a general inquiry to the server about its capabilities and after
[27:26] that if the server is is properly handling course flow if the server supports cross origin requests it
[27:34] responds something like this and if the server does not handle cost request then it won't respond with this and the request will be automatically blocked by the browser and if it does handle it it
[27:47] requests with something like this what it says is this is the status code of the response which means there is no content this is just a general information we use 204 when there is no content then these are the four
[27:59] important headers it responds with the first one is the access control allow origin it says yes I allow the client's
[28:08] domain which is example.com as a cross origin as a valid cross origin request right it can either respond with this or it can respond with a star which basically means I allow all types of clients to make request to me this is the one valid condition it is browser
[28:26] checks it the next is we asked whether you allow put request for this resource or not so the server says yes I allow
[28:33] these two different kinds of methods it is the put method and delete method for this resource for this particular route right and the browser checks it off the next one is we asked whether you allow authorization header and the server says yes I allow authorization header and
[28:49] then it is also checked off and the last one is Access Control maxage what this means is the server says don't make make any more pre-flight request to me right
[29:01] it says these these configs whatever I responded with these will be the same for at least the next 24 hours so you don't have to keep making more pre-flight requests for every route before you send the original request so this saves some bandwidth for both our
[29:18] servers and clients so this is the pre-flight request that the browser makes and the server responds with the appropriate headers the browser checks off all these conditions and then the browser sends the final request which is the original request that the client wanted to make and the server responds according to the original request with
[29:36] whatever the operations are required this is how the typical course flow looks like and now that we understood
[29:43] the theory let let's look at a real demo okay now before we start let me make this clear that we won't be looking at any code because as I said we are learning from first principles and the
[29:57] rule for that is we try to understand the concepts first how the underlying mechanism Works before we dive into code before we understand the how but first we have to understand what for all these demos that we are going to do in this video and and
[30:14] all the other videos in this series we won't be looking at any code it does not matter what language the server is written in what framework it is written in I'll explain what I am changing in
[30:27] the server what I have done in the server for all it matters it can be implemented in any language that's that and this is a tool it's called burp suit and it is used by ethical hackers if you may it has a lot of features as you can
[30:44] see but primarily what we are going to use it for is HTTP intercepting or visualizing HTTP traffic and it offers a quite a nice set of features for that with that what I have here is I have a simple front end app again it could be
[31:02] in any language and what I want to show is one for our course flow one is the simple request and one is the pre-light request and how they look like in actual browser environment so let's fire the first simple request okay so we got this response that we are rendering here and let's inspect the request and response for now
[31:28] right if you go here this is what the request and response looks like right we
[31:35] already took a look at all these components right the method and the URL and all these headers and the response
[31:42] the status code and the response headers the response body so let's focus on the course here what is the first parameter for a request to be considered as a cross origin request by the browser the
[31:54] first thing is the origin so this is our local host file 173 and the host right this is our apis
[32:04] which is running on the port 3,000 of Local Host since the host and the origin are running on different ports in Local Host by the browser this is considered
[32:17] as a cross origin request and according to the same origin policy we can only make request from Local Host 5173 to
[32:24] Local Host 5173 right since we not it is considered as a cross origin request the
[32:31] headers to focus here is origin header let me minimize this so the the headers to focus here is the origin header which is our origin the front end origin and the host the domain or the port that you want to connect to which is the apis right for the request these are the two important headers now let's go to the response now
[32:57] the thing to f Focus here is this header right as I had explained the browser makes a cross origin request and when it gets the response it checks whether it has the access control allow origin header or not or whether it has the appropriate port or the domain so it has the front ends Port right the
[33:19] 5173 or it could also have star so in that case the browser lets the response through and and it does not block it since according to the core sets this response is now expected right this response is now allowed and now that's why we are able to get the response and now we are able to render it in our front end right let's see what happens
[33:43] if you remove this header like this Access Control allow origin header from the server for a simple request let me
[33:51] just go and make this change okay I have went ahead and made the change in the server now it won't return the appri corer Access Control allow origin Let me refresh this and let's clear this history so
[34:04] that we can focus on the particular request now let's fire the same request again and before we do let's disable caching so that we can see what a new request looks like right so let me fire this the browser blocked this response right it says course error and why let's
[34:22] inspect this request and response so here if you see we have a cross origin
[34:29] request because our origin is 5173 and the host is 3001 and the server does not
[34:37] return an access control allow origin header right because we removed it and for that reason the browser has blocked
[34:44] the request because of course error so this is how the simple request flow looks like and now let's move on to our
[34:51] pre-lighted request right okay I have gone ahead and enabled the course again so that we can test the pre-flight request flow okay let me fire this all right as you can see here the first request that went through was the options request right the pre-flight request and then the original request
[35:13] went through let's look at them one by one how the whole flow looked like okay for the pre-flight request as we have
[35:20] already discussed the method was options and it is a cross origin request because the referrer and the origin are different ports right and for that what the server responded with it responded with status code 204 no content because it is just a general inquiry right pre-flight requests are General inquiries they don't have
[35:44] request bodies or response bodies and the server responded with Access Control allow origin with the front ends domain or Port right this makes the browser
[35:56] allow the response wants to go through that is the first condition and before that let's see why a pre-flight request
[36:03] was fired right why why this was not considered a simple request he investigate the original request what was the conditions it is not a simple method which is get post or head right that is that was one of the conditions so it is already satisfied but let's look at others it also has a
[36:20] authorization header that also counts it out of a simple request right that is the second one and the third one is the
[36:29] content type is application Json and it is sending a Json request body right all the three conditions are satisfied but even if one of them was satisfied it would have still fired a pre-flight request for this let's go back to our options pre-light request analysis the
[36:46] first one was it allowed the client's domain so that the browser lets the response to go through the second one Access Control allowed methods so the server says all these methods get post put delete these methods are allowed for the server it lets the
[37:04] client know the capabilities of the server the third thing is Access Control allowed headers it says these are the
[37:11] two headers which are not simple headers that are supported by the server which is the content type and authorization
[37:19] since the client asked for them if you look at this Access Control request method put the client is asking with the pre-flight request whether the put method is allowed or not and whether the
[37:32] these two headers authorization and content type these two headers are allowed or not so for that the server is
[37:39] responding with these headers it says get post put delete is allowed it also says content type and authorization is
[37:46] also allowed we have also set the max age for the access control to zero for testing purposes right because if you
[37:53] cach this for let's say 5 minutes then pre-flight request be fired that's why this is used for and the content length is zero because there is no content since the pre-flight request was successful it returned 204 it is a success status code the browser let the
[38:10] response go through and it fired the original request it is the put method and this is the original request it has put method the resource URL the origin
[38:22] and the authorization header the host the request body and it responded with a
[38:29] response body right and that's how the pre-flight request flow looks like so the simple request and the pre-flight
[38:36] request flow combined they make the whole course flow and this is all you have to understand how course Works behind the scenes and why these headers are important and how browsers react to
[38:50] them okay moving on the next component that I want to cover is response codes
