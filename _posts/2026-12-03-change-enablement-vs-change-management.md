---
layout: post
title: "Change enablement vs. change management: same goal, different control style"
date: 2026-12-03
tags: [Change and release]
match: Strong
compares:
  itil: "Change enablement"
  schiesser: "Change management (Ch. 10)"
summary: "Both frameworks exist to let changes happen without breaking production. Schiesser builds the process around a weekly Change Advisory Board; ITIL 4 adds pre-authorized standard changes and flexible change authorities."
---

Change management is the clearest match between Schiesser and ITIL. Both define a change broadly, both separate planned work from emergencies, and both measure success by how few changes cause trouble. The differences are mostly about **how much control** is needed and **who** gives approval.

## The definitions

- **Schiesser:** change management is a process to *control* and *coordinate* all changes to an IT production environment. Control means requesting, prioritizing and approving; coordination means collaborating, scheduling, communicating and implementing. A change is any modification that could affect the stability or responsiveness of production.
- **ITIL 4:** a change is the addition, modification or removal of anything that could have a direct or indirect effect on services. The **change enablement** practice aims to maximize the number of successful changes by assessing risk properly, authorizing changes and managing the change schedule.

The rename from “change management” to “change enablement” is telling. ITIL 4 wants the practice to help changes flow, not to act as a gate, which echoes Schiesser’s warning that technicians often see “change control” as a barrier.

## Types of change side by side

| Schiesser | ITIL 4 | How it is approved |
|---|---|---|
| Planned change, low impact | **Standard change** | ITIL: pre-authorized, follows a documented procedure. Schiesser: approval by the implementer’s supervisor. |
| Planned change, high impact | **Normal change** | ITIL: assessed and authorized by the right change authority. Schiesser: reviewed by board members or the full CAB, with a backout plan. |
| Emergency change (needed in less than 24 hours) | **Emergency change** | Both: implemented as fast as possible and reviewed afterwards. Schiesser has the CAB give it a final disposition at its next meeting. |

Schiesser also offers a priority scheme with two or four levels, using criteria such as the share of customers affected, hours to implement and back out, cost, complexity and risk.

## Where they agree

- **A central record of every change.** Schiesser’s survey found that the most common weakness, reported by 95 percent of managers, was that not all changes are logged.
- **Risk-based approval.** Low-risk work should not wait for the same review as high-risk work.
- **Emergencies as a health indicator.** Schiesser considers a shop reactive when more than 15 to 20 percent of its changes are emergencies. ITIL and DevOps metrics track the related **change failure rate**.

## Where they differ

- **One board vs. many authorities.** Schiesser’s cornerstone is a Change Advisory Board that meets weekly, approves or cancels high-impact changes and reviews last week’s changes. ITIL 4 talks about *change authorities* instead: a person, a team or a board, chosen according to the type of change. In fast-moving DevOps teams, the authority for many changes can be a peer review or an automated pipeline check.
- **Pre-authorization.** ITIL’s standard change has no direct equivalent in Schiesser’s book. It removes approvals entirely for repeatable, low-risk work, which is how ITIL 4 supports frequent deployments.
- **Starting point.** Schiesser suggests starting with coordination (communication and scheduling) and adding formal control later, to win technicians’ buy-in. ITIL 4 assumes the organization will tailor the practice from the start using its guiding principles.

## What recent research adds

A study at the Dutch bank ING found that only about 1 percent of production changes had been explicitly linked to the incidents they caused, and many links were missing or wrong because engineers under time pressure rarely recorded them (Kapel et al., 2024). Another study found that DevOps automation, such as continuous delivery and infrastructure as code, was the main way to speed up change management without losing control (Faustino et al., 2025). Both results support Schiesser’s focus on logging and ITIL 4’s push toward automated, risk-based approval.

## Example: patching web servers

A team needs to apply a monthly security patch to 40 web servers.

- **ITIL 4:** after the first few successful rounds, the patch procedure becomes a *standard change*. It runs through an automated pipeline with built-in tests and needs no meeting.
- **Schiesser:** the change is logged and classified by impact. Because it touches many customers, it goes to the weekly CAB with a backout plan and is scheduled outside prime shift.

> **Key takeaway:** Schiesser and ITIL want the same outcome, safe changes with few surprises. ITIL 4 gets there with pre-authorized standard changes and flexible change authorities, while Schiesser relies on a well-chartered weekly CAB.
