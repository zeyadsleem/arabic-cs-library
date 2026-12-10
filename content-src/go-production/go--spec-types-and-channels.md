---
title: "Maps and channels"
lang: en
chapter: go
slug: spec-types-and-channels
video: DlRXQNOK4m8
start: 1802
end: 2606
source: "https://www.youtube.com/watch?v=DlRXQNOK4m8&t=1802s"
---

[30:06] which internally uses a hashing algorithm and buckets to provide constant time operations for inserting
[30:14] deletion and accessing different keys and values inside a map right and Maps follow this syntax you have to define
[30:23] the type of the key and you have to define the type of the value and the for what type of data types you can use in
[30:32] key are this the comparison operators dou equals 2 and not equals to must be fully defined for operators of the key
[30:39] type so those key types should be comparable using these two operators then only we can use that data type as a
[30:46] key of a map and if the key type is an interface then the underlying type underlying Dynamic type of that
[30:54] interface should have this property of equals to and not equals to and we can find the number of elements inside a map using length we can remove
[31:02] the element using delete and clear clear will delete all the elements of a map a new empty map is made using the buil-in
[31:10] function make okay we can use the built-in function make to initialize a map so if we use the second argument
[31:19] which provides a capacity of a map so how many elements even though we can dynamically extend the size of the map
[31:26] but if we Define the capacity of the map while initializing then we can prevent some deallocation during the runtime of the
[31:35] program if we know the capacity of the map that we need beforehand right we can use this make syntax to initialize a map
[31:43] with a capacity or we have to use initialize a map using the literal syntax we should never initialize a map
[31:50] using V unless we know what exactly what we are doing because if we initialize a
[31:57] map using the VAR syntax then when we try to assign some element into the map
[32:04] we'll get a panic error because when we initialize a map using v a memory is not assigned the value of the map is nil so
[32:13] either we have to initialize a map using make or the literal syntax then we have Channel types channels as you already
[32:20] know are basically tunnels which are used by two different go routines
[32:29] to send data to each other using channels so go has very good support for
[32:36] concurrency which are implemented using go routines and channels in a very nice way so we can spin different different
[32:44] go routines from the main go routine during the runtime of our program and those go routines can communicate with
[32:50] each other using this construct called channels so they can send signals to each other they can send data to each other using channels and go promotes
[33:00] this philosophy that you should use communication as a means of implementing concurrency instead of sharing memory it
[33:08] should depend on communication and channels are the way which goutin use to communicate with each other and this is
[33:16] the syntax that we use for initializing a Channel or declaring a channel it has
[33:23] the keyword Chan here we also have an operator which looks something like this and the use of this is basically if we
[33:31] Define this so either we can declare a channel using this without any operator
[33:39] now this channel can be used to send and receive values of type T we can send and
[33:47] receive of values of type T using this channel but if we declare a channel using this syntax if we add this
[33:54] operator after the keyword Chan then this channel can only be used to send
[34:01] this data type whatever the data type that we have provideed which is basically means this is now a sending Channel we cannot receive values from
[34:10] this channel we can only send values to this channel similarly if you put this operator on the left side of this
[34:17] channel now this channel is only for receiving values this is a receiving Channel and depending on what data type
[34:24] that we are writing here it can only send or receive data types of that type so in this case we can only send float
[34:33] 64 values and in this case we can only receive integer values similarly since channel is also a reference type we can
[34:41] initialize a Channel with some capacity beforehand and this will be a buffer
[34:47] Channel buffer channel has a q like Behavior where the sender can keep pushing values and it won't block unless
[34:56] the Q or the buffer is full so which has a very nice advantage in a producer
[35:03] consumer scenario and we can initialize a buffered Channel using make syntax you
[35:09] can provide some value the capacity is 100 which means we can send up to 100 values at a time without blocking the
[35:17] sending operation and we can use the buil-in function make to initialize this buffer Channel and this defines what is the behavior of blocking and
[35:25] non-blocking the capacity in number of elements sets the size of the buffer in the channel this is the size of the buffer how many elements the sender can
[35:34] send until it gets blocked if the receiver is not taking out values from the channel if the capacity is zero or
[35:41] absent if we don't provide any capacity if we just do make Channel integer and we end it here then it is an unbuffered
[35:49] Channel and the channel is unbuffered and the communication success only when both a sender and receiver are ready the
[35:57] communication is is only successful if there is a receiver on the other end receiving values from that channel the
[36:03] sender cannot keep sending values unless the receiver is taking out values at the same time so this is a blocking
[36:13] operation for a unbuffered channel otherwise the channel is buffered and communication succeeds without blocking
[36:19] if the buffer is not full or not empty a nil channel is never ready for communication by default if we
[36:27] initialize a channel using the VAR syntax it will have a value of nil that's why you should initialize Channel using the make syntax because a nil
[36:36] channel is never ready for communication a channel can be closed with the built-in function close and close is a
[36:45] way to broadcast a signal to all the go routines receiving values from the channel That this channel is now closed
[36:52] so you should do your cleanup operations or whatever that you want to do depending on the CL closing operation of a channel and close we don't necessarily
[37:01] have to call close close does not have anything to do with garbage collection or cleaning of memory etc etc we use
[37:09] close to only broadcast a signal to all the goutin that this channel is now closed you should behave accordingly it
[37:17] is not a cleanup operation it is a broadcast operation next up we have type identity which basically means when do
[37:24] we consider two different types as identical or different and the first rule is a name type is always different
[37:31] from any other type a name type an example as this we are creating a name
[37:38] or an alas for an already existing type which is an integer and this type will always be different than any other type
[37:46] including an integer type if we had a variable of type int then a variable of type notification channel will always be
[37:55] different than the variable of type int so a name type is always different than any other type
[38:02] including the one that it is inheriting from similarly we have different different rules for array slice struct
[38:10] pointer function types interfaces maps and channels etc etc for when do we
[38:16] consider them as identical for arrays for example we consider two array types are identical when they have identical
[38:25] element types and the same array length if the two arrays have the same length and all the elements inside those arrays
[38:33] have the same types then we consider them as identical in the same way for slices we consider them as identical
[38:41] when they have identical elements types when all of the element types of two slices are equal or identical then we
[38:48] consider them as identical slices for structs we consider two structs as identical when they have some same
[38:56] sequence of Fe Fields the field orders should be same for the two structs and all the fields should have the same
[39:03] names identical types identical tags and non-exported field names from different packages are always different yeah and
[39:12] similarly we have different different different different rules for all the data types that go has that you can go through and read more about there's
[39:21] nothing to understand here just uh you can read up on it and keep in your mind that when do we consider two types as
[39:28] identical okay moving on here there are some examples we are initializing some
[39:34] types A Z has the type of fly sub string then A1 we are assigning a z then for A2
[39:43] we have a type of struct then for A3 we have a type of int then for A4 we have a function then A5 we have another
[39:50] function different different different different types and these types are identical for these examples a 0 A1 and
[39:58] slice of strings because a z has the slice of strings A1 has the type of a z that's why a z A1 and the slice of
[40:06] strings all have the same type they are considered identical similarly we have other other examples next property that we have is assignability when can we
[40:15] assign one variable of one type to another variable of another type that is called assignability a value X of type V
[40:24] is assignable to a variable of type T if one one of the following condition applies V and T are identical this is
[40:31] pretty much the most important rule the type V and the type D the type V and the type D have to be identical then we have
[40:40] other conditions to check the assignability that you can read more on we won't uh be covering every single
[40:47] line of the language specification because as you might have already noticed this is pretty comprehensive it it covers all the behaviors of the
[40:55] language in different different scenarios so it's a waste of time if I just go line by line and cover every single
[41:03] point I'm just ging through it and pacing through it so that you know which parts to focus on and we have a sent
[41:11] understanding that overall on a high level these are the features that the language offers this video is by no means comprehensive so you should after
[41:19] going through this video or before going through this video it's very good if you can read up on this document you can just skim through it it's a language
[41:27] specification we have already seen all the major features of the language through examples in the previous video right this is just reading all the rules
[41:35] and understanding why things are they are there is nothing to understand here just reading up if you want you can read
[41:44] it or you can just watch the video and move on to your next resource next feature we are talking about is Method
[41:51] sets the method set of a type determines the methods that can be called on an operand of that type every type has a
[41:59] method set associated with it the method set of a defined type T consist of all the methods declared with receiver type
[42:07] T So methods that we have already seen if we want to search for example here we
[42:14] have this we have this type post status which is underlying type is integer okay we are defining an alas or a name type
[42:22] here of underlying type integer and the name is post status and and for this post status type we have different
[42:30] different methods one is martial text and another is unmarshal text here what it is saying a method set of of a
[42:38] defined type T consist of all the methods declared with a receiver type T we have a type T which is in this case post status and the method set of this
[42:47] type post status is all the methods that are defined using the receiver type T which means all the methods that have a
[42:55] receiver type of post status are the me method set of post status so in this case we have three methods martial text UNM marial text and
[43:02] name so this is the method set of type post status that's what it's saying here similarly method set of a pointer to a
[43:10] defined type T where T is neither a pointer nor an interface is a set of all the methods declared with receiver t or t so if you have a pointer receiver you
[43:19] can pass value receiver or pointer re to it right similarly other rules for methods moving on to blocks a block is a
