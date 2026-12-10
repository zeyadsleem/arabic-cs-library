---
title: "Scaling workers and handling failure"
lang: en
chapter: task-queues
slug: scaling-and-failure
order: 49
source: "https://www.youtube.com/watch?v=r-nQsyguU1Y&t=2880s"
---

> **Lesson video**
>
> [14. Task queues and background jobs](https://www.youtube.com/watch?v=r-nQsyguU1Y&t=2880s)
> — from 00:48:00 to 00:55:46 of the recording.

[48:03] error handling in place especially in tasks management systems because everything is happening in a different process right so you have to make sure you don't miss anything you don't miss any bottlenecks you don't miss any edge cases etc etc right so you have to
[48:19] implement robust error handling to catch and to log errors also to redry failed tasks. Right? So this is very important in a task management system. Then you have to set up proper monitoring. And what we mean by monitoring is you have to track the status of how many tasks
[48:41] that you currently have in your queue. What are the number of successful tasks? What are the number of failed tasks? And what is the major reason of failed task? It is. Is it some kind of external service or is it some kind of internal
[48:53] error etc etc right at any point you have to have the complete view of what is the status of your whole task management system so you can use technology like Prometheus right using graphana and tools like that so every time a new task is created you can in
[49:13] insert a new metrics we'll cover things like metrics instrumentation elastic elk stag etc etc all these things related to logs traces monitoring in a different video but we use this technique called metrics where every time something happens some kind of trigger we create a
[49:34] new metrics and we insert it into some kind of stack in this case we have graphana to monitor what are the different metrics currently that our back back end application have and we have ways to persist those metrics in disk different replication techniques etc etc. Right? So for your task
[49:53] processing system you have to have all these monitoring techniques in place so that at all times you can monitor what is the status of your system. Same way you have to design your system in a way that it scales so that down the lane if
[50:08] you require more processing power right let's say you your user base spiked and you have to cater to more users now double the amount of users now so what you have to do is you have to add more number of consumers right so you have to
[50:24] design it in a way that down the lane you can scale your consumers horizontally right you can add more nodes to your consumer customer so that the processing remains as responsive as ever. Same way if you require ordering you have to make sure that whatever
[50:40] library, whatever framework, whatever task you that you are using, they support ordered delivery. Right? Tasks have to be executed in a particular order. You have to make sure that your particular library or framework supports that. Same way we also have rate limiting. So if your task interact with
[50:58] external services, you have to implement proper rate limiting to prevent overloading those services, right? Because those services also charge you for number of API calls and they also have their own API rate limiting or technique etc etc right so you have to take this also into
[51:18] consideration while designing your tasks. So these are some of the design considerations you have to keep in mind when you're working with a task management or background task management system. Now talking about some of the best practices that I can recommend from my own experience of dealing with these
[51:35] task background task management systems is the first thing is keep your task small and focused which basically means a single task should only be concerned about a single processing unit. Right? You should not do a lot of things in a single task. So you have to design your
[51:54] task in a way that you have to divide the responsibilities between different tasks so that if one task fails it does not affect other tasks. If the one task one processing is dependent on a different task then what you can do is you can go for chain task right. You can
[52:14] have a parent child relationship so that a task can be scaled in that way so that even if the child fails the parent does not fail right the child failing is a different task. So the retrying mechanism can handle that with exponential backoff or whatever. But if
[52:34] you do a lot of things in a single task, what happens is even if the topmost processing is successful but somewhere down the lane something fails then the whole thing has to be repeated all over again right and if you're trying to add a lot of stuff into a single task then
[52:50] that wastes a lot of processing power of your CPU of your consumer of your server right so if you keep your task focused and small it's easier to scale it's easier to avoid bugs and it's easier to monitor them, right? And it's also easier for your queue to implement
[53:10] different mechanisms like retries, etc. Same way, always try to avoid longunning tasks. If you have a task that takes a long time to complete, break it down to smaller and more manageable chunks. Right? As I said, this is something similar to the above point. If you have
[53:28] a task which is doing a lot of stuff then of course it's going to take a lot of time which is a signal to you that it's about time that you divide this particular task into different task either different tasks which are concurrently processed or different
[53:46] tasks which have a parent child relationship depending on your requirements. Same way using proper error handling and logging. This is as I said one of the most important things when we are dealing with background task processing. You have to have proper error handling in place so that you give
[54:01] a chance to your queue for retrying and you have all the information you need to debug whatever happened in your task which made it fail or whether it is an external service whether it is an internal error or everything. So you need all these error handling techniques
[54:21] or logging techniques so that it's easier for you to debug things. It's easier for you to monitor things to find out where the problem is and it's also easier for the queue to perform various retrying mechanisms. And at last you have to constantly monitor Q length and
[54:40] worker health which basically means you have to have proper alerting systems in place so that if the Q length exceeds a particular limit you have to come up with different techniques to make it more scalable or if some of the workers are going down for some reason you have
[54:56] to debug them what exactly is the error that is causing them to go down etc etc. You have to have proper alerting mechanism so that at all times you are aware that your system your whole task background task management systems is running smoothly. Now to recap,
[55:14] background tasks are essential for building scalable for building reliable and responsive backend applications and they allow you to offload time consuming and non-critical operations to improve the user experience and to prevent timeouts and to enable redrawing mechanisms for dependency on external services and for heavy processing tasks
[55:41] That's pretty much all about task use that you need to know as a back end
