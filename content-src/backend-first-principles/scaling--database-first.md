---
title: "The database is usually the bottleneck"
lang: en
chapter: scaling
slug: database-first
order: 76
source: "https://www.youtube.com/watch?v=z7kt_p44rjs&t=2700s"
---

> **Lesson video**
>
> [76. The database is usually the bottleneck](https://www.youtube.com/watch?v=z7kt_p44rjs&t=2700s)
> — from 00:45:00 to 01:15:00 of the recording.

[45:00] query to get n items and then you do n
[45:03] queries to fetch details about those n
[45:06] it single piece of detail. Now imagine
[45:08] for 20 you had to make around 21 API
[45:13] calls. For 100 similarly you'll have to
[45:16] make 10 and1 API calls. For 1,000 you'll
[45:20] have to make, 101 API calls. On the
[45:23] y-axis if you see the number of API
[45:25] calls that you need to make and on the
[45:27] x-axis you see the number of items that
[45:30] you need to show then it grows linearly
[45:33] with the number of items. So what is the
[45:35] problem here? Now of course there is an
[45:37] obvious problem the the number of items
[45:40] that you need to show and the number of
[45:42] network calls that we need to make
[45:44] should not be related in a linear
[45:45] relationship. So any engineer can u feel
[45:50] that there is something wrong here. We
[45:51] should not be making thousand requests
[45:54] for showing thousand items. But even if
[45:57] we ignore the obvious problem, the
[46:00] second problem is each database query
[46:02] has some amount of overhead because
[46:05] there is a network involved which is
[46:08] used to transmit the request and
[46:10] response across starting from your
[46:12] application server to your database
[46:15] server back and forth. And for this
[46:17] request transmission before this happens
[46:20] there is also a TCP connection layer or
[46:22] if you use connection pooling then u
[46:25] will not have to do that. But assuming
[46:28] uh you are getting a new connection for
[46:30] this then there is also a TCP connection
[46:32] um setup layer. There is the TCP
[46:35] connection setup overhead. Even after
[46:37] the request the query reaches your
[46:40] database the database also has to parse
[46:44] the query. it has to plan its execution.
[46:47] It has to actually execute the query and
[46:50] then it has to return the results back
[46:52] to your application. So even if let's
[46:54] say one query only takes 5 milliseconds
[46:58] which is extremely fast but for showing
[47:01] a,000 items and you're making thousand
[47:04] requests which means a,000 queries which
[47:06] will end up taking 5,000 millconds or 5
[47:10] seconds. So for 5 seconds your users
[47:14] users who are using your blog
[47:16] application they are seeing a loader for
[47:18] 5 seconds straight is not a very good
[47:21] user experience at least by the
[47:23] standards of 2025. Now what is the
[47:25] solution here? The solution is pretty
[47:27] obvious. We don't uh even have to go
[47:30] into the mechanics of it which is
[47:31] fetching data in bulk. Right? Instead of
[47:34] making thousand API calls for thousand
[47:37] items, we should be able to fetch all
[47:40] those thousand items in a single
[47:42] request. So in our case instead of
[47:44] making uh a thousand or a 100 API calls
[47:48] a 100 different requests for fetching
[47:50] the author details you collect all the
[47:53] author ids in a single array or a single
[47:56] list whatever data structure that you
[47:58] use in your programming language and you
[48:01] fetch all of those in a single request
[48:03] in a single query. So now it will be one
[48:06] query to fetch all the posts and another
[48:09] query to fetch all the authors of those
[48:12] posts. Two queries in total. It does not
[48:14] matter whether you have to show 20 blog
[48:17] post or you have to show 100 blog post
[48:19] or you have to show thousand blog post.
[48:21] You'll always need to make only two API
[48:24] calls. If you don't see it in the
[48:26] perspective of front end, if you see in
[48:29] the perspective of your server, so far
[48:31] we've been talking in the context of
[48:33] your front end or your react app making
[48:36] an API call to your server to fetch the
[48:39] post to fetch the author information
[48:41] etc. Even if you forget about this part
[48:43] because server does not really store the
[48:46] data in any way. The server uses the
[48:48] database to store its data. So every
[48:51] time you are fetching a list of posts,
[48:53] the server is actually fetching those
[48:54] list of posts from the database. In same
[48:56] way, every time you are fetching the
[48:58] author's information, the server is
[49:00] fetching it from the database. The N +1
[49:02] query problem is actually at our server
[49:04] level, not at our front end level. So
[49:07] traditionally one of the problems with
[49:09] using OMS was people used to write uh
[49:13] code like this. So in the so let's say
[49:15] we have a uh function here fetch posts
[49:20] and in this function what people uh used
[49:23] to do was db dot select posts right
[49:27] where user id is etc etc and fetch a
[49:30] list of all the posts right this is an
[49:33] array of posts then in a for loop for
[49:36] post in posts fetch or select author
[49:41] from users where user id equals to
[49:45] author ID something like this. So in a
[49:47] for loop they used to run and fetch the
[49:50] information of all the others. Now this
[49:52] was traditionally called the n +1 query
[49:54] problem because when we are talking in
[49:56] the context of database your server your
[49:59] back end is actually the front end for
[50:01] your database and the n plus1 query
[50:03] problem traditionally happened at our
[50:05] server level not at our front end level.
[50:07] the front end uh example was just to uh
[50:10] make it more intuitive. But this is
[50:12] where the actual problem was. But in a
[50:14] lot of modern OMS, for example, if you
[50:17] take a look at Django, you can use
[50:20] things like select related for fetching
[50:23] all the data related to your foreign key
[50:26] relationships or you can also do
[50:28] prefetch related for doing things like
[50:31] many relationship. Same way if you are
[50:34] using Ruby in Rails then it has
[50:37] something like includes and if you're
[50:39] using a TypeScript type OM then it has
[50:42] things like left join and select right
[50:45] in pretty much every OM does not matter
[50:47] you are using Prisma drizzle all of
[50:50] these warms have primitives to bulk
[50:53] fetch or to fetch data using joins right
[50:57] if you are using SQL queries raw SQL
[50:59] queries of course the solution is to use
[51:02] join joints, left joints or inner joints
[51:04] or whatever. But if you're purely
[51:07] expressing your data fetching logic in
[51:09] terms of your OM then there are
[51:12] primitives available in your OM's uh
[51:14] level to fetch all the related data
[51:17] using foreign keys. And the solution was
[51:19] this. Instead of fetching whatever data
[51:22] that you need in a loop using your OM,
[51:25] you should instruct your OM to fetch or
[51:28] prefetch all the data that you need in
[51:30] bulk before you run the query, right?
[51:32] Which is much more efficient which only
[51:34] runs around two queries or a single SQL
[51:36] query instead of doing a,000 queries or
[51:40] thousand items. Now the problem of N +1
[51:43] query was very apparent using OMS is
[51:47] because OMS give you this this way of
[51:50] accessing data using your programming
[51:53] languages types and constructs. So
[51:55] something like this which is like posts
[51:59] equals to await db dot select dot posts
[52:04] where etc etc. Now after running this
[52:07] statement you have an array of posts.
[52:09] Now by intuition you'll do something
[52:12] like for post in post await fetch author
[52:16] information etc. Now it looks like
[52:18] normal code to you. It looks like uh
[52:20] your typescript code but since you are
[52:23] using an OM and the OM has its own way
[52:26] of fetching data which in turn uses raw
[52:29] SQL queries behind the scenes but since
[52:32] it looks very familiar a programming
[52:34] language constructs we don't think about
[52:36] how exactly the OM executes all these
[52:39] statements behind the scenes that's why
[52:41] in modern OM there is an option to u
[52:44] print the actual SQL queries that it is
[52:48] running behind the scenes. So that while
[52:49] development you can debug whether this
[52:52] is the SQL query pattern that you
[52:54] actually want to execute or do you want
[52:56] to make any modification or do you want
[52:58] to write your own raw SQLs. So anyway
[53:01] the problem of n +1 query is something
[53:05] to be aware of and something uh to look
[53:08] out for whenever you are using OMS and
[53:11] databases. Always try to use joins and
[53:14] your OM's bulk fetch constructs to avoid
[53:17] the N plus problem. Now moving on the
[53:19] second and the most relevant concept
[53:22] when it comes to database and
[53:24] performance is indexes. Indexes every
[53:27] single engineer knows this. The most
[53:30] common source of database performance
[53:32] problems involves indexes or to be more
[53:35] specific the lack of indexes the absence
[53:39] of indexes. So uh people who are
[53:42] familiar with indexes there is nothing
[53:43] much to explain there. You have to
[53:45] understand your uh data access patterns
[53:48] through your application observability
[53:50] framework and then accordingly you have
[53:53] to add indexes to different different
[53:55] tables so that the uh access is a little
[53:57] faster. But uh just to give a brief
[54:00] about what exactly are indexes whenever
[54:03] we talk about databases and indexes and
[54:06] the explanation for it. This is a very
[54:08] common uh example that people come up
[54:10] with which is the example of a library.
[54:13] So imagine a library which has around a
[54:17] million books in different different
[54:19] shells, different different sections,
[54:20] different different brooms, different
[54:21] different floors. But there is no
[54:23] catalog. There is no way to track down
[54:26] which kind of books lives in which
[54:28] floor, which section and which shelf. So
[54:30] if a new customer comes or a new excited
[54:34] reader comes to your library and they
[54:36] ask for a book by a specific author,
[54:40] right? Someone comes to your library and
[54:41] says they want to explore all the books
[54:45] of the author John Green. Now since you
[54:48] as a librarian do not maintain any kind
[54:51] of catalog whatsoever, you only have one
[54:54] choice. Walk through the entire library
[54:56] examining every single book and uh
[54:58] collecting all of that and giving the
[55:01] user a box which contains all the books
[55:03] of geometry. And of course there is a
[55:06] problem with that one. It takes a long
[55:09] time probably uh 3 days until you're
[55:12] done. And the second is if the user
[55:15] comes the second time asking for the
[55:18] same request asking for all the books of
[55:20] John Green or a second user comes asking
[55:22] for the same request again your 3-day
[55:24] adventure starts you start collecting
[55:26] all the books of John Green again since
[55:28] uh after the user reads them or after
[55:31] the user is done with all the books you
[55:33] put it back in random order in the
[55:36] shelves again. Anyway, so now that you
[55:38] have some kind of a very irrelevant
[55:40] intuition there, what we are trying to
[55:44] explain with this library example is the
[55:46] the activity of going through your whole
[55:49] library, examining each book to make
[55:52] sure that this is the book that you
[55:54] want. This whole process is called a
[55:56] sequential scan also called as full
[56:00] table scan which means exactly what it
[56:03] sounds like going through each row of a
[56:05] table to find out if this is the row
[56:08] that you want if this is the row that
[56:10] you want and collecting them one by one
[56:12] and returning the results to the user.
[56:14] Of course since we are talking about
[56:16] computing and databases it does not take
[56:19] 3 days to get the results. It usually
[56:21] takes somewhere between 1,000
[56:23] milliseconds or 2 seconds if it is a
[56:25] very large table. But still from the
[56:28] standards of our modern uh performance,
[56:32] this is still slow. So what what is the
[56:34] solution here? Going back to our library
[56:36] example, if we as librarians, we
[56:39] maintain a catalog. A catalog which is
[56:42] organized by the author's name. Let's
[56:45] say there are all the authors in the
[56:47] alphabet A, B, C, N, and with the J. We
[56:50] have John Green and with that we also
[56:53] store the locations of all the books of
[56:55] John Green and where are they exactly
[56:58] stored in our library and once we have
[57:00] that information we directly go to all
[57:02] the places all the shelves all the
[57:05] sections in our library and fetch all
[57:07] the books and return it to our user
[57:08] which takes around 2 to 3 minutes
[57:11] depending on how big your library is. So
[57:14] mapping it back to our database context
[57:17] this is what an index is. It is
[57:19] typically a data structure and usually
[57:21] it is a B tree index. There are other
[57:24] types of indexes called hash index and
[57:26] all but for this particular use case
[57:28] that we talked about we use the database
[57:31] uses a B tree index a B tree data
[57:33] structure and what is the property of
[57:36] this particular data structure. It
[57:38] maintains a sorted copy a sorted copy of
[57:43] all the values of a column. Let's say uh
[57:46] B indexed our posts table with the value
[57:50] of author id. So starting from here like
[57:52] 1 2 3 4 and all. It will maintain this
[57:54] list and the pointer to all the books.
[57:58] Since author ID is a foreign key there.
[58:00] So when you search by a particular
[58:02] column let's say we want all the books
[58:04] of author three. Then using this pointer
[58:06] relationship, we can instantly get
[58:08] access to all the books of that
[58:10] particular author. Instead of your
[58:12] database having to scan each and every
[58:15] single row, it knows exactly which rows
[58:18] it needs to fetch before. So of course
[58:20] as compared to the full table scan or
[58:23] the sequential scan, this is a much
[58:25] faster operation. So the operation
[58:27] depending on how many rows that you had
[58:29] in the first place. For a million rows,
[58:31] it takes around 4 seconds to find all
[58:35] the books for that author. Then with an
[58:38] index in place, it will take somewhere
[58:40] like 40 milliseconds or 100 millcond
[58:43] under 100 millconds, which is a huge
[58:45] performance improvement. But with index,
[58:48] there is another important fact that you
[58:51] have to keep in mind, which is indexes
[58:54] are not free. They are not a one-stop
[58:57] solution to all your database
[58:59] performance problems because indexes
[59:01] have their own cost. The cost is cost.
[59:05] First, each index it takes some amount
[59:08] of space. Of course, if it wants to
[59:10] store this sorted list with all the
[59:13] pointers and all the information to
[59:15] fetch all the rows etc etc. Then it has
[59:18] to store that information somewhere. And
[59:21] depending on how large your table is,
[59:24] how many rows that your table has the
[59:26] indexes the size of the indexed data
[59:30] will also grow. So that is the cost
[59:33] factor. The second one is the more
[59:35] problematic one is that every index in
[59:38] our indexed data, our indexed collection
[59:41] here, it also has to be updated every
[59:44] time you do an insert or update or a
[59:47] delete row operation on your primary
[59:49] table. the table of whose column you
[59:52] have indexed. Every time you do an
[59:53] insert, update or delete operation on
[59:55] that table, your indexed data structure
[59:57] also has to be updated. Since it has to
[60:00] be in sync with all these operations so
[60:02] that when you run a select query, it can
[60:05] appropriately fetch the data without
[60:08] being out of sync with the current state
[60:10] of your table. So this is the second and
[60:13] more problematic factor of using
[60:15] indexes. So if to improve your
[60:19] performance what you did for every
[60:21] column of your table you went ahead and
[60:23] created an index for that and every time
[60:26] you do an insert update or delete
[60:28] operation on that table all the indexed
[60:31] data structure has to be updated and
[60:33] you'll see huge latency numbers all your
[60:35] right operations especially they will
[60:37] slow down significantly because every
[60:40] time they do a right operation they have
[60:41] to update all these index data
[60:44] structures one by one. So uh to find the
[60:46] solution for this as I had already
[60:48] explained in the database video instead
[60:50] of defining the indexes of course uh at
[60:54] the start of your migration when you're
[60:56] creating new tables you can go ahead and
[60:58] add one or two indexes for fields that
[61:01] you know that are going to be part of
[61:03] the query because by default the ID
[61:06] field the primary key of a table is
[61:09] already indexed by the database at least
[61:11] that is the case for posgress so you do
[61:14] not have to explicitly index the ID
[61:16] field. You search by ID then it is going
[61:19] to use the index to find that particular
[61:21] row. But if it is any other column,
[61:23] let's say we are talking about our books
[61:25] table, then the ID column of the books
[61:28] table is already indexed. But you have
[61:30] to manually index the author ID field,
[61:33] the authority column. And since we know
[61:36] that the author ID is such a useful
[61:39] column to search books by, we can go
[61:42] ahead and add an index for author ID
[61:45] while we are defining our table only uh
[61:47] before we even write our APIs because it
[61:49] is such a common use case searching all
[61:52] the books of an author. But some of the
[61:55] nonobvious use cases where we are not
[61:58] really sure whether a particular column
[62:00] is going to be part of many queries or
[62:03] is going to be part of many joins
[62:05] because in joins also uh indexes are
[62:09] used. So if we are not very confident,
[62:11] we are not very sure about that then we
[62:13] should wait. We should actually uh
[62:16] monitor our app. We should take a look
[62:18] at our logs at our traces and after we
[62:21] know for sure after we have the data
[62:23] that these particular API endpoints are
[62:25] being hit most frequently and using
[62:28] distributed tracing we find out that
[62:31] this particular database query is having
[62:33] this amount of latency because of the
[62:36] absence of uh an index on the ISBN
[62:40] number field that is the reason we have
[62:42] to index the ISBN number field ISBN
[62:44] number column. So this is how in a real
[62:47] production system we decide which
[62:49] columns exactly we should index unless
[62:52] they are very obvious like the authority
[62:54] columns because indexes have a huge
[62:58] overhead you should be very cautious and
[63:00] not be very generous when you are
[63:02] defining different indexes on your
[63:04] table. Two other things that also come
[63:07] here since we are talking about indexes
[63:09] is uh composite index and also covering
[63:14] index. It is important to understand the
[63:17] difference between these two whenever we
[63:19] are talking about database indexes. So
[63:20] I'll just mention it in brief. Composite
[63:23] index basically uh means that it covers
[63:26] multiple columns column one column two.
[63:29] So for example, if you frequently query
[63:32] by both user ID and the column created
[63:36] at created at then a composite index on
[63:40] a structure like this user ID, comma
[63:43] created at this will help you optimize
[63:47] that particular query better than
[63:50] creating indexes on these two
[63:52] separately. Of course the order of
[63:54] creating this index also matters. The
[63:57] user ID comes first then comes the
[63:59] created at. Because when you create a
[64:02] composite index like this with the order
[64:04] of user ID and created at, it anyway
[64:07] helps you with a query where both user
[64:10] ID and created at is used. But even if
[64:14] both are not used, if even if you are
[64:16] only querying by user ID, this index
[64:18] still applies because this is the order
[64:21] that you have applied it. But if you
[64:23] only query by created at this index will
[64:25] not be applied. So the ordering of
[64:27] defining or creating this index matters.
[64:31] So that's about composite index. Now
[64:33] what is covering index? Let's say we
[64:36] have a table called uh departments
[64:39] departments and our uh internal sales
[64:43] team frequently adds departments or
[64:46] updates department deletes department
[64:47] etc depending on the client
[64:49] requirements. Now the department's table
[64:52] has let's say a 100 different columns
[64:55] but the only column that we need is the
[64:58] name of the department which we show uh
[65:01] in our front end in our client app in
[65:03] our web app and also the ID of the
[65:05] department. Since we only need these two
[65:07] columns what we can do we can use a
[65:10] covering index to index the name column.
[65:12] And what happens when you use the
[65:15] covering index is whenever you make a
[65:17] query which only involves the name of
[65:19] the department the database can serve
[65:23] all the data that we need from the index
[65:25] does not have to go back to the actual
[65:27] table contents and fetch the data. All
[65:29] the data will be available in the index
[65:32] only and we can serve that from there.
[65:34] Same way you can add multiple columns
[65:35] but of course storing more data in the
[65:38] index makes the size of the index even
[65:39] bigger. You have to carefully analyze if
[65:42] this is worth it or not. But the
[65:44] question that you can ask in the end is
[65:47] how do you know how do you actually know
[65:49] uh which field to index at your database
[65:51] level. Let's say using distributed
[65:52] tracing you found out that this
[65:54] particular query select dash from dash
[65:58] join this these tables and with the
[66:00] group I having whatever your complex
[66:03] query this is this complex query. How do
[66:05] you exactly know uh which column in all
[66:08] this that you have to index? This is
[66:10] very simple. A lot of databases offer
[66:12] this very useful tool which is called
[66:15] analyze or explain analyze. Whenever you
[66:18] are running your query, if you add
[66:20] explain analyze before the start of this
[66:22] query, what happens? The database shows
[66:24] you how exactly the database was able to
[66:28] fetch all the data from uh which table
[66:31] it started, what table it joined with,
[66:34] what index it exactly used for fetching
[66:37] that particular piece of data and you'll
[66:39] find all the internal details of how the
[66:42] whole query plan was executed from start
[66:45] to end. And you can just take a look at
[66:48] that query plan and you can find out uh
[66:52] what are the columns for which we are
[66:54] doing a sequential scan or a full table
[66:57] scan. there are no indexes being used
[66:59] and uh you can guess that if the rows of
[67:03] this table are in thousands or millions
[67:06] then this might be the cause of latency
[67:07] and you can add an index here and even
[67:10] after adding an index you can run the
[67:12] same excellent analyze query the second
[67:14] time and you can check whether our
[67:16] database is able to use this particular
[67:18] index or not if it is able to use that
[67:22] particular index. So instead of showing
[67:24] full table scan or instead of showing
[67:26] sequential scan it will show you index
[67:28] scan and your query should naturally
[67:30] feel much faster. So by using this
[67:34] measuring techniques using distributed
[67:35] tracing to find out the exact database
[67:37] query and then using explain analyze to
[67:40] find the exact columns you can find out
[67:43] the key of your performance problems in
[67:46] your database. That's all about indexes
[67:48] when we talk about databases. Next
[67:51] overhead that comes is the cost of
[67:54] connections. One of the realizations
[67:57] that you'll have once you start scaling
[67:59] your back end is the realization that
[68:01] your database connections they are not
[68:04] as cheap as you thought because when we
[68:07] are working in local they are so cheap
[68:09] that we never even have to think about
[68:13] database connections or their relations
[68:15] to uh performance overhead. But
[68:17] [clears throat] when you start scaling
[68:19] you'll see that database connections
[68:21] they can get very expensive at scale. So
[68:24] in order to understand that let's talk a
[68:26] little bit about database connections.
[68:28] Let's say we have our server here. So
[68:31] our server and this is our database.
[68:36] What exactly happens when your
[68:38] application or your backend connects to
[68:40] your database? How does this whole
[68:42] connection work? To explain it simply,
[68:45] it establishes what we call as a TCP
[68:48] connection. Now TCP connection itself is
[68:50] a uh three-way handshake process. You
[68:53] send a SIM, there is an act, there is a
[68:55] SIN or whatever which goes into the
[68:57] network engineering domain. But just so
[68:59] you know, we establish what we call as a
[69:02] TCP connection and we uh use three-way
[69:05] handshake for that TCP connection. After
[69:08] it has established this TCP connection,
[69:10] it performs any kind of authentication
[69:13] if there are any necessary then it
[69:16] negotiates the encryption algorithms
[69:18] like private key, public key and all
[69:20] that infrastructure. Then it sets up a
[69:24] session state for the data access. Then
[69:26] the database actually allocates some
[69:29] amount of memory for this connection.
[69:32] Some megabytes or MBs for starting out.
[69:34] So this is all the things that happen
[69:38] each time your server establishes a new
[69:41] connection with your database. All these
[69:43] things happen one by one and of course
[69:46] all these things take time and
[69:48] resources. So the point that we are
[69:51] trying to make here is if your
[69:53] application if your back end establishes
[69:56] a new connection for every single
[69:58] database operation and instantly closes
[70:01] it once it is done with that particular
[70:04] single operation then this whole cost of
[70:07] setting up a database connection you'll
[70:09] keep paying it repeatedly again and
[70:11] again and here you are going to pay with
[70:15] the cost of latency latency of setting
[70:18] up a connection every time you get a new
[70:20] HTTP request, every time you have to
[70:22] make a new database query. The second
[70:24] thing is the databases limit because the
[70:27] database also has a limit for number of
[70:31] connections that you can establish with
[70:33] it. A typical Postgress database has a
[70:36] limit on let's say a fewund connections
[70:39] 500 or 600 depending on how large of a
[70:43] memory how large of a CPU that you have
[70:45] configured for the database. But talking
[70:47] in general you have let's say around 500
[70:50] or 400 to 500 connections of limit. So
[70:54] if your application has a traffic spike
[70:56] or if it's a busy day some kind of sale
[70:59] happening then your back end can easily
[71:01] exhaust all the database connections
[71:03] since it is going to uh deal with all
[71:05] these different HTTP requests
[71:07] concurrently dealing with 500 or
[71:09] thousands or u 10 thousands of requests
[71:12] in a second or minute it will easily
[71:14] exhaust your databases connection limit
[71:16] and your database will crash. So in
[71:19] order to prevent this particular problem
[71:21] of exhausting the connection limit and
[71:24] the first one is the paying the cost
[71:26] factor every time we want to make a new
[71:29] database query creating a new database
[71:31] connection. To avoid those two issues
[71:34] what people have come up with is the
[71:36] concept of connection pooling. A very
[71:39] important concept when we are talking
[71:41] about performance and scaling. Now
[71:44] connection pooling solves both of these
[71:46] problems. the problem of having to
[71:48] establish a new connection with our
[71:49] database every time we want to uh make a
[71:51] new database and the second thing is the
[71:54] the danger the potential of exhausting
[71:57] our database connection limit and how
[72:00] does it help us. So instead of
[72:02] establishing a new connection with our
[72:04] database every time we want to make a
[72:06] new query what we do we interact with a
[72:08] middleman which we call as the database
[72:10] pool. This is our server. This is our
[72:13] database. And instead of uh directly
[72:16] interacting with our database, we
[72:17] interact with the pool. And what does
[72:20] this pool do? These connection pools,
[72:22] they in turn send our request to the
[72:25] database in a more optimized because
[72:28] what a pool does, it maintains a set of
[72:31] connections. Instead of repeatedly
[72:33] opening a new connection and closing it,
[72:35] it maintains a set of open connections,
[72:38] set of idle connections or whatever we
[72:40] call in the terminology of pools.
[72:42] Basically a set of connections it has
[72:45] readym made for us. So when our server
[72:47] when our back end needs to interact with
[72:49] our database what we do our server asks
[72:52] for a connection asks to borrow a single
[72:56] connection from our pool and it takes
[72:59] that connection and using that
[73:00] connection it makes the database query
[73:02] which is the result after it is done it
[73:05] gives the connection back to the pool.
[73:07] So after that instead of closing the
[73:09] connection after we are done with our
[73:10] query the pool keeps the connection open
[73:13] depending on your configuration uh it
[73:15] depends uh how long the pool will keep
[73:18] the connection open but it will keep the
[73:20] connection open for some time that you
[73:22] can assume so that the next time we want
[73:25] to make a new database query it will
[73:27] reuse the same connection instead of
[73:28] creating a new connection to our
[73:30] database. By using this pool
[73:32] architecture we got rid of those two
[73:33] problems. Even when we are talking about
[73:36] uh database pooling, there are two types
[73:38] of pooling patterns. One is using
[73:41] internal what is say and the second one
[73:44] is external pooling. Internal pooling
[73:46] just means uh usually these days all the
[73:50] modern database drivers. They provide
[73:52] pooling at your applications level. they
[73:55] the database driver itself maintains a
[73:58] pool of connections and you interact
[74:00] with that pool to uh make database
[74:02] queries and give it back and all. It is
[74:04] called internal because it is specific
[74:06] to your server and since in our modern
[74:10] uh web application structure we don't
[74:13] have a single server when we want to
[74:14] scale we add multiple servers. So for
[74:16] each of these servers since we are using
[74:19] internal pooling they will have a pool
[74:22] of connections. Now the problem with
[74:24] this is the way we configure our uh
[74:27] scaling the scaling of our server. This
[74:29] is called horizontal scaling. When you
[74:31] add more instances of our server when
[74:34] our traffic spikes, right? So the one
[74:37] scenario one problematic scenario here
[74:38] is let's say our traffic spikes at this
[74:41] point and uh our Kubernetes autoscaling
[74:46] infrastructure what it did it added two
[74:48] more instances. So each server maintains
[74:51] a pool of let's say uh 150 connections
[74:55] at a time and since we added three
[74:58] instances that is 150 150 150 which is
