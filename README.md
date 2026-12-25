# Project 14: IT Help Desk and Issue Tracking API

## 1. Problem Statement

Develop an IT Help Desk and Issue Tracking REST API for an organization.

Employees should be able to raise IT support tickets related to hardware, software, networks, and account access. Support staff can assign tickets, update their status, and record resolution details.

The system should track priority, issue status, and resolution time.

---

## 2. Entities

| Entity | Important Attributes |
| --- | --- |
| **Employee** | `employeeId`, `name`, `email`, `department`, `status` |
| **SupportAgent** | `agentId`, `name`, `email`, `expertise`, `availabilityStatus` |
| **Ticket** | `ticketId`, `employeeId`, `category`, `title`, `description`, `priority`, `status`, `createdAt` |
| **Assignment** | `assignmentId`, `ticketId`, `agentId`, `assignedAt`, `status` |
| **Resolution** | `resolutionId`, `ticketId`, `resolutionNotes`, `resolvedAt`, `resolutionStatus` |

---

## 3. Functional Requirements

1. Register employees and support agents.
2. Create support tickets.
3. Assign tickets to available support agents.
4. Retrieve tickets by employee, agent, category, or status.
5. Update ticket priority and status.
6. Record ticket resolution.
7. Calculate resolution duration.
8. Identify open and overdue tickets using a defined service-level threshold.

---

## 4. Endpoints

- `POST /api/employees`
- `GET /api/employees/:id`
- `POST /api/support-agents`
- `GET /api/support-agents` (`?status=Available`)
- `POST /api/tickets`
- `GET /api/tickets` (`?status=Open`, `?priority=High`, `?category=...`, `?agentId=...`, `?employeeId=...`)
- `GET /api/tickets/:id`
- `GET /api/tickets/employee/:employeeId`
- `PATCH /api/tickets/:id/status`
- `POST /api/assignments`
- `GET /api/assignments/agent/:agentId`
- `POST /api/resolutions`
- `GET /api/resolutions/ticket/:ticketId`
- `GET /api/reports/open-tickets`
- `GET /api/reports/overdue-tickets`

---

## 5. SLA Policy

- **Critical:** 4 hours
- **High:** 8 hours
- **Medium:** 24 hours
- **Low:** 48 hours
- **Closed Ticket Reopen Policy:** Reopening `Closed` tickets is disabled (`ALLOW_REOPEN_CLOSED_TICKET = false`).
