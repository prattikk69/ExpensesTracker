# Khata: Daily Expense Diary (Frontend)

Khata is a simple expense diary. Write down what you bought and see where your money went each month. Amounts are in Nepali rupees (Rs.).

## Features

- Sign up, log in and log out
- Add and delete expenses
- Six categories: Vegetables, Groceries, Milk & Dairy, Utilities, Transport, Health
- Monthly total, today's spending and top category
- Entries grouped by day, with category filters
- Browse previous months
- Responsive layout for phones, tablets and desktops

Expenses are stored by the backend. Nothing is saved in local storage.

## Tech stack

- React 19 and React Router 7
- Vite
- Tailwind CSS 4
- Lucide icons

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- The Khata backend running (default: `http://localhost:5000`)

### Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. Use `localhost`, not `127.0.0.1`, or the login cookie and CORS will fail.

### Environment variables

Optional. Create a `.env` file in the frontend folder to use a different backend address:

```
VITE_API_URL=http://localhost:5000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  api/          backend requests (client, auth, expenses)
  components/   Nav, SummaryCard, ExpenseForm, EntryList and others
  Layout/       RootLayout (page transitions)
  Pages/        Index, Signup, Login, Dashboard
  utils/        category list
  App.jsx       routes
  main.jsx      entry point
  index.css     theme colours and shared styles
```

## Pages

| Path | Page |
|---|---|
| `/` | Home |
| `/signup` | Create an account |
| `/login` | Log in |
| `/dashboard` | Expenses (requires login) |

## API used

All requests send the login cookie.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/expenses?from=&to=` | List expenses in a date range |
| POST | `/api/expenses` | Add an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Notes

- Categories are defined in `src/utils/categories.js`. The backend keeps its own copy in `Schema/ExpenseSchema.js`, so change both together.
- "Forgot password?" on the login page is not implemented yet.