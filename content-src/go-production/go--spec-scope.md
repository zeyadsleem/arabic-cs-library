---
title: "Declarations and scope"
lang: en
chapter: go
slug: spec-scope
video: DlRXQNOK4m8
start: 2606
end: 3718
source: "https://www.youtube.com/watch?v=DlRXQNOK4m8&t=2606s"
---

[43:27] possibly empty sequence of declarations and statements within a matching brace brackets every time we have an explicit
[43:37] crais this is considered a block this is a method block this is a function block etc etc in addition to explicit blocks
[43:45] these are called explicit blocks because we have an explicit crais to define the scope of that block we also have some
[43:52] implicit blocks implicit blocks are such as the universe block which has all go Source text now each package has this
[44:01] package block containing all go Source text for that package then we also have package blog for example for this package all the code that consists of
[44:08] this package not necessarily in this file it can be across different different files also this is called the package block then again each file has a
[44:15] file block undering all go source code now inside packages we have different different files for each file we have a file block okay so for this file
[44:25] notification. go this is the file block all the code that exists in this file is considered to be in this file block then
[44:33] for each if for statement switch statement is considered its own block similarly for select statement these are
[44:41] called implicit blocks that we don't necessarily use crais for next up declaration and scope what do we mean by
[44:49] declarations and scope a declaration binds a nonblank identifier to a constant or a type or type parameter variable function label package it can
[44:57] be anything every identifier in the program must be declared you cannot use a variable without declaring it no identifier may be declared twice in the
[45:05] same block we cannot duplicate same variables twice in the same block and no identifier may be declared in both the file and package block you cannot have
[45:13] same variable for example this type both in this file and another file which has the same package okay that is an compile
[45:21] time error the blank identifier may be used like in any other identifier in a declaration but it does not roduce a binding and this is not declared so we
[45:30] have blank identifiers in different different places so let's see for example this is called a blank
[45:39] identifier when we use underscore to ignore taking the value of some variable we use the blank identifier in those
[45:46] cases that is not considered a declaration then in the package block the identifier init may only be used for
[45:54] init function declarations and like the blank Iden does not rce in new binding so it says you cannot use the word init
[46:02] for your variable names because init is a pred declared keyword that is used in a package block to perform some
[46:11] initialization operations so if you try to find init in this code base
[46:17] okay so here in fer repository we have an init function in this package the
[46:26] package of dbx in in this package we have an init function which basically opens a postgress connection and sets
[46:35] some default confix for the connection and we use this init function so that this is the first function that runs
[46:42] when this package is initialized right that's the use of init functions and this is basically saying you cannot use
[46:49] init as a variable name also go has some lexically scoping properties that uses blocks for the lexal scope and these are
[46:59] different different rules for the scoping the scope of a pred declared identifier is the universe BL pred declared identifiers are basically if
[47:08] for switch all these keywords the scope of identifier denoting a constant type variable function declared at the top level outside any function is the
[47:15] package block so all these declarations like which is outside of a function inside a package are called to be inside
[47:24] package block this variable declaration this function declaration these are in package block the scope of the package name of an imported package is the file
[47:32] block of the file containing the import declaration when you import some package for example we are importing this
[47:39] package called app now for this this file is its block that's what it means this is the lexal scope for this package
[47:48] for this import declaration the scope of an identify denoting a method receiver function parameter or result variable is the function body so for parameters if
[47:56] we have parameters anywhere so for these parameters this function body is the lexal scope for this parameter and
[48:04] similarly we have different different rules for different different scopes for different different data types and different different scenarios that you
[48:11] can read more on then moving on we have label Scopes label Scopes are basically when we use break continue or goto
[48:19] statements to go to different different uh break points or different different points of executions and we don't
[48:27] necessarily use goto statements and labels in our application code if you are building a library or some internal
[48:35] thing then you will be using it but application code I've rarely used it Ive pretty much never used it and we already
[48:42] saw blank identifiers then pre- declared identifiers following identifiers are implicitly declared in the universe Block in your whole go program these
[48:49] identifiers are implicitly declared they already exist before the execution of your program so the these are different
[48:57] different categories of pred declared identifiers we have types constants zero value functions in types we have different different types like any
[49:06] Boolean bite comparable complex error float integers different different integer types string type Rune type all
[49:14] the different different data types then we have constants which we have three true false and Iota Iota is basically a
[49:21] auto increment construct that go offers then we have zero value inside this we have just nil and you have functions
[49:29] append we use to append new values into a slice then we use cap to check the capacity of a slice then we use clear to
[49:38] clear all the uh key value pairs inside a map then we use close to close a channel to send a broadcast signal
[49:44] across all the go routines then we use delete a particular key value from a map then use recover to recover from a panic
[49:52] uh in a go program then we have prints etc etc a lot of function that go provides Us by default next up exported
[50:00] identifiers an identifier may be exported to permit access to it from another package in an identifier a
[50:07] variable a type any of them are considered exported when we can access that identifier from another package an
[50:15] identifier is exported if both these are the two rules that needs to be satisfied if we were to consider an identifier to
[50:23] be exported first one is the first character of an identifi name is uni code uppercase letter the first character should be uppercase for
[50:32] example this function declaration this name of the function start with an uppercase P that's why this function ping is accessible outside of this
[50:41] package outside of this dbx package we can use this function outside of this package when we import the package with name dbx in same way the second rule is
[50:49] the identifier is declared in the package block or it is a field name or method name it has to be in the package block if it is inside any other function
[50:58] then we cannot access it it has to be inside package block the first character has to be capital letter and the identifier has to be insert package
[51:05] block those are the two rules which needs to be true when for us to consider an identifier as exported the next
[51:12] property is uniqueness of identifiers given a set of identifiers an identifier is called unique if it is different from every other in the set two identifiers
[51:21] are different if they are spelled differently they appear in different different packages are not exported otherwise they are the same so when we
[51:29] are dealing when we are writing code in our whole program there will be situations when we have two packages
[51:35] let's say we have package one and we have package two we have two packages
[51:42] and inside that we have two functions those functions are one inside package one we have a function called new and
[51:49] inside package two we also have a function called new now this says uniqueness of identifier this property
[51:57] basically says when do we consider two identifiers as unique across different different uh contexts so in this case
[52:04] since these two identifiers are in different different packages that's why they are considered unique there is no Clash happening here because it's in
[52:12] package one is in package two that's one condition they are in different different packages the second condition is if they are not exported so if we had
[52:20] another function called new here inside package one and we have another function n one with small n one with capital N
[52:28] then these two are considered unique there is no Clash happening here even though they are both in the same package so it's saying they are not exported
[52:36] second they are spelled differently obviously if they are spelled differently then they are different different identifiers so that's why they are considered unique so these are
[52:43] different different uh cases where two identifier are considered unique in different different contexts then we
[52:50] have constant declarations a constant declaration binds a list of identifiers the names of the constant to the values of a list of constant Expressions the
[52:59] number of identifiers must be equal to the number of expressions and the nth identifier on the left is bound to the value of the N expression on the right
[53:06] now if we take this example we have a constant declarations and we have different different fields inside that what it's saying a constant binds a list
[53:14] of identifiers we have a list of identifiers each value in the right is assigned to the each value in the left or obvious reasons okay and this and
[53:22] here we have some examples of how we can declare constants with different different syntax if you have one constants we can declare it like this
[53:29] const the name of the identifier and the data type and we can pass the literal
[53:36] then we can also do it like this without passing any type and the type is automatically derived then if you want
[53:44] to declare more than one constants in the same sequence then we can use this syntax we can write con we can start and
[53:52] braces we can end the braces and inside that we can write each constant we can declare each each constant in a different line that's what it's doing here one constant and this is second
[54:00] constant then we can also declare constant like this we can just write commas and each value on the right will
[54:07] be assigned to each value on the left in this order so three will be assigned to a four will be assigned to B and who will be assigned to C and same way we
[54:16] have another syntax like this where we can use constant to initialize it since we have this constant called Iota using
[54:23] which we can generate a sequence of constants we can write it like this we can write const and inside these braces we can
[54:31] initialize a couple of constants and you only have to initialize the first constant field with Iota and all the
[54:39] subsequent Fields will be initialized with the next value so this will be zero this will be 1 2 3 4 5 6 7 and these
[54:47] ones are exported because the first character is capital letter this is not exported because the first character is small then what is iota
[54:57] within a constant declaration the pred declared identify Iota represents successive untyped integer constants this is basically a sequence generator
[55:04] this value is the index of the respective conp in the con declaration starting at zero it can be used to con a set of related constants Iota is
[55:13] basically a constant uh sequence generator we can write it like this we can omit Iota from the next two values
[55:19] then C 0 will be 0 C1 will be 1 C2 will be two and similarly we have different different operations with Iota next up
[55:27] we have uh type declarations how do we declare a type so a typical type declaration falls under two categories
[55:35] one is an alias declaration and one is a type definition Alias is basically taking one type and assigning that type
[55:43] to another name so this these are called aliases in the same way this is called an alias we already have this type and
[55:50] here they are declaring another type for different different reasons it can be for readability reason for or restricting the meaningfulness of that
[55:59] type inside your project domain for example if we just use int6 in these
[56:06] cases then it does not make any sense it does not provide any documentation value for that reason we can take this
[56:14] underlying type of int6 and we can name this that we are creating a type which is an in6 but it is named email
[56:21] verification kind this is an alias because we are naming one type or another in the same way we have type definitions where we are creating new
[56:29] types and examples for those are we can create a new type struct with this syntax we can create a new type with
[56:38] this syntax and we can create a new type for interface with different different method signatures these are called type definitions a defined type may have
[56:47] methods associated with it does not inherit any methods bound to the given type but the method set of an interface type or of elements of a composite type
[56:55] remains unchanged V is saying a a defined type when we Define a new type
[57:02] whether it's an alias or it's a type definition it can have different different me methods associated with it we've already seen methods and how they
[57:10] work so let's move on from here and then we have type parameter declaration type parameters are basically used in case of
[57:18] generics and this is the syntax for type parameters we have the type parameter name and then we have the constant the name and the constant that's the syntax
[57:27] type parameters follow how and when a type argument or a type parameter satisfies a type constraint a type
[57:34] arguments T satisfies a type constraint C if T is an element of type set defined
[57:40] by C okay obviously that is if T implements C because the conent C is an
[57:47] interface if the type T implements this interface implements this constraint which is C then we will say that t
[57:55] satisf the constraints so we here we have different different examples of when a type satisfies a constraint if we
[58:03] have a type called int and our constant says an interface which has an underlying type of integer an underlying
[58:11] type not the strictly integer type and underlying type of integer in that case it is satisfied in implements interface
[58:18] integer since the type is integer it satisfies this so this one is satisfied similarly if the type is string the con
[58:26] is comparable since strings are said to be comparable string implements comparable strings have the property where we can use double equals to we can
[58:35] compare two strings with each other that's why strings satisfy the property comparable if you have a bite slice and the constraint is comparable it is not
[58:43] satisfied because slices are not comparable you cannot use equals to to compare two slices similarly we have
[58:50] different different types and different different constraints and when they are satisfied and not satisfied moving on to variable declarations and this we have
[58:58] already seen how what are the different different ways we can declare a variable so these are different different syntaxes we can declare a variable with
[59:07] VAR and we can provide a type and in this case as you already know the value of the variable I at this point will be
[59:16] zero because the type is integer and we are declaring with bar this is initialized with its zero value and the
[59:24] zero value of an integer is zero similarly we can declare multiple variables with VAR and if we provide the
[59:31] type at the end then this type will be associated with all the three variables U V W similarly we can omit the type and
[59:40] we can just write VAR the name of the variable and we can provide an initialization value in this case we are providing zero so it most probably be
[59:50] inferred as an INT 64 or depending on your operating system in 32 similarly with this syntax we can initialize
[59:56] multiple variables with the comma separator we can also declare variables in a group with the braces we can write
[60:05] bar we can start and end braces and inside that we can declare different different variables with different different syntaxes this is the one type syntax and the second line is different
[60:13] types of syntax then it says that if a type is present each variable is given that type otherwise each variable is given the type of the corresponding
[60:20] initialization value as I said the programming language go can infer depending on your initialization value
[60:27] it can infer what appropriate type to assign to that variable that's what is saying here if you do this then D is
[60:36] float 64 because the return value is of type float 64 and if you do this I is of type int because 42 is an integer
[60:45] similarly other types now we have one other way of declaring a variable which is short variable declaration which we
[60:53] declare using this syntax which is a column and equals to okay and that's what we are doing here we declaring two
[61:02] variables IJ and we are sending these values 0 and 10 similarly we can do short variable declaration with any
[61:09] other type data type we can do it with function we can do it channels we can do it with other function calls and etc etc now moving on what does a function
[61:18] declaration look like we already know this we have the fun keyword we have the name of the function if the first character is capital then the function
[61:26] is exported outside of this package if it is not capital letter then it is not exported then we have parameter names and parameter names can be of different
[61:35] different structures if these two dat types are the same then we can omit the type from the first parameter and we can write the type at the end similarly a
[61:43] function will have a return type and if the function returns something we have to provide a return type at the top and then we start a CIS end the C and
[61:51] whatever we write inside this inside the function scope that's pretty much all that is to it in function declaration then we have method declaration each
