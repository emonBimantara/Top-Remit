# Transferly

A remittance web app prototype for calculating and reviewing international transfers.

## Requirements

- Node.js
- npm

## Install and Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create and run a production build:

```bash
npm run build
npm run start
```

## Tech Stack

I chose Next.js App Router, Tailwind CSS, Radix UI, and Zod because I already had experience with these tools from previous web development work. Using a familiar stack helped me focus on implementing the requested features and managing development time effectively, rather than learning a completely new framework like TanStack Start during the task.

The project also uses React Hook Form for form handling, Zustand for sharing transfer state across pages, and TanStack Query for fetching country and exchange-rate data.

## Decisions Made Where the Task Was Unclear

The task allowed mock bank data but did not specify a complete list of banks for every destination country. Since creating country-specific mock bank data would require additional time, I chose a small set of familiar banks and made the same options available across all destination countries.

## What I Would Improve with More Time

- **Code Maintainability:** Refactor some components and simplify complex sections to improve readability and make the codebase easier to maintain.
- **Internationalization (i18n):** Add support for two languages to make the application accessible to a wider range of users.