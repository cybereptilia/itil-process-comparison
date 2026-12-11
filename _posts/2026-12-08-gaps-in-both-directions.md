---
layout: post
title: "Mind the gaps: what each framework covers that the other leaves out"
date: 2026-12-08
tags: [Overview, Gaps]
compares:
  itil: "Service level, financial and relationship management; service desk"
  schiesser: "Storage (Ch. 12), network (Ch. 13) and facilities management (Ch. 18)"
summary: "Schiesser covers the physical infrastructure that ITIL treats lightly, while ITIL covers the business relationship that Schiesser leaves to his early chapters. Here is what falls through the cracks on each side."
---

The earlier posts focused on processes that appear in both frameworks. This last comparison looks at the gaps, because they reveal what each framework is really about: **Schiesser describes the infrastructure that services run on, while ITIL describes the services and the relationship with the customer.**

## What Schiesser has that ITIL lacks

| Schiesser process | What it covers | Closest ITIL coverage |
|---|---|---|
| Storage management (Ch. 12) | Capacity, performance, reliability and recoverability of storage, including RAID levels and backup methods | Only part of infrastructure and platform management; backups appear in continuity planning |
| Network management (Ch. 13) | Six key decisions: what is managed, who manages it, how much authority they have, which tools, which processes it integrates with and which service levels are expected | Infrastructure and platform management, plus monitoring and event management, at a high level |
| Facilities management (Ch. 18) | Power, air conditioning, fire protection and physical security of the data center | No dedicated practice |

ITIL has never given storage, networks or the physical data center their own process. ITIL 4’s **infrastructure and platform management** practice covers technology infrastructure in general, but it does not go into the level of detail Schiesser does, such as choosing a RAID level for a database or enforcing network connectivity standards. For an operations team, these chapters are where Schiesser adds the most.

## What ITIL has that Schiesser lacks

| ITIL practice | What it covers | Where Schiesser touches it |
|---|---|---|
| Service level management | Agreeing, monitoring and reviewing service targets with customers | SLAs are discussed in his customer service chapter (Ch. 4), not as a process |
| Service financial management | Budgeting, accounting and sometimes charging for IT services | Building a business case for executive support (Ch. 1) |
| Relationship management | Building and maintaining links with stakeholders | Identifying key customers and suppliers (Ch. 4) |
| Service desk | The single point of contact for users | Treated as a function, not a process (Ch. 11) |
| Strategy, portfolio, workforce and talent management, and other general practices | Running IT as part of the business | Mostly outside the scope of the book |

These practices are about the **agreement and the money** between IT and its customers. Schiesser values them, and his early chapters on executive support and customer service cover many of the same ideas, but he does not turn them into processes with owners and metrics.

## Why the gaps exist

- **Different audiences.** Schiesser writes for infrastructure managers who keep production running. ITIL writes for anyone managing IT-enabled services, from the CIO to the service desk agent.
- **Different eras.** Schiesser’s processes reflect data centers full of owned hardware. ITIL 4 and Version 5 reflect cloud services, outsourcing and digital products, where much of the infrastructure belongs to someone else, so the focus shifts to suppliers, relationships and value.
- **Processes vs. practices.** ITIL 4’s practices include people, partners and information, not just activities, so they naturally reach into areas such as workforce management that a process list would never include.

## What this means in practice

The two frameworks complement each other. An organization can use ITIL to define *which* services it promises and how it measures them, and use Schiesser’s infrastructure processes to make sure the storage, networks and facilities underneath can actually keep those promises. For example, an SLA promising 99.9 percent availability (ITIL’s service level management) means little unless storage is mirrored, the network has redundant links and the data center has backup power (Schiesser’s storage, network and facilities management).

> **Key takeaway:** Schiesser fills ITIL’s gaps in physical infrastructure; ITIL fills Schiesser’s gaps in service agreements, finance and relationships. Used together, they cover both what IT promises and what IT runs on.
