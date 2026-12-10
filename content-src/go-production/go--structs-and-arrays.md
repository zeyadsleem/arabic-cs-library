---
title: "struct"
lang: en
chapter: go
slug: structs-and-arrays
video: tgGNwG_UxFo
start: 7800
end: 8734
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=7800s"
---

[130:07] types we have two types of aggregate types one is array and the second one is struct array is a collection of similar
[130:14] data types and it struct is a collection of different different data types so this is how it struct looks like you say
[130:22] type because struct is a ghost native type A type the name of the struct and
[130:29] you literally write the keyword struct and then you open a crais and you write different different data types you
[130:35] define what are the types of these uh Fields these are the fields of the structs X and Y and beside them you
[130:44] write what are the types of those fields okay and how do you use this struct how do you initialize this struct here if
[130:50] you see you write the name of the struct and in the curly braces you provide the
[130:57] values for these fields in that order in the order that they were defined okay now we write 1 and two and one will be
[131:06] assigned to x two will be assigned to Y and since these are integers we don't see an error this satisfies these two
[131:13] literals that we are providing these satisfy the condition that X is a integer Y is an integer and we are assigning them to a struct which is
[131:21] called vertex and now we can print this We Print It Go and M not go we get this
[131:28] representation string representation of struct which is one and two there are also other things that we can do with a struct which is let's say we initialize
[131:37] a variable and we initialize the struct with uh X is 1 and Y is 2 now we can access the fields of the struct the
[131:46] struct has two fields which is X and Y we can access the fields using this dot operator we can say whatever the variable is
[131:54] which we initialize the struct with we can do V Dot and we can use X or Y because those are the fields of the
[132:03] struct and we can also assign some values to the struct uh even though we initialized with value one for the field
[132:10] X we can change the value of x after the in the next statement we dox = to 4 and now if we print V dox it will print 4
[132:20] instead of 1 now let's look at how pointers and structs work together because this is very important we this is something that we'll use a lot when
[132:29] we are building projects now what we are doing here is we are initializing a struct uh with value uh X as one and Y
[132:37] as two and we are assigning it to V and in the next statement we are initializing another variable with uh
[132:44] name p and we are assigning the address of V the address of this initialized structure and we are sing to P now here
[132:53] what we did is we using this pointer we changed the value of x instead of one we
[133:00] made it this number okay and what happens when we print V here let's print it and see what happens now we get this
[133:08] number which is basically 10 ^ 9 we have 9 zeros here now that's the point if we
[133:16] use a pointer and we if we have a pointer to a struct and using that that we can change the values of the fields
[133:24] of the struct using a pointer to a struct this concept is something that we will use a lot when we're actually building real world stuff in this
[133:33] example we are just looking at different variations of different variation of defining a struct and different variation of initializing structs first
[133:41] run this example and then we'll see what's happening here okay now in here
[133:48] in the previous example we had written it uh we had written the fields this way we had written X integer and then we
[133:57] have written y as integer instead of doing this since both these fields have the same type both of these fields are
[134:05] integers we can put them in the same line we can do X comma y integer so this is one variation of declaring a struct
[134:12] okay then let's come to initialization what are the different types you can initialize a struct this is one type uh
[134:19] that we have already seen you can write the name of the struct and you can provide the fields in that order so one
[134:27] will be assigned to x two will be assigned to Y and this is the this is one way of initializing struct the
[134:34] second way is you write the name of the struct and you can provide a key value pairs you can write the name of the
[134:42] field in this case X and you can provide a value and then with comma you can provide another value of i y and colon
[134:51] two you can do it like this if you don't if you don't provide an explicit value
[134:58] for a field by default since go has this concept of zero value initialization by default go will assign the zero value of
[135:07] that zero value of that data type in this case since it is an integer go will
[135:14] assign the value 0 to Y does not matter whether you provided an explicit
[135:21] initialization value for y or not go will assign the value zero to Y that is one way of initializing struct another
[135:29] way what if you don't provide any Fields just type the name of the struct and you initialize it in this case go will
[135:38] assign the zero value of both the fields to them in this case both of these fields are integers so X will have zero
[135:45] and Y will have zero then you can also do this this is a uh struct literal syntax and what this means is
[135:55] this is kind of similar to this but instead of providing the type vertex P will have the provide pointer to vertex
[136:03] and if you hover over it V1 is a type vertex if you look at it V1 is a type
[136:10] vertex but P has a type star vertex which means p is a pointer which points
[136:18] to a struct which has the type vertex it is a poed to a struct okay and that's why when we printed for V1 we got the
[136:26] result 1A 2 for p we got the result one two uh which is a pointer which that's
[136:33] why this ERS the symbol and stands for then for v2 and V3 we have 1 Zer because here we only initialize x with the value
[136:41] one and the Y was initialized with the zero value that's why we have one Zer and in this case we did not initialize
[136:48] any of the fields that's why X has z y has zero now to wrap our heads around where do we actually use structs we can
[136:56] look at a few examples of our open source repository let's search for the keyword struct here now structs are
[137:03] something if you are a backend engineer or any kind of go engineer any kind of engineer and you're using the go programming language structs are
[137:11] something you'll use a lot your day-to-day life will involve dealing with a lot of structs because it is a
[137:20] very versatile data structure and very commonly used data structure if you get some Json from Front End you have to
[137:28] parse it and store it into a struct before you can use it in your go program because unlike JavaScript you cannot use
[137:36] a Json directly with your JavaScript object okay you have to pass the Json into a go struct and then you can use
[137:44] the struct that is one use case of structure okay now let's look at some examples just we'll just uh skim through
[137:52] them to get a feel of how people are using structs okay so this is one struct which has a build called plan ID and is
[138:00] of type string and these are called struct Tags and what it says is the key
[138:06] is Json and the value is plan ID and it is a bit out of scope for now but this
[138:14] basically means let's say from the front end from the client we receive a Json we
[138:21] receive a Json with this value say plan ID as three okay this is the Json we
[138:31] receive from front end so when we are trying to read it in our Handler okay first we have to do is you have to take
[138:39] this request body and we have to parse it we have to uh unmarshal it unmarshal it into a go struct before we can use it
[138:47] we cannot use it directly because it's a Json type and it is in bytes when we are parsing it we can use a struct like this
[138:56] which has a field a struct field with Go's own convention and here we are
[139:03] saying that we are using this struct and any Json field with the key plan ID will
[139:10] be passed into this field this plan ID so using these tags these are called struck tags and with the key Json these
[139:19] tags are one way of mapping Json fields to our own Go's struct Fields because the naming will be
[139:27] different in go we'll have camel case fields and the styling of go is a little different than what we follow in typical
[139:34] Json based payloads that's why we have struck tags so that we can map the Json Keys into our own struck Fields so that
[139:42] is something a little out of context now but something useful to remember for now this is what a typical struct looks like and we have more examples of struct
[139:51] we have this one invite users there's a string and there's an array We There is a slice we have not explored slices yet
[139:59] and and there are a lot of examples of structs in this code base you can notice it first we have field names then you
[140:05] have type and you have tags depending on which application which package is using it we'll have different different tags
[140:13] for a struct for different different parsing mechanisms okay so as you can see struct are pretty versatile we can store any type of data inside them it
[140:21] does not matter what type is in Array we can only store homogeneous data in structs we can store heterogeneous data it can be an integer it can be a string
[140:30] it can be a slice it can be a map it can be anything it can be pointers okay so structs are very useful and something
[140:38] will use a lot and this Basics is enough to get us started with structs now another thing about structs that I want
[140:46] to mention here is the capitalizing of the first character of the fields and as you can see here all the
[140:55] fields start with capital letters and this is not a styling thing this has a use case as we have seen before
[141:04] capitalizing of fields and variables in a package in go results in that variable
[141:12] or that type being exposed to code outside of that package so for example
[141:19] in this we we have this package called CMD and this another package called uh
[141:26] some test package if we see the name here and the package name is API V1 test
[141:33] these two are different packages now this package is using code from another package from the CMD package and it is
[141:41] using this struct and it is importing that struct into this package so that it can initialize a new instance of it what
[141:50] happens if we change this field from a capital R to small R let's change it and let's see what happens and the moment we
[141:58] made it small case as you can see there are errors everywhere in the program especially in those scenarios where we
[142:08] were accessing the field uh this particular field of this struct that we were importing from another package so
[142:17] that's the use of the capitalizing if if the first letter of that field of a struct is NOT capitalized then we cannot
[142:27] access that field outside of that package that's why we capitalize fields of a struct and then we have arrays as I
[142:36] said arrays are a collection of same type of data types okay that is the on line explanation of arrays so what we
[142:43] are doing here we are declaring an array which has this type it is a string and
[142:50] it can have two items so this part this two part this is basically the size of the array so when we say two string you
[142:59] say this we mean this array is of type two items string this size is the type
[143:06] of the array also so this size is part of its type so this array and this array
[143:14] three string these are of not the same types because it is of size three and it
[143:21] is of size two so that is one thing to remember the size of the array is part of its type okay next what we are doing
[143:29] here we are declaring a variable who which is an array of length two of
[143:35] strings and in the first index we are storing the string hello in the second index we are storing the string world we
[143:44] can access the indexes of the array using this index uh the square brackets and inside is the index number and then
[143:52] we can print it the index zero the index one we can also print the whole array the same way instead of doing it like this instead of declaring it here and
[144:01] initializing it this way all the indexes we can also use this syntax what this syntax is we can write the size of the
[144:09] array and we can write the type of the array in this case it is an integer of length six then we can provide all the
[144:16] values in this order Z the index0 will have two index one will have three index two will have five and so on and we can
[144:24] print this and let's run this and as you can see we have all the expected results
[144:31] now the two major points here are one go is a statically typed language and
[144:39] second an array size is part of its type now since we have two these two facts
[144:46] now arrays cannot be resized because the size of an array is part of its type you cannot resize an ARR you cannot reduce
[144:54] the size of an arror you cannot append to an arror you cannot do any of those things an array is just an constant that
[145:01] whatever value you initialize it with or whatever value you push to it and that size will always be the same you can
[145:08] only push up to whatever value you initialize with arrays cannot be resized and that is the reason uh you will not
[145:16] see arrays being used as frequently uh in real world systems we will still use it when we have a fixed number of
[145:24] elements that we know the value of uh beforehand but in most cases in most cases we use another data structure
[145:33] provided by go which are called slices and this is how we can make a slice using an array and if we try to run this
