---
title: "interface"
lang: en
chapter: go
slug: interfaces
video: tgGNwG_UxFo
start: 14534
end: 17200
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=14534s"
---

[242:19] and interfaces are something that is very deep into GH philosophy and you'll find interfaces everywhere in the
[242:27] standard library in all the packages and it's a very important concept to understand and for now as long as you
[242:36] understand uh the basics of it even if you don't understand completely it's fine and we'll use interfaces in in our
[242:44] projects and when we are reading code uh we'll look at a lot lot of interfaces and we'll see how they work so for now
[242:52] let's just understand the basics and move on let's not spend a lot of time here because interfaces can be a little
[242:59] tricky to understand in the first look and you get the feel of it as you work with it more and more okay so let's
[243:07] understand what's happening here for now we have a type here and it is not in any other type it is not a struct or integer
[243:15] or string anything it is of type interface now what goes inside the interface type inside the interface type
[243:24] we have methods we have method signatures that's all there is to it to interfaces we have interfaces and inside
[243:31] that we have method signatures now how do they work how are they useful to understand that let's dive into the
[243:38] example here we are declaring a variable of type interface of type this abser interface we have a
[243:47] variable of type abser interface then we are declaring another variable of type
[243:54] my float this type is here and since the order does not matter where you declare the type and where you use it we can
[244:02] declare the type later after the main function so we have a type here of my float which is of type Lo 64 internally
[244:09] this is a user defined type okay now we are using that type here and we are initializing it with this predefined
[244:18] function and if we hover over it we can find the value of the function it is some floating point value now we are
[244:26] initializing a struct of type vertex and if you take a look at below we have a struct called vertex and this vertex
[244:35] struct has a method assigned to it his name is ABS and it takes a receiver of
[244:41] pointer to vertex not the value pointer and it does some calculations in the same way for the my float type which is
[244:50] a float 64 type we have a method which calculates the absolute value and returns it we have two methods and for
[244:57] this we are using value receiver we have a my float type we have a Vertex type this is struck it is a float 64 now going back to this what we are doing we
[245:06] are initializing a Vertex type now what we doing uh we have a variable a which is of type this interface now we don't
[245:15] know what interface does yet we just know this is of type this interface now
[245:21] to this variable we are trying to assign F which is of type my float and it works
[245:30] we don't get an error uh ignore this yellow line there is some linting error but we don't get any error here we can
[245:39] assign the type my float to the variable a with which is of type abser now if you
[245:47] remember initially I told you that since go is a statically type language we cannot assign one variable of one type
[245:56] to another variable of another type we have to explicitly convert the type but here we are not converting my float into
[246:05] abser which is of a different type even though it's an interface type and we don't know what it does but it is of a different type in go and it should throw
[246:14] an error but it is not throwing an error we can assign F to a that is the first thing to notice here second we are
[246:23] taking V which is an instance of type vertex which is a struct and we are assigning the pointer of that variable
[246:32] to a and that also works we can assign it to this but now here we see the
[246:39] behavior when we try to assign V instead of the pointer to V when we try to assign V itself to a we get an error and
[246:48] if we hover over it it says cannot use V variable of type vertex as abser value
[246:54] in assignment vertex does not Implement abser method ABS as pointer receiver now
[247:03] this is the important part here vertex does not Implement abser because method ABS has pointer receiver now we can
[247:13] assign poed to V to a but we cannot assign V which is of type the stru to a why
[247:20] because pointer to vertex has a method called ABS but it is not it is a pointer receiver it is not a value receiver
[247:29] that's why we can assign a pointer to vertex to a but we cannot assign a value
[247:35] to a because only the pointer implements this method this method is assigned with the pointer receiver not the value
[247:43] receiver that's the reason we cannot assign the value to a which is of type
[247:50] interface now on a high level what do we understand from this what do we understand from this we understand that
[247:57] an interface type basically provides some kind of behavior behavior that a
[248:05] type should have to implement that interface this is what interface means an inter
[248:14] basically gives you a signature that this is the signature that a type should have to implement that interface to say
[248:22] that that type satisfies this interface unlike other programming languages where we also have abstract classes and we
[248:31] also have interfaces where in order to use them we have to explicitly write things like implements or we have to
[248:40] explicitly use some kind of syntax to say that this type implements this interface but in go the speciality of go
[248:49] is that as long as there is a type there is a type my float and it has a method
[248:57] whose signature whose signature and whose receiver signature and whose receiver matches that of the interface
[249:07] then we can say that this type implements abser since interface
[249:13] has a method which since interface has a method whose name is ABS and it is return type is float 64 in the same way
[249:22] my float has a method it's a Concrete method and it matches it returns a float 64 and it matches this signature that's
[249:31] why we can assign an instance of my float to a variable which is of type this interface okay now my float
[249:40] satisfies abser that's the word remember my flat satisfies an interface as long as it has all the methods that this
[249:49] interface defines it does not have to do any kind of explicit mapping to the interface it is implicitly satisfied so
[249:57] that's a very important concept to understand a interface in go is implicitly Satisfied by other types as
[250:03] long as they have those methods assigned with them now we could not assign the
[250:09] variable V to a because in here the method is assigned with the pointer
[250:16] receiver and since now V was a value here we could not assign V to this that's the basics of interface we use
[250:24] interfaces to provide some kind of abstract signature beforehand or out hand it does not matter it is an
[250:32] abstract signature that a type can satisfy as long as it has all the methods assigned to them that the
[250:40] interface provides that the interface ask you to implement now here in this example we have a struct of type T and
[250:50] it has a value which is called s and that is of type string and we also have an interface type which is basically a
[250:58] set of rules we have a set of rules that any type which has a method called M
[251:05] assigned to it will satisfy this interface that's what it says any type which has a method called M as assigned
[251:13] to it will satisfy I it can be assigned to any variable whose type is I now T
[251:20] struct has a method called M and it is doing some basic printing it has a value receiver and now here we are declaring a
[251:28] variable of type I not of type T we are declaring a variable of type I and to
[251:35] that variable we can assign a struct of type T we can assign it a struct of type t to a variable whose type is the
[251:45] interface I because T implicitly satisfies the interface I because it has a method called M and it satisfies this
[251:54] signature and now after this we can call the method M using this variable I which is of this interface type I okay that's
[252:03] how interfaces behave now there is some Theory to understand here that what exactly is an interface type what does
[252:11] it exactly consist so you can think of interfaces as some
[252:19] kind of containers as some kind of containers a containers and that's what
[252:25] they are interfaces are basically containers which have two properties one
[252:32] is dynamic type and the second one is dynamic value okay and interface itself
[252:40] an interface itself let's say when you declare a variable where I of type interface I when you do this we already
[252:49] know that whenever we declare a variable in this way go assigns the zero value of that type and what is the zero value of
[252:57] an interface type it is nil zero value of an interface type is nil and when you do this you can actually call the method
[253:07] I do M here because an interface has a signature and it has a bunch of methods
[253:15] that you can call on that interface but in order to call those methods an interface has to have these two
[253:23] properties inside it only after a concrete implementation of that interface is assigned to the variable of
[253:31] that interface after that only we can call these methods and after that only it will be valid because an interface
[253:38] when you declare an interface in this syntax it is an empty container it is of type nil does not have a dynamic type it
[253:46] does not have a dynamic value but in this case when we assigned the type T we
[253:53] assigned T which is a struct when we assigned an instance of the struct to I
[254:00] when we did this T hello only after we did this then we were able to execute
[254:08] this method i.m and what it did was after you assign this instance of the struct to the
[254:16] interface now this container is not empty anymore it is not nil anymore now this container has two things one is a
[254:24] dynamic type that Dynamic type is this struct this struct type is this interfaces Dynamic type this is of type
[254:33] T and it's Dynamic value is that instance of the struct which has this field called hello and now the interface
[254:40] is not empty anymore now you can call methods on this interface and it will work as expected but what happens when
[254:48] you declare an interface and you call it right away without assigning a concrete implementation of that interface what
[254:56] happens when you call it without assigning a concrete implementation now let's test that and confirm our Theory here I have declared a variable of type
[255:05] I I is an interface which has a method now the program will allow us to call this method m on this interface because
[255:14] it it has a signature and it has the method M but when we call it when we run this program we get this error we get
[255:24] this error which says this which says nil pointer D reference we are basically trying to access a memory location which
[255:33] does not exist it happened because interface at this point interface is empty it does not have a concrete
[255:41] implementation only only after only after we do this only after we assign a concrete implementation concrete
[255:49] implementation which satisfies that interface which satisfies that interface because of the same method signature
[255:57] only after we assign it to this variable then if you call it then if you call the same program then we can see Hello what
[256:05] it does the interfaces behind the scene it tries to access this type of type T then it access this this field and it
[256:13] passes this receiver and it calls this function and we see it in the console okay so basically interfaces are just
[256:20] containers they provide you with some behavior that you have to satisfy but they themselves don't have any data they
[256:28] have to be assigned some data they have to be assigned a concrete implementation before they are usable if you call it before that it will be an error your
[256:36] program will panic and it will break that is something you have to remember now I said before that interfaces are
[256:42] everywhere in go and because of the nature of an interface in go because of the nature of satisfying Behavior we
[256:51] have a very useful construct which is called an empty interface this type this is a type which is called an empty
[256:58] interface literally now what is the property of this type what is the behavior of this type when you have a variable or when you have a parameter of
[257:07] this type you can assign anything to this variable the go static types system will not stop you anymore because it is
[257:15] an empty interface and as we already know that an interface is satisfied as long as you have all the methods that
[257:24] the interface asks you to implement and since an empty interface has no methods
[257:32] it has zero methods then any value in the Ghost type system any type satisfies this interface that's the reason we can
[257:39] assign any value to a variable of type Ty empty interface and that's what we are doing here we are declaring a
[257:47] variable uh with type empty interface and we are assigning different different values we are assigning a string here we are assigning a value here and it all
[257:56] goes through it does not stop us in fact if you take a look at the signature of print f it says dot dot dot any which
[258:04] means you can pass any number of arguments it is a variadic function which means it can take any number of
[258:13] arguments of type any now any is basically an alias for type interface so
[258:19] if you take a look at go code this is how any is defined so you have type any and it has interface so any is just an
[258:29] alas for interface to make things a little easier to write okay and all the
[258:36] print statements use the empty interface or the alas any to take any number of arguments of any type it does not matter
[258:45] what the type is they take anything that's why they are using empty interface or theas any now when you use
[258:52] this empty interface construct when you want to assign any value to a variable in some cases it might be useful but
[259:00] when you actually want to use it since it's nty interface you don't know what exactly is the value inside it what
[259:07] exactly is the type inside it and since go is a statically type system it will not let you use the variable until it
[259:15] knows what type it is and to confirm the type of a variable which is of type
[259:22] interface it can be any interface we have this we have this feature called type assertion which is basically a way
[259:31] to cast a value uh to cast a value of one type into some kind of interface it
[259:38] is basically checking whether this type is of this type whether this interface of is of this type okay so let's just
[259:47] look at this example to understand this better what's Happening Here we are declaring a variable which is of type empty interface which means we can assign any value to it it can be string
[259:56] bullion number anything and here we are assigning a string here to this variable at this point what we are checking this
[260:04] syntax I Dot and a type name this syntax is basically saying whether I this variable I is of type string whether
[260:14] this variable I is of type string if it is of type string it until here it says
[260:22] interface but after the type assertion we have the type string here and if you print it you will get the result and in
[260:31] order to check in order to provide some kind of uh assurance that this type assertion was successful or it was
[260:39] failure or this uh variable does not satisfy this type in order to provide that mechanism this type assertion provides
[260:48] two values the first is the new variable which has the type this the type that we are trying to assert to and a second
[260:56] variable which is a Boolean which says whether the type assertion was successful or not okay and using this
[261:03] you can check the value and the successor failure what happens if you use a type assertion what we are doing
[261:11] here we have a varable which has a type empty interface which means any value can be assigned to it and we have assigned a value string to
[261:19] it and we are trying to convert a string type to a float type and we are asserting this type we are saying if
[261:28] this variable is of type float 64 we are also doing it here but here we are doing it without this Boolean now if you do it
[261:35] like this the program does not break the program does not panic it does not error out we have an okay which is false because a string value cannot be
[261:44] converted into a float value in any way but in this case we are not taking the bullan so the behavior in this case is
[261:53] the program panics if you're not taking a bullion in the second value the second value of return type then this program
[262:02] will error out and if you try to run this it is not a compile time error it is a runtime error then we see the results here up to this point but when
[262:11] we execute the last statement we get a panic because we tried a types assertion without taking the variable okay without taking the result of the variable
[262:19] whether the result was success or it was a failure now to assert to this type again and again is a little cumbersome
[262:27] that's why go provides a very nice construct for us to systematically check a list of types that we want to satisfy
[262:35] to and if it matches one type then we can perform whatever uh operations that we want to perform on that type so for
[262:43] that we have this example here what we are doing we have a switch statement and in this switch statement we already know
[262:51] that in the initial part of a switch statement we can call an expression so it is calling this expression and it is
[262:59] doing a type assertion so this is basically a type switch this is something you'll find a lot whenever
[263:06] empty interface is used and this is a type switch what it is doing it is tying
[263:13] a assertion here at this statement and this type the actual type of this
[263:21] variable uh this I will be assigned to V and then we are checking different different cases we are saying find out
[263:29] the type the dynamic type of this variable I and check whether it is an integer or not if it is an integer then
[263:38] come to this and break out of this s statement if this is a string then come to to this and break out of this switch statement if it does not match any of
[263:46] these cases then come to this and execute this default statement and break out of the switch statement and then what we are doing we are trying this
[263:53] example where we pass a integer first then a string then a bullion so if you run this we get different different results for the first one we are doing
[264:02] some integer calculations since the type here satisfies integer we can do mathematical calculations here until
[264:09] this point we cannot do anything with I we cannot do anything in I let's try to do something here to this point we don't
[264:16] know the exact type of I so if you do this I = to I + 2 if you do this and you
[264:25] if you hover over it it will say invalid operation I + 2 mismatch type interface and integer basically saying you're trying an integer operation on a type
[264:34] which is of type empty interface you cannot do that okay and in the same way if we try to call length on I if you hover over it it will say invalid
[264:43] argument variable of type interface or buil-in type length you cannot call length on this type interface basically
[264:50] you cannot do anything with this type unless you cast it explicitly to some type some basic data type or to some
[264:58] complex data type anything you have to explicitly cast it to some type since go is a statically typed language you can
[265:06] use this construct you can use this empty interface to pass a value of any type but when you want to use use this
[265:13] when you want to use that value you have to explicitly assert it to some type it can be integer string bullion or anything and a type switch is a very
[265:22] nice way to conditionally check different different types and to perform different different operations depending on the type of this value and as you can
[265:31] see that in the first function call it was an integer that's why it landed here in the second one it is a string that's
[265:39] why it landed here and in the third one it is a bullion that's why it landed in the default case because we were not handing bullion okay and now since we
[265:47] know about interfaces and we know about type switches and different typ different types of dynamic types there
[265:54] is a concept uh that is used heavily across the standard library of this interface type which is called Stringer
[266:02] now there are two things to notice here first in the standard library or in different different places where people are using interfaces you will see this
[266:10] pattern that all the interfaces are ending with this suffix er it's a
[266:18] Stringer or a printer or a downloader something a ER suffix because of the
[266:26] behavior because interfaces Define a set of behaviors this ER thing this ER suffix conveys that emotion more
[266:35] explicitly there is one thing to notice here second is a Stringer interface is defined in the standard Library so so
[266:43] this is what it looks like it let's clear this it has we have a type in the standard Library which looks like this
[266:50] type Stringer and it's an interface it starts here and inside that there is one method which is called a string method
[266:58] string method okay and this is an interface which is defined in the standard library and it is used heavily
[267:05] everywhere basically a type it can be any type it can be a struct or it can be a user defined type of type IND float
[267:13] string anything a map anything now that type is called to be a Stringer it's
[267:20] called to be implementing Stringer as long as that type has a method called dot as long as it has a method called
[267:28] string now it is important because it is important because in the previous example we saw that using a type switch
[267:36] we can check that whether a variable satisfies an interface or not okay we can satisfy we can check that so in
[267:44] functions like this in functions like s print F and print F and print Ln if you take a look at this they take variadic
[267:53] arguments of type any which is an alas for type interface empty interface now
[268:00] they demand that whatever you pass they can be any value they can be any value that's the reason they have said any
[268:07] which is an empty interface there can be any value but they have to set satisfy the interface Stringer which means they
[268:15] have to have a method which is called string so in this example we have a
[268:21] struct we have a struct and it has a method what this method is doing it is taking the instance of the struct and it
[268:29] is printing the name and the age using percentage V basically it has a string method which represents this struct in a
[268:37] string format that is the reason we can take this instance of the struct and we can pass it to print L because now this
[268:46] struct satisfies the interface Stringer which this print Ln printf s printf
[268:52] functions require they require you they require your type to implement the Stringer interface which means your type
[269:00] has to have a method called string now what happens if you comment this out we comment this out what if you run this
[269:06] now they if you run this they use its internal representation since this type does not uh Implement Stringer interface
[269:15] anymore they have some default representation of how a struct should look like and that's how they're
[269:22] printing it okay they don't for follow this format anymore but if you uncomment this and if you run this again now if
[269:31] you see this format matches this method because when you pass any type to print
[269:40] Len what they do they check whether this type implements Stringer interface which means whether this type has a method
[269:48] called string if it does then they call that types string method if it does not if it does not have a string method
[269:56] that's when we commented it out it will use the default representation of the any struct that go has internally okay
[270:06] so that is another thing to keep in mind now we have another interface a very famous interface which is called error
[270:15] and you will see this everywhere in go this statement if error is not nil do something if error is not nil do
[270:22] something since go follows this principle of explicit error handling it follows the principle of explicit error
[270:29] returning errors as values and all these principles related to errors go has an interface called error it has an
[270:38] interface called error and it is an interface and since we know the zero
[270:45] value of an interface is nil that's the reason we can check that whether it is an empty interface or if there is an
[270:53] error in that or if there is a concrete representation of some type which satisfies error and it is present in
[271:02] that okay and let's look at this example to make this more clear now here we have
[271:09] a type struct which has two Fields when and what when is of time. time it there
[271:16] is a package called time and it is of type time of go of time there is another field called what it is of type string
[271:24] now this struct has a method associated with it called error it's called error and it takes a pointer receiver and it
[271:33] prints the when and the what with using fmd do Sr by the way srff basically it
[271:40] does not print the formatted string into the console instead it formats the string and it returns it if you want to
[271:48] return it it basically constructs a new string it does not print it or anything that's why we are using S print F that's what this error method is doing then we
[271:56] have this function run and it basically returning an instance of this struct with these two values time do now which
[272:04] basically takes the current time and string call it did not work and in the main function we are executing this function
[272:12] and if it returns an error in the signature we are saying it this function returns an error we are executing this
[272:20] function and we are seeing in the signature that it might return an error that's why and it returns this error
[272:28] type and there are some things to notice here first we are declaring a custom type which is called my error but when
[272:37] we are returning from this error it is not of it is not of it is not a my error type we are returning a generic
[272:46] interface called error now error is another interface like Stringer which is defined in the standard library of go
[272:54] which is provided by go and it looks something like this looks like this type error and it starts and inside that it
[273:03] has a method called error as long as any type in go it does not matter it's a struct integer float string math does
[273:12] not matter what type it is as long as that type has a method called error like we have here it is of type this
[273:21] interface it satisfies this interface error so we can use that type in place of this type that's what basically
[273:29] interfaces do as long as you satisfy the signature of an interface you satisfy the requirements of an
[273:37] interface you can use your type in place of that type in place of that interface type so having that in our mind this
[273:45] function this run function it says in the signature that it is returning a type of error is an interface but it is
[273:55] returning a concrete type it is returning a type struct but that struct has a method called error and it is
[274:04] doing some kind of formatting string formatting and now the reason we are returning an interface instead of saying
[274:12] the in the signature instead of saying the return type is of type my error the reason we are returning an interface is because because of this when the caller
[274:21] the function that is calling this one the main function it calls run when it calls it it checks whether the value of
[274:30] error is nil or not and since we know that an empty interface an empty interface has the value nil since we
[274:39] have this knowledge since this is a fact what now we can do is every time we run a function if that function returns an
[274:47] error then we can check if the error is nil or not since it is an interface if
[274:54] it is not returning an error if it is returning nil then this case will be
[275:01] false and we will proceed in the success flow and if it is returning some value it does not matter what value it has to
[275:09] satisfy the error interface and it returns some value some concrete implementation then the error is not nil
[275:17] in that case we will succeed with the error flow those are two reasons we use error interfaces everywhere in our
[275:25] program that's all about interfaces that we need to know as a Basics to start out writing more programs now there are a
[275:34] lot of different behaviors to interfaces and there are a lot of Concepts associated with interfaces that we will explore as as we learn more as we read
[275:43] more code as we write more code but as of now that's pretty much all you need to know now let's take a look at some
[275:51] examples of how people use interfaces in real world apps now going back to our example you can see there are interfaces
[275:59] everywhere are using interfaces to Define behaviors to Define methods get email get name get user get kind interfaces are used to define behaviors
[276:08] everywhere in the code base there are a lot of different use cases associated with it one particular use case that
[276:15] interfaces have in a real world app in a backend app is when you are writing test cases as we know that in backend systems
[276:23] we have uh different different layers of system we have let's say in the base layer we have
[276:31] repositories we have repositories repositories above that we have services and above that we have
[276:38] controllers repository layer basically deals with all the database operations all the database queries and inserts
[276:45] removing all these core database operations and the service layer uses
[276:51] this repository layer to mix and match different different business logic with different different repository methods
[276:59] so it it can execute some repository method like create an entry in database then in this service layer it can send
[277:07] an email it can send a notification and it can uh schedule a task all these things are responsibility of service
[277:14] layer it it it basically orchestrates different different repository methods with business layer and then there is
[277:22] the controller layer which deals with HTTP related stuff like uh it it it receives the body it receives the query
[277:30] parameters and all it passes it it validates it and it passes on all those input arguments to the service layer and whatever things that are returned from
[277:39] the service layer is passed onto the controller layer and it sends those responses appropriately with appropriate HTTP status codes and appropriate data format
[277:48] and etc etc th the overall flow looks like in a typical backend layer now some backend system might not have a service
[277:55] layer the controller might use the repository layer but it's just all about terminologies typically we have three
[278:02] layers now we have this repository this is an open source repository called incubator answer and you can take a look
[278:09] at it uh this this has very good patterns that you can learn from and scalable patterns scalable backend patterns that I personally use to learn
[278:18] a lot of stuff so anyway we can see here that there is an interface here we have an O service basically a service which
[278:27] don't need to understand any of the code just focus on what I'm explaining here okay we o service which basically deals
[278:34] with different different operations related to authentication okay we have an all service it's a service layer above that there is a controller layer
[278:43] below that there is a repository layer now this Au service in argument uh in parameter to initialize this off service
[278:51] go has a very good dependency injection uh convention we will explore more about dependency injections and all uh in
[278:59] later videos when we are building projects when we are reading different project quotes now what dependency
[279:06] injection basically means instead of directly importing the AO you take the Au repo implementation as a parameter
[279:14] and then you return this instance of au service which has all these methods so this is a struct a struct has different
[279:23] different methods associated with it if you scroll down this is all these methods in this user service struct okay
[279:30] we have explored methods just a while back so you should have some idea that what's happening here and what's
[279:37] happening it is taking an implementation of au repo the repository layer for authentication
[279:44] and it is returning a service Au service with au repo inside it that's what happening here this is a Constructor you
[279:53] can say the initializer of this all service struct now here Au repo is not a concrete implementation it is not coming
[280:01] from a struct this Au repo is actually an interface that is declared in the service layer itself there is one
[280:08] convention when you are dealing with interfaces when you're declaring and using interfaces which are always interfaces should always be on the
[280:16] consumer side now of course there are exceptions to it uh very valid exceptions not uh very rare also but
[280:24] it's a it's a general Thum Ru a very generic Thum ril that works most of the times that an interface should always be
[280:33] on the consumer side what do we mean by consumer whoever is using that interface they should declare the interface and
[280:40] the producer should satisfy that interface instead of the other way around the producer should not uh Define an interface and Export it
[280:49] the consumer should Define the interface and the producer should satisfy the interface now OD service takes an interface instead of a concrete
[280:57] implementation instead of a con concrete struct because because the reason is in a typical backend system you have all
[281:06] the services repository methods and all a lot of functionality now every every time you change something you have to test all the previous functionality that
[281:14] all the previous functionality is intact or not whether did uh whether you broke s or not and in order to do that we have
[281:23] tests and we write tests to verify if all the previous functionality all the present functionality is intact or not
[281:31] now during testing what happens you have a local database you have a local
[281:39] database and you have a production database you have a database for tests now if o service took a concrete
[281:47] implementation instead of an interface it is very difficult to to replicate all these to test all these methods during
[281:55] tests so there are different different types of tests there are unit tests we have not gotten tests yet but on a high
[282:02] level there are unit tests there are integration tests and there are end to end tests end to end tests during unit
[282:12] testing when you are unit testing services when you are unit testing your business layer you don't actually want to make database calls you let's say you
[282:21] want to make your test faster you don't want to spin up a Docker container and you don't want to do all those database queries and all those inserts operations
[282:30] you don't want to test with a real database what you can do since we are taking an interface instead of a concrete implementation instead of a
[282:38] concrete struct what can happen in this case when we are unit testing our services the caller the test which is
[282:47] testing this o service it can pass a mock it can pass a mock struct a mock
[282:55] struct let's say it is called test o repo and this struct has all these
[283:03] methods all these same methods and that is the reason it can pass that struct to this OD service because this s Service
[283:11] takes an interface and as long as the struct that is getting passed as a argument it satisfies that interface we
[283:20] can pass it the go compiler will not throw an error and so during testing what happens we create a mock repo
[283:28] instead of the actual auth repo which calls all these database methods which makes all these queries and inserts and operations deletes and all we create a
[283:38] mock repo what it does it instead of doing database calls it just returns strings it returns hardcoded strings or
[283:45] it does some very simple calculation and it returns inmemory structs or in memory slices instead of doing actual database
[283:53] operations now what is the advantage do we have during our actual production
[283:59] deployment what we can do in our main code flow not our test code flow in our main code flow we can pass the actual
[284:09] repo which has all the database related methods which has the concrete implementation of database related methods now during our cicd pipelines
[284:17] when we are calling our tests there what we can do in another code flow we can pass the mock now both this actual
[284:26] database repo and this mock reper both of them implement this interface both of them implement this interface that's why
[284:34] we can pass both of them to all service now all service does not care whether it is a concrete struct or not not it just
[284:42] cares about that it satisfies this interface as long as it has this methods and it has this parameters and it has this uh return values it will call the
[284:51] autho like this and depending on what is the actual implementation whether we are in the main code flow or whether you are
[284:58] in the test code flow depending on that whether we'll get a hardcoded value during test and we'll get actual
[285:05] database value during our main Cod flow during our actual production environment now that is a huge advantage uh if you are someone you have who has
[285:14] written tests before this uh reduces a lot of boiler plate to it makes the program flow much cleaner since we don't
[285:23] have to use any external uh testing external testing libraries or packages to create mocks and all go natively
[285:31] supports all those mocking and all because of the interface design pattern okay now that is just one of the use
[285:39] case out of hundreds of use cases that interfaces do we already saw different different cases like we have Stringer because of stringer we can pass anything
[285:48] to printf and as long as that type it can be struck integer or string or bullan anything as long as that type has
[285:56] the method string we can pass it to printf or s printf or any of the print function same way as long as any type
[286:04] that has the method error it satisfy the error interface and we can treat it as an error in the same way there are a lot of
[286:12] interfaces in the standard Library we have io. reader we have os. file a lot of interfaces because of this interfaces
[286:22] implicit satisfying nature there is a lot of composition that we can achieve using the interface pattern and we'll
[286:29] explore that more when we are uh going through different different resources when we are reading more open source quotes and when we are building our own
[286:37] projects that's all about interfaces for now there is a very New Concept in go
