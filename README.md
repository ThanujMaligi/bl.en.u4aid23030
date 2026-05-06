# Campus Notification Platform

A robust microservice and frontend application for real-time campus updates.

## Features
- **Priority Inbox**: Intelligent sorting based on notification weight (Placement > Result > Event) and recency.
- **Filtering**: Easily filter by notification type.
- **Read Management**: Track viewed notifications locally.
- **Logging Middleware**: Reusable logging package for tracking system events.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Material UI.
- **Backend**: Node.js, Express.
- **Middleware**: Axios-based logging package.

## Project Structure
- `logging_middleware/`: Reusable logging package.
- `notification_app_be/`: Backend services and data scripts.
- `notification_app_fe/`: Responsive React dashboard.
- `notification_system_design.md`: Documentation of the system architecture.

## Getting Started
1. Install dependencies: `npm install` in respective folders.
2. Run the frontend: `npm run dev` in `notification_app_fe/`.
3. View at `http://localhost:3000`.
