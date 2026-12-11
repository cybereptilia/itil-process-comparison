---
layout: post
title: "From processes to practices: how ITIL changed from v2 to Version 5"
date: 2026-12-01
tags: [Overview, ITIL versions]
summary: "Before comparing individual processes, it helps to know which ITIL we are comparing. This post walks through ITIL v2, v3, ITIL 4 and the new ITIL (Version 5), and explains why Schiesser's comparison uses v2."
---

When people say “ITIL processes,” they can mean very different things depending on the version. Schiesser’s *IT Systems Management* (2010) compares his 12 processes with the ITIL processes that were best known at the time, while today’s students study ITIL 4 or the brand-new ITIL (Version 5). This first post sets the stage for the rest of the blog by showing how ITIL’s building blocks changed over time.

## ITIL v2: two books, ten processes and one function

ITIL v2, published in the early 2000s, organized IT service management into two core books:

| Service Support (day-to-day operations) | Service Delivery (planning and agreements) |
|---|---|
| Incident management | Service level management |
| Problem management | Financial management for IT services |
| Configuration management | Capacity management |
| Change management | IT service continuity management |
| Release management | Availability management |

The **service desk** was described as a *function* (a team), not a process. Security management was covered in a separate book. This short, easy-to-memorize list is the one Schiesser compares against in Chapter 6, which is why many textbook comparisons still look like this.

## ITIL v3: the service lifecycle

ITIL v3 (2007, updated in 2011) reorganized everything around a five-stage **service lifecycle**: service strategy, service design, service transition, service operation and continual service improvement. The number of processes grew to 26, plus four functions, and several new ones appeared, such as event management, request fulfilment and business relationship management. The lifecycle made the framework more complete, but also heavier and more sequential.

## ITIL 4: from processes to 34 practices

ITIL 4 (2019) made the biggest change. Instead of processes, it describes **practices**: sets of organizational resources (people, information, technology, partners and processes) for doing a type of work. It defines 34 practices in three groups:

- **14 general management practices**, borrowed from business management, such as risk management, information security management and service financial management.
- **17 service management practices**, such as incident management, problem management, change enablement and service level management.
- **3 technical management practices**: deployment management, infrastructure and platform management, and software development and management.

The practices sit inside a **service value system** with seven guiding principles and a value chain, so they are meant to be combined flexibly rather than followed step by step. Some names changed too. Change management became **change enablement**, configuration management became **service configuration management**, and the service desk became a practice.

## ITIL (Version 5): same 34 practices, new grouping

PeopleCert announced ITIL (Version 5) in January 2026 and launched its Foundation course in February 2026. It is an evolution, not a reset: the guiding principles, the four dimensions, the service value system and all 34 practices stay, with only minor wording updates. The main structural change is that the three ITIL 4 groups become two:

| Group in ITIL (Version 5) | Number of practices |
|---|---|
| Product and service management practices | 22 |
| General management practices | 12 |

The technical management group disappears, and its three practices move into product and service management, along with information security management and service financial management.

## Why this matters for the comparison

Schiesser’s 12 processes are infrastructure-centered: availability, performance and tuning, production acceptance, change, problem, storage, network, configuration, capacity planning, strategic security, business continuity and facilities management. Comparing them with the ten v2 processes gives a neat one-to-one table. Comparing them with ITIL 4 or Version 5 is messier, because one Schiesser process can map to several practices (production acceptance maps to three), and many ITIL practices, such as strategy management or workforce and talent management, have no counterpart at all.

The rest of this blog therefore compares each Schiesser process with **both** its ITIL v2 process and its current ITIL practice. You can see all the mappings at once in the [comparison table]({{ '/comparison/' | relative_url }}).

> **Key takeaway:** ITIL moved from a short list of processes (v2), to a long lifecycle (v3), to 34 flexible practices (ITIL 4), and Version 5 keeps those practices while simplifying how they are grouped.
