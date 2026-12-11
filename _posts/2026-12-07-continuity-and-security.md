---
layout: post
title: "Continuity and security: protecting services when things go wrong"
date: 2026-12-07
tags: [Risk and resilience]
match: Strong
compares:
  itil: "Service continuity management; information security management"
  schiesser: "Business continuity (Ch. 17); strategic security (Ch. 16)"
summary: "Disasters and attacks are where both frameworks agree most. Schiesser's business continuity and strategic security map almost one-to-one to ITIL's service continuity and information security management."
---

Some processes are about running services well on a normal day. Continuity and security are about the bad days: a hurricane, a ransomware attack, a fire in the data center. These are two of the strongest matches between Schiesser and ITIL, which makes sense, since both draw on long-established disaster recovery and security practice.

## Business continuity vs. service continuity management

Schiesser describes business continuity as a methodology to keep critical business systems running after a widespread or local disaster, built on **planning, preparation, testing and continual updating**. He stresses that robust plans need tests that come as close as possible to a real disaster.

ITIL 4’s **service continuity management** has the same aim: keep the availability and performance of services at an acceptable level when a disaster happens. It relies on a business impact analysis to find the most critical services and on targets such as:

- **Recovery time objective (RTO):** how long a service can be down before the impact is unacceptable.
- **Recovery point objective (RPO):** how much data, measured in time, the business can afford to lose.

| | Schiesser | ITIL |
|---|---|---|
| Name | Business continuity | IT service continuity management (v2); service continuity management (ITIL 4) |
| Core cycle | Plan, prepare, test, update | Analyze impact, plan, test, maintain |
| Emphasis | Realistic testing and keeping the plan current | Matching recovery to agreed service targets (RTO and RPO) |

## Strategic security vs. information security management

Schiesser’s **strategic security** aims to safeguard the availability, integrity and confidentiality of designated data and programs against unauthorized access, modification or destruction. It is designed with a cross-functional team and is built around security policies that are developed, approved, implemented and enforced.

ITIL 4’s **information security management** protects the information an organization needs to do business, using the same three principles of **confidentiality, integrity and availability**, plus authentication and non-repudiation. In ITIL 4 it is a general management practice; ITIL (Version 5) moves it into the product and service management group, a sign that security is now treated as part of every service rather than an add-on.

## Where they agree

- Both start from **risk**: understand what matters most, then protect it.
- Both need **executive support** and a single accountable owner.
- Both depend on **other processes**. Continuity relies on storage backups and configuration records; security relies on change control and access management.

## Where they differ

- **Strategic vs. operational.** Schiesser explicitly labels security and continuity as strategic processes. ITIL places them inside the service value system and links them to service level targets.
- **Scope of security.** Schiesser’s chapter centers on policy and the security process; ITIL 4 sits beside a broader set of practices, such as risk management and supplier management, that share the load.
- **Physical protection.** Schiesser gives physical security and the data center environment their own process, facilities management. ITIL folds physical controls into information security and continuity planning.

## Example: a hurricane in Puerto Rico

A company headquartered in San Juan prepares for hurricane season.

- **Schiesser:** the business continuity plan identifies critical systems, arranges an alternate site off the island, schedules a realistic failover test before June and updates the plan afterwards. Facilities management checks generators and fuel contracts.
- **ITIL 4:** a business impact analysis sets an RTO of four hours and an RPO of fifteen minutes for online banking. Service continuity management designs replication to a cloud region outside the hurricane zone, and information security management makes sure the recovery site has the same access controls and encryption as production.

> **Key takeaway:** continuity and security are where Schiesser and ITIL agree most. ITIL adds service-based targets such as RTO and RPO, while Schiesser stresses realistic testing and gives physical protection its own process.
