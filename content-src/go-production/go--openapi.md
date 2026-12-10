---
title: "Introduction"
lang: en
chapter: go
slug: openapi
video: wqL6h5n0tq0
start: 0
end: 1051
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=0s"
---

[0:00] If you are starting out with Go and you are new to the language can be because Go is your first language a backend
[0:09] language or you might be coming from a different ecosystem something like Python or TypeScript or Java. So as a
[0:18] beginner to the language to the ecosystem there are certain things that I personally feel now this is not uh
[0:26] something that is universal these are from my personal experiences there are some things there are some mental
[0:35] blockers I would say which which discourages a lot of people to get started with the language quickly and
[0:44] actually produce code that is valuable and that is running on production and just getting more and more experience
[0:52] through writing more code. These blockers that we are going to talk about these are the things that I have personally struggled with and it took me
[0:59] a lot of trial and error to finally understand how to prioritize these things and how to get around these blockers. So we'll get started quickly.
[1:10] This is going to be a short video. I'm mostly going to give actionable tips and uh if you are a beginner in the Go
[1:18] ecosystem, you can just decide on your own if it makes sense to you. I am pretty sure these tips for people who
[1:27] have been working with Go language the ecosystem for a long time. These tips might sound a little controversial but
[1:34] this is again from my own personal experience and these are the tips that help me get started quickly and actually
[1:42] write valuable code that runs on production. First thing is open API
[1:50] or also known as packet docs. Now if you're a back end engineer you most probably working with open API docs or
[2:00] also known as swagger docs in various interfaces like we have swagger ui we have scalar which is a very modern UI
[2:09] which I use and also postman supports open API specs you can import and start testing your APIs. So, open API is
[2:17] something pretty much all the back end engineers are familiar with and they work with on a day-to-day basis and if you don't then you should definitely
[2:26] start looking into it. Okay. Now my point is if you are coming let's say from a TypeScript ecosystem or a Python
[2:35] ecosystem or let's say frameworks like fast API which has a very good uh
[2:43] integration with open API docs or swagger docs. I have personally worked with fast API and the open API doc
[2:52] generation the whole workflow is seamless and I would give anything to have a framework like that in the go
[3:00] ecosystem. But again coming back to the point if you are coming from these languages languages like TypeScript and
[3:07] Python which have very good open API based tools in Typescript we have TS
[3:13] REST which is something I use and we also have TRPC open API and a lot of tools we have very good integration with Zord and open API and things like that.
[3:25] So very good support for tooling when it comes to open API specs. Now if you're coming from those ecosystems, you are
[3:33] already used to how these codebased open API spec writing this just flows through
[3:41] all your workflows. It it you write it once and it just works everywhere else.
[3:46] You can generate client SDKs from it and you can do serverside validations from it and you can generate your documentation from it. Just flows
[3:55] everywhere from a single source of truth. Now you come to the Go ecosystem and suddenly you are staring at comment
[4:05] based swagger doc generation. So go definitely has code based swagger and open API doc generation workflows. So we have libraries like fuma docs etc etc.
[4:16] But most of the famous ones in the uh top open-source repositories, the famous open source repositories, you can see
[4:24] that most of them still make use of the comment based workflows. So if we go somewhere here so this is a open-source
[4:34] repository called Gshark and as you can see these are the API uh endpoints the
[4:41] handlers and this is how they are defining the open API metadata. So this is the security type. This is the
[4:49] summary and this is the tag. This accepts a JSON based payload. And these are the params. This is the success
[4:58] response and this is the route etc. And the first thing that comes to your mind is this cannot be maintainable right and
[5:06] it is not. If you have worked in big code bases which I have which does this this comment based swagger docs
[5:14] workflows this is not very fun to work with. These comments can get outdated very quick. This is also prone to things
[5:21] like typos and accidentally removing because of merge conflicts. There are a lot of issues with common based workflows and the most important one is it just makes your code looks clumsy.
[5:33] There is a lot of comments in everywhere and you just don't like to see them.
[5:40] Now, if you're starting with Go, this is obviously going to be a big discouragement. At least it was for me.
[5:46] I distinctly remember 2 3 years back when I was getting started with the language. One of the first things when you're learning a new backend language
[5:54] is you see how the open API dog generation works, right? Then comment based dog generation was very famous
[6:01] during that time two three years back and this is the one thing that discouraged me to drop learning go and
[6:11] I actually did not pick up the language did not pick up learning the language for the next few weeks. I was so discouraged because of this one behavior
[6:19] because of this one practice. So eventually I did work with comment-based swagger docs generation in multiple code
[6:27] bases but I personally came up with a solution which works very seamlessly. It
[6:34] is a bit additional work but if you are willing to do that then it is just the best. So I'll show an example of my
[6:44] workflow how I solved this problem of this common based swagger dog generation. This is a sample codebase.
[6:51] It's kind of like a boilerplate that I am working on which is going to be the next series. If you are following my go
[6:59] based videos then after this video we are jumping straight into building a production level boiler plate starting
[7:08] from scratch. Of course I'm not just going to throw in a bunch of files and a project structure and ask you to clone
[7:15] the repo and start working. We are going to build the boiler plate from scratch.
[7:21] I'll explain all my intuions how I came up with it. Why this is my go-to boiler plate for pretty much all my backend
[7:29] projects that are written in go. So this is kind of a half-written version of that boiler plate. So coming back to the
[7:38] point the swagger docs flow this is what I like to do usually. Usually if you have a back end then most probably you
[7:46] have a front end and even if you don't have a front end we have this tooling called monor repos and the famous ones
[7:54] are I think nx which have been there for a long time and the recent one is the turbo repo which is something from
[8:03] versel which is very famous in open source repositories these days. So what I like to do I create a monor repo and
[8:11] the backend folder has all the go related code and I also have a packages folder where I keep all these helpers.
[8:20] Helpers in a sense tooling helpers that are specifically coming from Typescript ecosystem. For example, I have first
[8:29] thing is I have this zord package and in this package what I like to do, we have a package.json for building the package
[8:39] then starting the dev server etc etc. We are not going to go too much deep into this in this video. We are going to
[8:47] explore all of these things. We are in fact going to build it from scratch in the boiler plate video. So I'll just show what the workflow looks like. So in
[8:55] the back end we have models in the internal if we say a model we have different different models. So we have a
[9:03] session model which reflects the exact state of this table in all the columns
[9:10] in our database and we also have a token table and user table. So these things are called models. they represent the
[9:19] entity that we have as a table in our database and that directly maps to a strct in our go code so that we can work
[9:27] with it for serialization and deserialization etc. So we have these models and at the same time we have this
[9:35] zord package and inside this package we maintain a zord schema. Now this is the point that I was mentioning a while
[9:43] back. This is a bit additional work. You have to write your models your backend
[9:50] models in go code and you have also have to maintain those same models in your zord package. Now zord if you are not
[9:59] familiar with the typescript ecosystem zord is a initially started with as a validation based package but it it works
[10:07] on top of JSON schema. So it has native integration with a lot of tooling including the open API ecosystem.
[10:15] Now this is the workflow you have to write your models in go code and you have to maintain those same models the same structure in your zod schemas and
[10:25] all those schemas will be maintained inside this zord package. Now this bit of additional work is going to reduce a
[10:32] lot of work in the future which I am going to come back next to but I'll just show the open API workflow now. So we
[10:39] also have an open API package in the same monor repo and here what we do we maintain the contracts. So we have this
[10:47] very good library called ts rest. It is a routing library but it has very good support for open API doc based workflow.
[10:57] This library was mostly meant as a alternative to TRPC but I noticed that
[11:04] the open API doc based workflow works very good with this kind of setup. So I use this library particularly for the open API doc generation workflows.
[11:15] Right? So we have this library called ts rest. If you want you can look more into it. But coming back to the important
[11:21] part we have a contract. So we call this the collection of endpoints a contract and each contract has different
[11:29] different endpoints and you can give these keys to these endpoints and now
[11:36] this is our open API configuration compared to our earlier configuration where I showed you the comment based
[11:44] configuration which one is very hard to read to it is very hard to maintain and it is prone to merge conflict based
[11:52] issues etc etc. This which is mostly a code based workflow where you write your summary, the path of the endpoint, the
[12:01] method it uses, the description, what is the payload it is accepting and what are the different kinds of responses it can
[12:08] generate. Right? Is a very simple and intuitive schema that you can just take a look and you just understand what's
[12:16] happening. Now this is how we declare all our API endpoints and at places what
[12:23] we do we import the zord schemas that we had defined in the zord package and we
[12:29] import that and use it in our open API uh ts rest contracts. So the zord
[12:36] schemas are already being reused in one place and it will be reused in other places also. I'll get to that shortly.
[12:44] So once we have this contracts in the index.ts PSV import all the contracts and create this one router object and
[12:52] then what we have we have this script which is the generation script. It does some edge case checking and it converts
[12:59] it into a JSON and it creates two files as open API.json one in this folder as
[13:06] you can see here and another in the backend folder. So in the backend folder if you go to static we have an open
[13:13] API.json. Now this open API.json is the latest standard and all these
[13:21] things all these things that you see from here to here all these things are generated from only this much code which
[13:31] are just key value pairs but because of the close integration of zod and open API and ts rest and all this very good
[13:39] typescript tooling we have our final open API.json JSON. Now once that is generated, what we are doing in the go
[13:47] code, if you go here, we have the system routes and we have a docs endpoint and
[13:56] if you go inside the handler, we are just reading the open API. HTML, which is just the template which serves the open API.json and we are using Scalar.
[14:07] uh it it it offers a very good modern UI for open API and we are just using this CDN script to load it in our HTML and we
[14:16] are also accessing the open API.json and we are serving it and we could get a very good modern UI with this kind of
[14:24] setup. Now coming back to the final part, if you solely work as a go backend engineer and you have never worked in
[14:32] the TypeScript ecosystem, this will not make any sense. But the one final
[14:40] advantage and I think it is a very big advantage of using this kind of setup.
[14:45] We have this final contract. There is a very good feature in TS rest. So let's
[14:52] go to TS rest docs. Coming to here we go to client we go to now PS rest offers
[15:00] this functionality where once you have a contract like this where all your API endpoints and all the payloads and all
[15:08] the response types everything is defined and merged into one single contract. You can take that contract and you can pass
[15:17] it into this function called init client and you can provide some kind of metadata like what is the base URL of
[15:24] your API and what is the authentication techniques etc. Once you have that you have this readym made client SDK which
[15:31] is fully type safe for all the inputs for the payloads the query parameters the path parameters and also the
[15:40] response you get fully typed response in your front end. So if you are a backend engineer you only have to maintain an
[15:49] additional zord package and of course the open API schema that is for your use. You can generate an open API docs
[15:56] with that workflow. Additionally, with using the same contract, the same contract which helped you generate the
[16:04] open API.json file, that same contract, you can use and provide a fully types safe client to your front-end engineers.
[16:13] Or if you work as a full stack engineer, you have a fully types safe client SDK which you can just call. You don't have to worry about what inputs it take.
[16:22] You'll get very good VS code or whatever editor you use. Very good TypeScript support for autocomp completions. You'll get errors if you try to access fields
[16:32] which are optional and null or don't exist etc. Like all the benefits of TypeScript you get with just one simple
[16:39] initialization function. And because of all these advantages, this is my favorite workflow. And I encourage
[16:47] everyone, especially people who have this kind of front end and backend kind of workflow. Uh this is a very good uh
[16:54] workflow which significantly boosts productivity and gives front end engineers, back end engineers in the same page. You can reduce so much back
[17:02] and forth communication with this kind of setup because not only all your APIs are already documented. They are also
[17:10] provided in a client SDK in a fully types set manner. So because of this in the boilerplate series that is coming
[17:18] next we are going to use a similar workflow and I'll show you how seamless it works and how productive it makes you.
[17:27] So that is point number one. The second one is interfaces. Now this problem I see everywhere and every day the go
