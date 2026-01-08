# Mini Energy Management Dashboard

A real-time energy monitoring dashboard built with React, Redux Toolkit, and ECharts.

## Table of Contents
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Mock API Description](#mock-api-description)
- [Architecture](#architecture)

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd energy-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

### Building for Production
To create a production build:
```bash
npm run build
```
The output will be in the `dist` directory.

## Environment Variables

This project currently runs with **no environment variables required** because it uses a client-side mock API.

If this were connecting to a real backend, we would use:
- `VITE_API_BASE_URL`: The base URL for the backend API.
- `VITE_POLLING_INTERVAL`: Configuration for the live chart polling interval (ms).

## Mock API Description

The application uses a simulated backend located in `src/services/mockApi.ts`. All data functions return Promises to mimic asynchronous network behavior with artificial latency.

### Endpoints (Simulated)

#### 1. Live Power Flow
- **Function**: `fetchLivePowerData()`
- **Simulates**: `GET /api/power/live`
- **Behavior**: Returns 20 data points representing recent active/reactive power.
- **Latency**: 500ms
- **Data Generation**: Uses a sine wave function with randomness to create realistic-looking power curves.

#### 2. Alarms
- **Function**: `fetchAlarms(search?: string)`
- **Simulates**: `GET /api/alarms?search=...`
- **Behavior**: Returns a list of system alarms. Supports server-side filtering by mimicking a database query on the `code`, `description`, or `siteName` fields.
- **Latency**: 400ms

#### 3. Site Details
- **Function**: `fetchSiteDetails(id: string)`
- **Simulates**: `GET /api/site/:id`
- **Behavior**: Returns static metadata for a site and generating daily energy statistics (Solar vs Grid) for the last 7 days.
- **Latency**: 600ms

#### 4. Maintenance Tickets
- **Function**: `submitTicketApi(ticketData)`
- **Simulates**: `POST /api/tickets`
- **Behavior**: Accepts ticket details and returns a created ticket object with a new ID and timestamp.
- **Failure Simulation**: Has a 10% chance to randomly reject the request to allow testing of error handling UI.
- **Latency**: 1000ms

## Architecture

- **Frontend**: React 18 + TypeScript + Vite
- **State Management**: Redux Toolkit (Slices for Power, Alarms, Site, Maintenance)
- **Visualization**: Apache ECharts (echarts-for-react)
- **Styling**: Vanilla CSS (CSS Modules approach)
- **Routing**: React Router DOM
- **Icons**: Lucide React
