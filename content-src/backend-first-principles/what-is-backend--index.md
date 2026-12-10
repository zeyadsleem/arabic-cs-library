---
title: "What a backend is and how it works"
lang: en
chapter: what-is-backend
slug: index
order: 4
source: "https://www.youtube.com/watch?v=6Ss4dJD9Kzg&t=0s"
---

> **Lesson video**
>
> [3. What is a Backend, how do they work and why do we need them?](https://www.youtube.com/watch?v=6Ss4dJD9Kzg&t=0s)
> — from 00:00:00 to 00:07:30 of the recording.

[00:00] let's picture it back end in its traditional definition is a computer which is listening for HTTP or websocket or grpc or any other kind of request through an open port whether it is 0 or 443 which is accessible over the Internet so that clients or other front
[00:19] ends can connect to it send data to it or receive data depending on the kind of request and we call it server because it provides or it serves some kind of content whether it is static files like images or JavaScript files or HTML files
[00:35] or it could be Json and it also accepts data if this client sends something now that is a fair definition of what a back end is and how it works but I want you to get a holistic view to actually see the components physically how they work
[00:53] behind the scenes so let's go through this whole flow now I have a backend server which is deployed in AWS so let's take that as an example demo users and this is some sample data the back end is serving so let's do it one
[01:18] more time and this time open the network toolbar and if we refresh one more time let's disable cache so that we get the appropriate status code all right so this is the request which starts from a browser and reaches our server and we receive this response now we will cover
[01:36] request and response in a later video for now let's look at how the whole flow looks like so let's trace it out let's Trace how our request starts from our browser and reaches our server so the first thing that you can see is the
[01:49] domain name so if you can see it this is the domain name Senus doxyz and this is a subdomain so the first thing that comes to mind is we should take look at our DNS server now this is my DNS server and this part is the important part
[02:06] where we have defined different types of Records now DNS itself is a huge topic so instead of going too deep into that I'll just give the basics here now to oversimplify it DNS has different types of Records you can use a records to point to a particular IP and you can use
[02:22] C Name Records to point to a particular domain name or subdomain right so along with my other existing domains and subdomains the thing to focus here is this part now if you see here we have two a records and one of them is backend
[02:36] demo and it is pointing to a particular IP address and where is this IP address coming from so this IP address is of an E2 instance which is in a s now this is my AWS console let's go to ec2 and then let's go to
[02:54] instances and this is the deployed instance now if you see here this is the public IP address that that we just saw in our DNS config so that particular subdomain which is backend demo points to this IP address and our request reaches here to our ec2 instance through
[03:09] this IP and before it reaches our server or the particular computer it goes through a firewall which is the AWS native firewall the firewall has to allow some kind of request to go through now if you look here this is the security group that is assigned to our
[03:27] AWS instance uh which basically means that using this we can specify what are the ports we want to allow uh what are the ports that we want to be accessible over the internet right so you can see we have allowed three different kinds of
[03:42] ports and we use this port to log into our AWS instance to terminals or command front so that we can do different kinds of operations and the https and HTTP ports now this is the important part our request goes to the domain server which
[03:56] points to our AWS instance IP and through the IP it reaches the instance and before going into the computer it passes through these firewalls so if we don't allow these two ports like 443 for allowing https traffic or 802 allow HTTP traffic if you don't allow it the AWS
[04:13] will block it right here and our request won't be able to reach our server so this is an important part and finally after this our request reaches to our computer now after our request reaches here into our a instance we are using something called a reverse proxy which
[04:30] basically means it is a server which sits in front of other servers so that we can manage different types of redirects or configs from a centralized space instead of changing the configs in every single server so for that we are using enginex and this is how our config
[04:46] looks like there are a lot of stuff here but the parts to focus here is we're using something called sbot to assign SSL certificates automatically but not something to worry about in this demo the parts to focus here is it is listening for Port 80 in our AWS
[05:02] instance and it is redirecting that request to Port 443 so which is an https request so that part is managed by sbot and the part that we have configured is this so what we're saying is this is my domain name so we can Define it using the field server
[05:21] name this is our subdomain back in demo and whatever request that comes to this domain so which is already routed by DNS server so it will reach this instance so that is not something you have to worry about and what we are saying is whatever
[05:37] request that comes to this domain our engx config will redirect those requests to our Local Host 3001 which is the port our server is running on our node server is running on and this is the final redirection so if we take a look at our
[05:51] processes Let's Do pn2 List we are using pn2 to manage our processes so we can see here that we have two processor running one for front end and another for back end and this is a node server so this is the final hop and if
[06:11] you want we can also check this if you just do call Local Host 2001 SL users and we will get the same response so from the point of view of this instance our server our node server is running in Local Host and we using
[06:29] engine and domain names to Route requests to our local server over the Internet so if we were to summarize our request starts here in the browser it goes to our DNS server then that goes to our AWS servers and it goes through a firewall and that reaches our AWS
[06:50] instance right and that request is then reaches ngx and that finally forwards that request to our Local Host 3001 our final server so it goes through all these hops until it finally reaches our server so when we're developing in our Local Host you can
[07:11] just open your browser and go to Local Host 3000 / users and you'll see the same response and we saw that in our AWS instance also if you call to our server we get the same response now you should have a fair idea of how a request looks
[07:26] like and how a request travels over the internet and reaches server but why
