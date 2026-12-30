# Khata: Daily Expense Diary (Frontend)

Khata is a simple expense diary. Write down what you bought and see where your money went each month. Amounts are in Nepali rupees (Rs.).

## Features

- Sign up, log in and log out
- Stay logged in after closing the browser, until you log out
- Admin dashboard to manage users and read messages
- Home page and a "Contact the admin" form
- Add and delete expenses
- Eight categories: Vegetables, Groceries, Milk & Dairy, Utilities, Transport, Health, Entertainment, Education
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

## Admin account

Nobody can sign up as an admin. Create a normal account first, then run this in the **backend** folder:

```bash
node --env-file=.env scripts/make-admin.js you@example.com
```

Reload the app and a shield icon appears on the dashboard. It opens `/admin`, where you can:

- See totals for users, new sign-ups, blocked accounts and expense entries
- Search users
- Block or unblock, give or remove admin rights, and delete users (with their expenses)
- Read, reply to and delete contact messages

Admins see how many entries each user has, not what they bought. You can't block, demote or delete your own account.

## Staying logged in

The login is kept in an HTTP-only cookie that is renewed each time the app is opened, so it only expires after 400 days without a visit. You are otherwise logged out only if you click Logout, clear your browser cookies, or an admin blocks or deletes the account.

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
  api/          backend requests (client, auth, expenses, admin, contact)
  auth/         logged-in user and route guards
  components/   Nav, Footer, SummaryCard, ExpenseForm, EntryList and others
  Layout/       RootLayout (page transitions)
  Pages/        Index, Signup, Login, Contact, Dashboard, Admin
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
| `/contact` | Message the admin |
| `/admin` | Admin dashboard (admins only) |

Logged-in users who open `/`, `/login` or `/signup` are sent to the dashboard.

## API used

Requests include the login cookie.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Get the logged-in user |
| POST | `/api/contact` | Send a message to the admin |
| GET | `/api/admin/stats` | Totals (admin) |
| GET | `/api/admin/users` | List users (admin) |
| PATCH | `/api/admin/users/:id` | Block or change role (admin) |
| DELETE | `/api/admin/users/:id` | Delete a user (admin) |
| GET | `/api/admin/messages` | List messages (admin) |
| DELETE | `/api/admin/messages/:id` | Delete a message (admin) |
| GET | `/api/expenses?from=&to=` | List expenses in a date range |
| POST | `/api/expenses` | Add an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Notes

- Categories are defined in `src/utils/categories.js`. The backend keeps its own copy in `Schema/ExpenseSchema.js`, so change both together.
- "Forgot password?" on the login page is not implemented yet.
