---
title: "anonymous functions"
lang: en
chapter: go
slug: closures-and-methods
video: tgGNwG_UxFo
start: 12850
end: 14534
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=12850s"
---

[214:11] that that I want to cover is in go functions are first class class citizens and by that I mean there can be
[214:20] anonymous functions also so here we have a function declaration which does not follow the typical function declaration
[214:28] that we have here here we have the fun keyword then we have the name of the function then the Cali is start we don't have the same structure here what we
[214:37] doing since functions are first class citizens you can assign a function to a variable right inside any function so
[214:45] what we are doing here we have a variable we are using the short declaration form and we are assigning a function to that what this function does
[214:52] it takes two parameters X and Y which are of type float 64 it Returns the same type float 64 and it actually does this
[215:02] math calculation it has X into X + Y into Y and it calculates the square root of that and returns it this is what this
[215:09] function does and we are assigning this function to this variable now we can use this variable's name to perform the
[215:16] calculation we can use this variable as this function and as you can see here we are calling this with two arguments five
[215:23] and 12 and this will be X this will be y okay so this is one of the features of functions being first class citizens you
[215:31] can assign functions you can assign Anonymous functions to variables now the second thing we have a function here we
[215:39] have a function here which takes another function as a parameter we can also do that because function are first class
[215:46] citizens in go we are taking a function as input and what this function signature is it takes two float 64 and
[215:54] it returns one float 64 and if you see this signature matches this signature we don't have to write the name of the
[216:03] variables here because this is just a signature of the function okay and this is used as a parameter of another
[216:10] function and in this case we don't have to write the variable names yeah it takes another function as a parameter and returns a float 64 value and in the
[216:21] function execution what it does it uses this function to do some calculation
[216:27] with three and four and it Returns the value okay and because of that because it takes any function and it passes
[216:36] three and four inside that that's why now we can use any function whose signature matches this so for now we
[216:45] have this function whose signature matches this we can pass the Hort this function inside into this function
[216:54] compute and we will get the result the same way we have an in inil function which is math. power which has the
[217:02] similar signature as you can see math.pow we has X float 64 y float 64 and it turn say float 64 since the
[217:10] signature matches we can also pass this function inside this and if you try to run this this we will get expected results we have a print statement for
[217:19] this line then we have this line and then we have this line and this everything works in a very smooth Manner and this is a very nice feature of go
[217:27] and we can do a lot of composition by passing functions inside other functions and a lot of other Advanced features because we can pass functions into other
[217:36] functions go provides another nice feature called closures now if you are a JavaScript developer you are coming from
[217:45] a Javas background or any other programming language which has the same feature of closure which I'm not aware of I'm aware of JavaScript then you'll
[217:53] get it it works exactly the same as other languages the same as JavaScript the same way closure Works in JavaScript
[218:02] but if you are a beginner and go is your first programming language or you are coming from a programming language which
[218:09] does not have the concept closure then I would say don't uh take it too seriously don't try to understand everything
[218:17] around it just know that this nice feature exist and they are used in a lot of places in a lot of libraries you
[218:24] might not use it explicitly that uh you you won't think like now I'll use closure for this but closures are used
[218:32] implicitly in a lot of places so just know the concept that it's there and it's not a big deal if you don't
[218:39] understand it right away now this is how it works this is how closures work uh we have a function and this function returns another
[218:48] function and this function has access to the variable of the outer function it has access to sum now because of that
[218:57] because of that even after this function returns even after this function returns it has access to a state called sum
[219:06] which it can keep using and let's use this example to understand how exactly
[219:13] this works so let's first run this okay we have different iterations let's go through the iterations first now first
[219:21] we are initializing two variables by calling these two functions the result of this will be assigned to this the result of this will be assigned to this
[219:30] okay and the positive positive and both of these are different functions different functions of this instance
[219:38] this type which takes an integer and it uh does this calculation with sum and it turns sum now what happens in each
[219:47] iteration we come inside now I = to 0 and we call this function the positive
[219:54] function with I since I equal to 0 sum equal to 0 Su + I which is zero so here
[220:04] we see Zero and in the same way in the negative call we are multiplying I with min-2 and we know multiplying anything
[220:13] with 0 is z that's why we are also getting zero here in the next iteration now here I's value is one before that
[220:21] I's value was zero that's why you got 0 0 now I's value is 1 what happens now it comes inside it calls this function
[220:29] positive of I and then we go here x is 1 now sum + 1 now since sum is zero sum +
[220:38] 1 is 1 and return sum so now this is one for the this part now for the negative
[220:45] part we -2 into 1 is -2 and -2 is here -2 + 0 is -2 and then
[220:53] we see minus 2 here okay that is this iteration now now in the next iteration I's value is two we come here we call
[221:02] positive with the value two now what is the value of sum now the surprising part is sums value does not start with zero
[221:11] here Su actually remembers the previous call and it because this positive is the
[221:19] same instance of calling this function it will remember the state of sum across different function calls that is what
[221:28] closure means closure basically means if we have a scenario like this where an outer function returns an inner function
[221:36] then that inner function will have access to the outer functions variables even after the outer function returns
[221:43] okay and because of that the inner function can use this as a state across different different function calls that's the reason in the next iteration
[221:52] when I values two and we pass two inside uh positive call now in the previous iterations sum's value was one and it
[222:01] remembers that that's why 1 + 2 is 3 and we see three being printed here that's what closure basically means it's not a
[222:10] concept that you will explicitly use everywhere but it's still an important concept and it's used in a lot of places and it's good to have the knowledge that
[222:18] how it works or it exists basically now go provides a feature called Methods which allows us to assign functions to
[222:28] types any type it can be struct it can be integer it can be string any type any custom type any as long as that type is
[222:36] defined in the same package that is the condition that we have to match two assign methods to a type now we'll
[222:43] typically see types being being assigned to structs but there are also use cases of types being assigned to user defined
[222:50] types like custom types that uh take from integer or strings and arrays and all okay now how does it work how does
[222:59] it how do methods work let's first look at the syntax we have a struct here
[223:05] which is and whose name is vertex it has two Fields both of type float 64 now in
[223:13] the next line we are defining finding a method on the type struct what it does is this part is the same as a function
[223:21] declaration okay if we had a function called ABS then this is what it would look like it would have a name it would
[223:30] have a braces and then have a return type and the execution statements these is the typical function declaration but
[223:39] a method is different from a function in a way that before the name of the function we have the receiver this part is called
[223:47] the receiver and this type and whichever type this matches then we will say that we are
[223:55] defining a method called ABS on the type vertex because in the receiver we have the type vertex that's how we assign a
[224:02] method to a type that's about the syntax and then we have here available V which
[224:10] is of type vertex which is a struct and this is an inst of the struct not the
[224:17] type itself but a concrete instance of the struct and usually we write a short
[224:25] variable because we'll again and again have to access that but you can make it readable also it is not that important
[224:33] and using this we will have access to the fields of the structs here you have access to the fields of the struct
[224:41] whichever struct we are calling this method on now in order to see the use of this here we are calling we are
[224:48] declaring a variable V and please don't confuse this with this is a parameter there is a variable declaration in another function scope now we are
[224:56] declaring a variable which is of type struct A struct called vertex and we are assigning 3 to X and we are assigning 4
[225:05] to Y now V is a struct and now what we are doing now since V is a struct of type vertex and we have defined a method
[225:14] on the vertex struct now we can call the method using this syntax we can do a DOT and
[225:21] then we can call the method name IBS and when we do this when we do this this instance this instance of this struct
[225:31] will be passed to this function this method and in this place you where we
[225:39] have V this value will be passed this instance of the struct where X's value is three and y's value is 4 so
[225:47] this is how it works and if we run the program we can see five because after the calculation the answer is five now
[225:55] instead of that what if we comment this out and we Define another function which works pretty much the same as the this
[226:04] one but it does not have a receiver it is not a method on a type it is a normal function and how do you call a normal
[226:12] function we just pass pass the struct inside it and what if we call this we have the same result five now what is
[226:21] the difference why did we Define a method on a struct now there are a lot of reasons for defining methods so if
[226:29] you come from a objectoriented language background then you can relate with the
[226:36] idea of methods with class methods you have a class and there are methods associated with it and every time you
[226:44] call a method on an instance of a class then you have that method limited to that scope so if you come from an object
[226:52] oriented background then it will be a pretty uh clear idea to you that that what is the clear distinction between
[226:59] methods and class methods Now using methods we can assign some Behavior to a
[227:06] type so that it is very clear that we have a type and this type has all these behaviors all these capabilities
[227:15] uh it forms one kind of a documentation and it also has uh some readability advantage and a lot of other advantages
[227:24] that methods offer but on a high level you can simplify it to that level that it offers some advantages over using
[227:34] normal functions now as I have already mentioned before that we can use methods on other types also so we have a type
[227:43] here type any name we are saying my float this is the name of the type and it is of type float 64 so this is how we
[227:52] can Define custom types user defined types in go we have a custom type here and we can Define methods on this type
[228:00] of it does not always have to be a struct we can also Define methods on custom types any user defined type any
[228:07] type in go okay and this is how it works uh you define a method and it takes a receiver and every time you call an
[228:16] instance of this type so f is an instance of this type we are initializing it and when we call this
[228:25] with abs it passes this instance to this receiver and we get the result so the idea is you can Define methods on any
[228:34] type any concrete type we'll come to interfaces but you can Define methods on any concrete type in go now when you are
[228:41] defining methods on a type the receiver this part it can be a value which looks
[228:48] like this or it can be a pointer which looks like this this basically has a star in front of the type now what is
[228:56] the difference between the two if you have a value then whatever calculation whatever change you do here it won't be
[229:04] reflected in that instance of the struct that you call the method on okay every time you call a method you pass this
[229:13] instance this instance of this struct into the receiver okay that's how methods work you initialize a struct and
[229:21] whenever you call this method this instance gets passed into this receiver now if it's a value receiver if it's a
[229:29] value receiver then whatever change you make to this variable which is of this type struct this is an instance of this
[229:37] type it won't reflect in the original instance but if it is a pointer receiver then what whatever change you make to
[229:46] this struct whatever change you make to this struct will reflect on the original instance so that is the difference
[229:54] between a value receiver and a pointer receiver now if we run this program we get 50 initially we were getting three
[230:02] and four by passing three and four we are getting five we got five in the previous result but we used this
[230:09] function scale this method scale which actually changes the fields of the
[230:16] structs and then when we call ABS on it we got 50 because we scaled it by 10 so
[230:23] this method actually changed the value of these two fields that is the difference between a value receiver and
[230:30] a pointer receiver now at this point we can see another advantage of using methods instead of functions why do we
[230:38] have methods and how are they different in behavior when compared to functions now we we have a function which pretty
[230:46] much works exactly the same as the previous methods what happens if you remove this star what happens if we say
[230:55] that V is a value now we will get an error here which says cannot use ENT V value of type pointer vertex as a Vertex
[231:04] value we cannot assign a pointer to a function which is expecting a value now in order for this to work we have to
[231:13] also remove this now we are passing the value but now the behavior also changed if we run this we'll get five instead of
[231:21] 50 now to see the differences between methods and functions we have one method here which is scale method defined on
[231:28] the struct we have one function here normal function we is another method and here what we are doing we are initializing a struct of
[231:37] dierx and we are calling the method scale the method scale and here as you
[231:44] notice it is expecting type pointer but here we are calling the method on a type
[231:51] value we did not have to do this we did not have to do this we do scale we did
[231:59] not have to call method with the pointer but in the same way when we are calling a function if we remove this if we
[232:07] remove this if you pass the value then go will throw an error that cannot use variable of type vertex as a pointer but
[232:15] in case of a method go automatically did the pointer in Direction go automatically pass the pointer to the
[232:23] method instead of the value so basically go internally did this converted this
[232:29] into this before calling this method that's a nice advantage of using method
[232:37] that you do not explicitly have to think about whether the signature of the receiver matches
[232:45] the instance that I'm calling the method on it can be a value and the receiver can be a pointer and it can be a pointer
[232:53] the receiver can be a value it will do the pointer in Direction and it will call with the value you do not explicitly have to worry about that go
[233:01] takes care of it so that this syntax is pretty readable because if you compare if we had to do this P dot skill if we
[233:12] had to do this then it looks very ugly as compared to just P do scale so that's
[233:20] why depending on your use case depending on the context that it is getting used go automatically
[233:27] converts uh this this instance whether to a pointer or if it is a pointer then
[233:34] to a value using either erson P or starp depending on whatever the signature of
[233:42] the receiver is so that the program is more readable that's all it offers it
[233:49] makes the program more readable by automatically referencing and dereferencing the pointers now the question is when do you use pointer
[233:58] receiver and when do you use value receiver how do you make that decision so there are two things that can help you choose whether to go with a pointer
[234:07] receiver or to go with the value receiver first if you are mutating if you are mutating
[234:15] any value in that struct instance or in to that type it can be struct it can be an integer any it can be float string
[234:23] anything if you are doing any kind of mutation and you want that mutation to reflect on the original instance if you
[234:32] want the result of the mutation to show everywhere that struct is being used after calling the method then use the
[234:40] pointer receiver because using a pointer will actually change the value otherwise if you use a value receiver it will just create a copy of that and pass it to the
[234:48] method instead of passing the actual variable instead of passing the actual instance of the struct second thing if
[234:55] it is a very large struct if it is a huge struct let's say fields of hundreds
[235:02] and like 50 or 100 fields in that instance if you call the same method
[235:08] again and again on that struct then go internally has to assign memory locations for all those fields it can be
[235:16] the fields can be slices the fields can be other structs other arrays integers floats complex any kind of data types
[235:24] and it has 50s and hundreds of fields in that scenario every time you call the method it has to create a copy of that
[235:30] struct and pass it into the method so that is a little expensive now it is not a huge performance degradation but it
[235:39] still affects your system in some kind of way so if you know explicit ly that the struct is very large and you want to
[235:47] avoid making copies again and again then in that case go with pointer receiver otherwise go with value receiver so those are two thumb rules that you can
[235:56] use now the last thing to remember is once you make some method for instance
[236:04] we have scale method on this for this we want to mutate the instance of the struct that's why you are using pointer
[236:12] receiver now after this we want to Define another method called ABS now ABS returns a new value it does not mutate
[236:21] the existing instance but since we already had a method which was pointer
[236:28] receiver after that point we cannot or we can but we should not use value
[236:35] receiver anymore we cannot use value receiver anymore once we Define a method with a pointer receiver so the
[236:42] convention is the convention is either make all the receivers pointers for all
[236:49] the methods of a particular type or make all the receivers values do not mix if you mix very bad things happen because
[236:57] of a very subtle bugs that we will see later but this is something to remember once you make one receiver pointer you
[237:04] have to make all the receivers pointers otherwise bad things happen okay just remember these three rules if you're mutating go with pointer receiver if you
[237:13] want to AV copying a large struct go with pointer receiver or if you made one method a pointer receiver always go with pointer receiver for all the methods
[237:21] those are the three rules toer and those three rules will help you to decide whether to go with pointer receiver or to go with value receiver now in order
[237:30] to understand methods with the real world example we are again in the fder open source repository now we have a
[237:38] struct here which whose name is user and it has different fields it is most probably coming from a database okay
[237:47] that's why it has ID name tenant email Ro providers and all these things and we have different different types and we have Jon tags to pass it properly now
[237:56] the thing to focus here is for this user struct we are defining they are defining in fact some methods and if you take a
[238:05] look at these methods so this method has provider what is it doing it is taking
[238:12] an instance of user when whenever you call a user struct an initialized user struct with this method it will pass the
[238:21] instance of that user into this method and it will have a argument for the provider string and what it is doing it
[238:30] is ranging through all the existing providers of a user so we have an array of providers inside for this user struct
[238:39] it is ranging through it is looping through all the providers and if if it has an existing provider with the same
[238:47] name that we are passing here then it returns two otherwise it returns false now for this if you can ask a question
[238:56] that there is no mutation Happening Here There is no mutation happening here then why are they using a pointer receiver
[239:04] now there can be multiple reasons and we won't know it for sure unless we read the whole code base but we can take some
[239:13] guesses we can take a guess that maybe DCT is very large or there is another method on
[239:22] this user struct somewhere that mutates that mutates the user instance and because of that they had to use the
[239:29] pointer receiver and after that point they had to make all the receivers pointer receivers so as I said you have to either make all the receivers
[239:37] pointers or values you cannot mix and match that it the reason can be anything okay and we won't know unless we read
[239:45] the whole code base so for now let's just focus on the methods and why are they used and get the feel of it why are
[239:52] we declaring methods on this user struct in the same way there is a method called e collaborator which basically checks
[239:59] whether this user this user's role is a collaborator role or it's an administrator role in the same way
[240:07] administrator is another method and it checks whether this users role is a administrator role Now by looking at
[240:16] these examples you can take a fair guess that why methods are important so if we did not have methods if we did not have
[240:25] the concept of method what we would do we would declare different different utility functions so we can say we
[240:31] declared a function called user has provider or is user collaborator okay or
[240:41] is user administrator and you can see the pattern here that every time you create a new utility function you have
[240:48] to explicitly name the function in a way that it is clear that this function is supposed to be used with a instance of
[240:55] the user struct okay otherwise it is very confusing if you just create a utility function with the name has
[241:02] provider and if someone knew in the code base someone knew comes in then there is
[241:10] no way for them to understand that what is supposed to be the the scope of this function where is this function supposed
[241:17] to be used and having methods provides this semantic advantage that we have a
[241:23] type user and a user can have a lot of behaviors a user can check whether it has an existing provider a user can
[241:32] check whether it is a collaborator a user can check whether it's is an administrator and now we don't explicitly have to name the methods is
[241:40] user administrator or is user collaborator or is user has Pro provider Etc because it is already in the scope
[241:48] of user and whenever we call it we will call with user or UD do has provider or U do is administrator we have this
[241:56] predefined scope and it makes things very easy to read it makes things very easy to process and the flow of the
[242:04] program is much more simpler so using methods provides a lot of advantages like this and as you build more programs
[242:11] with go you'll see a lot of advantages along the way now we have a very interesting concept called interfaces
