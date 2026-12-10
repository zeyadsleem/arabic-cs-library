---
title: "Selectors and expressions"
lang: en
chapter: go
slug: spec-expressions
video: DlRXQNOK4m8
start: 3718
end: 6490
source: "https://www.youtube.com/watch?v=DlRXQNOK4m8&t=3718s"
---

[62:00] name type as long as it's inside the same package can be Associated methods we can assign methods to different
[62:07] different types as we already have seen and this is what method declarations look like we have a type and this is
[62:14] called the receiver we are defining the receiver here and then as usual we have the function signature here this is the
[62:21] length and the return return Valu is lo 64 and the the scale and instead of of having a return value it just mutates
[62:29] the value of this struct inside this function okay and since it mutates the value that's why we have pointer
[62:36] receivers then we have the literal syntax literal syntax is basically when we initialize different different types so this is what a valid array slice and
[62:46] map literals look like we write the name of the type if it is a name type already existing type we can write the name here otherwise we can just write the name of
[62:54] an inil go type for is as in this example we are writing a slice of integers then we can pass the values
[63:04] directly here and that's why this is called literal we're literally initializing a data type and in this
[63:10] case it's a slice and in this case it's an array this is what an array L looks like similarly we have another array
[63:18] then we have a map letter you can just write the type of the map which is of type key string and value float and we
[63:25] can pass the key value pairs inside that and similarly we have function literals since functions are first class citizens
[63:32] in go we can pass a function literal into a variable like this then we have a
[63:39] concept called a selector selector basically means how can we access the properties of Wonder type for example structs and this is how you do it we
[63:47] have the dot syntax you can write the variable which has the instance of the struct and using the dots tax you can
[63:56] access the fields and the methods for that struct so that's what it's saying here we have a struct called t0 and on
[64:06] t0 we have a method m0 similarly we have a T1 struct and on T1 we have M1 similarly we have a T2 struct and we
[64:15] have a method M2 okay then we initialize a variable T of type T2 and the t2 is a
[64:23] struct and it has a method M2 and in T2 struct we have different different fields we have Z that's what it's doing
[64:32] here trying to access Z using the dot syntax T do Z that's why it's called a selector you can select different different fields of a struct using this
[64:40] dot syntax similarly we are embedding T1 we can embed different structs inside other structs and when we do that all
[64:48] the fields and the methods will be promoted to the pen struct or the struct that we are embeding in and since we
[64:55] embedded the struct T1 inside this that's the reason we can access Y which
[65:02] is a field inside T1 so we can do t. T1 doy and that's how we can access we can
[65:09] select those fields similarly we have different different methods of selecting different different fields and methods from structs and here it defines what is
[65:17] a method expression method expression is basically you have a type let's say in this case we have a type called T and it
[65:25] is the struct so for a method expression to be valid you have to write the keyword Funk followed by a receiver and
[65:32] the receiver parameter you can give any name and the receiver type has to be the type that you want to declare this
[65:40] method on in this case the type is T that's why I write T now we have done the receiver part then as usual we have the function body the name of the
[65:49] function the parameters of the function and a return type of the function this is a valid method expression and
[65:56] the receiver is of type value similarly we can take the pointer receiver and using this we can modify the underlying
[66:04] value of the type inside this method that's why we are taking the pointer receiver and this is what the pointer receiver looks like then we have index
[66:11] Expressions we can use the this index let's say we have an array we have an array a we use a short declaration form
[66:21] the array has Type size two and it is of type integer and we pl a little let's say three and four we have this array of
[66:31] type A then in this case we can assign a new variable T and we can do the ARR
[66:38] name and the index one we use this sytax the square bracket
[66:44] syntax to access the indices of an array that's what it's saying here index Expressions what do they look like and
[66:51] these are different different rules that apply to index expr questions for example for a of type aray type A a
[66:59] constant index must be in range you cannot you cannot access an index which is outside of the range for example if
[67:07] you have an array of size two and it is of type integer let's say the literal values are three and four in this case
[67:15] if you do say we have this if you do let's say a of three and clearly the
[67:22] indices that we can uh access are 0 and 1 but if we try to X the index 3 then X
[67:31] is out of range at run time and we'll get a panic error that you are trying to access an index which is out of range that's it's saying these are different
[67:39] different rules of accessing indexes out of an array if a similarly for a pointer to an array type A of X is a short hand
[67:48] for a of X so the go programming language behind the scenes automatically does this for you so you don't have have
[67:55] to explicitly write like this you can write this and you can get the result for this syntax and similarly we have different different rules and behaviors
[68:04] for different different data types and when it comes to indices okay then moving on we have slice Expressions we have already seen slices how we can take
[68:13] out a slice from an array using indexes so here here we have an array of size
[68:21] five and the values are 1 2 3 4 5 and we are slicing from it we are taking out values from it what we doing we are
[68:28] taking out S and S is taking from the first index the first one index which is
[68:37] two starting from two to four so 0 1 2 3
[68:43] 4 we will exclude the last index that's why we have 2 3 and four this is the
[68:50] value of s but since it's in slice if we modify anything in this in this slice then we will also modify the value of
[68:59] the underlying array because slices themselves don't contain any value they always have an underlying array
[69:06] especially when we are slicing from an already existing array next up we have type assertions which basically means if
[69:13] we have a value a variable of interface types in this example we have an empty interface and the value is 7even but as
[69:24] of now if you to check the type of X it is still interface it is not integer even though it has a value 7 now we can
[69:32] assert we can assert the interface value into a concrete type using this syntax so let's say we have interface we write
[69:41] Dot and inside braces we write the concrete type so using this syntax we can assert the underlying value of this
[69:51] interface to check if that satisfies this concrete and that's what we are doing here we have an underlying value
[69:58] of s and we have an interface now we are checking if 7 is an integer if it can be
[70:04] cast into an integer then I in this variable I will have type integer and
[70:12] the value will be seven we have an concrete variable which has a type of integer and the value is seven that's
[70:19] the use for type assertion we we can take an interface and we can assert the underlying value value of an interface into a concrete type similarly we have
[70:28] an interface here of name I and it has a method called M next up we have calls so
[70:36] how do we call functions it is pretty obvious you have the function name and you write braces and you pass all the arguments that the function needs and
[70:44] that's how you call the function nothing new here and then we have a concept called dot do dot is the variadic
[70:51] parameter of a function so if you have a function which does not have a predefined number of parameters you want to take any number
[70:59] of parameters that you that the caller can pass for example in go we have print
[71:07] functions the print functions as fmt do print and we also have print Ln we also
[71:15] have F print F and different different print functions those are called variadic functions because their signature is something like this dot dot
[71:23] dot interface any they can take any type of value and any number of value that you can pass and
[71:32] they use this concept which is called variadic parameters you can pass any number of values inside them and you
[71:39] write it like this three dots now if we have a function like this within this function greeting in the first call we
[71:45] are not passing any parameter in the second question we are just passing the first one which is the mandatory
[71:53] parameter so in this first call the value of who will be of type nil because we are not passing anything and this is
[72:00] optional in the second call we are passing prefix as hello and then we are passing three values that's why in the second call the value of who this
[72:09] variable will be a slice of all the arguments that we have passed because we passed Joe an and elen this will have a
[72:18] slice of all three values in the second column okay that's the use of perodic functions you can take any number of
[72:27] arguments and all the arguments will be provided to you in this variable as a form of slice of that data type whatever
[72:36] data type that you are taking okay that's the use of variadic parameters and nothing new here we have here we are defining what are the different
[72:43] different types of operators go offers and what are the Precedence of those operators that you can read more about that is nothing to discuss here just
[72:50] things to observe and to keep in mind when you are facing bugs and and you're trying to solve issues you can come here
[72:58] and check if it is related to operator prence or not moving on to different different types of operators we have
[73:06] arithmetic operators which are simple mathematical calculations like sum and substraction multiplication dividing
[73:14] modular operator bitwise operators and left shift right shift all these different different arithmetic operators that you can use in mathematical
[73:21] operations then we have integer operators for two integ of value X and Y the integer quotient of x ided by Y and
[73:30] the remainder X modu Y satisfy the following relationship different different operations that we have with
[73:38] integer divisions and modu operators that is defined here and moving on different different edge cases that you might have when you are dealing with
[73:46] ranges of integers let's say you have int 8 then what are the different different conditions where your integer values can overflow right then we have
[73:54] FL roting Point operators here then we have string concatenation strings can be concatenated using the plus operator so
[74:03] if you have two strings then you can concatenate them using the plus operator then we have comparison operators
[74:10] comparison operators are used to check the equality and non-equality of different different data types equals
[74:18] you have non equal we have less than less than equal greater and greater than equal and these are the different different conditions for different different data typ
[74:25] under which circumstances they are considered identical or not identical or greater than or equals than and all these conditions bullan types are
[74:33] comparable two bullion values are equal if they are either both true or both false this is a condition when bullion types are equal or not integer types are
[74:42] comparable and ordered two integer values are compared in the usual way so f 2 = to two this this true 2 = to 3
[74:50] this false the obvious comparison operations floating Point time typ are comparable in order two floating Point values are comparable is defined by the
[74:58] I e754 standard same for complex string types are comparable string types are comparable and ordered two string values
[75:06] are compared lexically bywise okay and same for pointers channels interfaces structs arrays etc etc when they are
[75:14] considered identical or then they they can be comparable or not moving on moving on we have logical operators that
[75:22] we use under different different conditions check if you use double m% that means and if you use double pipe
[75:29] that means or if you use just an exclamation mark that means not that is the negation operator then we have address operators that we use with
[75:36] pointers when we write m per of a variable then we get the address of that variable when we write star then that is
[75:44] called D referencing we have a pointer p and if we write star P then we are getting the value that the pointer points to that's why they are called
[75:52] address operators then there is receive operators that we used with channels and the operator is just a smaller than
[76:00] symbol followed by a dash is called a receiver operator and we receive values
[76:07] from the channel like this we have a channel and when we put the receiver operator on the left side of it then is
[76:15] is a receive operation that's how we receive values from channels then we have conversions since you already know go is a statically type language we have
[76:24] to explicitly conver convert one type to another type before we can use it we cannot just pass in types in place of
[76:31] other types especially for name types because what is a statically typed language and this is what it covers in this section is conversions how can you
[76:39] convert one type into another type so let's say we have P here and if you do
[76:45] this then p is converted to of type Point similarly we have a type here then if you do this C is converted to type
[76:55] channel of int and similarly for other types that's how you convert one type to another type similarly if you have a string which is just a representation of
[77:03] a number and if you write integer and the name of that string variable then that will be converted into a number and
[77:11] there are different different types of conversion operations here that you can read more about next up we have constants we have already seen constants
[77:19] constants are basically values that are evaluated during compile time and you cannot change the value of them throughout the
[77:27] execution of your program and constants can be of number and inside number we can have integer float complex imaginary
[77:36] etc etc and it can be of type string and it can be of type bullet and these are the different different examples of
[77:43] constants next concept is the order of evaluation when different different expressions are evaluated inside a
[77:50] particular scope so at package level initialization dependencies is determine the evaluation order of individual initialization expression in variable
[77:58] declaration but depending on the order of third variable declaration they are evaluated accordingly otherwise when evaluating the oper of an expression
[78:06] assignment or return statement all function calls method calls receive operations and binary logical operation are evaluated lexal left to right order
[78:14] this is for obvious reasons then we have what different different types of statements that a program might have one type is terminating statements and these
[78:23] are called terminating statements for reason a terminating statement interrupts the regular flow of control
[78:29] in a block it breaks the flow of control inside a block it can be if block it can be switch block it can be a regular function block any kind of block it
[78:38] breaks the flow that's why they are called terminating statements and some examples of terminating statements are a return statements or a goto statements
[78:46] we use return statements inside functions for example if we check return here let's say we have a function here called validate
[78:55] and we are doing some operations we are validating the result and we are checking some things and in the end of
[79:03] the function we are returning this value that's why when the execution of the function reaches this line we return
[79:10] this value we exit out of this function that's why it's the return is called a terminating statement it it breaks the
[79:17] flow of the program and it Returns the value return is one example then there is panic so we can see an example of
[79:25] panic also Panic so we have a panic call here they are trying to do some operation and if some error is returned
[79:34] from that operation which means the program the execution of program is not possible anymore that's why they're panicking which means stop the execution
[79:43] of the program immediately that's why Panic is a terminating statement it stops the flow of the whole program similarly if when the block ends that's
[79:52] also a terminating statement implicitly and save a different different cases for if for switch and select next up there
[79:59] is nothing new here empty statements label statements expression statements there is nothing to understand as far as
[80:06] I can see so moving on send statements so just before we saw receive statements for a channel and similarly we have send
[80:15] statement with the same operator the less than and dash operator and when it is on the right side of it when it is on
[80:23] the left side of it then it is receive operation then it is when it is on the right side of it then it is a send operation so we can we are sending the
[80:30] value three into this channel using this operator because it is in the right side of it that's why it's called a send statement then Moving On Moving On
[80:38] Assignment statements there is nothing new in assignment so we can just ignore this if statements that we already know
[80:45] that new here we write the keyword then we can check the condition and accordingly we can Branch different
[80:54] different different execution of the program additionally go provides this feature where we can initialize a new variable on the first line of the if and
[81:03] the scope of this variable will be limited to if and else blocks okay and this is a very nice way to do some
[81:11] initial operations before we start the if branching that's all there is to it in if statements next up we have switch
[81:18] statement and we write switch batement like this we have the switch keyword then we check a condition then we check
[81:27] different different cases and accordingly we execute so there is nothing new in switch also type switch which we have
[81:35] already seen in the previous video then we looked at examples using switch statement initially we saw what is a
[81:42] type assertion so using a switch statement is a very nice way to assert an interface into a concrete type and we
[81:50] can check the type using switch in different different cases so let's say we have X of type interface we don't
[81:57] know what is the exact value of Type X we can just write this thing literally x dot in braces we can write type then in
[82:06] each case we can check different different values if the type underlying value of x is of type nil or whether it
[82:16] is of type integer whether it is of type float 64 or whether it is of type this function or whether it is of type
[82:24] bullion or string right if none of this satisfies then we'll land in the default block which says don't know the type and
[82:32] we have this construct of type switch because it gets rid of a lot of boil plate code for example if we did not have a type switch then we would have to
[82:41] do this we would uh initialize a new variable V then we'll check with if else that if V equals to nil then do this if
[82:51] else if is integer we check whether we can cast the value in an integer or a float or a function or a bullan or a
[83:00] string ET right as you can see there is a lot of code here lot of duplicate code and lot of verbosity that's why a type
[83:07] switch is a very nice way to figure out the type of the underlying value of an interface next up we have for statements
[83:15] go as you already know has a single Loop which is a for Loop and we can treat the for loop as a traditional for Loop
[83:25] and a range and a while loop a do while loop any way we can structure it we can modify the syntax of the Fall Loop and
[83:34] make it act accordingly as we already know this is the while loop a traditional while loop while the condition satisfies keep executing this
[83:42] in the same way we can write for and this will behave as a while loop similarly we have a traditional for Loop we have an assignment we have a
[83:51] condition we have a post iteration operation these are traditional follow Loop and similarly we have ranges we can range through a slice through a map
[84:00] using this syntax that also uses for so there is looping is pretty intuitive in go for the same reason because we just
[84:09] have one keyword for and we change the syntax accordingly for different different context and for different different data types and that will
[84:17] behave as per that context okay that's all with for now moving on for M with
[84:25] range Clause these are some of the conditions or rules that you can read more about not thing to remember as such
[84:34] but still nice to know Moving On Moving On Moving On and these are different different examples of how we are iterating or ranging through different
[84:43] different data types we are here we are ranging through an array and this is also an array we can also arrange
[84:51] through a map and for each iteration we'll have the key and the value and we can use it okay and also to remember
[84:58] when we are ranging through a data type uh we only have the copy of the value we don't have the actual value that is
[85:06] something you have to keep in mind similarly we can also range through a channel that we have seen in the previous example and the range will not
[85:15] break as long as the channel is not closed or we are receiving values then we have the go statement uh go the go
[85:23] programming language has very nice constructs for uh concurrency and G routines go routines are the primary
[85:32] component which makes all this concurrency possible and you can spin a new go routine from your main go routine
[85:40] you can spin a new goutin using this statement this is go if you write the keyword go before any function call then
[85:47] that function will be executed concurrently with the main go routine in a different go routine that's the use of the keyword go then we have the select
[85:55] statement that we can use when we want to receive or send to different different channels at the same time and
[86:03] if multiple channels are ready then go selects one one case statement randomly
[86:10] to understand this uh example or how the select how the select construct works with uh channels you can watch the
[86:19] previous video there we have gone through an example in a pretty extensive way with visual diagrams and all so we
[86:25] can ignore this here and we can move on we have return statements as we already know if we are inside a function the
[86:33] return will break the flow of the function we if we are inside a loop the return will break the flow of that Loop
[86:41] and we can break out of that Loop next uh we have break if we have labels then we can use the break keyword to break
[86:49] out of that Loop and go to that label we don't necessarily use this constructs in are typical day-to-day application code
[86:56] but these features are there and if you want you can of course use them then we have continue inside a loop you can use
[87:04] continue to either go to a particular label or to skip that execution
[87:11] depending on the condition and move on to the next iteration in the same way we have goto statements to go to a particular label then we have defer as
[87:20] we already know defer is basically a data structure is tag as a structure and when we call defer inside a function
[87:28] each function call with defer is pushed into a stack repeatedly does not matter how many times we call differ and when
[87:37] the function returns all those function calls are popped out of stack and executed that's the use of differ and
[87:45] all the differ calls are executed when we are returning from the function either we are returning manually or in case of a panic call then moving on
[87:54] buil-in functions and these are some of the documentation for built-in functions that go offers for one we have append we
[88:02] use append to add new entries one entry or multiple entries or slices
[88:10] into or into an already existing slice that's why I use append for next up we have clear build-in function clear takes
[88:18] an argument map slice or type parameter type deletes or zeros out all elements so clear is basically used to delete all
[88:27] the values from that data type if we call clear on a map it deletes all entries resulting in an empty map the
[88:35] length of the map will be zero similarly if we call clear on a slice it sets all
[88:43] elements up to the length of s to the zero value of T all the elements of the slice will be set of the zero value of the type T similarly we have an inbuilt
[88:52] function close that we already know close is used to close the channel it is not necessarily a cleanup operation
[89:01] close we basically use to broadcast signal to all the go routines that are receiving from that channel that this
[89:08] sending operations are over and then you can do whatever you want to do for your cleanup operations the close is used to
[89:16] broadcast a signal to all the go routines that are receiving from the channel next up we have some manipulating complex numbers this we can
[89:24] ignore safely deletion of map elements we use the inbuild function delete to delete a map element the build-in
[89:32] function delet removes the element with key K from map M the value K must be assignable to the key type of M so if we
[89:41] do delete of m m is the map and K is the key remove the element M of K from map M
[89:48] then we have functions for checking the length and the capacity of a string or or a slice or a map or a channel we can
[89:56] use these two functions in different different scenarios and different different concepts and they return the length and capacity it can be the
[90:03] capacity of an array or slice or Channel or the length we can use to check the length of map slice array string etc etc
[90:12] for Strings it Returns the length in bytes that you have to remember it does not return the length in Rune it Returns the length in bytes so if you are
[90:20] dealing with uh International languages I not just English then you might want to check the package run and which has a
[90:29] function called utf8 string something like this you can use that to calculate the character length this length on a
[90:37] string Returns the bite length Okay that you have to remember next up we have some condition that we already know the length should
[90:46] always be less than or equal to the capacity of the slice it cannot exceed that then we have the make function make
[90:52] function as you already know are used for reference types we have reference types as slice we have map or Channel
[91:00] function and pointers and we can use make to initialize reference types for example slices maps and channels and
[91:08] make takes the type of the data then the length of the data and the capacity of the data in case of a slice in case of a
[91:17] map it takes the type of the map and then the capacity of the map a capacity in the sense how much space that you
[91:26] want to initialize the map with on the first run that's why this one is an optional uh capacity expression that you
[91:34] can pass so that you can avoid allocating more space throughout your program execution when you need more
[91:42] space for your Maps same way for channels uh if you pass an optional argument of number or integer into the
[91:49] channel then depending on that if you don't pass it it will be an buffer Channel and if you do pass it it will be a buffer Channel a buffer Channel as you
[91:58] already know acts like a que where you have a producer and you have a consumer and the producer can keep pushing into the channel and it won't block until the
[92:06] queue is full the buffer is full but in case of a unbuffered channel this is a blocking operation then we have minan
[92:13] and Max functions to calculate the minimum and maximum in different different context that is pretty obvious then we have another concept called
[92:21] allocation the build-in function new takes a type T and allocates storage for a variable of that type at run time and
[92:29] returns a value of type pointer pointing to it the variable is initialized as described in the section initial Val so
[92:36] if you have a type T it can be a struct or it can be any other type then what the function new does is it assigns some
[92:44] memory location and Returns the pointer to that location to that variable and the thing to keep in mind the thing to notice here is this operation happens
[92:53] during run time the new typically allocates memory in Heap as compared to stack then we have one important concept
[93:01] which are panics and recover so as you already know each go program executes in a main go routine we have the main go
[93:11] routine and we can spin other go routines from the main go routines throughout the execution of our program
[93:18] you can spin more goutin and those goutin can spin more G routines Etc ET now during the execution of each go
[93:25] routine it can Panic now Panic can be a runtime operation for example if we are trying to access an index of an array or
[93:34] a slice which is out of range or we are trying to assign some value into a nil map things like this or we are trying to
[93:41] dreference a nil pointer in these cases a program can panic and panic basically means the program errors out so let's
[93:50] say we have this main go routin executing and it panicked during this
[93:55] phase this phase it panics now Panic as I as I said it can be a runtime
[94:03] operation like uh index out of range or it can be a user triggered Panic we have a built-in function called Panic like
[94:12] this that we have example here using which we can force the program to exit can force a panic in our
[94:20] program let's imagine we have this Main go routin and we Panic here now what happens the program stops executing
[94:29] exactly at this point and it starts unwinding the stack so as you already know according to programming
[94:37] fundamentals each function in our program is executed inside a stack each function is pushed into a stack and that
[94:45] function calls another function calls another function and that calls another function so we have a stack of functions throughout the execution of our program
[94:54] now when a panic happens somewhere in the execution from that point on the go
[95:02] language or go run time starts unwinding all the stack it starts going in the reverse order it starts popping items
[95:10] out of the stack and for each function it executes all the Deferred function calls we already know we can use defer
[95:18] to push the execution of a function to the end to the return time of the function and that's the reason when a panic
[95:27] happens and the Goon time starts unwinding the stack and it starts popping items out of the stack and
[95:34] during those popping operations it executes all the Deferred statements of a function that's the reason we do our
[95:41] cleanup calls in defer because even if a panic happens all the Deferred function calls will execute so if you have an
[95:50] open database connection or if you have a open file operation then in case of a panic the gun time will starts unwinding
[95:57] all the stack and then all the Deferred function calls will execute that's the reason our database connection will be closed does not matter our program was
[96:05] successful or not okay that's one of the reason that we use defer for now coming back to panic this is the first thing
[96:13] that it does it starts uniting it starts popping out of items out of the our program stack and it executes the defa
[96:21] function calls for all that function then it starts popping popping popping popping popping until it reaches the
[96:28] last item which is the main function because we already know that our program each go program as long as it's a
[96:36] application program will have a main function is the entry point of the function this main function then in turn calls all the function and then that
[96:45] pushes all those functions into the stack now after unwinding all the functions out of the stack then we'll
[96:52] end up with the only function that is inside of the stack which is main function then the Goron time reaches here it unwinds the main function out of
[97:00] the stack then if the main function has any deferred function calls it executes those then the program exits and in the
[97:09] terminal we saw some stack that the program exited and this can be the reason etc etc our typical St this is
[97:18] how a panic executes it stops executing at that point it starts unbinding items out of the stack out of our program
[97:27] stack and it executes all the Deferred function calls for each popped function then until it reaches the main function
[97:36] it unwinds that it executes all the def function call for the main function then it stops the program and we see some
[97:45] console outputs that's how a typical Panic looks like but there is another construct given by go which is called
[97:52] recover now a panic happens at this point and the go run time starts popping items out of the
[97:59] stack and then it executes deferred function call for each popped function item now if in that deferred function
[98:08] call when it is executing them if it encounters a recover function if it encounters a recover function then what
[98:16] happens then the program stopping flow the gam time when it was like unwinding
[98:24] all the items from the stack it was trying to stop the execution of the program when it encounters a recover
[98:31] recover is a pre-built function provided to us by the gun time okay when it encounters recover it stops that process
[98:40] now it wants to recover it does not want to panic anymore it does not want to stop the execution of the program it wants to recover out of that Panic now
[98:48] what happens it encountered recover let's say we had we had the main function we had two more functions it
[98:56] started popping the function two out of the stack and when it popped that it found a recover function inside the
[99:04] Deferred function call of function two now what happens it recovers from the it recovers from the panic and Returns the
[99:12] error that triggered the Panic using the recover function to the calling function which is function one this is function
[99:20] two this is the function one now in function one our program starts executing normally as it was before okay
[99:28] our program does not stop anymore our program does not reach the main function anymore thus the use of recover we have Panic which stops the execution of the
[99:36] program by unwinding all the items from the stack then we have recover with stops the stopping operation okay we
[99:45] have two constructs and those are very useful for efficient error handling throughout the execution of the program
[99:52] and we can see an example here is a real world example there is a function called catch panic and it is a middleware
[100:00] function we have the figher open source repository they have this middleware function which is called catch panic and
[100:07] what it does it returns a function which is a Handler you don't have to understand middle Handler this observe how the function is structured it
[100:15] returns a function which also returns a function which is of type the signature it returns an error if it has one now
[100:22] inside hi this it has a deferred function call as you know during the Panic operation the Goron time runs all
[100:30] the Deferred function calls that's why we write our recover functions inside a default function call now inside this default function call with an anonymous
[100:39] function we have this recover we call this Rec recover function and and if it is successful then we get the error out
[100:47] of this we get this error out of this recover function we log the error and we can do some roll back operations
[100:54] depending on our requirements we can do some cleanup operations and then we can return that error okay we can log that
[101:03] error or we can return that error and where are they using this if we search for this catch Panic so in the routes
[101:13] function as you see they have different different middle veres in one of the middleware they are using catch ban so that so that in a typical go web server
[101:22] does not whether you are using the standard library or Jin or echo or fivr does not matter each HTTP call each API
[101:30] call is executed in different different G routines we have the main goutin where the server is running and each HTTP call
[101:38] is executed in a different different go routines every one of those calls are different different go routines by default now what this middleware does
[101:47] this catch Panic middleware which has the recover function for each go routin for each HTTP call it adds the middleware which is the
[101:55] recover middleware so that in an API call if some error happens anywhere Downstream it starts rolling back
[102:03] rolling back rolling back at this point when it encounters the recover function before it encounters the main function
[102:10] okay this is important before it encounters the main function before it unwinds the main function it encounters the recover function at this point what
[102:19] it does it can do some cleanup operation or it can send nicely formatted 500 internal server error to the client for
[102:27] this API call and it will recover out of that error before it reaches the main function so that our server our backend
[102:35] does not stop executing we don't want our back end to go down just because one API call failed that's why the recover
[102:43] function has to be there before our Gan time encounters the main function before it unwinds the main function and this
[102:51] functionality happens for each G rtin for each API call okay because each recover call can only recover out of one
[103:01] go routin if you have one go routin and you are doing some recover operation here but somewhere Downstream you spun
[103:08] another go routin now for that go routine you have to have another recover functionality because recover works for
[103:16] only one gtin at a time you can only recover out of one gtin at a time that's all there is to understand for panic and
[103:24] recover mechanism next up we have package we have already studied a lot of information about packages we can use packages to organize our code across
[103:32] different different files and different different folders that's the use for packages and we can import identifiers out of that package using Capital uh
[103:40] character of an identifier then we have import declarations that we have here at the top of the file we can use this
[103:49] syntax to import different different packages into our this file okay now this is an example of a package nothing
[103:56] here now these are some rule for program initialization execution the zero value as you already know if we initialize a
[104:03] variable without any value then that variable will be initialized with its zero value okay then there is package
[104:11] initialization within a package a package level variable initialized Pro stepwise with each step selecting the variable earliest in declaration order
[104:18] which has no dependencies uninitialized variables Moving On Moving On moving on there's one rule for program
[104:26] initialization the packages of a complete program are initialized stepwise one package at a time when you compile your program or when you run
[104:34] your program using G run each package is initialized one package at a time uh stepwise if a package has Imports the
[104:42] imported packages are initialized before initializing the package itself for example if it is initializing this package then these package are
[104:49] initialized first in that order okay it's pretty obvious it is pretty intuitive that it goes in a one order
[104:57] and if it finds any child packages then it goes inside that child package tries to initialize that before it initializes this package if multiple package import
[105:06] a package the imported package will be initialized only once okay so if this package in Imports handlers and another
[105:13] package Imports handlers the handlers package will be initialized only once it won't be initialized every time a package Imports it then there is program
[105:21] execution a complete program is created by linking a single Un imported package called main package each executing program will have a main package and
[105:29] inside that we have a main function that is the entry point of our program that is the program execution concept for this then we already know about the
[105:38] error interface go has a pre-built interface called error and any type which has a method called error
[105:45] satisfies this interface panics that we already talked about runtime panics then there is system consider package unsa
[105:52] there there is a package called unsafe which we can use to different different operations but it is advisable by the go team that we should always try to avoid
[106:01] this unless you are writing some Library uh complicated library or some networking library or stuff like that which has to use this so as a backend
[106:09] developer or as an application developer you will most likely never need it so we can ignore this part and with that we
[106:19] have covered pretty much all the language specification that we wanted to to and as I said it is not a very
[106:26] comprehensive line by line exploration of the language specification which I feel is not needed I mean it is
[106:34] definitely nice to have if you have the time and energy for reading all the language specification line by line and
[106:41] understanding how the internals work it is definitely a great thing I have done it once or twice and I definitely don't remember all the things that I have read
[106:50] so I keep forgetting and every every time I remember or I encounter a bug or something it uh triggers my memory I
[106:59] come back to it and I read so that's how you should proceed if you want you can skim through all the do documentation the language specification and you
[107:08] should definitely skim through it uh this video is not as I said replacement for your own effort of reading the
[107:16] language specification you can read it first and then watch the video or you can watch the video and read it later in any sequence that you want but
[107:25] definitely skim through it once uh at least all the concept that you are already familiar with if some rules or some concept gets very complicated you
[107:34] can ignore that part you'll get those when you are working with the programs when you're writing go code but apart from that just read it once so that it
[107:42] has all the concepts in your memory and when you encounter an issue and when you get stuck somewhere or when you want to understand the concept in a more deep
[107:51] manner you can come back to to the language specification you can read more and you can move on you definitely don't have to remember everything just know
[108:00] that these things exist and there are some things that are defined in the language specification that can be useful when you are working with the go
[108:07] language in your day to-day life
