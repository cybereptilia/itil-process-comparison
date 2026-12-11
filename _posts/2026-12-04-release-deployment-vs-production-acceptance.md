---
layout: post
title: "Release, deployment and testing vs. production acceptance"
date: 2026-12-04
tags: [Change and release]
match: Partial
compares:
  itil: "Release management, deployment management, service validation and testing"
  schiesser: "Production acceptance (Ch. 9)"
summary: "Schiesser's production acceptance makes sure operations is ready to run and support a new application. ITIL spreads the same work across three practices and puts more weight on the release itself."
---

Getting a new application into production is where development and operations meet, and where many projects stumble. Schiesser gives this moment its own process, **production acceptance**. ITIL covers the same ground but divides it among several practices.

## Schiesser’s production acceptance

Schiesser defines production acceptance as a methodology for consistently and successfully deploying application systems into production, regardless of platform. Three ideas stand out:

- **It is owned by infrastructure.** The process owner should come from the infrastructure group, because that group will run and support the application after go-live.
- **It starts early.** The development manager should notify the process owner as soon as a project is approved, so capacity, training and support can be planned in time.
- **It is checklist-driven.** His sample form is organized by time: what must be done at project approval, during the month before start-up (documentation, test status and training plans) and during the week before start-up (final reviews, training and signed service level agreements).

He also lists 14 steps for building the process, from finding an executive sponsor to running a pilot system, holding a lessons-learned session and marketing the process to developers.

## The ITIL practices that cover the same ground

| ITIL 4 practice | Purpose (summarized) | Closest part of production acceptance |
|---|---|---|
| Release management | Make new and changed services and features available for use | Deciding when the application is ready to go live |
| Deployment management | Move new or changed components into live environments | The actual installation on production servers |
| Service validation and testing | Make sure new or changed products meet their requirements | The test plan and the user acceptance form |
| Change enablement | Assess and authorize the change | Approval of the go-live date |

In ITIL v2, these activities lived mostly in **release management**, which is why Schiesser’s Chapter 6 pairs production acceptance with release management.

## Where they agree

- Both want **operations and the service desk ready before go-live**, with documentation and training delivered in advance.
- Both separate a **new application** from routine changes, and both recommend a pilot or phased rollout for large systems.
- Both expect a **review after deployment**. Schiesser suggests a follow-up two to three weeks after go-live.

## Where they differ

- **Point of view.** Schiesser looks at a release from the operations side: is the infrastructure ready to accept it? ITIL looks from the service side: is the release valuable and ready for users?
- **One process vs. three practices.** ITIL’s split makes sense for organizations that deploy many times a day, where deployment is automated and separate from the business decision to release a feature. Schiesser’s single checklist fits larger, less frequent releases.
- **Relation to change.** Schiesser calls production acceptance a special, larger kind of change that adds capacity forecasts, customer sign-off and service desk training. ITIL keeps change enablement as a separate practice that every release passes through.

## Example: a new online billing portal

- **Schiesser:** the project manager fills out the production acceptance form when the project is approved. Capacity planners size the servers, the service desk is trained the week before start-up, SLAs are signed and a lessons-learned session is held after go-live.
- **ITIL 4:** service validation and testing confirms the portal meets requirements, change enablement authorizes the go-live, deployment management pushes the code through the pipeline (possibly weeks before users see it, hidden behind a feature flag), and release management decides when to make it available to customers.

> **Key takeaway:** production acceptance is Schiesser’s operations-readiness checklist. ITIL reaches the same goal through release management, deployment management and service validation and testing, which lets the technical deployment and the business release happen at different times.
