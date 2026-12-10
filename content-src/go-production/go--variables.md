---
title: "variables"
lang: en
chapter: go
slug: variables
video: tgGNwG_UxFo
start: 4152
end: 5824
source: "https://www.youtube.com/watch?v=tgGNwG_UxFo&t=4152s"
---

[69:18] variables in go outside of the function we can write the keyword where and the
[69:26] name of the variables and if all of them are of the same type we can just add the type at the end if they're not of the
[69:33] same type you have to add the type after each variable's name since all of these are of the same type you can just write
[69:41] bull at the end and all these variables are initialized to their zero values to
[69:48] the zero values because in go a variable is never in a uninitialized state it is never in an undefined state or null
[69:57] State a variable a struct or whatever the data type is always initialized to it zero state so since it is a of type
[70:06] bull it will be initialized to its zero State and the zero state of bullion is
[70:13] false okay this is how we declare variables outside of a function body inside a package is not inside any
[70:20] function because that's why this is the only way to declare variables inside outside of a function now if we inside a
[70:27] function we have couple of ways to declare a variable the first type is this uh the same way we Define the
[70:35] variables outside the function using VAR VAR the name of the variable and the type of the variable and this will
[70:42] initialize I to the zero value of integer what is the zero value of integer is zero okay and if we try to
[70:51] print these variables let's just run it we get Z false false false the zero for I and since C python Java are all
[71:00] initialized to the zero value of Boolean they are all false now there is another
[71:06] uh way to declare and initialize variables in the same statement that is
[71:14] only doable inside a function we cannot do it outside the function so we can write it here I with colon equals to Zer
[71:23] and if we follow this pattern it is uh pretty short to write and this is one of the patterns that you'll use mostly
[71:29] you'll also use the Vare pattern but if you already know the initialization
[71:36] value of a variable then you'll use this pattern the colon equals to and since we
[71:43] know uh I value has to be seven now we can do this and if we print now and print seven false false false now this
[71:53] this format this colon equals to format is only accessible inside a function we cannot do it outside the function if you
[71:59] try to do it here uh let's do it let's do K colon equals to 8 if we hover over
[72:07] it it will say expected declaration found K so all the Declarations outside a function has to follow the VAR P it
[72:16] cannot follow the colon equals to pattern okay now there is another way to write it using the VAR pattern you can
[72:22] say v i = to 10 and if you print it it prints 10 uh and using the initializer
[72:31] using the initializer it interprets that I is of type integer okay and this is
[72:38] just a long way of writing the colon equals format because this is the same thing as writing if we take out V and we
[72:45] just put colon here so this colon equals to is kind of a syntactic sugar a short
[72:52] way of writing this bar okay if you don't want to go to interpret the type
[72:59] we can write bar I and write string now the moment we write the type here the initializer value has to support this
[73:08] type now it says cannot use 10 untyped integer constant is string value now we have to make this a string now it
[73:16] satisfies and we print it it PR 10 okay those are all the ways you can initialize variables in a typical go
[73:25] program now if you have questions now that which pattern to follow when this is how you should think about it these
[73:33] are the rules first rule is first rule is first rule is if the initialized if
[73:40] the initial value does not matter and you're fine with it initializing with a zero value then go with the this pattern
[73:48] this v i integer since we uh it does not matter what the initial value of I is
[73:55] and we will set the value of I in the course of the program in a later phase we can initialize it like this it
[74:02] implies that to the reader of the program whoever is looking at the program they now can understand your intention that variable I has a value of
[74:12] zero when it is initialized and the initial value of I does not matter and the value of I is set somewhere later in
[74:19] the execution of the program so that's the first type the second type is if you know the initial value of the variable
[74:28] and it is important then you can go with this colon equals to now since you know the initial value of the variable I is zero
[74:37] and has to be zero and it is important for it to be zero then go with this this pattern Okay the third thing if you are
[74:45] outside a function like this if you're outside a function then you don't really have a choice you have to follow this
[74:51] pattern v c bull you can also initi iiz it here v c true okay okay those are the
[74:59] typically the three patterns when it comes to variables that we have available in the language now to get a
[75:06] little concrete idea about how people use variables in a real system let's go back to our example of figher a couple
[75:14] of examples that we can see using the VAR form of variable declaration is here as you can see these uh variable
[75:22] declarations are outside of a function they are in the level of package they're at the package level variables and that
[75:30] is the reason they have declared it using VAR even though they knew the initial value and in the same way these
[75:37] variables are declared in the package level and that's why they are declared using VAR and you can find a lot of
[75:44] examples like that all the variables that are declared at the package level they have to be declared using V and
[75:53] another example uh which is declared inside a function and still uses this pattern of V instead of the short
[76:01] Declaration of colon equals to because they have initialized the variable at this stage but at this stage the initializing value does not matter the
[76:10] value uh that will be assigned to this variable which is of type error it is of type error but the initial value does not matter we don't have an initial
[76:18] error value the value will be assigned during the execution of the program so if you Focus here the value is actually
[76:27] assigned to the ER variable is at this point at this point this function returns an error type in the second
[76:36] return value and that's what gets assigned to this variable okay so in this pattern when we have a variable
[76:45] that for which the initial value does not matter in that case we can go with this pattern in the same way if we look
[76:53] for the colon equals to pattern let's look for the colon equals to do a global search and you can find this pattern
[77:01] pretty much everywhere because most of the time uh there are most of the times we know the initial value of our
[77:09] variables or of our data types so in that case we pretty much go with this pattern for for Loops we have not
[77:16] explored for Loops yet but they also we use this coron equals to the short declaration form of variable declaration
[77:23] you can find this example everywhere this is the go-to method of initializing variables when we know the initial value
[77:32] okay so those are the two things that you have to keep in mind eventually when we do more practice when we use variables a lot in go uh you'll get it
[77:40] you'll get which pattern that we use where for now just um know that these
[77:47] two kinds of patterns exist in a typical go project moving on to the next example
[77:54] which is is of data types so in this example uh various data types are declared we have Bion we have un
[78:02] unsigned integer we have complex and we are printing the variables and the type here using print F okay and we are using
[78:12] the percentage T verb percenters T verb is used to print the type of a variable
[78:19] and percentage V verb is used to print the value of a variable uh there are other words which is percentage s to
[78:27] print the value of a string there is percentage Q to print the value of a string in double quotes or single quotes
[78:34] Okay and there are different wordss that you don't really have to remember the more you use the more you will get the idea and you'll remember the pattern the
[78:43] next time you need them so let's see so what are the data data types that we have on a high level all in all let's
[78:52] say go has four major types of data types the first one is basic in basic we
[78:58] have number we have string and we have bullion these are the three major categories inside the category basic
[79:06] data type the second data type that we have is aggregate aggregate data types and these are of types uh array and
[79:15] struct array is basically a collection of similar data types collection of homogeneous data types you cannot store
[79:22] a string and a number inside the same are the type has to be same for all the values inside an array and inside a
[79:31] struct uh in in the opposite way struct is a collection of heterogeneous data types or different different kinds of
[79:38] data types you can store an integer you can store an string you can store a bullion all inside the same struct so that's the difference between array and
[79:46] struct and they are called aggregate data types because they consist of different basic data types inside them
[79:53] okay we have the third type which are called reference data types reference types inside them we have pointers which
[80:02] will explore soon we have slices we have functions we have channels and we have
[80:10] Maps these are the five reference data types and they are called reference data types because they themselves don't uh
[80:18] contain the data as a container they refer to some data type which works in the background and they refer to that
[80:27] data for functioning that's why they are called reference data types they don't have the data in them they refer another
[80:34] data type to access the data and we have the fourth one interface types we'll explore interfaces later but they are
[80:42] another major type in go these are the four major categories of data types in go and inside uh basic we have number
[80:50] string and bullion so if you go here in the T of go here we can see we have bullion we have string and we have
[81:00] inside number we have all these categories we have integer we have integer 8 and all these numbers 8 16 32
[81:09] 64 and U in which stands for unsigned integer and 8 16 32 64 Etc so what is
[81:17] the difference what do these numbers mean these numbers basically help you to decide the size of your variable to
[81:26] decide the size of your variable how let's imagine int 8 we take integer int 8 what this means is this variable can
[81:35] have numbers between - 127 to 128 and how did I derive this range from this
[81:45] number eight so this eight means basically this uh variable can use 8 Bits to represent the number 8 Bits
[81:53] means 2 to the^ 8 which is roughly 256 and 256 since it is a signed integer we can have negative
[82:02] numbers inside this if we divide this this range can be minus 127 to + 128
[82:10] that is the range we can store numbers inside this range in int 8 and in the same way you can derive uh what can be
[82:18] the range for INT 16 or int 32 Etc and
[82:25] for uint the unsigned integer 8 what that means is since it is unsigned uh we
[82:33] can only have positive values so 2 the^ 8 which means 256 so our range can consist of 0 to
[82:42] 255 we can assign numbers inside this range that's what these numbers mean what can be the range of your integers
[82:50] how much size that you want the language to assign for these variables now we
[82:56] have other two types which are integer and U unsend integer what these mean for
[83:05] example if your system if your operating system is of 32 bit architecture then
[83:10] int will have in 32 in size and if your architecture is 64bit architecture then
[83:19] in will have int 64 same for uint uint 32 and and you 64 so the go official
[83:28] documentation recommend that you should always go with integer and unsigned integer depending on you whether you
[83:35] need positive values or negative values you should always go with the system defined variable uh units system
[83:42] variable units but there are times when using int 8 makes more sense than using
[83:51] int which if you have a 64-bit architecture which will have 60 in 64 in cases when you exactly know what is
[84:00] going to be the range of your integer value for example if we take a look at
[84:04] fer and we try to find u in 8 and if you
[84:12] take a look at here we don't need to understand what's exactly happening in this system but all in all on a very
[84:19] high level we can understand this that there is a type which has the data Type
[84:25] U 8 and we are declaring some variables different different levels and on a very
[84:34] high level without understanding anything we can say that they need uh this level type to be the range from
[84:43] debug 1 2 3 4 so maximum 1 to 5 this range is enough for this use case to uh
[84:51] Define different levels of logs uh in inside a backend system okay so in this case if they had gone with the system
[85:01] defined unit which is int or uint then that would have assigned the uint uh 64
[85:08] unit and that range is a little bit too much for this use case so 2 64 can have
[85:15] this many numbers which they don't need for this use case so for this they went with the smallest available unit for
[85:23] unsigned integers which means 0 to 255 so since they know their
[85:30] range is going to be maximum five or in the worst case 10 or 12 if they come up
[85:37] with more levels in their logging so worst to worst case 50 want to go ridiculous levels it cannot exceed more
[85:46] than that so for this use case going with a uint 8 saves a lot of memory for your system so it's pretty much common
[85:54] sense that if you beforehand know the range of your integer if you know what is the maximum value you can assign to
[86:00] your integer go with that range go with that so that's the mental model you can use to either go with any of the numbers
[86:10] any of the weighted units now while working on backend systems when dealing with user data or data that you are not
[86:19] very sure of what is going to be the size of those integers then you can safely use integer it is not a very huge
[86:27] performance effect since go official documents also recommends you to use the system defined unit okay that's the
[86:35] mental model you should have then we have bite which is an alias for uint 8
[86:42] byes are also used to represent strings inside go we'll Explore More on that later then we have Rune which is an alas
[86:49] for int32 and it is used to represent utf8 character inside a go program then
[86:56] inside float we don't have system defined units we only have float 32 and we have float 64 to Define different
[87:04] floating Point uh values values which have decimal points 32. 64 something like that okay those values can be used
[87:12] using float 32 and Float 64 data types then we have complex which I have personally never used but you should know that they exist okay those are all
[87:20] the data types uh those are all the different data types in inside basic these are all the basic data types that
[87:28] we have available in a go program so going back to our earlier example uh this this is a program which defines a
[87:35] bullion unsigned integer 64 a complex data type then we are printing the type and the value and if you run this then
[87:42] we can see the type bull un 64 complex 128 and the values of the variables that's pretty much all the is to it in
[87:51] basic data types we have integer we have we have numbers we have strings we have boans inside numbers we have signed integers we have unsigned integers we
[87:59] have floats and we have complex and bytes and runes great another concept that we can touch up at this point is which I have already mentioned that go
[88:07] always initializes variables with their zero value and by zero value I mean for integers for integers for any number
[88:16] data types the zero value is zero for any booleans the zero value is false and for any strings the zero Valu is an m
[88:24] interesting a empty quote okay those are all the three basic data types and those are all the zero values that you have to
[88:32] remember there is another zero value called nil which we will see when we look at reference types all the reference types will have zero value of
[88:41] nil okay and we are printing here using percentage V percentage V prints the
[88:49] value in go format of any variable and here we are using percentage Q percentage Q is basically printing a
[88:57] string with quotes okay and if we run this program we can see so 0 0 false and
[89:05] empty string so in this case if we change this from percentage Q 2 perc is V then what happens we don't see the
[89:13] quotes anymore so if we want to print the quotes then we have to use percentage Q that's the use of
[89:20] percentage Q verb so in case of strings it will explicitly print the quotations okay next up we have type conversion
[89:28] type conversion basically applies uh in statically type languages like go because unlike Dynamic languages like
[89:36] JavaScript or python conversions are not done implicitly by the language you cannot assign a uh float value to an
[89:44] integer value and you cannot depend on the language to implicitly convert it you have to explicitly convert the value that's all there is to it uh to
[89:53] understand that in go every data type needs to be explicitly converted into another data type there is no implicit conversion even though even though a
[90:02] number satisfies so in this case let's say you have an INT 64 value and you have an INT 32 value even the both are
[90:11] the same numbers let's say both have the value 32 and this variable is K this variable is V even though you have this
[90:19] use case you cannot assign the value of K to the value of V because the internal data type is in 64 even though the
[90:28] values are same they are both the integers and they both satisfy each other you still have to explicitly
[90:35] convert like this int 64 the name of the type and pass the value of K then you can assign it to V this is the format
[90:44] that you always have to follow it does not matter whether the type internally satisfies or not you have to explicitly
[90:51] convert the types before assigning okay so in this example what's happening is we are uh defining two integers two
[91:00] integers X and Y and we are calculating a value of type float using these two
[91:08] integers and we are trying to assign the value of that float to another un signed integer using explicit type conversion
[91:16] here so if you try to remove this if you try to remove the explicit type conversion then we'll get this error if you hover over it you'll see see cannot
[91:24] use f variable of type Lo 64 to unsign integer and if you try to run this we'll
[91:31] get a compile time error for the same now that's pretty much all there is to it every time you want to convert one type to another you have to do explicit
[91:39] type conversion you cannot depend on implicit type conversion and usually usually you don't have to worry about this while you're developing
[91:47] applications you will get these errors while you're developing in your ID itself you won't get it during runtime because these are compile time errors
[91:55] and your ID can catch it using LSPs so you will get these errors and you can fix this so you don't have to actively
[92:03] worry about it you will get hints from a compiler to fix your errors so we can go back to it and using the explicit
[92:11] conversion we can print the value 3 4 5 next up we have type inference what type
[92:18] inference means when we are using a short declaration form using colon equals in this form we don't Define the
[92:27] type of the variable explicitly we let the language go the go run time uh the
[92:34] compiler to derive the type using this initializer value so in this case if we
[92:42] hover over it we can see that the type of value is integer because we have assigned 42 so if we change this to
[92:52] 42.7 and if you see this now this is a float 64 value and in the same way if you change this to a string and if you
[93:00] check this this is a string and another thing to notice here is once the type inference uh infers the type of the
[93:08] variable with the initializer statement in the later phase if you try to do V = to 9 in this case you will get the error
[93:18] that cannot use nine untyped in constant integer constant as is string value so
[93:25] once the compiler infers the type from the initialized statement you cannot change the type during the course of your program the type will be constant
[93:34] the type is only inferred once and it stays like that throughout the execution of your program that's why go is called
[93:41] a statically type language okay next up we have constants we declare constants
[93:47] using the keyword const and we assign a value you always have to initialize is a
[93:54] constant otherwise it's an error so constant have some properties first thing is they are of course constants
[94:02] and what that means is you cannot change the value of a constant in a later phase of a program the second thing is they
[94:10] are uh defined at they are evaluated evaluated during compile time and that's the reason we always have to
[94:18] assign some initializer value to a constant because the values of constants are evaluated during compile time they
[94:25] are not evaluated during run time or when the program is executing during the compilation phase only the program will
[94:31] know the value of the constants so if we try to run this we get all these values printed and what if we try to change
[94:40] this truth equals to false and if you hover over it we'll get that cannot assign to truth because it is a constant
[94:48] and if we try to run this we'll get a compil time error that cannot assign to truth because it is a constant so what is the difference when do we use
[94:56] variables and when do we use constants uh what is the mental model there so basically every time that you have some
[95:05] hard-coded value you have some predefined value whether it is a string or a number or a bullion because constants can only have these three data
[95:14] types in them a constant can be a buan a constant can be a string or a constant can be a number these are the only three data types constants are allowed to have
[95:23] so so when you're developing if you have a use case where you have a hardcoded value you have a port that you want to
[95:30] listen to or you have a URL that you want to make a request to or you have an allowed set of values that you want to
[95:38] validate against any kind of hardcoded value so instead of using the hardcoded value as it is you can name the value
[95:46] using a constant and that implies that this value does not change ever during the course of your program
[95:54] execution and it has a semantic meaning and it also has a runtime meaning because constant cannot change so if we
[96:01] look at the use of constants in our example of a real world example can do a search here const space and if you try
[96:10] to go files so as you can see it's kind of uh implementing an enum pattern uh using go using constants so it has an
[96:19] allowed set of values we will see what are enms and how to implement enm PN in go later on when we are building
[96:26] projects but as of now you can see that these are some hardcoded values and in order to name that in order to name them in a meaningful way we are using
[96:35] constants in the same way we are using 1 2 3 three hardcoded numbers to a meaningful name that role visitor role
[96:43] collaborator role administrator okay in the same way there are hardcoded values here there are hardcoded values here so that is the
[96:51] pattern you have a hard Cod value you want to name them you want to name a you want to name them in a meaningful way
[97:00] those are the scenarios when we use constants next up we have loops now unlike other programming languages go
