---
title: "The contract as a build check"
lang: en
chapter: openapi
slug: contract-in-ci
order: 122
source: "https://www.youtube.com/watch?v=CwKsU84jIWs&t=2300s"
---

> **Lesson video**
>
> [29. OpenAPI: The universal contract between clients and servers](https://www.youtube.com/watch?v=CwKsU84jIWs&t=2300s)
> — from 00:38:20 to 00:43:49 of the recording.

[38:20] documented our behavior in the open API specification file and we converted that using this tool called O API codeen to a programming language surface in this case interfaces in go for other languages it can be something else which now is enforcing the behavior of our
[38:36] handler that is exactly what we meant by design first. So our handler code has to satisfy whatever behavior that our contract has already documented and if the file changes in the future the contract file and the handler does not during compiling it is going to throw
[38:52] error. So here if you see the generator it writes the interface from the file and if we add a field to the file and we generate again the build is going to fail at the handler. Why? Because the handler's implementation, it does not match the contact anymore. And the file
[39:09] that we have, it is the single source of truth. And everything that is derived from this file, the client code, the mock server, the server implementation, they all have to stick to the same truth. And then we have the last stage. Stage five is the documentation, the
[39:24] docs. We take the file, the same file that we have had all along, and we can render it in three different ways. the swagger UI, the traditional interactive API documentation and we can also trigger this API using this try it out button if you want. Same way we can take
[39:41] the file and we can render it using redoc which is another library which gives you another UI using the same file and we can do the same thing with scalar which has the same functionality. It takes the file and it generates an interactive API testing environment.
[39:56] Scalar is something I personally use. It has a very modern a very clean UI as compared to the others. So now the question is how do you exactly know the server actually matches the file. First what you have to do is you have to test
[40:08] the server against the file. We have a tool called schema thesis. It reads the file and it generates requests from the schemas both valid ones and invalid ones and it sends those requests to the actual server the real server. And then for each behavior it gets from the
[40:25] server, it checks whether that sticks to the contract or not. If something does not match up the contract versus the actual server's implementation, then it will flag that part. So here in the demo, you can see it reads the file and then it creates these requests from
[40:42] every schema and then it checks every response the server is giving against the file. So that is the complete design first pipeline. You have your uh file that you write the specification itself which either you can write the whole JSON by hand or you can use a library
[41:00] like ts rest or others to write it in code and generate the JSON file. But in any case you'll have an open API.json or open API.yamel. You take that you run your lint on top of that you generate your mock server for any kind of testing
[41:15] or client implementation. Then you can generate your client code using the same file. You can generate your server code, server interface at least using the same file. You can test against your server with a tool to check whether your server's implementation actually sticks to the contract or not. In all these
[41:34] stages, there is only one file, a single source of truth, which is the open API specification. So now you can take the same file you can use it to generate your API client you can use it to validate requests in your API gateways and in fact all these big platforms like
[41:51] GitHub, Stripe, they publish their open API file so that any client which is trying to interact with GitHub or interact with stripe they can use that file as a documentation to build their implementations on top of that. Here we have both the files the GitHubs open API
[42:07] specification and stripes. GitHubs is around 344,000 lines and Stripes is like a 171,000 lines because these are huge platforms and they have been around for years now. So it's natural that they have hundreds and thousands of lines of documentation. So when people say that open API is the
[42:29] standard of your API, this is exactly what they mean because the whole industry, the whole tech industry has decided that this is going to be the specification that we are going to describe our backends in. And similarly as a very recent use case of the open
[42:45] API file when it comes to AI agents, when you give an AI agent a tool to call, so that is all about open API that I wanted to talk about. The initial problem that we started with is if we are inside our codebase boundary then it
[42:58] is very easy to enforce any kind of changes during compile time because our compiler is going to throw error but the moment we cross the network boundary it becomes very challenging to enforce the same rules. To solve that problem we have this specification called open API
[43:13] specification where the complete description of our API lives. It documents everything. What are the paths that exist? what each API endpoint takes as inputs and returns as outputs. What the data actually looks like down to the level of the data type of each field and
[43:31] their sub fields. You also have mechanism for authentication to define what kind of authentication the client is going to implement or to use to interact with our API. From the same file, we can generate our client code, we can generate our server interfaces, we can generate our mocks, we can
[43:47] generate tests and a lot of other
