---
title: "loop over slices (ranges)"
lang: en
chapter: go
slug: range-and-maps
video: tgGNwG_UxFo
start: 11853
end: 12850
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=11853s"
---

[197:35] Loop over slices we one we have a traditional method where we use a traditional for Loop we initial
[197:42] initialize a variable we put a condition we do increment in each iteration and then we can print the index and the
[197:48] value using the index access method this works this works but go provides us
[197:55] another construct this is called range and using range you write a for and with each iteration go returns two values
[198:05] first one the index and the second one a copy of the value not the value itself a copy of the value this is something you have to remember if you change make any
[198:13] change to this value here it won't show up in the original slice because this one is a copy in each iteration and you can access the value of I and V here and
[198:22] if we try to print this you'll get this 0 1 2 3 4 5 6 7 and if you don't want to
[198:30] use the index then you can use the underscore and if you don't want to use the value you only want the index then
[198:38] you can leave it apart okay and if you want to take a look at some examples of
[198:44] slices in real world apps then we can take a look at fer and we can see we
[198:51] have a lot of use cases this here they are using the slice leral syntax to directly declare and initialize the
[198:59] slice in the same line we have some make based syntax to initialize a string
[199:06] slice with length 31 and capacity 31 and similarly there are a lot of use cases everywhere in the code slices are one of
[199:13] the most common used data types uh Ino and you'll see a lot of examples everywhere okay we here we have a range
[199:22] over slice they're accessing the value of title in each Loop and they're doing something with it and a lot of examples
[199:29] like that now the next data type that we have is maps go offers a implementation of the data type hashmap which are also
[199:39] called dictionaries hashes hashmaps in other languages go also has a similar implementation there's called map and
[199:48] map a typical structure of a map is it has a key which is mostly string but you
[199:54] can also use other data types as the key and it has a value and inside the value
[200:01] you can store anything okay map's Keys has to be comparable so comparable basically means they have to satisfy the
[200:10] equality operator so that a map keys can be compared with each other they have to have that property that is one
[200:17] restriction of map's keys and in the value you can store anything in a map
[200:23] okay and usually we use map whenever we have a use case where we want to find
[200:31] things quickly that's the mental model you should have a lot of people get confused with when to use struct and when to use map struct is your typical
[200:40] use case whenever you want to store something whenever you want to pass data from ajs a lot of use cases in pretty much 70% of the time we use structs
[200:49] struct are for storing values for efficient storing values in the format of ghost native data types in map also
[200:58] you can store values but we use maps when we want to find things quickly okay because maps have the lookup time of of
[201:08] one lookup time and adding time and deleting time all these uh it's a very efficient algorithm to look up things
[201:15] and to add things and to delete things that's the reason we use hash Maps or maps in go to perform those kinds of tasks now let's understand with an
[201:24] example how they ex exactly work so what are we doing here we have a struct we has a type struct and it has two Fields
[201:33] one is lat and second is long and for latitude one for longitude and both are of type float 64 okay this part we
[201:42] already know then we are declaring a variable in the pack H level with using VAR syntax the variable name is m and it
[201:51] is of type map a map with key as string and value as vertex so whenever you are
[202:00] declaring a map type you have to explicitly say what is going to be the type of the key and what is going to be the type of value now here we declared a
[202:09] map now as you already know map is a reference type and every reference type
[202:16] has the Z Z value of nil so at this point M's value is nil okay now here
[202:23] what we doing we are ignoring whatever the zero value is we are using make as I said every reference type can be
[202:31] initialized with using make so we are using make to initialize a map we are
[202:38] not providing any length capacity and all we just initializing a map using make then using this index based syntax
[202:46] we are storing a structs instance a structs instance a struct of type vertex we are storing this struct in the key
[202:55] Bell Labs okay this is how you store things in a map and then we are printing it and if you run it we get the value of
[203:04] the struct okay that's how Maps work you initialize a map you store things in the keys and you can access them using this
[203:13] index based syntax the set and get pretty much looks the same way now there is another syntax of initializing Maps
[203:23] instead of using make you can also use the map literal syntax map literal syntax basically means you just write
[203:30] the type and you provide the initialization value right away in the same sentence so we are saying we are
[203:38] declaring a map whose key is string and the value is vertex which is of type
[203:45] struct and we are providing the keys and the values the keys and the values in the same line okay this is another syntax to initialize maps without using
[203:54] make how do you manipulate values and keys how do you manipulate keys and
[204:00] values of a map we have some of the features provided by go as you know we can initialize a map using M and also
[204:10] one thing to remember when using maps are you only have two ways to initialize Maps first you can use the make syntax
[204:19] or you can use literal syntax third if you try to initialize a map using VAR
[204:27] which we do with other data types like integers strings and slices and all if you initialize a map declare a map using
[204:35] VAR syntax and if you try to assign a key in that map then you will get an
[204:42] error you will get a panic you only have two ways of declaring a map either use M make syntax or use a little syntax if
[204:51] you know the initial values already okay I we can actually see this we can actually see this in this example as you
[204:59] can see I have declared M app using VAR syntax okay as we typically do with other other data types like slices and
[205:07] integers and buan and strings I declared the map using V syntax and then I'm trying to assign a key to the map since
[205:15] it's a the keys of type string and the values are of type integer I'm assigning key one the value of nine and then I'm
[205:23] trying to print this then what happens if try to run this we get a panic we get an error that assignment to entry in nil
[205:31] map since using VAR syntax declares the zero value of a map and the zero value of a map is nil that's why we get this
[205:40] error that assignment to ENT in nil map what can we do in this case we have two choices as I said either we can do this
[205:47] we remove the V and we do short assignment and then we use make then make and then you do this and then we
[205:57] try to run this then we get the appropriate behavior we have a map and the key one key has the value n we have
[206:05] one other choice we can do this if you don't want to use the mix andex we can write the type then we can provide a CIS
[206:14] this is the literal syntax okay and if we try to run this we get the similar
[206:20] Behavior so as I said when using Maps either use make or use the literal syntax those are the two choices that
[206:29] you have never use VAR to declare a map unless you know exactly what you're doing okay now we have this example
[206:38] where we are looking at some examples of manipulating the keys of a map now here
[206:46] we initialize a map using MC and since we are using MC we are safe to assign keys to the map now we are assigning a
[206:54] key answer and we are assigning the value 42 now we are assigning this another value to the same key and let's
[207:01] try to run this how the program behaves up to this point up to the point here
[207:09] and let's see the Behavior now if we run this so first we have the value for 42
[207:17] because we assigned 42 here to the key answer and in the next print statement we are assigning 42 and we can see the
[207:24] value 42 then what happens we have a predefined function called delete and using this we can delete values from a
[207:34] map for a particular key so when we delete a value and then we try to print the value for that key we'll get the
[207:42] zero value of that type since it's it's an integer we are getting zero here now the question here is how do you know
[207:51] that whether this key this key answer has the value of the number zero or the
[208:00] value is absent the value does not exist that's why the go language is giving you the default value zero how do you
[208:07] differentiate between the absent value and the zero value that is the question
[208:14] so for that particular use case go provides this construct you can try to
[208:21] access this value of a map using this syntax the index based syntax which returns two values the first one is the
[208:30] value if the value exists then you'll have the value here if it doesn't and it will have the zero value here then it
[208:37] also returns a bullion and you can name it anything the convention is to name it okay so that other Engineers also aare
[208:45] that you are checking the existence of this value now we can if the okay is true if okay is true then we'll know
[208:55] that the value exists and whatever the value even if the values is zero we know that it exist and that is meant to be
[209:03] the value it is not an absent value it is not a default value that is meant to be the value zero is the value of the
[209:09] key answer if it is false then we can ignore the value and we can proceed further with whatever the expectation is
[209:17] we can know that the value is not set for this key and that's pretty much all about Maps we can do other things with a
[209:27] map for example let's say we have this and let's remove this and what if we want all the
[209:35] keys and values of a map so we can use the range construct that go provides to
[209:43] Loop over slices that we can use for map also so let's say we write for in the first result it will give us the key
[209:52] then it will give us the value and in the short declaration after that we write range and we want to range over M
[210:01] which is a map and here we can print this fmd do print Ln we can write key
[210:08] comma value and if we run this here in the last print statement as you can see the key is answer and the value is 42
[210:15] and you using this we can range uh we can Loop over maps and we can access all the keys and values if you don't want
[210:23] the key you can use the underscore identifier here like this if you only want the values and if you only want the
[210:32] keys then you can do you can get rid of that part so this is how you iterate over in map now another concept uh that
[210:41] I want to mention here is let's say is there are some confus iions when you starting out that when to use map and
[210:49] when to use structs and all so maps and structs have a lot of differences for example you cannot do this with a struct
[210:58] you cannot Loop over all the fields of a struct because because struct is a static type in go you already know all
[211:07] the fs and all the values of a struct somewhere it is already written you don't have to Loop over it that is the
[211:15] first difference that you cannot cannot range over struts but you cannot range over uh but you can range over Maps
[211:24] second all the values inside a map like this this is not a variable this does not have a fixed memory location you
[211:33] cannot use this to initialize a pointer because this does not have a memory location on the other hand every struct
[211:42] field has a fixed memory location and you can use that everywhere and that memory location will be fixed because
[211:50] map internally uses hashes and buckets and a lot of internal algorithms to hash and to do lookups and to add Keys remove
[211:59] keys and all so they don't have fixed memory locations the memory locations keeps changing as we add more keys and
[212:07] memory values that's the reason the memory location of maps are not fixed the third thing the third thing is
[212:16] uh also this part when we are iterating over Maps the order in which we get the keys are not fixed they are
[212:25] intentionally randomized so that you don't depend on the order to be the same if you want the order to be the same you
[212:33] have to explicitly sort the keys yourself that's also something to remember about maps and coming back to
[212:40] this another difference between map and struct is just the use case that we use structs to to store data you know that
[212:48] is a very oversimplified definition that I have come up but this is the idea on a very high level and we use maps to look
[212:57] up that's a mental model you can use uh whenever you want to differentiate between Maps instructs so let's go and
[213:05] take a look at what some real world maps look like how people use them then here you can see there are a lot of use cases
[213:14] of maps people have are using an all for passing random Json into structs and
[213:21] mapping HTTP headers there because HTP headers can be of any type right there there can be a lot of different types of
[213:30] headers and you don't know all the types so in those scenarios you cannot use a struct you have to go with a map because you want to assign any string and for
[213:39] the key and any string for the value this is one perfect use case for maps that we typically use for and there are
[213:46] others for whenever you want to pass any kind of Json uh into a go data type then
[213:54] you can go with map if you don't explicitly know the keys and values of that Json in that case you can unmarshal
[214:03] it into a go map then you can access it okay there are a lot of different use cases for maps now another concept after
