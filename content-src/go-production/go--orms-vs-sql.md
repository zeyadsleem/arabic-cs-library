---
title: "ORMs vs raw SQL"
lang: en
chapter: go
slug: orms-vs-sql
video: wqL6h5n0tq0
start: 3108
end: 3938
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=3108s"
---

[51:51] discussion in platforms like Reddit or hacken news pretty much every single day whether you should use OMS or you should
[51:59] not and which OM is the best today and which OM has the least amount of issues
[52:07] etc et like there are lot of discussions around OMS and for good reasons and I think the go is probably the only
[52:15] ecosystem only backend eosystem system where now this is again my personal opinion there is nothing to debate
[52:23] around it you should work with warms and you should work with raw SQL queries and you should figure it out on your own
[52:30] that what works for you uh should not take anyone's word uh because these things are pretty subjective you might
[52:38] like the workflows you might not there are some objective points to them that you can take into account to make your
[52:45] decision but I still think that the best way to decide is try it out and see what workflow suits you better and what
[52:53] workflow suits your team better. Now coming back to my opinion, I think Go is the only ecosystem, the only backend
[53:00] ecosystem where using ORMS makes things more complicated, less readable as compared to using raw SQL queries. And I
[53:10] will show what I mean. But this is something I have experienced not after I started with the language. I definitely started with the language using an OM.
[53:21] So I started I think I tried out GM if that's how GRM and also XORM
[53:30] and I also tried Jet I tried bun let's see I think ENT also something I have
[53:39] tried I have tried squirrel and the currently the most famous one which is I think SQL right the code generation
[53:48] based OM workflow whatever you might call even though there also you write SQL queries. So I have learned and tried
[53:56] pretty much all the famous ORMs in the Go backend ecosystem and what I realized
[54:03] is again what I just said that they add more complexity and they definitely add a lot of learning curve. You have to
[54:11] understand what is the best way to do a particular thing in your OM and if you're working in a team all your team
[54:19] members have to learn that since you are already learning a new language if you are able to reuse all your previous
[54:26] knowledge in a different ecosystem for example in this case you are coming from Python or TypeScript to Go and you
[54:36] definitely have to work with databases you're working in a back end you have to work with databases So in this case if you're able to bring
[54:43] your existing knowledge about SQL uh since you are a software engineer I'm assuming that you have enough highle
[54:52] understanding of basic SQL queries and I think that's pretty much all you need especially in the AI agent based world
[55:00] that we live these days writing SQL queries writing good SQL queries through agents through LLM agents whether you're
[55:08] using cursor or using chat JPT cloud whatever workflow that uh you make use of writing SQL queries and good SQL
[55:17] queries performant SQL queries bug-free SQL queries is pretty easy using LLMs so the initial pointer about raw SQL
[55:26] queries takes a lot of typing etc they don't make any sense at least in the world that we live now with LLMs it's
[55:32] easier than ever and since you are bringing your existing knowledge of SQL and databases to a new ecosystem, it
[55:41] becomes a little easier for you to get productive faster. You don't have to worry about different terminologies in your OM and different workflows
[55:50] surrounding it, right? Relationship management, etc. You just write SQL and you just move on. You just get the work done. So that is I think the biggest
[55:58] reason to go for raw SQL queries instead of OMS. Now the final point is in other ecosystems like Python and Typescript.
[56:09] These are the two ecosystem that I have personally worked with. OMS using ORMS actually makes your code less
[56:16] complicated because of the type system because of the the invention of the community. This there is a very big
[56:24] community of TypeScript and Python developers and years of invention years of trial and error. Because of that, the
[56:31] current state of OMS in the Python and TypeScript ecosystem is very good. The complexity is almost non-existent. It
[56:40] feels very natural and with tight integration with TypeScript, type safety and editor autocomplete, it just makes
[56:48] sense to make use of OMS. But when you come to the Go ecosystem, you lose all that. You don't really get a lot of I
[56:56] mean you do get autocomplete etc. when you are dializing into STRS etc. But again, it still feels clumsy because of
[57:04] how OMS are created and all the reflection and everything that gets used behind the scenes in the Go ecosystem.
[57:14] So I'll just show something. Let's say we search for GRM since that is the most famous ORMs in the Go ecosystem. Okay.
[57:24] So this is the repository an open-source repository called track and a very good repository. I've learned a lot of things
[57:32] from this repository but they make use of kum. This is an very famous OM gr and
[57:39] this is what it looks like if you want to create a model and also maintain one mapping with a database table for
[57:47] performing auto migrations and serialization der etc. You have to create a model a strct in go terminology
[57:56] a strct like this and there you add all the information related to database in this tags. These are called struck tags.
[58:04] They're kind of like comments but they are taken care of with auto formatting with go fmt etc. So by looking at this
[58:12] you can see that the ID uh this is a primary key this is not null and the
[58:20] data type is character data type and the limit is 36 right these are all the database terminologies written in the
[58:28] grmdsl same way we have other this is not null this has a unique constraint on it this
[58:35] is of type text this is vcare this right all this database based knowledge that we have here. Now, some people might
[58:43] like it, some people might not. For one thing, it is easier to just look at a model and understand is the primary key, what is the constraint on a particular
[58:52] field, etc. So again, as I said, this all comes down to personal preference. I personally don't like it defining all
[59:01] these database constraints in my code. I like to have a more traditional approach where I write my migrations manually
[59:10] using SQL and I apply them manually using a command and I like to do interact with database manually using
[59:20] raw SQL queries. That is something that I have learned over the time. I also advise people that if you're starting
[59:28] out, I'll say start with raw SQL because you are skipping one huge learning curve
[59:36] that you have to do with if you are going with the OM. You have to learn different workflows, different terminology of your OM. So since you're
[59:44] starting out, you can save some time by starting with raw SQL since you already have that knowledge and even if you don't have the knowledge of raw SQL you
[59:52] can learn it and that is something that you can reuse across different domains right that is never lost but learning
[59:59] about a particular OM is limited to your particular language and particular framework. If I want to show what my
[60:08] workflow looks like. So this is again the sample boiler plate and this is how I write my migrations. So this is how I
[60:17] have this is the function I have declared and this is a table. This is the familiar SQL syntax that all of us
[60:24] have studied in college worked with over the years and this is a very normal SQL syntax. I'm using Postgress for this and
[60:33] you just define the tables write normal SQL and you maintain your models. Let's
[60:40] say we have model here and you have user model and you have your model here and you don't have any database based
[60:47] constraint. This is just for the D serialization purpose. Uh since the casing for JSON and the casing for database is a little different. We'll
[60:55] talk about why it is this way in our boil plate series. But coming back to the point, we maintain a one-on-one mapping of our created table in a
[61:05] gostruct and we keep it inside a model and our queries. So if I want to show
[61:11] queries in GRM so this is model, this is repository. This is what queries SQL
[61:18] queries in GRM looks like. If you're using an ORM, most of OMS have will have something like this. You create a model
[61:25] which has a one-on-one mapping to a database table. You pass all the required fields, all the fields you want and you just call create on it and it
[61:34] creates it and returns an error if it has any error otherwise it just drealizes the created entry into this
[61:42] particular strct that you created. Same way for update you take different different payloads and after validating
[61:51] it you insert them one by one. Then you start a transaction like this and you execute it something like this. You do
[62:00] something here and again you do something here. You do something as I said there is a learning curve to it.
[62:07] You have to understand what this means, what this means, what this means. On your first look it is very difficult to understand what is happening. Right? You have to spend a little bit of time
[62:15] understanding the terminology and the workflows of your OM. Now if I show how queries look in our boiler plate the way
[62:23] I like to work with in backends. So this is what my workflows look like. Let's say we have a function a repository
[62:32] function where we are saying we want to fetch a user using the user ID. So in a first look if you are familiar with SQL
[62:41] which you should be if you are working with back end otherwise there is no point in discussing all this. So if you are already familiar with SQL you can
[62:50] clearly see that we are doing a basic SQL query where we are fetching from users table joining with user accounts
[62:58] again joining with user profiles and using those values as a field in the returned strct as an account and profile
[63:07] right again now after we have this query we just execute it here and we collect it. So I am using this uh driver called
[63:15] PGX which is a very famous very fast driver if you're working with posgress and whatever result is returned from
[63:25] this select query is loaded into this particular strct and we return it here user right for me again uh this looks
[63:34] way more straightforward than something like this and I know a lot of people prefer using OMS for them it is more
[63:43] intu intuitive and less errorprone as compared to writing SQL strings like this. But again, this is personal preference. Go with whatever you want
[63:52] and whatever your team prefers. But just to give a an idea in our future boilerplate series in all the projects
[64:00] that we are going to work with, we are not going to use any OMS. We are going to use raw SQL queries. We are going to use Postgress with PGX which is a
[64:08] driver. And this is what repositories methods are going to look like which for me looks way more simple. So with that I
[64:17] think that's all I have to say. All the blockers all the discouraging facts the gatekeeping practices of the community
[64:25] whatever you want to say these are the major ones. Of course, there are others but these are the major ones that I have faced that I have overcome since a lot
[64:33] of people who are new to Go are watching this series and that's why I thought of making this video to reduce the pressure a little. Go is a very simple language
[64:42] and if you are familiar with backend concepts which you can refer to the backend from first principles playlist.
[64:50] If you are familiar with back end and you have if you have already worked with a backend technology like uh NodeJS or Python then it is going to be very
[64:58] straightforward and even if you're new to back end just knowing the backend concepts is enough to write productive
[65:06] and production style code in go you just have to follow the good advice. So that's all for this video. From this
[65:15] point on, I am working on this boilerplate series. We'll get started with that very soon. And after the boilerplate series, we are going to
[65:24] build multiple uh production style projects, backends. backends like project management software, CRM and a
[65:33] lot of other ideas that I have thought of that will build from end to
