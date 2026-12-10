---
title: "Config in the environment, services attached"
lang: en
chapter: twelve-factor
slug: config-and-backing-services
order: 114
source: "https://www.youtube.com/watch?v=2_fcv3-XfN4&t=1900s"
---

> **Lesson video**
>
> [28. The Twelve-Factor App](https://www.youtube.com/watch?v=2_fcv3-XfN4&t=1900s)
> — from 00:31:40 to 00:48:20 of the recording.

[31:45] these things called properties files ruby on rails had config slash database dot yml
[31:53] every framework they had their own format and pretty much all of them at some point or
[32:00] another they used to get committed into the source control and credentials used to get leaked If we look at our own code base, one of the code bases that we wrote for one of
[32:13] the videos in this channel, which is called Tasker, which is a task management app. If you look inside the config package, it declares the whole configuration, the whole configuration as one Go struct. The server block, the database block, authentication, Redis, the email integration, AWS,
[32:32] observability, cron, a block for each one of them. So in total there are like 38 config values and all of them are loaded from the environment
[32:43] variable. And we also have a prefix called Tasker. Tasker server port, Tasker database host and so on. And in the Git tree also, it will show that the configs themselves, they got changed
[32:58] a lot of times while the application was getting developed. When we were adding new integrations or new timeouts, new hosts. But the code that reads all these values, that barely changed. That is exactly what the factor expects, which is, config should keep changing across
[33:19] different deployments across time but the code should not things which have two different rates of change they should not live in one place in the 2011 version of the document
[33:32] it Warns that you should not group configs into named environments.
[33:39] For example, config slash environment slash staging dot rb, then production dot rb and so on. For development, test, staging, production, etc. why because it does not scale when you keep adding more and more environments for example let's say someone needs a new deployment that is almost like staging but they need to
[34:02] point at a different database let's say for a pr branch and because of that every time someone adds a new deployment a new environment you keep adding more and more code as compared to what the factor says that the config should be individual and granular and
[34:20] each one should be an independent environment variable and it should never correlate with the mode names and you should always compose a new deployment by setting the values not by choosing what mode it is running in and in the rewrite also in the modern version
[34:37] also it says that environment variables are granular controls and they should never be grouped together as environments now comes the controversial part here for environment variables which is environment variables are a very good use case or a very good medium when we are talking about something like a database host name but what about the password
[35:01] are environment variables still a very good candidate for a high security credential
[35:08] like a database password So in 2017, Diogo Monica, who used to run security stuff at
[35:17] Docker, wrote a very famous article in that it says that you should not use environment variables for password. Why? Because the environment leaks eventually. For example, if your app starts new child processes inside that, then each one of them
[35:36] will inherit the whole environment. So if you trigger some kind of shell command, then all your secrets will go there, will get leaked there. In tools like crash reporters or debug pages, they have this pattern where they print
[35:54] the whole environment. since it is a debugging environment on top of that if you are using linux the environment of a particular process is completely readable depending the person has the right access
[36:09] at proc slash pid and there are various tools that also log it so the right pattern here
[36:16] when it comes to secure credentials is there should be a separate secret manager service and your app reads all those sensitive credentials from the secret manager when it is starting up when it is booting and it keeps all of that in memory not in a separate place
[36:35] in the operating system so where do we stand here the core advice of the factor which
[36:42] is the config should strictly be separated from the code that itself is non-negotiable
[36:49] it was non-negotiable then and it is still non-negotiable and the prescribed mechanism which is environment variables that is the right default Especially for everything that is not a secret, that is not a high security credential. But if you are dealing with secrets, if you are dealing with credentials, that should
[37:09] not be the default all the time. Of course, if you are working solo or if you are working in a very small team, then any kind of environment variables that are injected by your platform's secret feature, that
[37:26] can be fine. I mean, that is obviously better than keeping the credentials committed in the repository.
[37:34] But as you grow the product, as you grow your company, as more people join your company, the no-brainer path is always a secret manager for all your credentials. Something like Vault or if you are using AWS, something like Parameter Store. During the starting phase of your application, you will fetch all those credentials.
[37:56] and you will store it in memory and periodically you will rotate those credentials and you will also audit them and all those best practices when it comes to security factor four treat backing services as attached resources What is a backing service?
[38:14] Backing service is anything that your application consumes over the network for doing
[38:22] any kind of operation. If we look at our day-to-day tech stack, then our database, something like a Postgres
[38:30] service, that is a backing service. similarly your redis instance or your queue your background service or your smtp service
[38:40] that sends your emails or your object storage service something like s3 which you use
[38:47] to store your files or any third-party api like a payment provider so if your app talks
[38:54] to it over the network through some protocol then it is called a backing service Now, what is the rule? Your code base should not make any distinction between a backing service that you run and a backing service that is run by someone else, some other company.
[39:12] To your app, all of them should be treated as an attached resource, which is reachable
[39:19] through a resource handle. What is a resource handle? A resource handle is basically the URL plus the credentials. And in the previous factor, we have already discussed that this thing should live in your config, not in your code. So simply speaking, what this rule is saying that it does not matter whether you are
[39:42] running your database inside a container, your Redis instance inside your local container
[39:49] or AWS, your Postgres inside a local container or AWS RDS. You should not give any special treatment in your code to handle that. The code should be the same. It does not matter what service that you're using and which environment that you're using. The only thing that should change is the resource handle itself.
[40:12] Resource handle means the URL to connect to that resource plus whatever credentials that come with it. And to test this pattern inside the codebase in the 2011 text of the 12 factors document,
[40:26] they give you this test where they say that, which I already mentioned, you should be able to switch your local Postgres URL by any of the managed service.
[40:38] Let's say something like Neon or PlanetScale or Superbase, anything or even Amazon RDS
[40:46] without changing a single line of code. The only thing that should change is the resource handle in your config, not your code. If that is true, then your application sticks to this factor. So what exactly does this resource handle that we keep talking about looks like?
[41:03] If we take a Postgres resource handle, this is what it looks like, which has five parts.
[41:10] First, the scheme which says Postgres to imply that it speaks the Postgres wire protocol.
[41:18] Then comes the credentials, user and password. Then the host, then the port, which the default port is 5432. Then comes the database name. so this one string it has everything our application needs to attach this resource or
[41:36] to talk to this resource to communicate with this resource in 2011 this factor was considered
[41:43] very eccentric when these heroku people said that the database is somebody else's computer
[41:50] and your app just communicates to it using a url which is true even during those times
[41:58] but that was not the standard the standard was still that for most people the server
[42:06] and the database both of them were running in the same machine so this idea that your database lives somewhere else than your server this was not something people could relate to fast forward to a decade and a half this is one of the most common patterns that we
[42:25] see in every single code base in fact your server and database running in the same server
[42:32] instance is considered a anti-pattern when it comes to scaling It does not matter what database that you use, whether RDS or Neon, PlanetScale or even other services like for
[42:45] Redis also we use managed red instance, for object storage we use S3, for emails instead of custom SMTP service used managed services like Resend. So this factor aged very well. In fact, this was kind of a prediction compared to how the world was running during those
[43:05] times. then factor five strictly separate build and run stages to understand this we have to
[43:13] talk a little bit about cicd pipelines what typically happens in a pipeline roughly speaking
[43:20] there is stage one which is called build in this stage the pipeline the runner the program that is trying to build your application trying to deploy your application it takes your code by doing some kind of git pull or some transfer operation at a particular commit
[43:40] since that is how deployments work these days it does not happen through ftp or file transfer through ssh or anything everything happens through source control which means Commits are the primary drivers of any deployment or build. So for a specific commit, we pull the code for that commit.
[44:02] We fetch all the dependencies from the manifest file, which we mentioned in factor 2. Then comes the compiling phase if it is a compiled language. Then we produce one executable bundle or executable binary. In the document, if you see this binary, this bundle is called a build.
[44:21] So if it is a compiled language like something like Go, then it is a single binary. But if it is a interpreted language, something like a Node.js app, then it is the whole app plus its node modules, which it needs to run. so in the container world in the docker world this is an image and the key property here
[44:42] is a build should only contain the code and its dependencies it should not contain the
[44:49] configuration the config that we talked about then comes stage two which is release which
[44:56] takes the build the binary the bundle which got produced in the previous stage in stage one then it combines that with the deployments config depending on which deployment it
[45:08] is whether it is staging or production or test or a particular pr preview whatever deployment
[45:15] it is for that deployments config and the result that we get from these two is what we call a release so an exact build plus the exact config that is ready to run so a build
[45:30] combined with our production config is our production release same build combined with a staging config is our staging release Then the last stage, which is the run phase. What does it do? It takes the previous result, which is the build, the binary, plus the config, and it
[45:50] starts, it launches a process from that release. That's a whole rough mapping of what a CICD pipeline does. But why exactly does this factor exist? Why are we being so strict about separating these stages? There are primarily two benefits. The first, since a release is just a build plus a different config, the builds themselves
[46:17] are immutable, which means if you want to do any kind of rollbacks, then that costs you nothing and it is instant. The document also says that the releases, they should be an append only ledger, which
[46:32] means they should not be modified. They should not be updated. They should only get appended every time and every release should have an ID, a timestamp or some kind of incrementing number and a release should not be changed once it is created.
[46:49] If you want to imagine a scenario, let's say in the afternoon for your code base, you
[46:56] build at commit 97 with the current config and you push a release, which is release number
[47:03] 100. Then after two hours, someone rotates the database password for some reason. So the config changed. Then that becomes a new release, which is 101, which has the same build for the code
[47:19] itself, but the config is new. similarly after two hours again you deploy some new code you make some new changes or you merge some new prs then you push release number 102 which changes your build itself
[47:35] not the config but once you push that release which is 102 You see in your dashboard
[47:42] that there are a lot of 405 errors in your dashboard and some of your users are complaining
[47:49] in your Slack channel. So instead of trying to debug in your production what exactly is going wrong while your customers are screaming in your Slack channel, what you do, you rerun the release for 101. the release which was working fine before you pushed your new code and since we said
[48:08] that builds themselves are immutable that release only takes a few seconds to go live
[48:15] once your production is back to stable you take the bad build the bad release And you
