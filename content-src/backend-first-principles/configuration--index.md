---
title: "What configuration is, and what it is not"
lang: en
chapter: configuration
slug: index
order: 56
source: "https://www.youtube.com/watch?v=GR9NtirPXyc&t=0s"
---

> **Lesson video**
>
> [17. Production-grade Configuration Management](https://www.youtube.com/watch?v=GR9NtirPXyc&t=0s)
> — from 00:00:00 to 00:09:00 of the recording.

[00:00] Config or configuration management. If
[00:02] we go by the definition then we can say
[00:05] that config management is the systematic
[00:08] approach to organize or store or access
[00:12] or basically maintaining all the
[00:15] settings. This is the key word here. All
[00:17] the settings of our backend app. So you
[00:21] can think of this as a DNA of your
[00:24] application. It decides how your code
[00:28] runs in different different
[00:30] environments. When you say configuration
[00:32] management to most people then the first
[00:35] impression that we get the first idea
[00:37] that hits our mind is storing some kind
[00:41] of database passwords the secure
[00:44] connection URL of our database or things
[00:47] like secure authentication keys secret
[00:50] keys for your JWT secrets etc etc or any
[00:54] API keys of external services like say
[00:57] your email delivery service storing API
[01:00] keys for external services like that.
[01:02] Those are the things that comes to our
[01:04] mind whenever we talk about config
[01:07] management. But thinking like that
[01:09] misses a lot of scope in configuration
[01:12] management because that's like saying a
[01:13] car is just about the engine. Engine is
[01:16] definitely the most important part of a
[01:18] car but you're still missing out the 90%
[01:21] of the other features of a car. So
[01:24] similarly configuration management it it
[01:26] has a lot of other things starting from
[01:29] how your application starts up, how it
[01:31] connects to external services, how it
[01:33] behaves depending on different different
[01:35] environments, what does it log, whether
[01:38] it logs or not and where it logs and
[01:42] where does it send all the details about
[01:45] your metrics, the performance metrics,
[01:48] your business metrics and things like
[01:51] which features are we enabling for this
[01:55] version of the deployment and which
[01:57] features are going to be disabled and
[02:00] for which users we are enabling which
[02:02] features etc. There is a lot of scope
[02:05] for config management and in this video
[02:08] I want to touch upon what are the
[02:10] different things we care about what are
[02:12] the different things we think about
[02:14] whenever we talk about config management
[02:17] it's not just limited to your database
[02:20] URL or your secret keys it affects a lot
[02:22] of behaviors important behaviors of your
[02:25] backend application so definitely an
[02:27] important topic to discuss here so let's
[02:30] say you are building an e-commerce
[02:33] platform. You're building an e-commerce
[02:35] platform and if you are working on the
[02:38] back end of an e-commerce platform then
[02:41] your configuration might include some of
[02:44] the things like what are the timeout
[02:45] details, what is the host, what is the
[02:47] port, what is the username, what is the
[02:49] password etc etc all the connection
[02:52] details of our database. It might also
[02:55] have your payment processor API keys.
[02:58] Let's say you are using stripe then you
[03:00] might have your stripe API keys there.
[03:03] Also your feature flags. What are the
[03:06] feature flags that we are enabling for
[03:08] this deployment and what are the
[03:10] features that we are keeping disabled
[03:13] for this deployment. And these feature
[03:16] flags let's say they control we built a
[03:19] new checkout flow in our e-commerce
[03:20] platform and using a particular feature
[03:23] flag we can control that whether we are
[03:25] still using the old checkout flow or we
[03:28] are using the new checkout flow and we
[03:30] can also conditionally enable the new
[03:32] checkout flow for some users and the old
[03:34] checkout flow for some other users. So
[03:37] we use feature flags for these kinds of
[03:40] instances. You might also have
[03:42] performance tuning parameters like what
[03:45] are we keeping our connection pool size
[03:48] connection pool that we use for our
[03:50] database connections. Also security
[03:52] settings like what is session timeouts
[03:55] whether it is 30 seconds 60 seconds and
[03:58] we can also store things like business
[04:01] rules. Business rules for an e-commerce.
[04:04] It might contain things like what is the
[04:08] maximum amount of order for a user and
[04:13] each of these different configuration
[04:16] that we talked about starting from
[04:17] database connection details to payment
[04:20] processor API keys to feature flags to
[04:22] performance tuning parameters and
[04:25] security sessions security settings like
[04:27] session timeout settings and also
[04:29] business tools. All these different
[04:31] different configurations have different
[04:33] different characteristics. Some of them
[04:35] are sensitive. Some of them are supposed
[04:38] to be kept in secret. We are not
[04:40] supposed to leak them and they might
[04:42] cause a lot of damage. They might cause
[04:44] a lot of loss. And some of them are not
[04:48] secretive but they impact they control
[04:52] how our application behaves while it is
[04:55] running. Also some of them might change
[04:58] frequently and some of them let's say
[05:01] they change once a month or once a
[05:03] quarter etc. And some of the
[05:06] configurations may stay the same for all
[05:10] our environments in our development
[05:11] environment in our staging environment
[05:13] and in our production environment and
[05:16] some of the configs they'll be different
[05:18] depending on which environment that we
[05:22] are running our application. In all of
[05:24] this there is one challenge which is
[05:26] distributed systems. Most of our modern
[05:30] applications all our modern backends
[05:32] they don't run in isolation anymore.
[05:36] Most of them are now part of a complex
[05:38] distributed system. A system consisting
[05:40] of multiple services databases caches
[05:43] like radius etc or message cues or third
[05:47] party integrations or authentication or
[05:50] emails and a lot of things. And all
[05:53] these different different integration
[05:54] points where we are connecting a
[05:57] separate service to our main back end.
[06:00] They all require configuration. Your
[06:02] back end obviously it needs to know how
[06:04] to connect to these services. But on top
[06:06] of that, it also needs to know how to
[06:08] handle failures, how to optimize
[06:10] performance and how to maintain security
[06:13] depending on different environment,
[06:14] depending on different settings and
[06:16] depending on different configs that we
[06:18] can control from different different
[06:20] sources that we will soon talk about.
[06:23] And this is the reason the reason that
[06:25] most of our modern backends they run on
[06:28] distributed systems. This is why
[06:30] configuration management becomes an
[06:32] important part of your application. And
[06:35] if you don't have a systematic approach,
[06:37] if you don't have a dedicated pipeline,
[06:40] if you don't have a dedicated strategy
[06:41] to manage your config, you will end up
[06:44] with what we call as configuration
[06:46] chaos. Configuration chaos basically
[06:48] means that instead of controlling some
[06:51] configs from a centralized point, you
[06:54] have hard-coded values scattered
[06:56] throughout your codebase. And you also
[06:59] have inconsistent behavior across
[07:01] different different environments. You
[07:03] also have security vulnerabilities from
[07:05] exposed secrets and debugging your
[07:08] application becomes a nightmare because
[07:10] you cannot really reproduce these issues
[07:12] because you don't have a centralized way
[07:14] of managing your config. So you don't
[07:17] really know what exactly happened and
[07:20] what particular config caused a
[07:23] particular issue, what particular config
[07:26] caused a particular break in production.
[07:28] The stakes are pretty high for backend
[07:31] engineers these days since they handle
[07:33] the core business logic and data is
[07:36] pretty much the most important part of
[07:39] any platform any enterprise. So if you
[07:42] think about it, a misconfigured front
[07:44] end, it might show let's say a wrong
[07:47] feature, a wrong dialogue which it's
[07:50] it's not supposed to show or it might
[07:53] redirect to a wrong route. But a
[07:56] misconfigured backend, it can cause a
[07:59] lot of damage. It can expose customer
[08:01] data. It can process payments
[08:04] incorrectly or it can bring down your
[08:07] entire platform if some important part
[08:10] of it is affected by it. Since backend
[08:12] systems run in diverse environments,
[08:14] different cloud providers, different
[08:17] onremises servers and containers and
[08:21] serverless functions and edge functions
[08:24] and all have their own requirement of
[08:26] different different configurations.
[08:28] Since we are talking about cloud
[08:29] providers, let me tell you a little bit
[08:31] about the sponsor of this video which is
[08:34] Savala, a platform as a service provider
[08:38] and you can deploy your applications,
[08:40] your databases and your object storage,
[08:44] your deployment pipelines and you name
[08:46] it. If your team is paying per seat
[08:49] pricing in other platform as a service
[08:52] providers for your hosting needs, you
[08:54] are literally throwing your money away.
[08:57] I'll show you how you can save $300
