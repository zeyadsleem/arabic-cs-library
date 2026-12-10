---
title: "Design the contract before the code"
lang: en
chapter: rest-design
slug: design-first
order: 31
source: "https://www.youtube.com/watch?v=RG6q57DwV8Y&t=2820s"
---

> **Lesson video**
>
> [11. Complete REST API Design](https://www.youtube.com/watch?v=RG6q57DwV8Y&t=2820s)
> — from 00:47:00 to 00:57:00 of the recording.

[47:00] the interface for the API the interface should be intuitive it should be delightful to use and it should not be vague it should follow most of the standards of uh rest apis and the reason for that is the reason for following standards the reason for
[47:21] following restful standards is to eliminate uh confus usion eliminate assumptions or any kind of human related errors in your whole workflow what that means is let's say you are designing your apis and you did not follow any of the standards and uh whenever you should
[47:47] have used put you used uh post and you used delete operation to perform fetch operation ET ET you messed up the AP interface completely intentionally now as a result someone the consumer whoever that is any engineer who is integrating your API the only way the only way for
[48:09] them to find out all the behavior of your API starting from the successful Behavior and the error behavior and how the payloads are structured how the data is structured and what uh method to call ET the complete API integration workflow for them to figure it out completely
[48:30] they have only two options they have to either read your code if it is open source or it is someone within your organization who has access to your code or they have to try out different methods and see as a result of the deoration if it is expected or not and
[48:48] you can see that that that's a lot of room for error a lot of room for confusions and assumption etc etc now having a common standard and following a particular standard in your workflows especially when you're designing API interfaces gives you and all the
[49:06] consumers of your apis the advantage that they do not have to do any kind of guess work most of the behaviors are already defined in the standard so assuming that assuming the standards are uh at least 80% followed in most cases the the effort and the time to integrate
[49:27] the API decreases a lot when you follow standards and uh there are less bugs there are less confusions and there are less synup calls with the uh whoever is integrating your apas Etc ET because all the uh you have been following all the standards the documentations are in
[49:45] place you have an interactive API uh playground etc etc now there is almost no room for errors or confusions right that is the advantage of following standards following best practices so that the creator of the API and the consumer of the API already have some
[50:04] some kind of knowledge that this API will have these kinds of behaviors and there is no guess for involved there the first thing what is the first thing that you should do as a backend engineer when you are creating an API you should start
[50:18] with is from your UI design interface it could be uh figma or any other kind of software that your designer or your product team uses to build wireframes or uh user stories etc etc now that's the place you should start with when you're designing an API because when you follow
[50:40] the wireframe you have an idea that how the end user not the frontend engineer the engineer F consumer API will interact with it you but you will have an idea that how the end user the users who are going to use your platform are
[50:58] going to interact with data in general so uh usually this is how it works you have your users they interact with your platform the platform is built by your front end engineer and your front-end engineer consumes whatever API that you have built and you in turn interact with
[51:20] different different databases Etc as like you know the DB level so in a way when you look at the W frames the designs of how the users are going to interact with your platform you have a very good understanding of how the user the first level of consumption are
[51:41] related to the last the low level of uh consumption which is the database right and forgetting about all this middlemen that comes into play whenever uh we have the whole SAS platform Etc once you have the clarity on how your users are related to your data and
[52:04] that's an excellent point to start your actual API interface design because at this point you will find out what are the resources so since we are talking about restas the first important concept the first important entity uh that we should cover is resources now the resources are
[52:25] basically any any kind of nouns that you can identify from your wireframes or by talking to your clients by understanding the requirements after you understood all the requirements whether by um from the whether from the wireframes or from talking to different people the product
[52:44] people or client people etc etc once you have the requirements from those requirements whatever noun you can find okay of of course this is an oversimplified uh definition of what are resource in a backend workflow but mostly this rule works this is a kind of
[53:03] a thumb rule so whatever nouns you can find from there are your resources so imagine it is a uh project you are working on a project which is a project management SAS a project management platform okay uh something like uh jira or linear etc etc you working on a
[53:27] product which is similar to J linear which is a project management platform now after going through all the wireframes all the figma designs and after talking to your clients your product people you can analyze your requirements and you can find out some of the nouns that come up in those
[53:44] requirements what could be some of the nouns the obvious ones are since this is a project management platform it will have projects right this is the first noun what is the second noun your users obviously it's a project management platform it will have users users are
[54:02] another noun then you can have organizations users can be part of different different organization so that is another uh resource that you can come up with then each project will have tasks associated with it there is another noun then uh task can be um
[54:21] organized with different different tags so tags are another noun similarly as you can see the pattern once you have analyzed your figma designs you can easily come up with these resources and you can note it down and once you have all the resources noted down you have
[54:38] figured out uh what are the different different resources that your back end that your platform will have okay the nouns the top level entities after this uh usually you jump into the database schema right since uh this video is only about the rest DPA side of it which
[54:58] usually comes after you have done with your DB schema designs the next video of course deals with uh all the DV schema designs and different different concepts of databases so we'll skip this part how you design your DV schema how you um interact with your databases all the
[55:16] concepts surrounding Etc ET we'll leave this for the next video we'll focus only on the rest of part this is what the workflow looks like once you have identified all the resources from your fig designs you jump into your DB schema design and after you done with your DB
[55:31] schema design you get to your API interface design part since we are not talking about uh the DB schema design and all in this video we'll just do a very quick uh schema design so that we can continue to the rest API phase of
[55:46] the API design workflow since we have skipped the database schema design part which we'll cover in the next video Let's imagine you are done with your databas schema design and you have these three tables okay uh since it's a project management platform you started
[56:02] with these three tables you have the organization table where you will keep track of all the organizations that exist in your platform then you have project uh what are all the projects that exist within an organization then you have task uh inside task you will
[56:20] keep uh track of what are all the tasks that are created inside a project so for the sake of this demo and for the sake of this video uh we are building the API interface for a project management platform and we will get started with
[56:36] this schema design we have an organization table we have a project table have task table with this we will start our API design now the next thing to do we have already uh gone through our figma designs and understood all the requirements we have come up with all
[56:51] the nouns all the resources that we have to create and using the resources we have created all the database schemas and now we have database tables now we
