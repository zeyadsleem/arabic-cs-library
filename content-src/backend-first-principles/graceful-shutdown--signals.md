---
title: "Signals: how the system asks a process to stop"
lang: en
chapter: graceful-shutdown
slug: signals
order: 65
source: "https://www.youtube.com/watch?v=6rfBgphiCWM&t=660s"
---

> **Lesson video**
>
> [19. Graceful Shutdown](https://www.youtube.com/watch?v=6rfBgphiCWM&t=660s)
> — from 00:11:00 to 00:20:00 of the recording.

[11:02] processing those requests. Let's write it down whatever it does. First, finish existing requests. That's the first thing. Second, clean up resources. We'll talk about what does cleanup actually mean for your back end. And the third is exit. Now we'll talk about we'll go deep
[11:21] into one and two just a bit after we talk about both summ. But for now let's just keep it very high level. Now we already understood that sik term is a very gentle request from your operating system to your application to your back end to finish up whatever it is doing
[11:39] and clean up resources and leave gracefully. So who exactly uses this kind of signal? Now this signal is mostly used by deployment systems or process managers or orchestration platforms like Kubernetes etc. Basically any kind of system that you have established for managing your process.
[11:59] It can be a Kubernetes or something like systemd or or PM2 if you are familiar with PM2 process manager. So these things these systems these tools they use this signal which is sig term to properly let your application finish whatever it is doing and clean up and
[12:17] leave gracefully. Second I forgot about another important signal which is sig int. We have the kind of signal which is second as I said the first part this is called signal and this is for this case is an interrupt an interrupt. Now when does this happen? If you are a developer
[12:39] you probably already using this which is the most famous use case of this signal is control + c. If you have worked with any kind of command line applications, any kind of terminal based applications then you have most probably used this uh some kind of process is running some
[12:56] kind of task is running and if you want to abruptly close it at that moment you can press Ctrl C in your keyboard and that process is instantly stopped. Say for example here I am running a back end a backend process in my local of course
[13:11] it is a go based back end and this is currently running it is ready to accept request and it is serving any kind of client that is sending request to it now if I want to close it what do I do I just press control and c in my keyboard
[13:26] and here you can see that we have of course implemented graceful shutdown for this application that's why we are logging whatever is happening in our app but For now, let's focus on this part where it says that a signal has been received and the signal type is an
[13:42] interrupt signal. As we saw, this requires a user a developer to press some key in this case control C using a keyboard. This is mostly used during development environments. We as developers mostly use it process to process communication. when process to process communication is happening they
[14:04] normally don't use it since a sig interrupt based signal uh requires some kind of key press control C. So it is also called a user initiated shutdown and in pretty much all the cases you want to handle the signal sig int the same way you are handling sig turn. If
[14:24] you think about it, it makes sense. It does not matter whether your process, whether your back end is running in a development environment in your local and you want to stop it using Ctrl C versus if it is running in your cloud provider in let's say it is running
[14:40] inside an AWS EC2 instance and you are using a process manager called PM2 is a process manager and you have deployed your back end in a EC2 instance. So when there is time to stop your application, you'll be using PM2 in some kind of
[14:58] programmatic way or manually. And PM2 will send a signal to your back end which will be SIG term signal. As I said, sig int signal will be used by developers because it requires a key press. Sig term signal will be used by programs. In both these cases, we will
[15:14] want to handle our shutdown process the same way. It does not really matter if a human is initiating it or a program is initiating it. The what matters is the intention we want to shut down. So we want to shut down in a clean way, a
[15:29] graceful way. Now let's talk about the final thing which is let's write it in red since it is a kill signal which is sig kill. As I said the first part means signal and the second part is the actual command which is a kill command and it
[15:45] is exactly as it sounds like we want to instantly kill the application. The interesting thing about this signal is this cannot be caught or it cannot also be ignored which means that in our application we cannot register some kind of handler and those handlers will be
[16:03] able to do some kind of tasks. they will be able to do some kind of cleanup etc etc when they receive s kill signal that will not happen because this particular kind of signal it cannot be detected by our application our application is not
[16:19] given that kind of permission right that kind of capability or also it cannot be ignored which means that you cannot say since I was not able to detect it which basically means that I'll just ignore it we don't have to really stop that also
[16:33] does not happen. So if your application is sent a kill signal, it will not be able to detect it and it has to stop at that particular moment. Nothing else happens. It just stops. That's why it is called a kill signal. You can imagine it
[16:50] as a nuclear option. This is the equivalent of instead of doing this, clicking on your system icon and clicking on shutdown, you what you do, you just go to your power plug and you just pull the plug. That's it. Your computer just dies. That is exactly how
[17:08] signal works. And this is why graceful shutdown is an important concept. If you don't respond, if you don't respect the polite signals and what do I mean by polite signals? Sit term and sing int. These are the polite signals which let you to finish whatever you are doing
[17:28] which let you to clean up and which let you to gracefully exit. If you don't respect those signals then eventually of course you will receive a kill signal. So you will have to stop and you don't even get the opportunity to clean up after yourself. Now that we have a very
[17:44] high level idea about uh three different kinds of signals the polite signals, the impolite signals and what exactly happens. Let's talk about two important things here that we briefly talked about. The first one is what does it mean by finishing existing requests and what does it mean by cleaning up
[18:03] resources. Right? These are the two important steps which happens during a graceful shutdown process. The first important part of a graceful shutdown which is stopping on the-fly request. What do we mean by on the-fly requests? Your HTTP server your back end it is able to cater to or it is able to
[18:22] process multiple requests at the same time or concurrently basically. So when it is time to stop your back end, when it is time to stop your server, at that point it is possible that your back end is already processing a couple of requests. Now it can be 10, 12 or it can
[18:41] be hundreds or it can be thousands depending on the scale of your server. And that's what you mean by on the-ly requests. The requests which are already getting processed by your server at a particular time. Now to understand this, you can imagine a restaurant. Let's say
[18:56] you have gone to a restaurant with your friends and for some reason the restaurant has to close whether it is time for it to close it is the closing time let's say something like 10:30 11 in the night or some other reason but the point is the restaurant has to close
[19:12] what exactly happens the the restaurant owners they cannot just come up and turn all the lights off and they cannot just throw you out of the restaurant right not a good idea instead what happens the restaurant owners they will Ask someone at the reception or at the gate to stop
[19:30] allowing new customers, right? Stop allowing new people to get into the restaurant first. That's the first step that happens. You don't want new customers that you have to deal with that you have to say no to. First thing that you have to take care of. Second
[19:44] thing is they will announce to all the existing customers, all the existing uh people in the restaurant who are already having their meal. They'll announce to them that it is time for us to close up. You have let's say 15 minutes, 20 minutes so that you can finish your
