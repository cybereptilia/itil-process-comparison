---
layout: post
title: "Availability, performance and capacity: three Schiesser processes, two ITIL practices"
date: 2026-12-05
tags: [Planning and performance]
match: Strong
compares:
  itil: "Availability management; capacity and performance management"
  schiesser: "Availability (Ch. 7), performance and tuning (Ch. 8), capacity planning (Ch. 15)"
summary: "Schiesser gives availability, performance tuning and capacity planning a process each. ITIL 4 keeps availability separate but joins capacity and performance into one practice."
---

Users notice two things before anything else: whether a system is up, and whether it is fast. Schiesser and ITIL both treat these as core responsibilities, but they package the work differently.

## How the pieces line up

| Schiesser process | Focus | ITIL v2 | ITIL 4 practice |
|---|---|---|---|
| Availability | Keeping production systems up and reducing outages | Availability management | Availability management |
| Performance and tuning | Optimizing response times of servers, disks, networks and databases today | Part of capacity management | Capacity and performance management |
| Capacity planning | Forecasting what resources will be needed, and when | Capacity management | Capacity and performance management |

## Availability

Both frameworks want services to be available when users need them and to measure availability honestly. Schiesser’s availability process centers on measuring outages, analyzing their causes and reducing them, with one process owner accountable rather than responsibility spread across many people. ITIL’s availability management likewise looks at agreed availability targets, measures such as mean time between failures and mean time to restore service, and the design of resilient services. This is one of the strongest matches between the two frameworks.

## Performance and tuning vs. capacity and performance management

Schiesser treats performance and tuning as its own tactical process, with specialists tuning servers, disk storage, networks and databases. ITIL v2 folded performance into capacity management, and ITIL 4 makes the link explicit by naming the practice **capacity and performance management**, whose purpose is to make sure services meet agreed performance while satisfying current and future demand cost-effectively.

## Capacity planning

Schiesser is very clear that **capacity management** (using today’s resources well) is tactical, while **capacity planning** (predicting tomorrow’s needs) is strategic, and that managers often confuse them. His nine-step process measures current utilization, compares it with the *maximum usable* capacity (for servers, typically 80 to 90 percent), collects workload forecasts from users and developers, translates them into resource requirements and predicts when each resource will run out. He also warns about hidden costs of upgrades, such as maintenance, backup time, floor space, power and cooling.

ITIL’s capacity and performance management covers the same forecasting work, usually summarized as business, service and component capacity. ITIL places it inside the service value system, tying forecasts to service level targets and demand management.

## Where they differ

- **Granularity.** Schiesser has three processes and three owners; ITIL 4 has two practices. Smaller IT teams may find ITIL’s grouping more realistic, since the same people tune today’s systems and plan tomorrow’s.
- **Language.** Schiesser stresses asking users about business volumes (concurrent users, transactions) rather than technical units (processor utilization) and then translating. ITIL frames the same idea as linking demand to service levels.
- **Cloud.** Schiesser’s examples involve buying hardware months in advance. In cloud environments, capacity can be added in minutes, so ITIL 4 practices increasingly focus on cost control and automatic scaling, though forecasting still matters for budgets.

## Example: holiday traffic on an online store

- **Schiesser:** the capacity planner collects forecasts from marketing (expected orders per hour), maps them onto current server utilization, sees that the database servers will exceed 85 percent in December and orders upgrades in time, remembering the extra backup time and data center power.
- **ITIL 4:** capacity and performance management models the expected demand against the SLA for checkout response time, schedules additional cloud capacity for the peak and monitors performance in real time, while availability management makes sure there is redundancy if a node fails.

> **Key takeaway:** the goals are the same, available and fast services at a reasonable cost. Schiesser gives availability, tuning and planning separate owners; ITIL 4 joins capacity and performance into one practice and keeps availability separate.
