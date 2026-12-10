---
title: "generics"
lang: en
chapter: go
slug: generics
video: tgGNwG_UxFo
start: 17200
end: 17637
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=17200s"
---

[286:45] language which are called generics are called which are called
[286:51] generics and in order to understand why do we have generics and why did we need generics in the first place let's see
[287:00] how did we get there so in this example we have two functions we have index int
[287:07] and we have index string and index int Returns the index of X index of X in a slice of integers or minus one if it is
[287:15] not found in the same way index string Returns the index of x a string in a slice of strings or if it is not found
[287:23] then it returns minus one a typical implementation of finding index of a integer or a string now what does the
[287:31] implementation look like we are here we are ranging through this uh slice of integers we are ranging through it and
[287:39] we have the key here we have the we have the index here we have the value here and we are checking for each iteration we are checking if the value is equals
[287:48] to X if the value is equals to the Target if it is true then return that
[287:54] Index this index and if the loop finishes and we reach the end statement we are returning minus one the same way
[288:03] this is what you notice here in the same way we have this code for I comma V ranging through the slice of St the only
[288:11] difference between this function and this function is here it is a here it is a slice of integers and here it is a slice of strings that is the only
[288:20] difference we have here Target is an integer here the target is a string now we are doing the same operation we are
[288:28] trying to find the string if it is found we are returning the index if it is not found then we returning minus one now how are you using it here we have a
[288:35] slice literal with a couple of integers and we are calling this one with the slice and a Target 15 and
[288:44] output is two same way we have a slice literal of type string and we have three
[288:52] strings and we are passing hello which is not in the slice that's why we'll get output minus one now the thing to focus
[289:00] here is we have two different functions two different functions which do the exactly same thing the operations are
[289:08] very similar almost exact the only difference is the types these types here it is an integer here it is a
[289:15] string now the and because they are of different types we had to write the same implementation twice and that increased
[289:23] the boiler plate code and this is the reason we have generics generics help us
[289:29] reduce this boate code by providing what we call type parameters which basically means we can use types as parameters as
[289:38] far as now um until now we have been using values as parameters now with generics we can use
[289:46] types as parameters so let's look how using generics we can reduce this code here we have gotten rid of those two
[289:53] functions index integer and index string now we have a single function which is called index now there are three new
[290:02] additions here what we are doing here the first part this is where we declare the type parameter where we pass the
[290:10] type pass the type okay and here we are saying we are declaring a parameter called T you can imagine it as a
[290:18] declaration we are declaring a parameter called T which has the constraint comparable now this basically means uh
[290:26] the type has to satisfy the constraint comparable which basically means that whatever type it is it has to be
[290:34] comparable which means it should be able to compar with like it should satisfy the equality operator we should be able
[290:42] to use equality operator on that type that's what we are saying we are putting one constraint on this type that it cannot be any type it has to be
[290:51] comparable type which means it has to work with the equality operator okay now this is the type parameter declaration
[290:59] now once you've declared this parameter here now we can use it in the function parameters this is the type parameter
[291:06] this is the function parameters here we are seeing whatever type is provided here we are taking a slice of that type
[291:15] and in the next parameter a single variable of that type here it is a slice of that type it is a single variable
[291:23] variable of that type all of this will be dynamically assigned during compile time here we are just saying it can be
[291:29] any type as long as they are comparable okay now after this pretty much the implementation is same we are looping
[291:37] through it and we are checking check it and if it's true we're returning the index otherwise we returning minus one
[291:45] how does this work here we have a slice literal of slice of numbers and we are
[291:51] passing the slice to index with is a generic function now in the same
[291:58] function we pass a slice of integers and to the same function we pass a slice of
[292:05] strings and because it is a generic function and we did not have to to assign we did not have to explicitly
[292:14] pass the type of T we did not have to say that here T is a integer or here T is a string because in most of the cases
[292:23] go compiler is smart enough to derive to INF the type whatever type we are trying to assign here it is able to infer that
[292:31] type using these two it checks that SS is a slice of strings and this is a string and using that it it can deduce
[292:39] that in this function implementation the T will be string and using this nice
[292:46] feature now instead of two functions we have one Function One generic function which can handle both string type and
[292:55] integer Ty that's one use cases of generic function now generic are a pretty new addition to the language they
[293:03] were not there uh from version one and they were added uh later on so you might
[293:09] not use generics as extensively when you are starting out but you will definitely see different different implementation different different use cases of
[293:18] generics that's why it's a good thing to understand why do we have generics and what do they do how do they work and
[293:26] there is there isn't a lot of things in generics as long as you understand that we have type parameters and we can use that type parameters in the return type
[293:35] also and in the function parameters also and using this feature we can reduce some amount of boiler plate code as long
[293:42] as the implementation is the same as long as the function body looks similar for two functions that's a typical use
[293:50] case of generics that's all we need to know as of now we'll see more generics as we proceed through different different resources now finally we reach
