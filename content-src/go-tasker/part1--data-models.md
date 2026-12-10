---
title: "Data model creation"
lang: en
chapter: part1
slug: data-models
order: 9
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=2553s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=2553s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[42:36] management system. The next thing is after you have created your database schema, the next logical module that

[42:44] makes more sense to tackle is creating your models. Now models are your data structures are ghost trucks which will

[42:52] have a one toone mapping with our database tables. So each field in our database table will have a corresponding

[42:59] field in our go our model which we called model. For that let's go to our

[43:06] models folder. We already have a base file which has all the default fields so that we don't have to write ID created

[43:14] at and updated at every time in every model. That's why we have created a base model and which will have ID created at

[43:21] and updated at which we can embed inside other models. So the first model that we need is to-dos. So let's create a folder

[43:29] called todo and inside that we'll create a file called todo and the package name will automatically taken as to-do. Then

[43:38] we'll create a strct called todo which will have the mapping from our database to our go data structures. But before we

[43:45] create our to-do strct, we'll need to create two enum types. Since if you see here in our database migration in our to-dos table, we created these fields.

[43:55] One is status, one is priority. Status can have a couple of fields allowed inside it. And same for priority, it

[44:02] will have low, medium or high. So for that we have to create an enum type. The enum type is basically a data structure

[44:10] which can only hold a predefined set of values that you create beforehand. So that it is type safe. We cannot assign

[44:18] any random string to it. It can only be limited to a couple of values. So the first enum that we need is status and it

[44:27] will be of type string. Now this is a custom type that we have created and this is how you create enums with const

[44:36] and for each enum entry we write the name of the enum which is status draft and the type of that enum will be status

[44:45] which is just created right above it and then comes the string value for that which is draft. Similarly, we can go

[44:53] ahead and create the other three. This is status active, status completed, and status archived. And following the same pattern, we can also create our priority

[45:01] enum for the values low, medium, and high. Then we have the to-do strct file.

[45:06] As I have mentioned, this strct is a direct one to one mapping of the table that we declared here. Right? And the

[45:14] way we map it is all the fields that are mandatory in our database in our table will be of value type. For example, the user ID and title and status priority.

[45:27] These are all the fields. If we notice in our migration, user ID is not null, title is not null, status is not null,

[45:35] priority is not null. All the fields that have the constraint of not null will be of value type in our strcts. And

[45:43] all the fields that can be nullable which can have null values will have pointer types. And the reason for that

[45:50] is the zero value of a string type is an empty string. And the zero value of a number type is zero and etc. And the

[45:59] zero value of a slice or the zero value of a pointer. These are the reference types. For these the zero value is

[46:07] always nil. And because of that property we can differentiate between whether a particular value exists or a particular

[46:17] value exists but it has zero value. For example in description if we have an empty string because we have the type of

[46:25] description as a pointer to a string. We can differentiate between if the description is actually absent or the

[46:33] user has manually provided the description as an empty string. So that is the reason this is the pattern you'll notice everywhere. Different developers

[46:42] implement this in different ways. Some people like to use omit empty tag in JSON instructs but I don't like to do

[46:51] that because a nullable field makes more sense to me than an absent field. Now coming back to it that is the first

[47:00] pattern that we notice here. All the mandatory types will have value type and all the optional types will have pointer type. Apart from that in our database if

[47:08] the data type is text then we'll map it as string. If it is of something like enum type then that's what we did here

[47:16] for status and priority. We created our own custom type and that type can have three different types of values and we provide that here. Again this is a value

[47:25] type because it cannot be null. If it is any kind of time stamp then we provide time dot time. Now time comes from the

[47:33] time package provided by the standard library. Same for UU ID for all the fields that are of type UU ids. We use

[47:42] this package. This should be Google. We use this package which is from Google.

[47:47] And using that we can provide the type as UU ID. Again these are also pointers because parent to-do ID category ID can

[47:54] be null for a particular to-do. These are not mandatory fields. We are getting an error for metadata here because we

[48:01] have not defined the type for metadata yet. So metadata can be something like this. Even though in our database we

