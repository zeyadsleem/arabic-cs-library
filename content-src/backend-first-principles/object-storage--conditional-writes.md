---
title: "Conditional writes and silent overwrites"
lang: en
chapter: object-storage
slug: conditional-writes
order: 94
source: "https://www.youtube.com/watch?v=Ie0TjKI9cDI&t=3800s"
---

> **Lesson video**
>
> [24. Object Storage: Everything You Need to Know, Part 1](https://www.youtube.com/watch?v=Ie0TjKI9cDI&t=3800s)
> — from 01:03:20 to 01:10:30 of the recording.

[63:22] reasons there is a lot of buzz around write ahead log on top of S3 these days on Twitter. if you're active there and a lot of distributed systems building on top of S3 is because of this single feature which is conditional rights and this is pretty recent for the last
[63:40] almost 20 years object storage had no such behavior of compare and swap. So for an upload request or a put request for a file or an object it always overwrote any existing ones. So if two different processes wrote to the same key at the same time, one of them would
[63:59] silently win and the other one would fail. And that is not a problem. But the problem is there was no way to detect the failure. There was no way to find out which of the two process actually was successful. There was no way to
[64:14] define this condition programmatically. That only write this if does not already exist. only write this if it does not already exist. So that that behavior changed in 2024 when S3 added the feature of conditional rights. Now you can send an upload request or a put
[64:34] request with a header called if none match and set the value to star which means that create this object only if this key does not already exist. If it does exist, you get a 412 status code which means precondition failure instead of it silently overwriting any existing
[64:54] ones. There is also another header called if match which takes an e tag and you will use this one when you want to express the intention of replacing the object only if its current content is still what I read. And that expression helps us implement the compare and swap
[65:14] operation that we talked about earlier. So to explain a very simple scenario when you might need the if match header, let's imagine there are two clients, client A and client B. Client A reads the object from S3 and S3 gives it a unique E tag with some kind of
[65:32] fingerprint. So imagine it as some kind of ID. So client A modifies the file locally. then sends a write request let's say a put request which contains the if match header with the value of the original E tag it got from S3 when it reaches S3 what does S3 do if the
[65:52] object's E tag it is sending matches the E tag S3 also contains it will be a successful operation and S3 will commit that update and it will generate a new E tag for that but in the meantime while client A was working on the file locally
[66:10] and before client A's request reached S3, if client B also updated the same file, client B's update request reached the S3 before client A's request reach S3. In that case, S3 has already updated that object's E tag with client B's request. And because of that, client A's
[66:31] put request will fail with a 412 status, which means precondition failed. And what exactly is the benefit of this whole interaction that we talked about? Previously, depending on whose right request reached S3, either client A's or client B's, their right would have persisted. The client whose right
[66:50] request reached S3 earlier would have lost their right. Now since we have this condition, client B's data which would have been lost without this comparent swap feature is secure because S3 protects it using this whole if match header and E tag. If we take a look at a
[67:07] demo here using AWS CLI, the same command that we're tying the first one returns 200 and an E tag here. The second one when we try the same request now it returns a 412. Why? Because in the earlier one the object was already created. But since we are attaching this
[67:29] header which is if none match with star we are saying that only upload this object if it does not exist in the object storage. And since it already exists because of the earlier command it throws us the 412 error right in the next line. And this 412 error that you
[67:50] are seeing this is a huge deal. This is what we call as a distributed lock in a distributed file system concept. This whole interaction this is a huge deal for distributed systems as I have already mentioned and a lot of systems built on top of S3 depend on it because
[68:08] of these two headers which enable the conditional write property. Object stories now has a primitive on top of which you can build the whole coordination interaction and because of that people are doing a lot of different fancy things on top of object storage like distributed systems and leader
[68:28] elections and even databases are using object storage for their write ahead logs. Why? Because now you can guarantee that exactly one writer wins because of this whole conditional write property and that is the number one requirement for a right ahead log. On top of that
[68:47] combined with the strongly consistent property that we just saw of object storage they are perfect for being the storage of a right ahead log. So for the sake of this video to make it easy to visualize the scenario the immediate use for us is far simpler. So what is the
[69:06] immediate value? Now you can guarantee that an upload by any client by any user never silently corrupts any existing object which in turn protects you from the whole duplicate key bug that we talked about earlier. One disclaimer in the cloud market there are a lot of
[69:24] object storage providers and a lot of them claim to be S3 compatible. That is one term that you will hear a lot in the object storage ecosystem. S3 compatible. What that means is in one line that roughly speaking that they support the same protocol as AWS S3. For example,
[69:47] Cloudflare R2 is called S3 compatible because you can use the AWS SDK to interact with Cloudflare's ecosystem. Cloudflare R2 to be precise. That is what people mean when they say S3 compatible. The S3 compatible does not always mean that they support this critical feature which is conditional
[70:05] right. For example, back blaze which is also a very famous consumer object storage provider but it does not support conditional write even though it is S3 compatible. So before depending on this critical feature you need to check the documentation to see whether even though
[70:25] they are compatible the object storage has the conditional feature or not
