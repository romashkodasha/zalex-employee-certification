# Zalex Employee Certification

A React and TypeScript application for requesting employment certificates and tracking submitted requests. It uses the mock REST API provided for the EY Junior Frontend Developer case study.

## Run locally

Use Node.js 22.18.0 (the version tested locally) and npm. From the project root, install the dependencies and create a local configuration file on first setup.

```sh
npm ci
cp .env.example .env.local
```

Open `.env.local` and configure the two variables.

| Variable | Value |
| --- | --- |
| `VITE_API_BASE_URL` | Keep the URL from `.env.example`. It uses the updated endpoint supplied separately by EY. |
| `VITE_API_KEY` | Replace the placeholder with the API key supplied by EY. |

Start the development server and open [http://localhost:3000](http://localhost:3000).

```sh
npm run dev
```

The mock API requires this origin for CORS. If port 3000 is busy, Vite exits instead of switching ports. Restart the server after changing `.env.local`.

## Features

### Request Certificate

At [`/request-certificate`](http://localhost:3000/request-certificate), all four fields are required. Validation messages appear next to each field.

| Field | Validation |
| --- | --- |
| Address to | Latin letters (A–Z), digits and whitespace |
| Purpose | At least 50 characters of text, excluding HTML tags. Consecutive whitespace and paragraph breaks count as one space. |
| Issued on | A calendar date after today |
| Employee ID | Digits only. Leading zeros are preserved. |

The editor supports bold, italic, strikethrough and lists. The form sends the formatted purpose as HTML. On success, the form clears and displays a confirmation. If submission fails, the entered values remain available for retry.

### Requests List

At [`/requests-list`](http://localhost:3000/requests-list), sort by **Issued on** or **Status** using the column headers. Combine any of the three filters to narrow the results.

- **Reference No.** and **Status** require exact matches.
- **Address to** matches all search terms in any order, ignoring case. Partial words are accepted.

## API behavior

- `POST /request-certificate` sends the issue date as `M/D/YYYY`. The app checks for `{"responce":"Ok"}` using the spelling in the API contract.
- `GET /request-list` loads the requests. After a successful submission, the app invalidates the cached list. The mock API may return a fixed dataset, so a new request may not appear in the list.

## Development

The app uses Vite, React Router, Material UI, TanStack Query, React Hook Form, Zod and Tiptap. The [request form](src/features/request-certificate/) and [requests list](src/features/requests-list/) each contain their own components, hooks and business logic. Both use the [shared API client](src/api/client.ts).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm test` | Run the unit tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Type-check the project and build the app into `dist/` |
| `npm run preview` | Serve the production build locally |

The Vitest suite uses JSDOM to test form validation, request filtering and HTML-to-text conversion. Tests run without an API key or network access.
