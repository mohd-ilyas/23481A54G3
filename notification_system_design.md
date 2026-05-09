# Notification System Design

## Overview

This project contains a simple notification management system with:

- Express backend
- React frontend
- Shared logging middleware
- External evaluation API integration

---

## Architecture

Frontend -> Backend -> Evaluation API

The frontend communicates with the backend.
The backend handles API communication and logging.
The shared middleware is reused across the project.

---

## Logging Strategy

Every important application event is logged using:

```js
Log(stack, level, packageName, message)
```

Example logs:

- Incoming GET request to /api/notifications
- Failed to fetch notifications from external API
- Notification list loaded successfully

---

## Backend Responsibilities

- Fetch notifications
- Handle API errors
- Reusable middleware integration
- Health monitoring route

---

## Frontend Responsibilities

- Display notifications
- Handle loading states
- Refresh notifications
- Provide readable UI
