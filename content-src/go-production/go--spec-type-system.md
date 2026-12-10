---
title: "Advanced type system"
lang: en
chapter: go
slug: spec-type-system
video: DlRXQNOK4m8
start: 871
end: 1802
source: "https://www.youtube.com/watch?v=DlRXQNOK4m8&t=871s"
---

[14:38] values together with operations and methods specific to those values you've already seen how we can assign methods
[14:46] to a particular type so that's what we use types for we can assign a set of behaviors and a set of methods to a
[14:54] certain variable using the feature as type ins side types we have different different categories we have let's say
[15:02] bullan type bullan type is represented using this keyword called Bull and it has only two allowed values one is the
[15:11] constant true second is the constant false then we have numeric types inside numeric we have different different
[15:19] categories we have the unsigned categories which means it does not have negative values it starts from zero up to a positive value if it's an 8bit
[15:27] starts from 0 to 255 for 16 bits 0 to 65,535 etc etc depending on how many
[15:34] bits does it have similarly for integers which can have negative values for that it starts from a negative value goes up
[15:40] to a positive value depending on the Range we can either choose 8 16 32 or 64
[15:48] same way we have floating points for representing decimal points values and then we have complex then we have bite and run which are basically LS for
[15:57] unsend integer 8 and integer 32 next up we have these three uh which do not have
[16:03] a size assigned to them so in this case if uh the type is int and it does not
[16:12] have any size information then depending on the architecture of the operating system if it is a 32bit architecture
[16:18] then this size internally will be int 32 if it is a 64-bit architecture the size
[16:25] internally will be int 64 okay with write it as int but internally the compiler determines whether it is 32 or
[16:32] 64 depending on the operating system architecture now the second thing it says here is in32 and int are not of the same type even though they may have the
[16:41] same typ on a particular architecture what this basically means is let's say we write the type as int internally we
[16:48] have a 32-bit architecture so it it presents the compiler interprets as int 32 we have another type which is of int
[16:57] 32 explicited type this is implicitly type this is explicitly type and we have variable one here we have variable two
[17:04] here if we have a situation like this then we cannot do variable 2 equals to variable 1 because even though the
[17:12] internal types are the same even though both are in 32 the since go is a statically type language we have to explicitly cast one
[17:21] type into another before we can use them even though the internal types are the same that's what it says here then we have string types A String type repres
[17:28] presents the set of string values a string value is a sequence of bytes so bytes are used to represent string values the number of bytes is called the
[17:38] length of the string and is never negative strings are immutable in go which basically means if you want to
[17:45] assign uh if you want to change the value of a string instead of mutating that particular string a new string will
[17:52] be in assigned right we cannot mutate an existing even though it looks like we are mutating but we are assigned a new string it is immutable by default and
[18:01] the pred declared string type is string the keyword string the length of a string s can be discovered using the buil-in functional Len we can use the
[18:10] Len of any string to find how many bytes the string has right next up we have array types array is an aggregate type
[18:18] which can contain a set of homogeneous data types so we can contain a set of strings a set of numbers a set of
[18:26] bullion or a set of structs all of the elements have to have the same type that's what array says and array has the
[18:34] size information inside the type so this size 32 byte this is the whole type of the array this size information is not a
[18:43] separate thing okay this whole thing is consider the type of the array unlike slices which are dynamically sized array
[18:50] has a fixed size and we cannot change the size of the array that's why arrays are not as frequently as used as
[18:57] compared to slices and we can use indexing to access a particular element of the array and we use indexing with
[19:04] square brackets that's what it says here next up we have slices slices are basically dynamically sized arrays and
[19:13] each slice has an underlying array and as we saw in the previous video a SCE has three elements one is the pointer to
[19:22] the first element of the backing array then it has the capacity which is B basically starting from the first
[19:29] element that the slice points to in the backing array to the last element of the backing array that is called the
[19:36] capacity of the slice and then it has the length basically all the elements the number of elements that the slice
[19:44] has that is called the length of the slice and we can use this make keyword
[19:50] to initialize a slice with length and capacity optionally we can get rid of the capacity here and the length will be
[19:58] by default used as the capacity and we can use slices from other slices or we can slice from other arrays using the
[20:07] square bracket and with a lower bound and an upper bound then we have truck types which is also an aggregate type
[20:15] but it can contain heterogeneous data types inside it so each field can have a different data type it does not matter it struct is just a collection of
[20:24] different different data types okay and this is the syntax this an empty struct and this is a struct with all these
[20:31] fields all the field names should be unique inside a struct then we have the PO types which follow this syntax one
[20:39] asterisk followed by the data type of the variable that the point has to be this syntax and pointers are basically a
[20:46] way to access the memory location of a variable and they are useful in a lot of scenarios that we've already seen in previous examples then we have function
[20:55] types functions are a way to group a set of of statements into one execution environment and this is the syntax of a
[21:02] function there's nothing new in functions we have functions in every programming language that's pretty much obvious in every way and function have
[21:11] the syntax we have the keyword Funk followed by parenthesis if the function has parameters it goes inside and each
[21:20] parameter field follows the type and if the type of the parameters are same then we can write them together and followed
[21:29] by the name of the data type and a function can be variadic which means it can take any number of integers for this values will be slice which will have all
[21:38] the arguments that are passed into this function a function has to define the return type so in this case the return
[21:46] type is integer in case this is bull and if this function can have multiple return types and for that we can use the
[21:54] braces to group them to together then we have interface types an interface type defines a type set an interface
[22:02] basically defines a set of behaviors that a particular type should have to satisfy that interface implicitly that's what interfaces mean
[22:11] and we have different different types of interfaces first one is basic interface so this is an interface this follows the
[22:18] syntax we write the keyword interface followed by crais and we Define a couple of methods a type which satisfies this
[22:27] interface should have these three two methods it should have a read method a write method and a close method and each method should have this signature the
[22:35] input should be one parameter of type a bite slice and output should be it should return two return values first
[22:44] one should be an integer second type should error interface similarly for other methods if that type has all this
[22:52] methods then that type implicitly satisfies this interface then we have the empty interface types this which
[22:58] basically means type any we can use the empty interface when we don't explicitly
[23:05] know the type of the value and since an empty interface is Satisfied by every type because it does not have any method
[23:14] every type satisfies this interface that's why we can use the empty interface in case when we don't know
[23:21] what is the type of the value but when we want to use that value we have to explicitly find out the the type using
[23:29] type switch or interface conversions etc etc but we can pass around different values without knowing their type using this syntax similarly it's saying here
[23:38] that if we have a struct called T and we have an interface called Locker it has two methods lock and unlock right for t
[23:47] to satisfy this interface which is Locker it has to have two methods one for lock and one for unlock if it does
[23:54] have these two methods then P satisfies this Locker interface implicitly then we have embedded interfaces so we can embed
[24:03] interfaces into each other using this syntax so let's say we have two interfaces one reader and one writer
[24:10] this interface has two methods in its signature one for read one for close and one for write one for close then we can
[24:18] construct a new interface and embed reader and writer inside them which means this read writer interface now
[24:27] includes method methods of reader in read writer method set and also the methods of writer in read writer method
[24:35] set and this rule states that if we have two interfaces and we are trying to embed these two in a common interface
[24:44] and if we have a common method in both of them as we have for close here then if we want to do this if you want to
[24:53] embed both these interfaces into a common interface then the common method should have the same signature as we
[25:00] have right now the close method has zero parameters and a return type of error similarly in the writer interface the
[25:09] close method has zero parameters and the return type of error that's why since the signatures are the same that's why we can embed these two interfaces inside
[25:18] the common interface if we had a interface like this where close did not have any return type then we will get an
[25:26] error a compile time error that the signature of reader do close and close are different so we cannot embed it since it shares a common method name
[25:34] next up we have General interfaces General interfaces a syntactic sugar that is provided uh by the go language
[25:42] which was available in this version starting from this version so it is a very nice way to group or to define a
[25:50] behavior across different different data types using interfaces so if you want to see some examples here we we have an
[25:57] interface is like this then we can pass any data type of type integer to this
[26:05] right this is the basic example then we have this syntax with the this symbol right this says that an interface
[26:14] representing all types with the underlying type as int which means since we already know that go is a statically type language and in order to use one
[26:22] type so let's say we have this type called notification Channel which is the underlying type as integer but the
[26:31] external shell the user defined type is still notification channel so here if we try to do this if we had a function like
[26:39] this created a small basic function to demonstrate this property that if we have a function like this and we have
[26:47] two variable initializations using the V syntax one this variable of name in type
[26:55] it has the type integer the primary type then we have another variable which is
[27:02] using this type notification channel of type notification Channel but it has an underlying type of integer only so all
[27:11] in all both of these are integers behind the scenes but it has an external shell of user defined type which has an
[27:18] internal type of integer now if we try to assign a variable of type notification channel to a variable of
[27:26] type integer then we get a compile time error which you hover over it it says I cannot use user
[27:34] type variable of type notification Channel as integer value as an assignment because in order to do this we have to explicitly cast it we can do
[27:43] this if you convert this into an integer explicitly now we can do this now the compiler won't complain we have to
[27:51] explicitly cast them but but if we have a constraint like this which for your information we can only use inside
[27:58] generics right these are type level constraints which we can only use inside generics Now using this syntax now we
[28:07] can satisfy any type let's say if the generic parameter takes a type which has
[28:14] a constraint this so now we can pass user type in place of type in type which
[28:21] has the internal type of integer instead of an external shell right we have these syntactic advantages using these
[28:28] features where we can group different different variables of different different data types with a common Behavior together using the interface
[28:37] syntax similarly in this syntax it says if we write it like this then an interface representing all types with
[28:44] the underlying type of integer that implements the string method then this interface will be implicitly satisfied
[28:53] and and similarly here this interface is never satisfied because it says an interface representing an empty type set because there is no type that is both
[29:02] integer and string at the same time that's why this interface can never be satisfied then we have the rules of implementing an interface a type T and T
[29:12] can be any type it can be a Struck it can be a array it can be a slice it can be an integer any type type T implements
[29:19] an interface I if T is not an interface and is an element of the type set of I
[29:27] or T is an interface and the typee set of T is a subset of the type set of I so the type T satisfies or implements the
[29:36] interface I if it is not an interface and it has all the methods that the interface signature defines or it
[29:44] satisfies I if T is an interface and the all the methods of T are the subset of
[29:51] all the methods of I okay in these two cases a type T either an interface type or a non interface type satisfies or
[29:59] implements the interface I then we have map types map are basically hashmaps