[48:08] have provided a type as JSON B which can be any kind of JSON but in our code we want to maintain a particular strict

[48:16] data type for metadata. So this can be the metadata. We can keep a couple of tags. Now ideally we should create a

[48:24] different table for tags but here we have just created a single field called tags which can be an array of tags for a

[48:31] particular to-do. Similarly, some kind of reminder, then the color of the to-do and the difficulty, etc. Random data that we want to associate for a

[48:39] particular to-do. Now, this error is gone. We have the particular data type for met. Now, coming back to the second important part are the strct tags. Now,

[48:48] as I've said in Go, we can use struck tags to provide different metadata for a particular field. So in this case for

[48:58] all our models we use two different kinds of strct tags. The first one is of JSON and the difference is in go we have

[49:07] to write the field names variable names in a particular format because of the community style guide. For example, for

[49:15] a field called user ID. In JavaScript, we write something like this user camel case. But in Go, we write it as upper

[49:24] camel case. But with one change that all the abbreviations, we do not make it small case after the first letter. So if

[49:33] we have something like ID, all the letters will be in caps. Right? So the first tag which is of JSON tag we are

[49:41] providing it because when we are sending data back to our front end all the strcts which look like this with the

[49:49] first letter uppercased and the abbreviations all caps they will be converted into this format the lower

[49:56] camel case format so that it aligns better with the JavaScript ecosystem and the JSON practices. Similarly, the

[50:05] second strruct tag that we see everywhere which is of DB. Now, this is for our database driver because when we

[50:12] are trying to read data, when we are trying to select data from our database, we will run our query. But after the

[50:20] query results some rows, those rows will have to be des serialized into some gors. And in those strcts how will the

[50:29] database driver know that which particular field from database will go in which field in our strct. So using

[50:36] this tag which is DB tag our database driver can derive that if a row has a

[50:42] field which is of this format user ID then that field should be loaded inside

[50:50] this field inside the strct which is user ID but in a different format and that is the use case of all these DB

[50:57] tags. The first one is for JSON serialization and des serialization either from reading data from front end or sending data to front end. And the

[51:06] second one is for database. Whenever we are trying to des serialize the data that we retrieved from our database to

[51:13] our goss tags to perform the d serialization without causing any mismatches or

[51:22] errors. And that's pretty much all there is to explain in this part. We covered all the one to1 mappings from our

[51:30] database table and the difference between using a value type and a pointer type and why are we using this truck tax. Right? That covers our to-do model.

[51:41] Now let's create a categories model.

[51:43] Create a new folder which will be called category. Inside that again we'll create a file name category. the package will

[51:51] be automatically category and inside that again we'll have to map whatever database table that we have all the

[51:59] fields to our go struct since I've already explained this part there is nothing much to discuss here this is what it will look like the category

[52:07] strct we have embedded our model dobbase which is coming from this base go file so that that particular strct will have

[52:16] all these three fields ID created at and updated at with just a single line right that's why we are embedding this

[52:23] particular struck inside this after this in category we had four fields in our database table which is user ID name

[52:31] color description since description can be null that's why we are using pointer here again we are using JSON tags with the camel case and DB tags with this

[52:40] style is a lower snake case format and that takes care of our category model and the last one is our comment model

[52:47] let's create a new folder comment then Inside comment will create a file comment and similarly the same patterns

[52:54] will repeat. This is what comment.go file will look like and this is what the model will look like. Let's replace this with Google. This is the wrong import.

[53:03] And with that we have fixed it. Again we have embedded our model.base which will take care of the default fields. Then we

[53:10] have to-do ID, user ID and content. None of them are null level fields. That's why we have used value instead of

[53:17] pointers. With that all our models are taken care of. After models the next thing in the hierarchy. So we are going

[53:26] from bottom to top. In the root level we have our database since that is the final source where all our data is going

[53:34] to and coming from. After that we have our models because using models we'll be able to des serialize whatever data that

[53:42] we fetch from our database into our go data structures. And after models, the next thing that comes in the hierarchy

[53:49] is repositories. Repositories are the point of contact between database and
