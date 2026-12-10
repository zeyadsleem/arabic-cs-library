---
title: "Files, formats and which value wins"
lang: en
chapter: configuration
slug: files-formats-and-precedence
order: 58
source: "https://www.youtube.com/watch?v=GR9NtirPXyc&t=1260s"
---

> **Lesson video**
>
> [17. Production-grade Configuration Management](https://www.youtube.com/watch?v=GR9NtirPXyc&t=1260s)
> — from 00:21:00 to 00:29:00 of the recording.

[21:01] files and load it in our environment instead of us doing it manually with export. Similarly, if you're not in a local environment, let's say you are deploying in some kind of containerized environment using Kubernetes etc etc. So those technologies also have support for loading your environment variables while
[21:23] they are deploying your application. So this is the workflow that happens when you deploy it in a cloud provider using environment variables. The deployment triggers at a particular stage it fetches all your environment variables from any kind of service let's say from vault which is from hashiorp or
[21:44] something like this parameter store or azure or google secret manager any cloud provider which gives this feature of secrets management it fetches for it fetches from all these cloud providers and it loads that in your environment. And then when your application starts, it takes those environment variables and
[22:05] it functions whatever way it is supposed to function. That is the most common storage we have for our configurations. The second kind is files. Now in files we have different different formats. We store configurations either in JSON but these days YAML is more famous for
[22:27] storing configurations. One of the major disadvantages of using JSON is you cannot add comments. JSON does not have support for comments. That's why most people will use YAML. There you can add your configuration and you can also add different different comments so that it's easier for your team to share
[22:45] knowledge. We also have a newer standard which is toml file. This is also pretty heavily used for managing configurations. So if we were to take a look at a real world codebase. So this is some okay this is an example of AIA. This is a authentication provider
[23:06] technology. This is a Golang application. As you can see this have all these go files. So here you can see we have a configuration.yamel file and there are different different values. We have server we have log level. debug, storage, our notification related details, identity related details, our
[23:27] regulations, session related details and all these things all of them are stored in a single YAML file. And if you were to search for config then in the results you can see we have config.yamel in a lot of different different places. This is from incubator answer is also another
[23:47] famous open source reposit from Apache and you can see they also have some fixed configurations for app settings that we just talked about application related settings like your which port your server should run on the databases for local environments they are using SQLite and the swagger UI config UI
[24:09] config. So storing your configurations in a YAML file is pretty common in most of the opensource repositories. Moving on, we also have evalu.
[24:27] But we also have dedicated tools like console or etc. these cloudnative tools. We also have access to them. Depending on your use case, you can use any of them. Key value stores are pretty lightweight and pretty simple to make use of as compared to other complicated
[24:46] and hierarchical data structures for config management. This acts mostly like your environment variables. Then we also have dedicated cloud providers cloud here majorly we have hashore vault. Then we have AWS parameter store Azure key wault all these different different providers. If let's say we take a look
[25:09] at Aship or Walt, you can explore all these different different services which are dedicated for config management your secrets management that most companies use because we have deployment set up in a distributed manner. We have Kubernetes, we have autoscaling and we also sometimes make use of different
[25:29] different cloud providers at the same time for our scaling needs. So having our all our configurations in a centralized manner in a tool something like hashikov's vault which already is ready for all these different different environments. They already have dedicated support. They already have
[25:46] dedicated docs and everything to make the integration as easy as possible. Using a external provider makes a lot of sense if you are running a big user traffic in production. But most of the time we also make use of hybrid strategies. Let's say we have a file
[26:02] where we load all our configs and construct a runtime application settings. And when we are in this loading phase, we might fetch our configs from different different places. In the first priority, we might fetch from AWS parameter store. Then we might also have a config. DAML. Then we might
[26:21] also have some environment variables. So we can predecide that which of these should have the higher priority. And depending on the environment we can load those configs conditionally depending on the priority and the environment. So that's all about different different stoages for storing our configs. Now one
[26:41] question we have is why do we have different different configs depending on the environment that we are running on. And the answer to that is pretty simple because each environment has a setup priorities that the other environment does not need or it should not have. For
[27:01] example, if we are running in a dev environment, whether it is your local in a dev environment, let's say in your local environment, you are running on local host, then our number one priority is developer productivity and our debugging capabilities. so that we can
[27:19] work faster and we can catch issues faster. Similarly, if we are running in a test environment, we trigger a GitHub action and it prepares some kind of testing environment where we can run different different integration testings or unit testing or whatever testing setup that you have. Then in that kind
[27:39] of environment, our number one priority is automated validation and quality assurance. Similarly, staging environment. Staging environment is basically a hosted version of our application that is as that works and functions as similar to our production environment as possible so that we have a clear idea what our production
[28:02] environment is going to work like and we can make changes fix issues and debug issues accordingly. So that is the priority of the staging environment. Similarly the last one in our production environment the number one priority is reliability and security and performance. So we create our configs
[28:25] keeping these priorities in mind and that is the reason our configs are loaded in different ways. They are stored in different ways and they are different in their values depending on which environment that we are running in the application code. Of course, it remains the same, but depending on the
[28:43] config, the behavior of our application changes and that is exactly what we want. Without changing the code of our application, which we might have to do if we are hard- coding things, but since we are centralizing our config management, we will never have to touch
[28:59] our application code. We can make
