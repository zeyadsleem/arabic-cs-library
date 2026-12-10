---
title: "Functions and return values"
lang: en
chapter: go
slug: effective-functions
video: pstmrHZeJd4
start: 1683
end: 2414
source: "https://www.youtube.com/watch?v=pstmrHZeJd4&t=1683s"
---

[28:09] even though this is a method now one capability of go is functions can return multiple values and the reason this
[28:17] capability was provided because uh in earlier languages like C and C++ etc etc
[28:25] if you want to indicate that this this function has failed you return something like a minus one or etc etc to indicate
[28:33] that this function has failed this function is returning an error so the developer has to jump a lot of Hoops to
[28:41] to execute to implement proper error handling for different different function calls and that is the reason the go team the team who created the go
[28:50] programming language they provide this capabilities of returning multiple values from a function so that one can
[28:57] be a data point and another can be an error value and depending on the existence of the error value you can decide which flow to follow from that
[29:06] point of time and similarly go provides a construct for named result parameters which basically means at the start of
[29:14] the function you can Define you can write names for the return values usually what we write we write int and
[29:22] error we don't give names to the return values but if you do it then at this point of time before anything executes
[29:30] in this function n will be initialized with the zero value of integer which is n which is zero and error will be
[29:38] initialized with the zero value of error which is nil and at the end of the program when you just write return you don't have to explicitly mention n and
[29:47] error you can just addite return and the program implicitly will return both these variables that's the use of uh
[29:54] name disol parameters even though I personally don't recommend recommend following this pattern because if you have a Long Function it becomes very
[30:02] hard to keep track of when we are returning which variables ET Etc right uh it might cause bugs and might cause
[30:10] readability issues so even though the capability is there uh we should try to avoid it next up we have defer uh defer
[30:18] we will ignore because there is nothing new here to understand we already covered differ in a pretty extensive way in the previous video The Go Basics
[30:25] video so we'll move on to the next topic which is allocation so overall go provides two different kinds of
[30:33] allocation methods One is using new and the second one is using make now what new does is if you provide a type to new
[30:42] let's say we have a type we have a type called book which is a struct and it has
[30:51] one field called name is of type string now if we have this type and new provide
[30:58] this type so we want to initialize a new variable and we are using the short declaration form and when you do this
[31:06] you provide this type new type book to new now what you get inside this variable this variable B is this book
[31:15] type is initialized with all the fields of zero values so since it is only one
[31:22] field called name it will be initialized with the zero value of string which is
[31:27] and empty string so B will now have a pointer to this type a pointer to the
[31:36] book type and the value will be inside the type the field name will have the
[31:43] value and mty string so this is how new works it takes a type it initializes to it zero value for struct all the fields
[31:53] of the struct will be initialized with the zero value same for slices but if it was a primary type like integer or
[31:59] Boolean or etc etc then integer it will be zero for bullan it will be false ET and it is initialized to its zero value
[32:08] and it will return a pointer to that value instead of returning the value it will return the pointer to that value that's how new works and because of how
[32:16] new works we can get rid of a lot of boiler plate because we are already getting a zero value state of a type and
[32:24] we are getting the pointer to it so that does get rid of some of the boiler plate in some kind of programs now for some
[32:32] situations a zero value state is not ideal that's why we have Constructors this is what a typical Constructor looks
[32:40] like for a type so let's say we have a type called file so the Constructor of that type will be something like this
[32:47] new file okay and we provide all the arguments and all the parameters that
[32:53] goes inside to construct this type and we we can initialize it like this and to
[33:00] make it a little shorter we can also do it like this we can take the name of the
[33:07] struct and we can pass all the values and we can return a pointer to it similarly how make works is first thing
[33:16] make is only used for three kinds of data types either slices or Maps or channels because these three types of
[33:25] data types are called reference types and they are called reference types because internally they depend on a
[33:31] different data structure for example slice internally uses an array a backing array to function properly similarly map
[33:40] has internally different types of buckets hash Maps etc etc and same for channels and since these are reference
[33:48] types make is used to initialize them and unlike new make does not initialize
[33:55] them with a zero value because a zero value of a slice is nil or a map is nil or a channel is nil and we cannot really
[34:04] use them right so initializing a slice or a map or Channel with new is pretty much useless because they'll be
[34:12] initialized with the zero state which is nil and we cannot really use them that's why we have make to initialize these
[34:19] data structures slices maps and channels and using make uh you can take a type let's say we here we are taking an slice
[34:27] of integers and here we are defining the length is 10 and here we are defining
[34:34] the capacity how much capacity the backing array the data structure that is
[34:41] being used in the background should have that is the capacity now make takes all these different data points and it
[34:49] returns you a slice of integer with a length of 10 and a capacity of 100 now the next three sections talk about array
[34:58] slices and append in the previous video we have pretty much covered all theas to array slices and how append Works etc
[35:06] etc in a very comprehensive way with examples and from references of different code bases and by looking at
[35:13] standard Library code so there is no point in repeating the same things so we can omit these three Maps also we have
[35:21] already covered no point in going through that again so moving on moving on okay print uh I think there is
[35:28] something that we can talk about so go provides uh different types of print functionality and some of those print
[35:38] functions are formatted printing which follows a similar style which C follows which means you can before printing it
[35:46] to the console or different different output streams you can format your data in different different ways as you can
[35:54] see we have different different verbs like we have percentage D we we also have percentage s we have percentage D Etc ET for different different
[36:02] functionalities uh for percentage D is usually for used for decimals integers basically so in this hello 23 will be
[36:11] printed in your console then we have FR print FR print basically takes an output stream it can be your standard output it
[36:21] can be some other file it can be some other log output in your server it can can be anything right in the first
[36:29] parameter it takes an output stream Where should it print it whatever you're providing it to that's why we use f
[36:36] print then we have print Ln which uh basically takes any number of parameters
[36:43] any number of arguments and prints them and adds an empty line so that uh
[36:50] whatever you print after that gets printed in the new line that's how use print Ln for in in
[36:57] the similar way if you are using S print it does not really print to any output stream for example your console or any
[37:05] other file etc etc it just returns it in a new string that's why when you're using it fmt dos print hello 23 this
[37:16] part will be returned to fmt do print Len and print Len will take that hello 23 and print it in your console okay
[37:24] that's how different different print functionalities work which are all all imported from the fmt package we have different different
[37:32] verbs for formatted printing but the default verb which is percentage V which is called a catchall format which
[37:39] basically means it can take any kind of data it can be uh array slice struct map
[37:46] and it will print it in whatever way it is defined in the language runtime right it will take some default formatting
[37:53] style and it will print it the person is V and and similarly if you use percentage plus v then it will annotate
[38:03] all the fields with the names annotate all the fields of the struct in a key value style printing right as you can
[38:11] see here we have the keys we have the values etc etc we have the verb percentage Q which basically before
[38:20] printing uh wraps the value inside quotes Okay similarly we have percentage
[38:26] d uh with the t is capital which takes a value and prints the type of it so if you provide it some variable it prints
[38:35] the type of that variable which in this case is a map of Key string and value integer let's say you want to customize
[38:43] how a certain type let's say you have a type which a custom type and it is of internally typed string and you have
[38:51] named it myam let's say you want to print this but you want to follow your own formatting when you pass this to a
[38:58] print function let's say s print or FR print F or print Ln any of the print functions you want to follow a
[39:06] particular style to print this particular type to do that what you can do you can define a method on this type
[39:15] and the method name should be exactly this the method name should be string and the signatur should also match it should also return a string and using
[39:23] this you can format this in whatever style you want so here what uh they are doing they're
[39:31] taking this type and before printing it what they they're adding a prefix called my string equals to percentage s to
[39:38] print a string and they are taking the variable M and converting it to string and printing it so using this construct
[39:46] you can customize how a particular type it it can be a string it can be an integer it can be struct any kind of
[39:54] custom struct etc etc and you can customize how the print should look like for that type okay now moving on append
[40:02] we have already seen initialization constants this part we have also explored nothing to see here nothing to
[40:10] see here variables you already know how variables work unit functions also we have explored but we can take a look at
