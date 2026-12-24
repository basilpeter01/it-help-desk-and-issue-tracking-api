# IT Help Desk and Issue Tracking API

REST API built with Node.js and Express.js for managing IT support tickets, assignments, resolutions, and SLA reporting using JSON file persistence.

## Setup & Run

```bash
npm install
npm start
```

The server listens on `http://localhost:3000` (override with `PORT`). JSON files are auto-initialized in `data/`.

## SLA Policy

- **Critical:** 4 hours
- **High:** 8 hours 
- **Medium:** 24 hours
- **Low:** 48 hours
- **Closed Ticket Reopen Policy:** Reopening `Closed` tickets is disabled (`ALLOW_REOPEN_CLOSED_TICKET = false`).

## Endpoints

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

## Postman Collection

Import `postman/IT-Help-Desk.postman_collection.json` into Postman to run all acceptance tests.

