---
title: "Database configuration"
lang: en
chapter: part1
slug: database-configuration
order: 6
source: "https://www.youtube.com/watch?v=dfcyJQEckYU&t=1163s"
---

> **Chapter source**
>
> Video: [Part-1: Task Management App in Go (Database migrations, models and DTOs)](https://www.youtube.com/watch?v=dfcyJQEckYU&t=1163s)
> Code: [github.com/sriniously/tasker](https://github.com/sriniously/tasker)

[19:29] that is fine. We're running our server in 8080. These are good default time values. Allowed origin basically means

[19:36] where is our front-end URL so that we can allow cross origin requests from there. And this is our database config.

[19:44] Now if you are running posgress instance either in your native machine or through docker and you are exposing in 5432 uh

[19:52] I'll not covering the posgress installation and starting because it has different different installation methods depending on what operating system that

[20:00] you're using uh either Windows, Linux, Mac. So you can figure that out. You can just do a Google search how to install Postgress in your respective operating

[20:08] system. Now this is what your typical config will look like if you want to connect to your local posgress instance.

[20:15] But since my posgress instance runs in a different home server which is not the same machine that I am currently working

[20:23] in and it is a home server and I'm connected to it through tail skill right so I have to provide a different host

[20:31] name. This is the host name of my machine is running inside a docker container inside proxmox. So you don't need to worry about that for you. It

[20:38] will be local host but for me it will be this host name because the posgress instance is running in a different host

[20:46] and the rest of the fields we can keep as default. Secret key we already pasted recent secret key that's already done.

[20:55] Then comes the radius part again you can run radius in your local or your docker instance and once that is running you

[21:03] can connect to that using this URL. This is the default port of radius and this is the default URL assuming you are running in your local and since my

[21:12] radius instance is again running in a proxmox home server for me the host name will be a little different this part this is my host name and this is the

[21:21] port next we have already configured this sealas object storage uh configs for observability configuration the name

[21:29] of our service will be the name of our app which is the name tasker the environment is development the default logging level will be debug and we want

[21:38] to print whatever login information in our console instead of a file or sending to a different server right since it is

[21:45] our local environment slow query threshold threshold I don't think that we are using this so let me remove this then comes our new relic config these

[21:54] are license we are enabling log forwarding we are also enabling distributed tracing and debug logging is

[22:02] false because if you enable debug Bug logging for New Relic prints a lot of information that we don't really need

[22:10] until we are trying to debug something from the New Relic side and these are some health check configs. Health check is enabled interval every 30 seconds we

[22:18] want to check our health and this is the time out and we want to check the health of database in that's all our environment variables that we need to

[22:27] start our server. Now if we try to run the same command which is task space run. All right, it is giving an error
