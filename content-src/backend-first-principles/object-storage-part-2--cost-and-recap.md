---
title: "Cost, durability and the recap"
lang: en
chapter: object-storage-part-2
slug: cost-and-recap
order: 100
source: "https://www.youtube.com/watch?v=iWrVCxexUWY&t=2700s"
---

> **Lesson video**
>
> [25. Object Storage: Everything You Need to Know, Part 2](https://www.youtube.com/watch?v=iWrVCxexUWY&t=2700s)
> — from 00:45:00 to 00:49:35 of the recording.

[45:00] something I want to cover in a architecture video. So you should refer to the pricing page and all the stuff. Okay, I think that's pretty much all I wanted to cover about object storage. So let's do a recap since it's been a pretty large video in two parts. Object
[45:17] storage exists because our local file system, local file storage does not really scale. And object storage scales by giving up this very important property which is called mutability which means no editing in place, no rename, no folders, no locks and in exchange for effectively infinite
[45:40] capacity and what AWS calls as 11 9 of durability and a complete HTTP interface. All of these are provided in exchange. Then an object is a key, some bytes and some metadata in a completely flat name space which is your bucket. Folders in object storage are just a group by
[46:05] operation on a string. Always generate the key yourself. Put high entropy strings in the front. try to encode, try to store ownership information inside them and set your metadata during write time because you can't update the med without rewriting the whole object. Behind the scenes there is a metadata
[46:30] plane and a data plane. Durability comes from this famous technique called as erasure coding which is used by these object storage providers which is a cheaper and stronger strategy compared to replication. Next durability does not mean backup. Backup means versioning and replication which you have to explicitly
[46:57] do which is not provided to you by default. Never issue, never run a list request on top of the bucket unless you know what you're doing. So if you are doing list request just to see how many files or what are the files your user
[47:13] contains then that is wrong. Always keep your database for that kind of information. Your database should record what are the files available, what file this user has. In object storage, you fetch that exact file back. You don't look what are the things that are
[47:31] available for uploads. Small files can go through your server as long as you stream them and you have a limit on the body size. Large files should go directly from the browser with something called as pre-signed URLs. And always use pre-signed post URL with a content
[47:50] length range and never a plain pre-signed put request because a pre-signed put request is a unlimited write capability and someone can abuse that if they want. Always record the intent of the client of your browser in your database before the upload starts. And once the upload finishes and your
[48:13] client calls the complete API, you verify the whole thing with a head object call and then you run some kind of background process to clean up whatever things that are abandoned. For large files, multiart upload where you start create the parallel parts and you
[48:31] complete and you do the whole browser server and S3 operation. Always compute your part size from the file size dynamically instead of always using the default. Don't trust the E tags on multiart objects and always use the abot incomplete multiart life cycle rule on
[48:54] every bucket that you ever create from day one. For downloads, never use your server as a relay or a proxy. Always use a pre-signed get URL and try to use CDN with a cache with a private bucket pattern which works very well in a lot
[49:13] of cases. Range requests are how we do different kinds of seeking operation. We can do resuming and parallel download and all this stuff and object storage natively supports that. For videos, we try to segment it and we have specialized players to adapt based on
[49:32] the segments. That's pretty much the
