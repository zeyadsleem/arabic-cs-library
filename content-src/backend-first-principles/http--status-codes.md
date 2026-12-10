---
title: "Response status codes"
lang: en
chapter: http
slug: status-codes
order: 10
source: "https://www.youtube.com/watch?v=a3C1DMswClQ&t=2331s"
---

> **Lesson video**
>
> [5. Understanding HTTP for backend engineers, where it all starts](https://www.youtube.com/watch?v=a3C1DMswClQ&t=2331s)
> — from 00:38:51 to 00:55:20 of the recording.

[38:55] this part this 200 okay what are these and why are they needed HTTP response
[39:03] codes exist to communicate the result of a request in a standardized way know you can just look at the response code and see whether the request was successful or not or what is the state of the
[39:15] server without looking into the body or without judging from the response message that okay so if the request was
[39:22] successful then I would have expected this structure if the request was unsuccessful then I would have expected this structure if the server crashed
[39:29] then I would have expected a null object right we don't have to make those decisions we can judge by these status
[39:37] Cotes so they quickly inform the client whether the request was successful resulted in an error or requires further
[39:45] action they also help clients handle errors by providing specific codes to identify the problem for example unauthorized access will return 401 so now the clients can check whether it is 40 one and it can log the user out saying you have to log in again right those kinds of actions they can be
[40:03] judged with response codes or imagine let's say it was a bad request error because of some invalid value through a form submission then the client can ask their user to make changes to their form submission and resubmit right depending on those status code which was like 400 also standardization HTTP response codes
[40:24] are standardized across all web services enabling consistency in how servers communicate with different clients regardless of the platform or language used it does not matter whether you are
[40:36] making a server in python or golang or rust or JavaScript or Ruby you have to follow this standard if the request was successful you have to return to 200 if the if you created something you have to return to1 these are the standards and you have to follow them now before HTTP status course clients would have to
[40:54] guess the outcome of a request based on the content of the response as I said leading to inconsistencies and
[41:01] inefficiencies HTTP status code solve this by providing a universal language that all clients and servers understand
[41:08] streamlining interactions and error handling on a high level response codes are three-digit numbers they could either start with 1 2 3 4 or five and depending on the starting digit we
[41:21] categorize them as different level of errors or different types of errors on a high level the digits starting with one are informational responses two are success responses three are redirection five are server errors four are client errors response codes starting with one this
[41:40] code is sent by the server to indicate that it has received the headers and the client can proceed to send the request body and when is it used commonly used in large uploads the client sends the headers first and if the server is okay with the request it sends a 100 Contin so the client can send and the rest of
[41:58] the body also there is which is which is used for switching protocols right we have a use case for that this indicates that the server is switching protocols as requested by the client such as upgrading from HTTP to websocket this is not the mostly used response codes that
[42:15] you will encounter on your day-to-day life so let's focus on these four which you'll see a lot of times especially 2 4
[42:22] and 5 200 series as you know are used for success responses and under that we
[42:29] have three mostly used ones one is 200 and 2011 and 204 200 is the most common code it indicates that the request was successful and the server is returning the requested resource or performing the requested action for example successful
[42:47] get request where a resource is retrieved 2011 it indicates that the request has been fulfilled and resulted in a creation of a new resource for example post request or new form submissions
[42:59] that's where servers use this response to indicate that the a new resource has been
[43:06] created then we have 204 that we just saw in a course flow when we send options request a pre-flight request and the server responds with 204 saying that there is no content but these are the information in the form of headers this also indicates that the request was
[43:22] successful but there is no content we also sometimes use it for delete delete request right the client makes a delete
[43:29] request you delete the particular resource but the server says okay I've deleted it but there is no content to return right you can just assume that the request was successful then we have 300 and in 300 the mostly used ones are
[43:43] 31 302 and 304 301 means moved
[43:51] permanently which means the requested resource has been permanently moved to a new UR URL and the future request should
[43:59] use this new URL for example let's say initially you had a route called user and eventually you decided to move that route to slash person so in order
[44:12] to maintain backwards compatibility so that old users or old applications that are still using this route don't break what you do is you add a 301 response for this routes and read direct then to the/ person route so it is a permanent
[44:31] redirect the next one is 302 which means temporary redirect the requested resource is temporarily located at a different URL but the client should continue to use the original URL for future request so when do we use this let's imagine you are running a campaign or something and for those couple of
[44:49] hours you want to redir redirect a particular route to a new route for catching new traffic or showing a different UI or something like that but you don't want to stick to that right
[45:02] you want to revert the changes so you want to say to the client that for for now I'm making a redirect but later on
[45:09] you should use the original route only and then we have 34 which says not modified it indicates
[45:16] that the resource has not been modified since the last time the client requested it and this we will see soon in a bit in
[45:24] a uh when we explore our caching demo and when do we use it this is mostly used in conjunction with conditional get
[45:31] request to allow efficient caching right when we are using e tax to let the client know that the uh response is not
[45:38] modified it should use the cached one only instead of downloading the new response so it just says that it is not modified so you should keep using your old response the cach response then we have the 400 series errors and as a backend engineer I think you will mostly
[45:55] deal with these errors because these are the client errors or errors that are triggered because of something some
[46:03] behavior from client so let's see what are the common ones the first one is
[46:10] 400 and what this means is it says bad request and when does it Trigger or when
[46:17] should we fire it for example when the client sends invalid data or illogical data or something related to data right for example you are expecting a number and the client sends an array or a string right you are expecting an email but the client sends a phone number
[46:34] something like that it's a bad request that's what it says and you're letting the client know that there is something wrong with your request format so fix it and make a new request the next one is 401 which is which means unauthorized when should you fire this when a request
[46:51] requires authentication but the client has either failed to provide valid credentials or is not authenticated at
[46:58] all so let's say you are expecting a JWT token and either if the JWT token has
[47:05] expired or if the client has not send the token in the first place so in those scenarios you want to say that you are unauthorized that's when you respond with this status code 401 next up we have 403 and it says forbidden which means the server understood the request but it
[47:24] refuses to authorize and this can happen even if the client is authenticated for example when a user tries to access a resource they don't have permission to access so let's say you are user a and you are trying to delete a resource of user B so that's when the server says you don't have the necessary permissions
[47:42] to perform this action so you are forbidden 403 next up we have 404 and it means not found I think this is the most famous status code 404 this is fired when the client requests a resource that
[47:55] is unavailable either because the URL is incorrect or the resource has been deleted so in
[48:02] those cases the service is 404 it is not found then we have 405 which means method not allowed when does it get fired when an invalid HTTP method is use such as trying to put to a resource that only accepts get or post this often
[48:18] happens because of typos right we are working on front end and instead of doing a put request we do a patch
[48:25] request or instead of doing a post request we do a put request so in those scenarios server says 405 which means method not allowed then we have 409 which means conflict this has a
[48:38] number of use cases one of which we can imagine is let's say in your app you are allowing users to create folders right
[48:47] and the condition is the folder names has to be unique they cannot create two folders with the same name when they try to create a new folder when they submit a post request you check whether the folder is already existing or not if it is you can respond with this error 409
[49:04] conflict so the client will understand that a folder with that name already exists and it should try with a new
[49:11] folder name right it means conflict and at last we have 4 to9 which means too
[49:18] many requests and this is mostly used when we are trying to rate limit uh the client's request rate limit basically means if client tries to make too many requests in a particular interval let's
[49:31] say in your server you have configured it to allow at most 60 requests for a
[49:38] client in 1 second and if the client tries to exceed that you can respond with this response code which ISS 429
[49:46] too many requests okay let's move on to the 500 series and we have the most famous one which is the 500 which means internal server error this is often used
[49:58] for unexpected conditions in server something some process broke or some exceptions were raised which were not handled in the server so something unexpected happened at the server so
[50:11] instead of you know just returning a empty response or just breaking or hanging the request we respond with 500 internal server errors the client knows that something went wrong with the server then we have 501 which means not implemented for example example when the
[50:27] server does not support the requested HTTP method or functionality but it plans to edit soon so that's when we add a 501 which means currently it is not supported it might be in the future right so we are trying to get that intention through to the client so that it is not implemented yet then we have
[50:48] 502 right it means bad gateway we usually see this in Proxes like NX it
[50:55] means when a server acts as a proxy like in a load balance system or reverse proxy and Upstream server returns an invalid response so that's when 52 is returned this is not something we uh
[51:08] return intentionally this is handled mostly by Proxes and load balancers then we have 503s which means service unavailable when the service is down when the service is temporarily unable to handle
[51:21] the request such as during high traffic or when it is going maintenance so that's when you return 503 to let the client know that the service is unavailable right now and it should try
[51:33] again later at last we have 504 which means gway time out it is
[51:40] similar to 502 but this specifically means that the Upstream server failed to respond within timeout period let's say you have you're using enginex and enginex could not get a response from
[51:53] our original server which is running behind it so that's when ninx responds with 504 Gateway timeout that it did not
[52:00] receive any response from our original server that's why it says timeout okay that's all that's pretty much all the
[52:07] response codes you need to know to work with 95% of use cases now in order to solidify our understanding let's look at a quick demo where we look at some of these responses okay now again we have a
[52:21] friend end app for this demo where we are trying to emulate some of the response resp CES and there is a server
[52:28] running which will respond with different status codes right okay so what we'll do is let's just fire all of these requests then we will examine what the responses look like so let me go ahead and okay created this one one
[53:01] all right we have fired all these requests let's go through one by one so as you can see we have all these options
[53:08] request before each original request because because these are cross original requests the browser need to do pre-flight request to support those let's go through all the original requests one by one to see what are the responses looks like okay the first one was 200 okay as I said this is a
[53:25] successful respon which means request was successful right the status code is 200 and the next one
[53:33] is a post request which says 2011 which means created and This Server response
[53:40] even though it is a mock request and a mock response this is what usually it looks like the resource was created successfully and and the status code is 2011 then we have 401 bad request says
[53:53] bad request missing required data then we have have then we have 401 which means unauthorized which which typically means either you have not included the token the JWT token or the
[54:06] cookie or whatever authentication mechanism you're using whether you are not you have not included that or even
[54:13] if you have it has expired or it is not valid anymore next we have forbidden which means you're trying to perform some action which are not authorized to do right that's why it says 40 through
[54:26] forbidden you do not have access next up we have 404 which means not found and the server says something like not found the requested resource could not be found next we have 409 conflict which is
[54:41] resource already exists so this could happen when as our previous example maybe you already have a folder and you're trying to create a folder with with the same name again so that's why the server says resource already exists right then we have internal server error which is 500 and the server just
[55:01] says internal server error without letting the client know too much of the information for security reasons then we
[55:08] have 503 service unavailable please try again later right that's pretty much covers most of the status Cotes that we have discussed and that we saw in this demo okay moving on let's explore another interesting concept HTTP caching
