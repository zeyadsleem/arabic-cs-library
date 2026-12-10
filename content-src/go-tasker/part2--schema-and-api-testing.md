---
title: "Schema and API testing"
lang: en
chapter: part2
slug: schema-and-api-testing
order: 13
source: "https://www.youtube.com/watch?v=KVEth4MlMLM&t=4421s"
---

> **Chapter source**
>
> Video: [Part-2: Task Management App in Go (Repositories, Services, Handlers and OpenAPI contract)](https://www.youtube.com/watch?v=KVEth4MlMLM&t=4421s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[73:43] then we are going to replicate that same thing for all the modules so let's go to our router create a new folder which is

[73:51] called B1 because it's a very good practice to version your routes so that you can provide backward compatibility in case you break

[73:59] something in the future. Inside v1, we'll create a file called todo.go. The package name will be v1 and we'll create

[74:07] a function called register to-do routes and inside that we'll declare all our routes. And this is what it's going to look like. V4. We have created a function called register to-do routes.

[74:17] It takes an echo.roup instance, to-do handler, comment handler, and our middleware. First we declare a new group

[74:24] with the prefix /todos so that for each API we don't have to repeat the same string which is /todos. Next up we add

[74:32] the middleware for authentication which means that the client cannot call any of these API endpoints without being authenticated first. Then we define all

[74:40] the routes for to-dos and for comments and comments for a particular tool. And after we have this particular function,

[74:49] what we can do? Let's create a new file inside this called v1.go.

[74:55] And here we'll merge all the different routes that we're declaring in different different files. The package name will of course be v1. Then we'll create a

[75:03] function called register v1 routes which is going to look something like this. It is going to take an echo.group group all

[75:10] the handlers, all the middleares and depending on the requirements, it can pass a particular handler to a particular route and a particular middleware to a particular route. The

[75:19] first thing that we have already declared is the to-do routes. We can call that here handlers. Handles comment is showing us error here because we

[75:28] forgot to do one thing which is adding our handlers to the base handler which is here. The first thing is to do is

[75:37] going to take an instance of to-do handler. Then comes the comment handler.

[75:42] Then comes the category. And then we can initialize all of them here. Now if you go back to our route, we should not get

[75:49] any errors. And we can successfully register all the routes for to-do here.

[75:53] Similarly, let's create two more files for comment and category. Go and one is

[76:00] category dot comment. Let's package will be v1 and this will be the content. A route for updating the comment and

[76:08] deleting a comment because the route for getting all the comments for a particular to-do is already here or adding a comment for a particular to-do

[76:15] is already here. Same way for category the package will be v1 and this is going to be the function for defining all the

[76:22] routes for categories. And here in the v1.go file we can register the category routes and our common routes. Here we'll

[76:29] call these functions. Now if we go to our router go file here we can register all the v1 routes that we created. So

[76:38] let's take this into a variable which we are going to call as v1 router and we'll call the register v1 route function here

[76:47] which is from v1 package dot register v1 routes and inside this we'll pass the v1 router instance and all the handlers

[76:55] which is edge and all the middleares and that will add all the routes for to-dos comments and categories with this all

[77:03] the API endpoints are ready to be tested but in order to test them. We still have to generate all the contracts. So for

[77:11] that we need to write the Zord schemas first and then write the contracts and then we can generate them and test all our APIs. So we have a package called

[77:20] Zord and inside src we'll create a new folder called and inside this a new file

[77:27] for index. And here we'll write all the zord schemas for our to-do module. Now the thing to keep in mind is all the

[77:36] schemas that you declare here should be as accurate as possible and we compare that to our goss.

[77:43] So if you don't have knowledge about this TypeScript ecosystem or Zord package then you want to read up a

[77:50] little on that otherwise the contract that you're going to end up generating is not going to be 100% accurate. The

[77:58] first thing that we'll declare is to-do schema which is going to look something like this. We are adding two enums for

[78:05] our status and our priority and one zord schema for our to-do metadata for tags, reminder, color and difficulty. Then our

[78:14] final to-do schema which uses these two enums and the metadata zord object. Then we'll also need two more schemas for the

[78:23] to-do stats object and populated to-do object which are going to look something like this. The populated to-do is going

[78:30] to extend the Z to-do schema and it's going to add four more fields. Category, children, comments, and attachments will

[78:38] come later. So for this, we'll need to define category schema and comment schema first. For stats, this will work.

[78:46] So let's create two more folders. One for category and a file inside this called index.ts. And this is what the

[78:53] category schema should look like. Then another folder called comment where we'll keep our zord schema for comment.

[79:01] And this is our comment schema. If you go back to our to-do file, we can import this. And now all the errors are gone.

[79:07] And we have schema for pretty much all the models in our database. Now I'm not going to explain what each of these

[79:14] lines mean because that's going to take a lot of time and it's a pretty basic knowledge if you are coming from TypeScript ecosystem. Then we'll go ahead and write our open API contracts.

[79:25] So inside contracts the first thing we'll add is to-do.ts.

[79:29] Before that we have to export all the zord schemas. So if you go here index.ts we can export all the created schema like this. Then let's go ahead and

[79:38] create our contracts. Now we are going to use this package called ts rest and it is a pretty extensive package for a

[79:45] lot of functionalities but we are going to use the open API functionality of this package. And before you watch this,

[79:52] I will advise you to take a look at the basics of how open API schema etc work.

[79:59] How you can write a open API schema in pure YAML or JSON and a little bit of reading about TS rest. So this is how

[80:07] it's going to work. The first thing that we'll do is initialize a new contract which is coming from TS REST core. Then

[80:15] we call this function which is get security metadata. And if we check the content of this function, it basically defines open API configs for two

[80:23] different kinds of authentication. One is bearer o which is used by clark authentication middleware. The second one is a service token if we want to

[80:32] communicate between two different services that we can make use of. For now we are not using it but I've added it just for the sake of it. Now going

[80:39] back we are calling this function and getting a metadata object which we are going to pass to each of our API

[80:46] endpoints and this is what our contract is going to look like. If I go here we are passing this whole object inside a

[80:55] C.outer. So we have initialized our contract here and inside C.outer we are passing all our configs. Now each config

[81:04] has a particular structure. If it is a get endpoint then we'll have to pass a query object if it exists. Otherwise we

[81:12] can skip it. If it is something like a post endpoint or a put or patch endpoint then we'll have to pass a body value. So

[81:19] it has a couple of keys which are going to repeat in every single endpoint which is one is a summary. You can describe

[81:26] what this endpoint does. The description is a long format of your summary if you want to add more details. What is the

[81:34] method of this endpoint which is get what is the path which is / todos. Then is the query again we are passing a zord object here of page limit and sort.

[81:44] Again this should also match exactly with our det which we have defined in our go code. Otherwise you are going to

[81:52] face inconsistencies. Then we have also added all the other parameters that we support in our query. We are getting all these errors because we have not

[82:00] imported it. And to import it first we have to run our dev server otherwise the import will not work. So here what you

[82:08] can do you can run b install then bunddev. And after running bundde dev and importing all our zord schemas these

[82:15] errors should be gone. And after the query after you have defined the zord schema for our query the last thing is

[82:22] responses. If the response code is 200 then what should be the expected response type or the expected response

[82:29] schema. In this case we are using this function called schema with pagation which basically takes a particular schema using generics. It returns a

[82:38] object of that particular type inside data and all these other values for total page limit and total pages. And finally we pass the metadata that we

[82:46] created on top. Going to the next endpoint it's going to follow the same pattern. summary, path, method, description, what is the body that we

[82:55] are expecting. Again, this should match with our DTO and what is the response type and similarly for all the other endpoints that you can explore on your

[83:03] own. I'll push this in the GitHub repository and you can spend some time going through how this works, how Zord

[83:09] works, how DS4s etc. Similarly, let's create our other contracts which is the comment.ts is going to look something like this.

[83:18] the same pattern for different different endpoints of our comment APIs. And the last one is our category contract category. Yes, which is going to look

[83:27] like this. And after added all the contracts, we can go to index.ts and initialize the contracts here. The first

[83:34] one is to-do or to-dos all. And this will have to-do contract. Same for comment. This I guess comment. Then the

[83:43] last one is category. After we have this final API contract, we can go ahead and generate our open API.json file. We

[83:51] already have an open API.json here, but it only has the health endpoint. Now that we have added to-do endpoint,

[83:59] comments endpoint and category endpoint, we can generate the updated one. For this, we can cd into packages and open

[84:07] API and run this command which is called bun space gen. After we run this, this particular open api.json file will be

[84:15] completely updated. And if you want to check the script, it comes from here.

[84:20] You go to package.json. We are running this particular script which is gen.ts which exists here which takes the whole

[84:27] contract and generates an openi.json file. This script actually places our file openi.json in two different places.

[84:37] one is inside this package for demonstration purpose but the actual one inside open API.json JSON of our back

[84:44] end. We go to back end static and open API JSON we'll find it here. Now if we

[84:51] start our development server for back end which can go here and run go inside apps back end run task. Then if we go to

[85:00] /8080/d docs let's do a refresh and then finally we can see all our endpoints here. We

[85:08] expand these everything that we declared using our zord schema is available here and all our ts rest contracts are

[85:15] available here and we can test every single API using this whole interface which is coming from scalar. So let's

[85:23] test a couple of endpoints so that we know it's working fine. And for that let's start with get all to-dos. And if

[85:30] you send this the first thing we get a route not found and the reason is we forgot to add / API here. So for that we

[85:39] can go here and in our open API package which is here index.ts ts the server URL

[85:49] we can add / API and let's go ahead and generate the document again /en now

[85:56] coming back here we do a refresh and try the get all to-dos endpoint once more now we are getting unauthorized which is

[86:04] 401 because it is expecting a bearer token o but we are not sending it and

[86:12] since we are using clerk for authentication we have to generate a cler our token but we don't have our

[86:19] front end created yet so that we can test our APIs. So we have to go with a different path. First let's log our clerk dashboard. We go to dashboard.

[86:31] This is our tasker app and we don't have any users created it for now. Let's create a dummy user. The user can be

[86:38] testmail.com and the password let's say we keep 1 2 3 4 5 6 7 8. Now this is not an actual

[86:47] user. So we can compromise a little on the password just for testing purpose.

[86:51] And if we create the user, we're getting an error of course that this password has been in online breaches. So we cannot use this. So let's use something else. Let me just type something random.

[87:03] It's test 356 at 98. And the user is created. Now

[87:10] after a user is created what you can do can click on this icon and you can click on impersonate user. Now this is a

[87:17] premium feature. If you are using this on your prod instance you'll have to pay for it. But since this is development we are still testing. We can test it

[87:26] without paying. Press okay. And this will redirect us to a page. And in this page we can retrieve token. But before

[87:34] that let's create a JWT template. Let me close this. Configure JWT templates. JWT

[87:41] template is a concept in clerk where you can customize different different properties of the token that you get after a successful authentication. Since

[87:50] this is a testing token, we want to increase the time the lifetime of the token. For now, the name can be

[87:57] something like API test template. Can keep this as blank. Token lifetime let's

[88:04] say a long value 36500 0 0 0 something right clock this is fine and let's save

[88:12] it token lifetime must be okay let's copy the max value then save it the problem save all right now we have a

[88:21] template called API test let's go to users now let's do the same impersonate user okay and after we are in this

[88:28] screen you can open your developer terminal whatever browser that you use and run this command in your console

[88:36] which is await window.clark cler session get token and in the template you can pass whatever the template that you

[88:44] created which in our case was something like what was it I forgot API test of course let's clear this API test and hit

[88:54] enter and this will print your token you can copy this come to your testing API testing interface scalar in the

[89:01] authentication method select bearer o in the bearer token just paste your token and click Click send. Now we are getting

[89:09] a response which is an empty response of data with an empty array. Page by default one limit 20 total total pages

[89:17] because we have not created any to-dos yet. So let's create a to-do and see if this works or not. We'll just add a

[89:24] particular title which is sample and click send. And a to-do is created. We got the response here. Now if we run get

[89:32] all to-dos, we should get a pagenated response of all the to-dos. Now if we copy this id come to get todo by id here

[89:40] hit send we should get the information of uh to-dos since we have not assigned any category yet the category is coming

[89:47] as null the children is of course an empty array and this does not have any comments yet. Now if we update the to-do

[89:54] but first let's create a category. Now try get all categories of course it's returning an empty array. We create a new category. Let's name this as food.

[90:03] And for color we can let's say # ffff.

[90:09] And let's create it. We have created a category. So now let's copy the ID of this category so that we can assign it to to-do. And let's go to update to-do.

[90:19] Clear everything except for the category ID. And in category ID, let's pass the newly created category ID. And inside

[90:26] the to-do ID, let's copy this one and paste here and hit send. And now the category ID of our to-do has updated.

[90:36] Now if we fetch the information of to-do in category, we should be getting an object with the category information. If you send here, now we are getting the

[90:44] information of our category which is name, food, color is this and the other fields. And if we hit get to-do

[90:51] statistics, we get some information that we have total one to-do and in draft there is one and other status of zero.

[91:00] And similarly let's create a comment.

[91:04] The ID of the to-do is this and the content of the comment let's say guest comment. Let's hit send. The comment is

[91:11] created. Now if we hit the get to-do by id API again in the comments array we should be getting the comment which is

[91:19] test comment right there are also other APIs to test but you get the idea we have this very useful very clean

[91:26] interface provided by our own open API contract which generates an open API.json file and using that scalar

[91:34] provides this whole API testing platform that you can use to test your API before you even have a front end of your own to

[91:41] test. So that's pretty much all for the first version of our to-do app. In the next video, we are going to add the

[91:48] capability of file uploads using our AWS S3 SDK and seala object storage that we

[91:56] created in the first video. And we'll also add chron processes so that every week we can send an overall report of

[92:04] all the to-dos to our user. We can also create a chron process to send an email every day to the user reminding them of

[92:11] their overdue task etc etc. So we'll also cover that in the next video. So stay tuned.
