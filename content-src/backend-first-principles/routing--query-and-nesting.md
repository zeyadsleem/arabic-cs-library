---
title: "Query parameters and nested routes"
lang: en
chapter: routing
slug: query-and-nesting
order: 13
source: "https://www.youtube.com/watch?v=SubuU1iOC2s&t=553s"
---

> **Lesson video**
>
> [6. What is Routing in Backend? How Requests Find Their Way Home](https://www.youtube.com/watch?v=SubuU1iOC2s&t=553s)
> — from 00:09:13 to 00:18:59 of the recording.

[09:13] let's say some value and let's hit this API and we if we look into this API this is what it looks like this is the method and this is the route right this whole part is the route basically the route is/ API SL search question mark
[09:40] query equals to sum plus value and now I realize this is more readable here than here but anyway we'll make do so this part we understand right this is the route / API SL search this is the address that we want to go into
[09:59] the this is the part that server uses to match including the method and this route this is the part the server uses to match it to some Handler and it performs the logic and returns some data which is not important the thing to focus here is the query part here the
[10:18] question mark and the key and the value this is called query parameter that's the terminology and next is the application why do we use it because in post requests or in put requests we have the body of the request right we get to use the body and we can use the body to
[10:37] send some kind of data send parameters that we want to attach into the request we have some kind of container to send some user defined values into the server but in case of get request in rest API get requests don't have a body you want
[10:52] to send some value in the get request so let's say you can say that we can send those values in the path parameters right but path parameters serve a particular purpose right they serve as a semantic expression right in the previous request that we saw we were
[11:10] saying SL API SL users SL1 23 and the semantic meaning here is we want to fetch the details of a user whose ID is 1 2 that is the semantic expression in the path parameter but if we want to say we want to call this API which is/ API /
[11:27] search and we want to say the search value is some random value uh that the user has typed into the input box how do you want to send it let's suppose we want to send it in the path parameter what will it look like SL API SL search
[11:41] and Slash the value in this case it will be some value some value technically technically it's possible you can do this but it's it's very hard to maintain and it it it defeats the whole purpose of rest API right providing semantic Expressions to AP end points it defeats the whole
[12:02] purpose that's why we have this concept called query parameters in query parameters we can send a set of key value pairs in a request typically we use it with get request because we don't have a body to send data in so in get request we get these thing called query
[12:19] parameters which are key value pairs that we can send to the server to let to send some kind of metadata about the request for example let's say it's a request about fetching paginated data you want to petch a list of books which are paginated we have not gotten into
[12:39] pagination yet but I'm pretty sure you must have encountered it at some point they basically look like this so let's say it's a endpoint which fetches a list of books in paged format so it looks something like this SL API SL books and when you hit it the server returns an
[13:01] object or a Json and inside data you have whatever the a list of an array of books and it returns some a set of metadata about the response right and it looks something like this like total current page and total Pages things like this it depends on the
[13:29] implementation but something like this so the purpose of this is and you also have a limit here purpose of this is the server will paginate the data the response and it will send a chunk of data let's say the limit is 20 there's some kind of default limit so what the
[13:48] server will do is it will send 20 books from the start and it will let you know how many books are there in total let's say 100 books and what is the current page which is the page one and what are the total pages and if you divide 100 by
[14:01] 20 it will be like five pages right these are all the kinds of values you'll receive from the server and the client can use these parameters use this response metadata to make the subsequent requests accordingly according to the client's needs how how can it fetch the
[14:17] next page in the next page it can do/ API SL books and in the query parameter it can do page equals to two right because by default the server send the page one we did not have to send any request any query parameter for the
[14:34] value of page or limit but in the second request we want do we want to tell the server that we want the response for page two so in a get request we can send that information using query parameters this is one application usually API send
[14:46] different kinds of parameters in the query for example you want to filter by some user defin parameter you want to sort it what is the order you want to sort in whether it is ascending or descending all these kinds of information will go inside query
[14:59] parameters in in the form of key value so that is basically the uses and the definition of quy parameters and this is what the API typically looks like next we have is nested route this is not really a type of routing it's just a
[15:15] practice that you will see everywhere because in rest apis for a semantic expression we often have to resort to nesting right nesting different types of resources and the nested route is typically the result of that and if we hit this API and want to see what it
[15:31] looks like this is what the request and response looks like so what it says is is is the get request and this is the route uh we can say this is the static part of the route and this is one Dynamic route parameter or path
[15:45] parameter and this is the second Dynamic path parameter and the application of this is and why do we do this because again to express the semantic meaning so what we are saying here is we want to do a get operation on this route right let's say/ API /
[16:06] users with the user whose ID is 1 2 3 you want to fetch the details of this user so semantically the first part expresses that we are fetching information or data which is related to this user and the second part says we are again fetching the posts of that
[16:24] user and to go one level deep again you are fetching a a particular post which is the post with ID 456 we can stop at different phases here okay let's see so the first part the static part is/ API SL users this is a static part and this
[16:42] in itself is one route which we saw earlier it it it returns a result right if you do/ API SL users it will return list of all users because that's the Handler of that match is doing right if we go one level deep again/ API SL users
[17:02] SL1 23 and this is a unique route in itself because we added a dynamic parameter and in the server s side it will see the get method and it will match with a different Handler right and that Handler will return the information of this user whose ID is 1 12 3 so this
[17:21] is one level of nesting we can go further which is/ API SL users SL SL1 23 and/ posts and now at this point what the Ser will seees it's a get method and we are it will match with a Handler which returns all posts of a particular user
[17:45] because we stopped here right and this expresses a different meaning altogether we are fetching the posts of a user with ID 1 2 3 all the users posts right and and in this demo what we are doing is SL API SL users SL1 23 SL posts
[18:09] SL 456 and what this is saying we want to fetch data of user with ID 1 123 what do we want to fetch we want to fetch the posts and not all post we want to fetch a particular post with the ID 456 so for obvious reasons this is
[18:30] called a nested route right because we Nest different types of information in different levels to express different semantic meanings and it results in different kinds of responses all right that's all there is to it in nested routing it's pretty convenient and you will see it getting used pretty much
[18:50] everywhere if the API is even has a medium level of complexity next up we have an interesting concept called route versioning and deprecation so let's just
