---
title: "Range requests, resumable downloads and video"
lang: en
chapter: object-storage-part-2
slug: ranges-and-streaming
order: 101
source: "https://www.youtube.com/watch?v=iWrVCxexUWY&t=2400s"
---

> **Lesson video**
>
> [25. Object Storage: Everything You Need to Know, Part 2](https://www.youtube.com/watch?v=iWrVCxexUWY&t=2400s)
> — from 00:40:00 to 00:45:00 of the recording.

[40:01] very high quality file and that whole thing happens with a technique called as segmented streaming using formats like HLS or DASH. So there what you do you transcode. Transcode basically means converting the internal formats of the video for our own purpose for different different use
[40:24] cases. So you transcode the whole original file into different kinds of qualities. After that you chop you cut down each one into different segments of a few few seconds and in the end you write a manifest file which records whatever that you did and all the
[40:47] mappings for those files basically the listing. Now in the client side when the player the video player whatever that you're using it fetches the manifest first and then it starts fetching the segments one at a time and between these segments between fetching these segments
[41:05] it measures its own download speed how long it is taking to get all these segments and depending on that it decides whether to fetch a higher quality segment or to drop down to a quality depending on how long the last segment took to fetch. That's what we
[41:24] call as adaptive bit rate. You might have heard this phrase a lot when we are talking about videos and audios and streaming and all this stuff. But the the interesting part, the useful part here is nothing really changes from your object storage side. You are still
[41:42] storing the same file. The segments themselves are objects and the manifest file that we just talked about which lists all those segments and maps them that itself is an object. So the object storage plus a CDN if you combine both of them you have pretty much everything
[42:01] you need for building your own video streaming platform. But of course the the hard engineering part here is the whole transcoding pipeline and the background job that gets triggered every time someone does an upload to start this whole transcoding pipeline. The whole cues and workers and all of these
[42:24] things. So that is where the core engineering lies not the serving part. The serving part is already solved by major object storage providers and CDNs. So if this video streaming this video serving is is a just a small feature of your product then you should go for a
[42:44] hosted video service something like Mox or Bunny Cydian those two are the ones I have used and you let them do all the transcoding or whatever that we discussed the the hard engineering parts but if you are building a streaming platform yourself the video streaming is
[43:03] the 90% of the platform then you have to build the whole pipeline yourself to make the cost make sense. Now let's talk about money because the pricing model of what you're using which service that you're using it affects your architecture a lot. So all in all there
[43:21] are three different things that you are built for that you pay for. First is the storage which is measured as per gigabyte per month. That is the number one. Then comes operations which is per request. How many requests that you are making to the object storage. And in
[43:40] requests also the writes the the put requests or any kind of mutations that you are doing deletes or whatever they are roughly 10 times more expensive as compared to reads which is just getting the object doing a get call to fetch the object. And the last one is egress.
[44:01] Egress is the term you'll hear a lot in cloud architecture. Egress basically means all the data that is going out of your cloud provider. So whenever users or you request files from the object storage that is going to be counted under egress because the file went out
[44:23] of the object storage of the cloud provider and that is one of the reasons services like Cloudflare Cloudflare R2 which is another very famous object storage provider. It is very famous because it provides free egress which means it does not charge you a single
[44:43] rupee or a single scent. Does not matter how much data that you fetch from your object storage which is a huge deal if if your app requires that kind of volume and the whole cost thing keeps changing every few years. So that is not
