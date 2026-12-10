---
title: "Object storage setup"
lang: en
chapter: part1
slug: object-storage-setup
order: 5
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=1015s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=1015s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[16:58] we'll be using Seala's object storage for our document upload for our task attachments. Now after you sign up with

[17:06] your account in Savala, you'll land here in the dashboard and you can go to object storage. I already had an object storage created, but you can create a

[17:15] new storage. Let's name it tasker. The location I'm selecting Asia Pacific because I'm from India but depending on

[17:22] your location you can select whatever suits you best. Now let's create and let's go inside tasker and after this

[17:30] can go to settings and these are all the information that we need to connect to our instance our object storage instance

[17:37] so that we can upload files download files etc. So we'll need the bucket name. Um

[17:45] okay the keys are missing here. So let's just paste the keys first. These are the keys that we need for accessing our object storage or seala object storage.

[17:55] Now, Seala behind the scenes it uses Cloudflare R2 for its object storage needs and Cloudflare R2 is a S3

[18:04] compatible object storage which means that you can use the SDK provided by AWS and you can connect to your Cloudflare

[18:13] R2 instance and you can perform whatever upload download task that you want to perform which means that Cloudflare does

[18:21] not have to create its own SDK Since it is completely compatible with AWS SDK

[18:28] and since seala uses cloudlet R2 behind the scenes, its object storage instance is also compatible with S3's SDK. That's

[18:36] why we are using AWS SDK to interact with our seal object storage and we are also naming it AWS in case in the future

[18:44] you want to migrate to S3 or something it won't be a big huddle. So these are the keys that we'll need the region which will be ape and the bucket which

[18:53] we just and the bucket name just copy here and paste the endpoint URL just copy that paste the access key and the

[19:03] secret key this is the access key and this is the secret key and that's all the information that we need to connect

[19:11] to our object storage using AWS SDK to seal object storage that's pretty much all the accounts that we need to

[19:19] integrate with. So I think that pretty much wraps up all our needs. So let's just see what are the environments that we are using. The env field is local
