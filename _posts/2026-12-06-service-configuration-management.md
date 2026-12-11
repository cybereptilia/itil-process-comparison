---
layout: post
title: "Service configuration management vs. configuration management"
date: 2026-12-06
tags: [Configuration]
match: Strong
compares:
  itil: "Service configuration management (and IT asset management)"
  schiesser: "Configuration management (Ch. 14)"
summary: "Both frameworks keep track of what is installed and how it fits together. Schiesser focuses on documenting hardware and software versions; ITIL focuses on configuration items and the relationships that support each service."
---

If you do not know what you have, you cannot change it safely, fix it quickly or recover it after a disaster. Configuration management is the foundation that change, problem and continuity work all depend on, and both frameworks recognize it.

## The definitions

- **Schiesser:** configuration management is a process to make sure the interrelationships of the different versions of infrastructure hardware and software are documented accurately and efficiently. It covers servers, desktops, databases and network devices, but explicitly **excludes** tracking versions of application software through development and testing, which he calls *versioning control* and leaves to application development.
- **ITIL 4:** service configuration management makes sure accurate and reliable information about the configuration of services, and the **configuration items (CIs)** that support them, is available when and where it is needed. A CI is any component that needs to be managed to deliver an IT service, and the information is usually held in a configuration management database (CMDB) or a wider configuration management system.

## Comparing the two

| | Schiesser | ITIL 4 |
|---|---|---|
| Main unit | Versions of hardware, firmware and software | Configuration items and their relationships |
| Organized around | Infrastructure components (servers, disk, databases, networks, desktops) | Services and what supports them |
| Tools | Documentation, diagrams, online configurators | CMDB / configuration management system, discovery tools |
| Related practice | Asset management for desktop inventories | IT asset management, a separate practice |
| Biggest challenge | Getting technicians to document their work | Keeping the CMDB accurate as things change |

## Where they agree

- **Accuracy over volume.** Both warn that outdated configuration information is worse than none, because people trust it. Schiesser measures how often auditors or technicians find out-of-date documentation; ITIL uses regular verification and audits of the CMDB.
- **Tight link to change.** Every approved change should update the configuration record. Schiesser’s assessment worksheet asks how well configuration management integrates with change management, and ITIL’s change enablement relies on CI data to assess impact.
- **Desktops are hard.** Both point to the number and variety of desktop devices as a major challenge and recommend help from asset management.

## Where they differ

- **People vs. data model.** Schiesser’s eight practical tips are mostly about people: choose a qualified owner, give technicians a technical writer or documentation analyst, match writers’ backgrounds to the technology, involve hardware and software suppliers, and plan documentation before major upgrades. ITIL focuses more on the data model: what counts as a CI, which attributes and relationships to store, and how to automate discovery.
- **Service view.** ITIL’s CMDB is designed to answer “what will this change affect?” or “what does this service depend on?”, which Schiesser’s component-by-component documentation handles less directly.
- **Scope.** Schiesser leaves application versions out; ITIL 4 can include application components and even documentation as CIs.

## Example: upgrading a database server

- **Schiesser:** before the upgrade, the configuration owner coordinates with the database supplier on supported versions, and a documentation analyst updates diagrams showing the new operating system and database levels.
- **ITIL 4:** the change record links to the database server CI in the CMDB, which shows that three business services depend on it. That relationship data drives the impact assessment, the notification list and the post-change update of the CMDB.

> **Key takeaway:** both frameworks want an accurate picture of the infrastructure. Schiesser solves it mainly as a documentation and people problem; ITIL solves it as a data problem centered on CIs and their relationships to services.
