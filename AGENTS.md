# Agent Instructions

This document provides guidance for AI agents working on the KitchenSync codebase.

## Overview

KitchenSync is a Next.js application designed to help kitchen staff monitor and manage online orders from various food delivery platforms. The application is built with TypeScript, React, and Tailwind CSS.

## Getting Started

To get started with the KitchenSync codebase, please follow these steps:

1.  **Install dependencies:** Run `npm install` to install all of the required dependencies.
2.  **Run the development server:** Run `npm run dev` to start the development server. The application will be available at `http://localhost:9002`.

## Key Files

*   `src/app/page.tsx`: The main page of the application, which displays the order queue.
*   `src/components/orders/OrderCard.tsx`: The component that displays a single order in the order queue.
*   `src/data/mockOrders.ts`: The mock data for the orders.
*   `src/lib/types.ts`: The TypeScript types for the application.
*   `src/lib/constants.ts`: The constants for the application, such as the order sources and statuses.

## Coding Conventions

*   **TypeScript:** All new code should be written in TypeScript.
*   **React:** Use functional components and hooks.
*   **Tailwind CSS:** Use Tailwind CSS for styling.
*   **Prettier:** Use Prettier to format your code.

## Testing

There are no tests in this project yet. If you add a new feature, please add a corresponding test.
