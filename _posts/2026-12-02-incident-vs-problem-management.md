---
layout: post
title: "Incident, problem and request management: one Schiesser process, three ITIL practices"
date: 2026-12-02
tags: [Support and operations, Service desk]
match: Partial
compares:
  itil: "Incident, problem and service request management"
  schiesser: "Problem management (Ch. 11)"
summary: "Schiesser handles every call that reaches the service desk inside problem management. ITIL separates restoring service, removing root causes and fulfilling requests into three practices."
---

Every IT shop gets calls about things that stopped working, things that keep breaking and things users simply want. Schiesser and ITIL agree that all three must be logged and tracked, but they draw the boundaries in different places.

## How Schiesser sees it

Schiesser defines **problem management** as a process to identify, log, track, resolve and analyze problems that affect IT services. Most problems arrive as calls to the service desk and are logged in a database, and the quality of that database and of the analysis done on it are signs of how mature the process is.

His version of the process is broad:

- **Tiers of support.** Tier 1 (the service desk) handles what it can, and unresolved calls go to tier 2 specialists. Schiesser notes that some shops call tier 1 issues *incidents* and tier 2 issues *problems*, and his process covers both.
- **Requests are included.** He treats request management (a new monitor, a file restore, an extra report copy) as a subset of problem management.
- **Resolved is not closed.** A problem is *resolved* when service is restored but *closed* only when the customer confirms the fix worked, and the analyst who opened the ticket should close it.
- **The service desk is a function.** Because it has its own staff, boundaries and personnel issues, Schiesser does not count it among his 12 processes, even though problem management depends on it.

## How ITIL sees it

ITIL splits the same work into separate practices with different goals:

| | Incident management | Problem management | Service request management |
|---|---|---|---|
| Deals with | An unplanned interruption or reduced quality of a service | The cause, or potential cause, of one or more incidents | Normal user requests, such as access or equipment |
| Main goal | Restore service as quickly as possible | Reduce the likelihood and impact of incidents | Fulfil requests efficiently, often through a self-service catalog |
| Typical output | Service restored, often with a workaround | Root cause found, known error recorded, permanent fix | Request completed |
| Measured by | Time to restore, first-contact resolution | Recurring incidents removed | Fulfilment time, user satisfaction |

ITIL 4 describes problem management in three phases: **problem identification**, **problem control** (analysis and workarounds, which can turn a problem into a *known error*) and **error control** (managing known errors until they are fixed, often through change enablement). The service desk is a practice of its own, acting as the single point of contact for users.

## Where they agree

- Both insist on a central log of every call and on analyzing trends in that data.
- Both rely on priority schemes based on impact and urgency. Schiesser’s sample scheme runs from *critical* (immediate response) to *low* (handled as time allows).
- Both treat closing the loop with the customer as essential.

## Where they differ

- **Speed versus cause.** ITIL deliberately separates restoring service (incident management) from finding the cause (problem management) because the two goals compete: the fastest fix is often a workaround that hides the cause. Schiesser keeps them in one process and separates them by tier.
- **Requests.** ITIL treats requests as a normal part of service delivery with their own workflows; Schiesser files them under problems, which can inflate problem counts.
- **Proactive work.** ITIL’s problem management explicitly looks for potential causes before incidents happen. Schiesser’s focus is more on analyzing call trends after the fact, such as his example where over 92 percent of a studio’s calls were desktop-related.

## Example: a slow payroll system

On payday, users report that the payroll application is very slow.

- **ITIL:** The service desk logs incidents. Incident management restarts the application server to restore speed (a workaround). Problem management then opens a problem record, finds that a reporting job runs at the same time as payroll and records a known error. Change enablement schedules the job for another time.
- **Schiesser:** The service desk logs the call as a problem, tier 2 restores service, and the problem stays open until users confirm payroll ran normally. Trend analysis of similar calls then points to the scheduling conflict.

Both approaches fix the issue. ITIL makes the hand-offs and the root-cause work more visible; Schiesser’s single process is simpler for a smaller shop.

> **Key takeaway:** Schiesser’s problem management is a single process covering everything that reaches the service desk. ITIL splits that work into three practices so that fast restoration, permanent fixes and routine requests each get the right focus.
