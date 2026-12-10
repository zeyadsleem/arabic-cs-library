---
title: "slices"
lang: en
chapter: go
slug: slices-and-append
video: tgGNwG_UxFo
start: 8734
end: 11853
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=8734s"
---

[145:42] we get this result of 3 5 and 7 because this syntax this indexing syntax that we
[145:50] use to slice to create a slice out of an array this is how it works uh in the first part we have a opening square
[145:59] bracket in the first part we have the starting index and in the next part we have the end ending index and this is
[146:07] excluded this is not part of it so since the starting index is one we have start
[146:15] we start from here and the ending index is four so 0 1 2 3 4 and we exclude it
[146:24] so this is the range 357 and that's what get printed here 357 now a slice is a
[146:32] very special data structure that is available to us it is very flexible and it is very useful and its mechanism is a
[146:41] little different than our typical arrays and slices are also called a reference type they are called a reference type
[146:49] because a slice has always some backing array a slice only refers to an array that is working
[146:58] in the background so if you want to understand how it all works let's imagine this we have an array we have an
[147:06] array let's see this is the array and we have different indexes of the array and
[147:14] let's say we have numbers 0 1 2 3 4 5 6
[147:20] now this is an array in go and its type will be the first part 1 2 3 4 5 6 7 7
[147:29] integer this is the type of this array okay now if we create a slice now how
[147:37] slices work is a slice has three parts to it so you can imagine a slice we have an slice and a slice has
[147:47] three parts one is the length length of the SCE second it's capacity will come to capacity soon capacity and the third
[147:56] is a pointer pointer and a pointer to the first element of the array or a
[148:04] pointer to the first element of the array that the slice is pointing to so in this case it does not have to be zero
[148:14] it can be this also it can be two also so now a slice when we have have a slice
[148:20] it has a background array and this slice points to the first points to this element so this first element of the
[148:29] slice is two now the capacity of an array uh the capacity of a slice is
[148:35] basically starting from the element the slice points to up to the last element
[148:42] of the backing array not the last element of the slice so in this case the capacity can be 1 2 3 4 5 five the
[148:50] capacity is the capacity is five and the pointer is two that's what it points to
[148:57] and what is the length now length can be the same as the capacity depending on how we sliced it out of the array or it
[149:06] can be different than capacity so in this case length can be let's say three capacity can be five length can be three
[149:14] length can also be five now it's all it a little confusing now we will see a couple of examples and it will become
[149:21] more and more clear I've just shown the figure here so that we can come back to it and we can imagine and visualize how
[149:28] it all works okay so let's get to the example first now here we have an example we have an array we have an
[149:36] array not a slice we have an array whose length is four now let's picture this let's picture this here we have this
[149:44] array okay sorry let's picture this we have an array like this okay and these are the elements so we
[149:54] will start the indexes from top to bottom zero 2 three okay and in the
[150:00] first index we have John in the second index we have Paul third George and then
[150:07] we have Ringo Ringo okay this is zero uh Index 0o this one this two this three
[150:17] this is the array that we have it is a fixed size error we cannot we cannot expand it we cannot reduce it we cannot do any kind of changes to it but we can
[150:27] slice it now let's understand how slices work in this example what we are doing we are constructing a slice a and it is
[150:35] slicing from this array from index 0 to two so now the slice a the slice a will
[150:45] have three parts as I said first part is the length length length will be since it is slicing from 0 to 2 so let's say
[150:54] 0 1 2 3 0 to two and since we exclude the last
[151:01] part so the length is two okay and second part of the slice is capacity you'll be more clear about the capacity
[151:09] after we go through some examples but now let's just stick to the concepts now the capacity as I said is starting from
[151:17] the first element of the that this slice points to which is zero up to the last element of the backing array not the
[151:25] last element of the slice now how much is the capacity the capacity is four since we start from the first element the capacity is the same as the backing
[151:33] ARR now we have the capacity four and we have a pointer it has a pointer which points to John basically the this part
[151:43] John okay now we have a in the same way we have b b what it does it starts from the second index
[151:52] basically index one now we have length as it starts from the this Index this
[151:59] index and it goes up to the last index third and since exclude the last one the
[152:06] length will be two the same way and the capacity is starting from the first element of the array that it points to
[152:14] up to the last element of the backing array now the capacity is three and the pointer is what is the element that it points to is
[152:22] Paul Paul okay this is how the physical representation of an array and the
[152:28] slices that come from it looks like okay now in in this example what it is trying
[152:36] to do is it is doing in the array yeah in the slice B in the slice B it is
[152:42] changing the first index to xax what is the first index of the array B since it starts from here it is changing it is
[152:51] trying to change the first index the value of Paul this part to xXx so now the value of Paul has been
[153:01] made x x x okay and now we are printing A and B and we are also printing the
[153:07] backing array now let's understand why are we looking at this example since we know slice is a reference type and now
[153:16] we understand why do we call it a reference type we have an array which is a fixed type and we cannot expand it and
[153:24] but we can slice from it so we have two slices from the array names one is a another is B now this array the SL the
[153:33] array names the slice a the slice P all three of them point to the same thing
[153:40] all three of them have the same value names is the actual data type and the slice A and B point to names they are
[153:47] sliced from it but they point to the same data that's what you have to understand a slice does not have the
[153:56] data for itself it points to an array it points to a backing array in this case
[154:03] all three of them have the same value in this position which is Paul and now any
[154:09] of them so in this case b has tried to make this value as XXX now what happens
[154:18] this will change for all of them this will change for all of them a b and names now if you run this let's see what
[154:28] we get let's create this and try to run this you can see in the first print statement here in the first print
[154:37] statement we are getting John Paul George and Ringo and after slicing we are printing the value of a and b and
[154:45] the same way we have John and Paul and Paul and George okay nothing has changed up till now the moment B has changed uh
[154:53] the value of Paul to xXx now we have printed a now a has John and XXX we have
[155:00] printed B B has XXX and George and we have also printed the names there John XX Geor dingo now this since one of the
[155:08] slices changed the value in that index to another value that value got reflected in all three of them the
[155:16] backing array the backing array that contain the data and all the slices that point to that array okay that's the
[155:25] point that this example is trying to make whenever a slice which is pointing to some array changes some value in that
[155:32] array the value of the array is changes and all the values uh in all the slices that are pointing to that array they
[155:40] also change we don't always uh create slices out of an array we don't have to declare an array and slice from it we
[155:48] can directly create a slice go provides us the ability to directly create a slice and in the background go will
[155:56] create a backing array and it will give you a slice which points to that array okay and that's how it will work so this
[156:05] is the syntax using which you can directly declare a slice you would not have to declare an array and slice from it you can directly declare a slice and
[156:13] this is called a slice literal we are literally declaring a slice in one line okay we have a variable declaration
[156:21] pattern here the with the colon equals to and here we are saying it is a slice since there is no number in between the
[156:28] square brackets which means it is a slice that is the indication that is the difference between an array and a slice in an array type you will find a number
[156:37] which is the size and it is part of the type and in a slice there is no number it is a dynamic array okay so this is a
[156:45] slice and it is a slice of integers and here we are providing wring the values during the initialization phase and here
[156:53] we are printing it in the same way we are creating a slice of booleans so we can only store true and false true and false we cannot store any other data
[157:01] type in a slice or in an array it is a collection of homogeneous data types in the same way we can also make a slices of structs so this is how the syntax
[157:10] looks like you write a pair of square brackets then you define the type the same way here we have defined the type
[157:18] you can integer or a struct if it is a struct you have to provide the type of the struct and the type of the struct is
[157:24] this I it has two Fields I and b i is of type integer B is of type bull now right
[157:32] after since it is an slice literal initialization of type struct okay we have to provide all the values that goes
[157:41] inside this slice of structs so we can provide uh we can follow this pattern two will get assigned to I and this true
[157:48] will assigned to B same way all the structs are initialized in this slices and then we can print it so let's run
[157:56] this and see how it looks like okay and we can see all the slices that got printed here and this since this is a uh
[158:04] slice of structs we can see all the structs being printed here in the goost format now another thing is you can also
[158:11] slice from another slice here we don't have an array here but you can create more slices out of this slice
[158:20] okay and also we can modify we can make changes to this syntax we don't always have to provide the low bound or high
[158:28] bound we don't always have to provide the start index and end we can leave one of them and the other range will be
[158:36] implied so for this case we are saying we are slicing from the first index from 0 to two and here we are seeing we are
[158:45] slicing from index one up to the end okay those things are implied here and we can run this and see the example how it
[158:53] looks like so we have 357 for the first then 35 and five here for this we have 357 because we are indexing from up from
[159:02] here up to here from index one to index 4 so we are taking 1 2 and 3 that's why
[159:09] we have 357 from this we have this 3 5 and 7 7 this is the value that we have
[159:17] then we can slice it again and when we slice it we are slicing from the first position from three to the index 2 so 0
[159:25] 1 2 and we exclude the two so we have five we have three five that's why we get three and five and here we take this
[159:33] slice and we slice it again and we are slicing from the first index so this is index zero this is index one so we are
[159:40] taking the first element is five and up to the end and since this is the last element we end it here and that's why we have five here that's house slicing
[159:50] works and you can slice from an already existing slice you don't always have to
[159:57] slice from an array you can also slice from a existing slice now in this example we take a look at length of
[160:04] slices what we are doing here we are defining a function called print slice what it does it takes a slice of integer
[160:13] as a parameter and what it does it tries to print it and how does it format it
[160:20] it is taking the length of the slice and it is taking the capacity of the slice and it is then taking the slice itself
[160:27] and it is printing all three of them in the this format okay that's what this function does and we use it here we create a slice uh using the literal
[160:35] syntax we uh say it's a slice it's a slice of integer and we provide all the integer values and then we do the print
[160:43] we call the print slice function which displays the length the capacity and the value of the slice itself the same way
[160:49] what we doing here is we are slicing from the start from the start because we have uh left the starting index from the
[160:58] start up to the zero index which basically means the length of zero we don't want any elements because the last
[161:06] element is excluded and we are starting from the start we have now zero elements we don't have anything we have an empty
[161:13] slice okay in this print statement we should have an empty slice now let's picture this how it exactly works so for
[161:23] the first initially what happens we have initialized the slice so we have initialized a slice so we have a slice
[161:31] here and it has a backing array but for the sake of this example let's imagine this is the backing AR because when you
[161:39] initialize a slice literal then the length and capacity of the backing array is the same as the lengths capacity of
[161:46] the slice so you can imagine this slice as the back backing array okay now we have 2 3 5 7 11 and 13 and these are the
[161:57] slots is index 0 1 2 3 4 and 5 okay and
[162:04] this is what s looks like initially in this print statement so for this print statement what will be the length the
[162:11] length will be the initial length is six and what will be the capacity for a slice literal the Capac capacity of the
[162:19] slice is the same as the capacity of the backing array it has a backing array which looks exactly like this because we initialized a slice using the literal
[162:27] syntax that's why in and that is the reason for the first print statement we get length as SLI and capacity is six
[162:36] okay and when we print the slice this is 2 356 2 35 7 11 13 all the elements of the slice now moving on at this point
[162:45] what happens what happens is we are saying we are starting from the start okay we are starting from the start but
[162:52] we go up till the zero index and since the last bound the higher bound is excluded we exclude the 0er one so in
[163:01] that case we don't have any elements so this is an empty slice but what is the length here for an empty slice what is
[163:09] the length length is zero length is zero as you can see length is zero because we don't have any elements it because the higher bound we mentioned was Zero what
[163:18] will be the capacity now as we know the capacity is the first element that the slice points to in this
[163:25] case it is two the index zero up to the last element of the backing array now this is the backing array for this slice
[163:34] and that is the reason we have the capacity of six we have capacity of six and as you can see the capacity of six
[163:42] starting from this to this we have six slots capacity is six then what happens at this point we are seeing we are
[163:50] starting from the start for this slice this is the backing slice okay and this slice points to this now what happens
[163:59] the starting we are starting from the 01 and we are going up till 4 and we are going up till 4 now we are extending the
[164:07] length length was zero here and since we have a capacity of six we can extend the length what happens when we extend it
[164:15] from zero we go up to four now this is four so now we have 2 3 5 7 we exclude
[164:22] the fourth index we have 2 3 5 and 7 these are the elements of the this slice
[164:30] and what is the length here the length is four what is the capacity here the capacity is still six because starting
[164:37] from this we go up to the last element of the backing array which is this that's why the capacity is six okay and
[164:45] we can see here length is four capacity is six and the elements are 2 3 5 7 now what happens at this point at this point
[164:53] this is the backing array now what happens this now here this is the backing array and we slice from this
[165:00] slice we slice from this but the backing array Still Remains the Same okay this is the backing ARR what are we doing here we are starting from the second
[165:08] index so we are starting from here second index we include this we are starting from five and up till the last
[165:15] element now last element not of the backing last element of slice when you're are slicing we go to the last
[165:23] element of the slice okay now what is the last element of the slice is seven that's why we have seven here okay and
[165:32] what is the length here since we have two elements the length is two and what is the capacity here now as you know
[165:39] capacity is the first element of the array that the slice points to what is the first element this points to this we
[165:48] start from this and we go up till the end last element of the backing array okay and what is the last element 13 so
[165:56] how many capacity do we have 5 7 11 13 that's why the capacity is four here as you can see length is two capacity is
[166:03] four and the slice we print is 57 this is how it works now as we already know
[166:10] in this case go assigns the zero value of that data type in case of a string it
[166:17] is an empty string in case of integ it is zero in Cas of a bullion it is false okay now what happens in this case what
[166:25] is a zero value of a slice what will go assign in this case since we are following this syntax so ideally if it
[166:33] is an integer s's value will be zero since it is a slice of integer what is the zero value of s let's run this and
[166:41] you can see okay this is what we get for this print Ln statement we are getting s if you try to print s it is printing an
[166:50] empty array or an empty slice the length is zero and the capacity is zero so for
[166:57] a zero value slice a slice which is declared without an initialization value the length will be zero the capacity
[167:06] will be zero and it will have zero elements but the thing to focus here is the value of the slice itself not
[167:15] talking about length or capacity or the print statement the value of the slice will be nil when we try to compare it if
[167:23] s equals to equals to nil we get inside and we print this statement because the zero value of a slice is nil so now the
[167:32] point here is zero value of reference types reference types types are nil we already know zero
[167:41] value of an empty string is a string in quotes zero value of a bullion is false zero value of
[167:49] uh an integer zero and zero value of an array is all let's say if it's an array
[167:58] like for integer then the zero value will be 0 0 0 0 okay this is a zero
[168:05] value of an array with size four and type integer what is the zero value of a struct so let's say okay let's let's
[168:14] come here we have a struct and here we have have uh a is an integer and B is a
[168:22] string now what is the zero value of this struct the zero value of this struct is a z and b as an empty string
[168:31] basically in case of an array and in case of a struct the zero value is that data structure with all the zero values
[168:38] of the elements because an array is a fixed type with four integers it is its zero value 0 0 0 0 in the same way since
[168:47] a struct has two Fields with a integer B string its zero value is a is zero B is empty string in the same way we have reference
[168:56] types what are the reference types do we have we have functions we have channels and we have uh pointers we have
[169:05] slices we have maps and since we are talking about slice here the zero value of a reference type which is a slice is
[169:12] nil is a very important thing to remember the zero value of a slice is nil uh now we saw the first way to initialize a slice
[169:22] which is the literal syntax so in this case we saw that we can declare a slice and we can initialize it like this a and
[169:31] we have integer and we have our craes we have 1 2 3 okay and we saw we can
[169:40] declare and initialize a slice with this syntax with the literal syntax we also saw we can declare a slice using V and
[169:50] the name of the slice and the type of the slice and for this the value of the slice will be nil the length will be
[169:57] zero the capacity will be zero for this the length will be three the capacity will be three okay and the value will be
[170:05] 1 2 3 we have one more way where we can initialize a slice or declare a slice is
[170:13] using make a make is a function a predefined function fun make m a it's a
[170:22] pre predefined function given by go for for initializing reference types this is something to remember initializing
[170:29] reference types only okay we can use make to initialize channels to initialize slices
[170:37] to initialize uh maps all the reference types that we can use make to initialize
[170:45] because because we have a reason to use make instead of using the Lal syntax why are we using M so let's see that in this
[170:53] example when we initialize a slice using make what happens so what we are seeing
[170:59] is we are initializing a slice of a and we are saying make a slice make you can
[171:06] uh take it as semantically whatever it reads like you're saying make a slice make a slice of integer saying make a
[171:14] slice of integer make a slice of integer with with this second argument the second argument to the make is the
[171:22] length this is how make makes signature looks like make it takes three things it
[171:29] takes three things first is the type and what are we providing in the type we are providing it a slice of integer it is a
[171:38] slice of integer since we also use make to declare and initialize maps to declare and initialize channels so we
[171:47] have to explicitly say that it is a slice of integer first parameter first argument is a type what is the second
[171:55] argument is the length you can say what is the length of this slice going to be okay now we already know that slices are
[172:04] dynamically sized we will see how the dynamically sized uh mechanism works but initially you're saying initially the
[172:12] length should be five okay we are saying the length should be five now there is a third parameter that is a third
[172:19] parameter called capacity we already know the mechanism of capacity we still have not gotten uh the exact use case of
[172:27] capacity but we'll get it soon now the third parameter is capacity but by default if you don't provide the
[172:34] capacity it will take whatever the length is so in this case length will the capacity will also be five so now we
[172:42] have a print slice function what we are doing is we are okay we are printing the length the capacity and the slice itself
[172:49] okay now in the first case what should it print now that we have the theory before you run the program we can visualize it for the first statement for
[172:58] the first print what we are doing we're printing a at at this point what's the state of a the length will be five and
[173:05] the capacity will be five okay then now let's move on to B what's B okay now we
[173:14] are using make we using M what is the type the type is a slice of integer
[173:22] slice of integer what is the length length is zero what is the capacity the capacity is five now you cannot provide
[173:31] a length that is greater than capacity that is an error that's something to remember the capacity will be always
[173:38] same or greater than length the capacity cannot be less than length Okay since
[173:45] capacity represents the size of the backing array so capacity will always be the same or greater than length Okay now
[173:54] this is the state of B now when we call Print slice what should it print it should print length is zero capacity is
[174:01] five also for a uh I forgot to mention what will be the actual slice print in case of a since the length is a and it
[174:10] is a slice of integer ideally it should print a should print 0 0 0 0 0 five
[174:18] zeros because the length is five what should B print it should print an empty slice because the length is zero so we
[174:27] don't have any slots to initialize it with in case of a the length was five and the type was integer so the zero
[174:35] value of a slice of integer with length five should be 5 zeros okay now C let's
[174:44] move on to C we have C here now we are slicing C from B what are the properties
[174:50] of B you have length zero and capacity is five okay and what we are saying we
[174:59] we are saying C we want to slice from the start from the start from the zeroth index to the second index the second
[175:07] index now C uh now B has the capacity of five B has a capacity of five so let's
[175:15] imagine B has a capacity of five now for for c b is the backing array there is another backing array but for C you can
[175:23] imagine B is the backing array what you're saying we are saying starting from the first index the first index is
[175:30] of course Zero from we want to go up to the second index so ideally we should have 0 1 2 we since we exclude two we
[175:38] have 0 and 1 we have two elements okay we have two elements now what will be the elements since the length is two we
[175:46] are slicing two elements length is two and it is an slice of integers we should have the zero value
[175:53] of two elements which is 0 0 okay the length is two and what will be the capacity here capacity of the backing
[176:00] slice is five and we did not slice see we did not slice from first index or
[176:08] second index we sliced from the very first uh zero index that's why the capacity does not change the capacity
[176:16] only changes when you slide is after the first index after the zeroth index any index which is more than zero if you
[176:24] slice from there then the capacity reduces but it does not reduce when you slice from the end okay that's say
[176:31] mental model you don't really have to understand or memorize but you'll get it after you use slices a little bit more now what is the capacity here capacity
[176:40] is still five because we did not slice after the zeroth index we sliced from the zeroth index now what is d for d
[176:48] what we are seeing from C from C starting from the second index starting from second index it has only two
[176:56] elements we don't really have uh index two but we have capacity of five so we can slice up to five elements up to five
[177:06] elements because the capacity is five okay what you're saying 2 to five since five is excluded we print 2 3 4 okay
[177:16] print 2 3 4 but there are no values here so we go to zero value what are the zero value of integer we have three zeros 2 3 4 for
[177:25] index 2 index 3 index 4 what is the length now length is of course three what is the capacity now since we sliced
[177:33] from the start we did not slice from zero we sliced from two now the capacity
[177:39] decreases now so 0 1 2 3 4 we had five
[177:47] indexes since we slice from here instead of here this is gone now we have three
[177:55] the capacity is three from five we since we sliced from index two now the capacity is three now let's try to run
[178:04] this program as you can see and as you can see for the first one length is five capacity is five we have 0 0 0 0 0 for
[178:11] the second one the slice is empty length is zero capacity is five the second one we have two zeros the third one we have
[178:18] three zeros with length three and capacity three as expected the same values that we saw in our figures another thing to know is we can have two
[178:28] dimensional slices a slice can contain other slices so in this case what we saying we have a slice which is a slice
[178:36] of another slice and that slice is a slice of string so we are initializing with each slice which is a slice of
[178:44] string and we are providing Different Different Strings so this this is how you declare and initialize a two dimensional slice we have two
[178:51] dimensional arrays in a lot of languages pretty much every language in the same way in go also we have two dimensional slices and if we print this you should
[179:00] have some kind of Matrix and as you can see we are printing a game of dicto okay and we can change the values using the X
[179:08] index and Y index in different different positions that's pretty much all there is to it in two dimensional slices whatever your intuition whatever it
[179:16] sounds like initi I said that slice is a dynamic array and dynamic means we can
[179:24] extend a slice extend its length extend its capacity and extend add more elements remove elements all the dynamic
[179:32] properties that are useful in a real world application that's why we use slice more often than we use arrays because of their Dynamic nature now how
[179:41] do they work how do we actually add more elements to a slice after we declare it so this is this is how it works this is
[179:48] the syntax we declare a slice and we are using the VAR syntax so at this point
[179:55] the this the value of the slice will be nil and if you print it it'll be an empty slice and the length will be zero
[180:04] the capacity will be zero okay and if in the first print statements we should get the length zero capacity Z and empty
[180:12] slice what happens here we are saying we are appending two this slice the first
[180:19] argument so append is an inbuilt function in go and it takes multiple arguments the first one is the slice
[180:28] which we want to append to the slice and we are providing s here what is the second argument this is the element the
[180:35] new element that we want to append to the slice or that we want to push to the slice and here the new element is zero
[180:44] what happens we had a slice which look like this with length zero and capacity
[180:50] zero append does a lot of things a lot of calculations behind the scenes but on a high level the reason we are provided
[180:59] with this function we are provided first thing it takes the slice that we want to
[181:06] append to takes the existing slice as you can see here we are providing the existing slice s first thing it takes
[181:13] the slice and in the second parameter it takes the new element okay and it also takes a lot of you can
[181:22] also pass more arguments into the function it is a variadic function go has a concept called veric function
[181:30] where a function can take any number of arguments okay now append is a varic
[181:37] function it can you can pass any number of elements in the after you pass the
[181:43] slice okay now second it can take one element like like it is taking now zero
[181:50] or it can take any number of arguments it takes two things what it does is first it checks the length and the
[181:59] capacity of the existing slice now what is the length and capacity of our existing slice it is length is zero
[182:06] capacity is zero now if that is true and since we are trying to add more elements
[182:13] into that slice but we don't have the capacity for it okay the backing array that we are using in the slice the array
[182:22] does not have a enough capacity to it so what happen does uh it assigns another memory location another backing array
[182:30] whose length is one and whose capacity is one and it returns that as a return value of append now you are assigning it
[182:39] to S now what happens s has length one and capacity one what happens here after
[182:47] that then at this point s has length is one capacity is one now this is what s looks
[182:56] like as of now now what we are doing we are calling append again and we are passing one we want to append the number
[183:04] one into this slice we pass it and append checks the capacity of the existing backing array and since the
[183:13] capacity is one we are trying to insert another element so we need at least two uh slots so for that append finds a
[183:22] another memory location and it assigns another backing array now we have length
[183:29] as two and capacity as two and this is what the new slice looks like and this is what we return and we assign it to S
[183:38] again okay now at this step at this step is what it looks like and since we are
[183:45] inserting three elements now append follows different different algorithms to resize the existing slice there are a
[183:54] lot of internal details there but on a high level there can be two situations either you are appending one element or
[184:02] you are appending if number of elements uh if you are using the variadic parameter now to understand that let's
[184:11] go to our notepad now as I said there can be two cases one we are inserting
[184:17] one element or two you are inserting variadic elements now there are a lot of
[184:24] internal dils as I said for resizing the slice inside the append function now we
[184:31] can actually take a look at how the code looks like which resizes the slice using the append function now if we go here
[184:39] this is actually the code which does all the resizing of the slice and all inside the go programming language you can see
[184:47] there are a lot of internal details here and there is actually a function which is next slice capacity the function to calculate what is the capacity of the
[184:56] next slice you can see there is a threshold of 256 length of 256 it is smaller than that it doubles it
[185:03] otherwise it does something else and all there are a lot of things happening here lot of internal details but to have some
[185:11] idea about how the algorithm works we can take a look at these some of these
[185:17] rules so the first rule is if it is a single argument if it is a single element we first thing we know we use
[185:24] end to resize to add more elements to a slice so let's say we have a slice with
[185:33] length Z capacity is zero we have an empty slice now if we call append call
[185:40] append s equals to we take s we pass it to end and we add another element let's say one
[185:48] what happens now what append does in this case this since this is a single element what append does since the
[185:54] capacity is zero at this point it checks the size of the element since this size is one so append finds another memory
[186:03] location for the new backing array and it finds the pointer to that and it assigns that new pointer and that array
[186:12] will have a length of one and a capacity of one the first time we call append on an
[186:19] empty slice what happens the second time now this is what the slice looks like we have one here length is one capacity is
[186:28] one what happens if we call append again we call append again with s and number is two at this point at this point what
[186:36] happens it finds since the capacity the capacity was one we are trying to insert another element so we need capacity of
[186:44] two so it finds another memory location for the backing array and it is assigns the pointer to that to the new slice and
[186:53] now the length is two and the capacity is two we'll soon notice the pattern here again let's try to append another
[187:00] element append s and this is what the slice looks like in the previous step
[187:07] one two now S three now at this step what happen us since uh we have capacity
[187:15] of two and we are trying to insert another element now we need slots for three elements now what happen does it
[187:23] tries to find another memory location for the backing array and the length will be now three but the capacity will
[187:30] be the double of the previous one so previously we had capacity of two now we
[187:37] will have the capacity of four okay so let's do one more time then we'll see
[187:43] the pattern let's go end then s then we pass 4 okay and this is what it looked like 1
[187:51] 2 3 and we call it once more now we had capacity of four now we are trying to insert another element we only have
[188:00] three elements as of now so we the appen does not do anything the it has enough capacity to assign one more element so
[188:08] now length will be four capacity will be four and is is what the ARR will slice will look like 1 2 3 4 now what happens
[188:16] here one more time call append call S with five now we have four elements we
[188:23] have capacity four we are trying to insert one more element now we don't have the space for that now what append
[188:29] does now the length is five capacity is8 it is eight and this is what the slice will look like 1 2 3 4 5 now we can see
[188:39] the pattern when we are trying to insert single elements when we are trying to insert single elements append will try
[188:47] try to double the capacity every time there is no space every time there is no space it will try to double the capacity
[188:54] up to up to as we saw here up to the threshold is yeah up to the length is
[189:02] 256 after that it will as it is written in the comment here it will instead of 2 Xing it will go in the 1.25x speed it
[189:11] won't double it it will go in the speed of 1.25 up to it will only double it up to
[189:17] to the length is 256 elements after that it will go 1.25 xped it won't double the
[189:24] capacity that is an internal detail now that is one pattern and if you want to see an example for that here we are
[189:32] declaring a slice with zero value and we are starting a for Loop and in every iteration we are appending the index
[189:42] into the slice and then we are printing the length and the capacity of the slice in the print statement now let's run
[189:49] this and we'll have a fair idea how the append Works behind the scenes okay now
[189:56] if we expand it okay let's let's focus here let's focus what's happening in the first iteration the length and capacity
[190:05] was zero so append made length one and capacity and one and this it is one in
[190:14] the second iteration it inserted another index and and now the length is two capacity is two in the next iteration
[190:22] when it was inserting let's say first zero then one then two when it was inserting two the obviously the space
[190:31] was not enough so it doubled the capacity from two it went four okay now in the next iteration it has enough
[190:39] capacity it has the capacity of four so it can store one more element so that's why we can see the capacity does not change
[190:47] until this the length is four the capacity is four okay now in the next iteration when we are trying to insert
[190:55] the index 4 now it does not have the storage anymore now it needs to increase the capacity again what it did it doubl
[191:04] the capacity again the append function double the capacity of the internal backing array okay that's what's happening here now we can insert four
[191:13] more elements up until this we had four elements now it the capacity so we can insert four more elements now at this
[191:21] point we have eight elements and we have capacity 8 as you can see the length is eight the capacity is8 now append has to
[191:31] assign a new backing array it has to increase the capacity again now it doubled it from 8 it went 16 now after
[191:39] this we can insert eight more elements we had eight elements it double the capacity and now we can insert eight
[191:46] more element events without append having to increase the capacity without append having to assign a new memory
[191:54] location it can store the elements in the same memory location so as you can see length is 10 11 12 13 14 15 16 now
[192:03] when length and capacity matches the capacity is doubled again so this is the pattern you can see every time length
[192:10] and capacity becomes same in the next append call the capacity doubles okay
[192:17] that's the formula every time length and capacity matches in the next iteration append will double the capacity and it
[192:26] will assign a new memory location for the slice for the new backing array and now why am I uh trying to explain these
[192:34] internal workings of how append actually works what is the need of it because most likely most likely this is how
[192:41] you'll use you have an slice and you call append again and again every time you have to add more elements you never
[192:48] have to think about uh what is the capacity what is the length and all those are internal details you will
[192:56] never actually have to explicitly think about the capacity and all the appen handles all those details behind the
[193:04] scenes but the reason I explained it the reason I explained how it works what are all the things that happens behind the
[193:11] scenes every time you call appen every time the length and capacity matches is because let's imagine let's take an example up until this let's print the
[193:20] value of this let's clear this R go run not go we have length zero capacity zero
[193:27] and there is an empty slice now when we try to append another element to this and we call Print slice again now what
[193:36] happens let's run this and we can see that length is now one capacity is one and we have one element in the slice
[193:45] what happened behind the scenes append uh checked the capacity and it realized the slice the backing array does not
[193:53] have enough capacity to store one more element so it went it searched for another memory location and it found
[194:01] another location for the new backing array and the new backing array has capacity of one and length of one and as
[194:09] we saw earlier if you call append again it will do the same number of steps again and the length will be two
[194:16] capacity will be to and it will keep reallocating it will keep reallocating and finding new backing arrays every
[194:25] time you call appen it will try to double the capacity and it will try to do all those optimization steps to resize the slice and all these internal
[194:32] calculations will keep happening when you start with a slice of zero length
[194:39] and capacity but let's imagine let's imagine there is a scenario like this when you know beforehand and that you
[194:48] want to append to this slice five times you know this information beforehand and in this case if you initialize with an
[194:58] empty slice with SL length zero and capacity zero and you run the iteration it will work it will definitely work and
[195:05] if we can run this and when we run this we can see that it started with length Z capacity 0 then in the next iteration
[195:12] capacity is 1 next capacity is two then capacity is 4 and then the capacity is eight okay and every time you know that
[195:20] length and capacity matches every time length and capacity matches in the next iteration the appen has to do all these internal calculation it has to find a
[195:28] new memory location it has to find a new backing array with a double the capacity and all these extra work every time reallocation happens because of the
[195:37] shortage of capacity now if you know the maximum length that this slice can have
[195:44] what you can do one optimization what that you can do to prevent happen from
[195:51] doing all this extra work is this instead of initializing s like this what you can do you can remove this and you
[196:00] can use the short declaration form and here you can use make and you already know if you use make we can define a
[196:10] length and an optional capacity let's say we want length S zero because we don't want pre-fill zeros inside the
[196:18] slice because if you define length as five and capacity is five it will
[196:26] prefill all those places with empty zeros we don't want that that's why we are saying length is zero but capacity
[196:33] is five maximum we'll have five elements but for now for now give us an empty slice what happens if you run this now
[196:41] now as you can see the capacity from the first iteration is the capacity is five and and we keep appending to it and up
[196:50] until the last iteration the capacity Remains the Same because we already knew that we are going to append five
[196:58] elements Max and we just prevented from prevented append the function inbuilt
[197:05] function append from doing all those extra calculations every time there was a shortage of space so this is something
[197:12] you have to remember that we'll use especially this syntax that if we know beforehand what is going to the maximum
[197:19] size of a slice we can use this syntax to pre-assign a capacity beforehand to
[197:27] prevent appen from doing all the extra work every time it runs out of space a go provides us one more construct to
