---
title: "Caching, negotiation, compression and connections"
lang: en
chapter: http
slug: caching-and-the-wire
order: 11
source: "https://www.youtube.com/watch?v=a3C1DMswClQ&t=3320s"
---

> **Lesson video**
>
> [5. Understanding HTTP for backend engineers, where it all starts](https://www.youtube.com/watch?v=a3C1DMswClQ&t=3320s)
> — from 00:55:20 to 01:18:13 of the recording.

[55:24] what does http caching mean HTTP caching is a technique to store copies of responses for reuse reducing the need to
[55:32] repeated request to the server this improves load time reduces uh bandwidth and decreases server load right because the client does not need to download a lot of data and the server does not need to send a lot of data if the data is not changed this client can just reuse the old data right that's what caching means
[55:49] reusing the old data if the data is not changed in order to understand this let's just go through a demo instead of
[55:56] of going it theoretically how it looks like practically in a browser environment okay let's go to the request
[56:03] cycle and understand how caching works by following the trail let let me just do a refresh so when we first render the page we are doing a fetch operation so let's start from there okay we fired all these requests and what you want is the
[56:19] last one right because these are just uh JavaScript files and CSS and stuff okay
[56:26] okay what happened in the last request Let's see we did a get request to this
[56:33] endpoint API resource and there is nothing else in the request headers that we should focus on right now right let
[56:41] come let's come to the response what did the server respond with the first important thing is this one cache
[56:48] control what it says is you should maintain the cash for this resource for
[56:55] maximum 10 seconds right this is the first important header the next is e tag e tag is basically a hash so for the sake of this example we are using a random number but eags are usually hashes which are computed from a response for example the server might have taken this response hashed it and
[57:17] sent us that hash in the form of E tag right and we will see what is the use of that in the next request the next
[57:24] important header is last modified with this what the server is trying to say is this is the last time this request was
[57:31] modified and judging from this time and date we can decide whether we should use the old resource the cash resource or
[57:39] request for a new one these are the three important headers that we are going to use for caching okay so that is
[57:47] the initial request and in this request the server responded with a 200 along with the requested resource whatever that is we won't focus on that we are just seeing there is a response body all
[57:59] right what happens when we do a fetch operation for the same resource right let's do a fetch okay what happened here let's look
[58:12] at the response let's focus on the request first we are again doing a get request to this end point and now the headers to focus in the request is this these two headers if none match and if modified since what we are trying to say
[58:31] to the server is if the E tag the hashed version of the response object the E tag of the requested resource is not the same as this one which we have with us in the browser or if the request has
[58:44] been modified after this which means we have the outdated version right we are saying if the eag does not match or if
[58:53] the request has been modified after this then send us a new resource then send us the updated resource otherwise I will just use my cach version which I have with me in the browser cache and to that
[59:05] what server says is it responds with 304 not modified and we just talked about
[59:12] different response codes right and 304 meant the requested resource has not been modified ever since what the server did was it checked the if none match header which is which is the eag and it
[59:24] also checked the last modified and since the resource matched either the eag or the last modified it send the client a 304 response which means the requested
[59:37] resource has not been modified ever since from the last time you fetched it so you can use you can go ahead and use
[59:45] your cast version let's update the resource for now let's clear this and let's fire an update
[59:54] resource okay what what happened here let's explore the first request okay ideally we should have done a patch request or put request but for the sake of this example again we just fired a request a post request okay we updated the resource and the server responded with 200 okay and it also sent us a new e tag right 2943 and after that the
[60:19] client did a new get request in this as you can see the client sent the old dag which which was 3141 our cast version so client did a get request with the old
[60:32] eag and the last modified sense to the server and the server responded with 200 instead of 304 because the resource has been modified after that right because we did a update resource request and the
[60:46] server responded with 2943 which is the updated e tag the last modified Etc and
[60:54] let's go ahead again do a fet request okay and what do we have here we are again using the eag that was just provided by the server in this request right this was 200 and the server
[61:12] provided as with a new e tag we are using that e tag and the last modified value and we are doing another get request so the server checked it again and since it is the latest version of the resource it again responded with 304 for not modified so this is how you
[61:29] handle caching using the HTTP protocol using different headers in server and client even though in a production setting it gets a lot complicated because the server has to manually Implement and manage all these e tags and if by mistake forgot to update an e
[61:45] tag right then the client will continue to use the cast version with the outdated resource which is not a good
[61:52] idea nowadays we have better Solutions for caching right for example react query which is a complete client side caching so the client has the complete power over when it wants to use a cach
[62:06] resource and when it wants to refetch right at what interval and all these powerful capabilities which is in my opinion a much better solution compared to the traditional HTTP based caching but it is good to know that we have this option if our use cases simple enough then we can go ahead and use HTTP based
[62:29] caching moving on another important topic that usually comes up in client server model in HTTP is content negotiation we already looked at some of these headers for example accept the content type application gson Etc so
[62:47] this is an important topic to understand how clients and servers exchange information about different types and
[62:55] and coding and representation of the content this is basically a mechanism using which client and server agree on the best format to exchange data the client can indicate its preferred format like Json or XML or HTML and the server
[63:13] will try to respond with a compatible format or if not available a fallback format that is the whole idea to look at a high level we have generally three types of content negotiation one is a
[63:25] med type which means the client specifies the desired format through the accept header which is application Json
[63:32] or XML then we have the language negotiation the client requests content in a specific language using the accept language header uh it could be English or Spanish then we have encoding negotiation right the client specifies which encoding it supports using the accept encoding header like gz or
[63:54] deflate and the server responds with that compression format we have a topic which is HTTP compression which is also part of this topic only so we will quickly see that also in the demo that's
[64:07] the whole idea and let's just jump into the demo to understand how it works and again there is a server running which will help us understand different types of content negotiation and this is a frontend client through which we will communicate with our server so let's just try out different types of requests and we'll see how the headers differ and
[64:26] how the responses differ depending on the types of headers the client is sending okay let's first just try the default one which is which is a language is English the format is Json and the preferred encoding is jip so let's do F FD source and this is what the request
[64:43] and response looks like okay so it was a get request to this
[64:50] endpoint and what we said is the language we are saying is English we are sending that information using the accept language header that we prefer the English language then what we are
[65:03] saying is the format is Json right we send that with accept application Json and there is the encoding header right that we are saying accept encoding the browser supports these kinds of encodings right JZ defl VR and zsd so we said we are expecting English and in Json format so this how this is how the
[65:27] server responded it it is sending us a Json and it is in English so let's trve one
[65:34] thing let's make it to Spanish and see how the response differs I made it Spanish and add did
[65:42] another fetch okay so let's see how this differs in this the only thing that changed was
[65:49] instead of accept language English in the header the client said accepted language is Spanish so depending on on that the server was able to update the response so instead of sending it in English since the client prefers Spanish
[66:02] the server responded with Spanish and what if we change the format from Json to XML and we do a Fetch and we look at this what change here we are saying we accepted format is XML and the accepted language is Spanish
[66:21] this is the XML format and the language is Spanish and on a high level this these are the benefits of using content negotiation based headers right the client can let the server know what are its preferences whether it is the data format or the language of the data and
[66:39] depending on that the server can decide to send according to that format it can make the life of the client Easier by sticking to the preferences those are the primarily two type of content negotiations while we are discussing content negotiation there is one interesting topic which falls under the
[66:57] same umbrella which is HTTP based compression it could be either gzip deflate or other formats right so let's
[67:05] look at why do we need compression and how does it work so now what I've done is I've gone ahead and replace the Json
[67:13] response with a very large file file of 11,000 entries now let's file the
[67:22] request okay this is the response response and the size is 3.8 M since it's a very large file and let's look how the response looks
[67:35] like this is what it looks like because we are compressing the file on the server side with gzip encoding right
[67:43] here it says content encoding is gzip because the client says it accepts encoding of gzip one of the encoding formats now why do we use it to show that let me just go and disable compression in the server side okay and now that I have disabled the compression let's fire the same request
[68:09] again and as you can see the significant increase in the size it's the same file right it's the same file with 11,000 entries and because we are using compression the file size was 3.8 MB and
[68:22] now that we have disabled it the file size becomes 26 M that's a huge increase
[68:29] in size and imagine every client having to download that file it it it caes a lot of based of bandwidth and that is why we need compression so that if the response size is very large we can compress it to a format and on the
[68:46] client side the browser can decompress it and it will get the same response and this is another important topic which we won't really work with it's good to know
[68:58] that it exists behind the scenes in the early days of HTTP specifically HTTP 1.0 each request response cycle required a separate connection to the server now this created inefficiencies since
[69:11] establishing and closing TCP connections is resource intensive and slow to address this persistent connections were introduced in HTTP 1.1 now with persistent connections a single TCP
[69:24] connection can be reused for for multiple requests and responses avoiding the overhead of opening and closing a collection for every interaction and for achieving that they introduced this header called keep alive keep alive is the mechanism that enables persistent connections it allows the client and server to reuse the same connection for multiple request responses until one of
[69:50] them decides to close it so what are some key points to remember here in sttp 1.1 connections are persistent by
[69:57] default we won't have to do anything explicitly about them meaning they remain open for further requests unless
[70:04] explicitly closed and multiple SB request and responses can be sent over a single connection this reduces latency and saves resources as fewer connection need to be established now the second
[70:16] thing is the keep alive header while persistent connections are default in HTTP 1.1 the connection keep alive header is it's still sometimes used to explicitly ask the server to keep the
[70:29] connection open this header can also include option like how long the connection should remain open with a
[70:36] timeout or how many requests can be sent before the connection is closed with the max value now the third thing is when
[70:43] connection is set to close and when that is specified the connection is closed after the response is sent this is the behavior in HTTP 1.0 by default and it can still explicitly enforced in HTTP
[70:56] 1.1 that is some amount of information you just have to understand but you usually won't be working with them the
[71:03] default values work fine one last topic that I want to cover is handling large request and responses how server takes in large request like Files video files
[71:15] image files audio files any kind of file which are very large compared to our typical Json and how client can receive
[71:23] large responses in the same way so let's just jump into the demo and see how it usually works now here we have two examples in one we will see how clients can send large request to the server and in the second one we'll see how servers
[71:40] can send large responses to the client first one is multiart request multiart is usually used for sending large files or any kind of files to the server from the client and the difference between our typical Json request body is in multiart request the file the data of
[71:59] the file the binary data is transferred to the server in Parts in different parts that's why it is called multiart request so let's see how it looks like I have selected a picture and let's click
[72:13] on upload file now let's look at the response of this here is what the request looks like it is a post request and we are specifying a Content length and our content type is multiart form data and
[72:30] this is the important part the boundary and why we need this is since our binary
[72:37] data the binary data of the file is transferred in parts we want to specify what is going to be the delimit what will separate the parts right we need some kind of code that will separate the parts so we are saying this will be our
[72:53] delimiter and if we do a search here we have the delimeter at the start of the binary data and the next occurrence is at the end of it when the all the binary data ends in the request body
[73:12] right that is the use of the boundary parameter and that is how we transfer a large file to the server and the server
[73:19] can read the file responds with the some details of the file in order to say that the upload was successful the idea is whenever we want to transfer large files to the server we should use multiart
[73:32] requests okay now the second thing is receiving large responses from the server for this demo I have used a large text file in the server side and we want
[73:44] to stream the data to the client side in chunks that's what we want to do so let's start the so let's start the request and see how it looks like click on stream data so as you can see this is the first
[74:03] chunk okay so if you go here you can see that we are receiving chunks continuously from the server in different different requests so the request is pretty much a normal request it is a get request let's look at the response what the response looks like
[74:22] these are the three important things that we have to to consider one is content type it is saying that it is not
[74:29] a text content right it is a text event stream which says it will stream the data to the client through different
[74:36] events and the second one is the connection keep alive it says keep the connection alive until all the data is sent and if is here we are still receiving the chunks and we can keep scrolling and scrolling and until the
[74:49] file is completely transferred the server will keep sending the data in chunks and how does it work because of
[74:56] these headers the content type text event stream and the connection keep live right and the client keeps
[75:03] appending all the data that it is receiving from the server and constructing this whole text file and
[75:10] that is how we transfer a large file from a server to the client using chunk transfer or text event stream and the last thing before we end this lesson I just want to give a brief idea about
[75:23] what these terms mean SSL or TLS or https even though we don't explicitly work with them it's good to know what are these SSL was the original protocol for securing Communications between client like a web browser and server it encrypts data so that the sensitive information like passwords or credit card numbers cannot be intercepted by
[75:46] attackers right it was the original encryption mechanism between clients and server now currently SSL is outdated due
[75:54] to some some security vulnerabilities and has been replaced by TLS so this is the modern version of the encryption that client and servers use for data transmission TLS is a modern and more
[76:07] secure version of SSL it encrypts data in transit ensuring that any data sent between the client and server is protected from interception and tampering how it works is TLS uses
[76:19] certificates to authenticate the server and establish an encrypted connection preventing Eve dropping and data bries
[76:26] TLS is continuously updated with newer versions offering better security the current recommended version is TLS 1.
[76:34] and what is https then https is basically HTTP but more secutive
[76:41] features which is which are provided by SSL or TLS initially it was SSL and now
[76:48] it is TLS the underlying mechanism is TLS and https is the one which uses TLS
[76:56] how it works is when you visit a website using https TLS encrypts the communication between your browser and the server this protects sensitive data like login credentials from being intercepted by
[77:09] the attackers and that much information is more than enough on this topic that's all you need to know about TLS and sdps
[77:16] to work on application Level great we talked about a lot of stuff I hope you're able to digest that and I hope you rewatch some of the sections so that you are able to internalize all of them and overally this is all you need to
[77:33] know about HTTP at least of course there are more stuff to read if you want on HTTP or TLS or PCP protocol different different components of HTTP but in order to work on backend systems if you understand this much if you internalize this much and you can visualize the whole flow of all the the components that we talked about today then you're
[77:57] good to go you'll be able to understand all you need to understand and you'll be able to debug most of the stuff now that you understand how the system works behind the scenes and what are the components that come into play in different different flows that's all about http
