---
title: "Introduction and syntax"
lang: en
chapter: go
slug: spec-introduction
video: DlRXQNOK4m8
start: 0
end: 871
source: "https://www.youtube.com/watch?v=DlRXQNOK4m8&t=0s"
---

[0:00] the go programming language specification defines all the rules and all the behaviors of the language in
[0:06] this document it has pretty much all the rules and behaviors that one needs to know to understand how the language executes and how the language behaves in
[0:15] different different scenarios now on the right side I have a vs code workspace
[0:21] open with a couple of Open Source repositories that we have already seen examples in the previous video and these
[0:31] are some of the famous open- Source goang repositories that I personally refer to whenever I want to learn new
[0:39] things whenever I want to refer a particular course snippit in this video we'll see some of the examples from
[0:45] these open source real backend systems when going through some of this Concepts right so that we have a real
[0:53] practical understanding of how these rules work with practical implementations
[1:00] okay now let's dig starting with introduction uh go is a general purpose language which is designed with systems
[1:08] programming in mind it is strongly typed it is garbage collected and it has explicit support for concurrent programming and programs are constructed
[1:16] from packages where properties allow efficient management of dependencies all these things you'll already have a pretty much good understanding if you
[1:24] watch the previous video we have seen all these concept with real world examples right the syntax is Compact and
[1:31] symol of bars etc etc next up we have some notations that we don't need to understand we can go straight to source
[1:40] code representation as you already know go source code is represented using Unicode text encoded in UTF 8 encoding
[1:49] format to be specific so previously some programming language only supported aski
[1:56] format which only has 127 to 120 128 around 127 or 128 not sure but that was
[2:03] the range which was basically all the English alphabets the lowercase alphabets the uppercase alphabets and some special characters and the numbers
[2:12] from 0 to 9 so which is obviously very limiting because considering our whole world there are thousands of different languages and there are thousands of
[2:21] characters on in each language so in order to support them we have the Unicode formatting system and inside
[2:30] that we have this utf8 encoding scheme which is a variable encoding scheme we can read more about if you want to do
[2:37] your own research but which basically says that go has first class support for a lot of languages and thousands and
[2:46] thousands of characters right unlike previous programming language which has only had support for asking and coding
[2:53] which only had 128 characters next up is talking about comments go has two different kinds of
[3:02] comments one is line comment which starts with double slash which if you use this that line is consider as a comment then we have General comments
[3:11] which is used to group a paragraph into a comment right so on the right as you
[3:18] can see we have this example on the top of the package they are using the group style comment to group this whole
[3:25] licensing information into a comment and this is the syntax it start with the / Asis and for each line you have to
[3:32] provide this Asis and it ends with an as and or SL this is a group comment when we want to make a whole paragraph and or
[3:41] a couple of paragraphs as a comment similarly we have single line comments which we mostly do for documentation
[3:48] purposes for a single function or a single type and it follows the format that we have to use the name in the
[3:56] exact same way with all the lower case and upper case it starts with that and then we have the comment information
[4:04] right there is a single line comment and we use both these comments in different different situations next up is tokens
[4:12] since we know that go is a statically typed language it has a compiler tokens are basically how the compiler different
[4:21] different words together to make sense of the program so that it can execute accordingly so for that it has around
[4:29] five types of tokens it categorizes wordss into identifiers keywords operators punctuations and literals and if you want to see some examples for
[4:37] those here this is called an identifier because this is a variable all the variables are called identifiers when we
[4:44] want to identify some value with a name those are called identifier and these are considered one kind of tokens this
[4:51] is also a identify this consider token next up we have keywords keywords basically means uh go has a couple of
[5:00] words that are by default and which we cannot use as variable names for example if and return these things are provided
[5:09] by The Language by default and we cannot use return as a variable name because these are inbuilt keywords these are
[5:17] also considered as one kind of tokens then we have operators all the operators that we use we have this assignment operator and we have this comparison
[5:25] operator we have not equals to operator these are called operators when we want to perform some operation on a value or a set of values those are called
[5:34] operators then we have punctuations these punctuations there craes and the spaces on all these commas these are
[5:43] called punctuations these are also used to group different different tokens into different different executions then we
[5:51] have litts when we use uh values as it is we have string literals we have number lals and we have bullan literals
[5:58] etc etc next up is what are the rules surrounding semicolons which ISS that when and the input is broken into tokens
[6:07] a semicolon is automatically inserted into the token stream immediately after a line's final token if that token is an identifier an integer loading point
[6:16] imaginary rule string little one of the keywords break continue fall through return or one of the operator punctuations is increment decrement etc
[6:23] etc which basically says that in go code we don't have to explicitly Pro provide semicolons everywhere because the
[6:32] language while doing compiling in a certain phase it automatically inserts semicolons where it sees appropriate and
[6:40] these are the rules which Define where does the language automatically insert a semicolon so if it is an identifier like
[6:49] a variable declaration or if it is a a return statement and different different scenarios where it automatically inserts the semicolon nothing thing to
[6:57] understand or remember here just how how the language acts by default now diving into each type of uh tokens as we saw we
[7:06] have identifiers which are basically variables and these are some of the examples of identifiers these are variable names then we have keywords
[7:15] these are the default keywords provided by the language and which we cannot use as variables break case Channel cons
[7:23] continue etc etc all these different types of keywords available to us then we have operators and punctuations
[7:30] which we can use to perform different different operations on different different values or a set of values you have plus minus multiplication division
[7:38] modul we have erson we have bitwise operators we have comparison operators then we have punctuations to call a
[7:45] function to for array indexing or slice indexing or for lexical scoping using C braces then we have comma for in these
[7:52] kinds of scenarios when we want to destructure multiple return values into different different variables that's where we use commas and other scenarios
[8:00] right in slice literals or a literals etc next up we have integer literals when we provide the value of an integer
[8:08] directly in the code that's called an integer literal these are some of the examples for2 Etc and we also have some edge cases when it is not considered as
[8:17] an integer ler have underscore at the first underscore at the last Etc so they are just edge cases then we have floating point literals which basically
[8:26] has decimal points these are different different kind of floating point literals then we have imaginary literals which we don't use as frequently but if
[8:35] you deal with scientific Computing ET then you'll definitely use it these are some of the representations of examples of imaginary literals then we have Rune
[8:44] literals Arun is basically a uni code Point since go has support for utf8 and
[8:51] coding scheme we Define characters we define character instead of defining characters in bytes we Define them is
[8:59] uni code points a uni code Point can have a single bite or a couple of bytes like two three bytes depending on the
[9:06] language representation for English alphabet it can do one uni code point will have one bite in other languages in complicated languages it might have two
[9:15] three bytes to represent a single Unicode character that's what it says here you can think of uh a run as basically a character if you're coming
[9:23] from other languages and we use single quote to represent a single uni code point or a rune or a character here
[9:31] these are some of the examples of characters then we have string literals a string leral represents a string Conant obtained from concatenating a
[9:39] sequence of characters there are two forms raw string lals and interpreted string lals ET right and we can Define
[9:47] string lals using two syntaxes one using btics when we want to divide them into multiple lines right we want to group
[9:54] them in a more readable way then we use tactics otherwise we most to use double quotes these are called string literals
[10:02] and these are some of the examples here we can see we are using btic we using double codes Etc then we have constants
[10:10] so if we look at some examples of constants const and here we can see that these are constants so we are defining a
[10:20] user defined type which of internally of type integer and then we are assigning some values for for this constant value
[10:27] is one for this is two and for this is a three constant basically mean that these values are evaluated during compile time
[10:37] instead of runtime and we cannot change these values they stay the same that's why we use constants and there can be
[10:44] different types of constants a rune constant integer floating Point complex string constants etc etc different types of constant depending on our need but
[10:52] overall constant can be of high high level three types which we already discussed type number inside number we can have integers we can have floats and
[11:01] we can have imaginary Etc then we can have a string constant and third one we
[11:08] can have a bullan constant which will only have true and false in it on high
[11:15] level only we can only have these three types of constants okay then we have variables a variable is a storage
[11:23] location for holding a value we assign a value to a container that container is called a variable we give it some name
[11:31] and that will have some memory location like in our main memory which is a ram and here it says structured variables
[11:39] array SCE struct types have elements and Fields that may be addressed individually each each such elements acts as a variable so which basically
[11:48] says that uh let's say we have this map right we've already discussed map and we
[11:56] know that all the fields all the keys and values inside map we cannot access the memory location of each field if we
[12:03] try to find what memory location is this key resides in then we cannot because Maps memory locations are dynamically
[12:12] changed depending on the new values inserted or existing values removed because it uses a an algorithm called
[12:20] hashing and gives different different buckets to implement that algorithm the memory locations keep changing that's
[12:27] why we cannot access each field or each key values individually as compared to array slice or structs if we take a look
[12:35] at some struct here so we have a struct here which is called notification event and it has different different fields
[12:43] use settings key name default settings value etc etc and when we initialize it like this then each field each field
[12:51] will have a particular memory location and we can access that memory location using pointers and n Etc right so that's
[13:00] what it says data structures like arrays slic and structs each elements may be addressed individually each element has a distinct memory location that can be
[13:09] addressed using a pointer each such element acts like a variable so inside this each struct field can be thought of
[13:18] as a variable in its own next up this behavior that we already know if a variable has not yet been assigned a value its value is the zero value for
[13:26] its type so all in all it can be if it's a number type then the zero value will
[13:33] be zero if it's a string the zero value will be an empty string double codes then if it's a reference type reference
[13:42] type as in if it's a map or Channel or a slice Etc then the zero value will be
[13:49] nil same way if it's an interface the zero value will be also nil okay and if
[13:57] it's a bullan then then the zero value will be false so these are the default behaviors of the language if the
[14:05] variable is not assigned a default value then by default go assigns the zero value of that type depending on what
[14:12] type internally it is if it is a struct or an array then each field will have the zero value initialization according
[14:20] to these rules each field can be numbers and string or a map Channel etc etc then we Deep dive on that and assign Z values
[14:29] for each of those fields next up we have types since go is a statically type language this section talks extensively about types A type determines a set of
