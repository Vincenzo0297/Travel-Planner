# Wanderly Travel Planner

Wanderly is a responsive travel-planning app for organizing a trip itinerary and keeping an eye on travel spending. It is built with Vue 3, TypeScript, Vite, and Tailwind CSS.

## Features

- Sign-in and registration screens with client-side form validation
- Add and remove itinerary stops, including location, address, date, time, and notes
- View itinerary items grouped by day and sorted by date and time
- Set a trip budget and track expenses by category
- See total spending and remaining budget

## Getting started

You will need Node.js and npm installed.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite to use the app.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Routes

- `/login` - sign-in screen
- `/register` - registration screen
- `/planner` - itinerary and budget planner

## Current limitations

Authentication is a front-end demo and does not connect to an account service. Planner data is kept in app memory, so it resets when the page is refreshed.
