# Khata: Daily Expense Diary (Frontend)

Khata is a simple expense diary. Write down what you bought and see where your money went each month. Amounts are in Nepali rupees (Rs.).

## Features

### For users
- Sign up once and stay logged in until you log out
- Separate **Add**, **Entries** and **Budget** screens
- Monthly budget and per-category limits, with a budget meter
- Warnings when you are close to or over a limit (in the app, plus optional browser notifications while it is open)
- Safe-to-spend amount per day and a day-by-day chart
- Edit an entry: name, amount, category, date and time
- Reset a forgotten password by email
- "Buy it again" shortcuts for frequent purchases
- Search, category filters, earlier months and CSV export
- Announcements from the admin

### For the admin
- User totals and category usage
- Search, block, delete and export users; give or remove admin rights
- Add and remove expense categories
- Publish announcements
- Read and reply to contact messages

Expenses and budgets are stored by the backend. Nothing is saved in local storage.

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

There is no separate admin password. Reload the app and click the shield icon to open `/admin`.

Admin screens show how many entries each user has, not what they bought. You can't block, demote or delete your own account.

## Password reset email

Set these in the **backend** `.env`:

```
EMAIL_USER=youraddress@gmail.com
EMAIL_PASS=your-16-character-app-password
CLIENT_URL=http://localhost:5173
```

`EMAIL_PASS` is a Google app password (requires 2-Step Verification), not your Gmail password. Without these, the reset link is printed in the backend terminal outside production. Links work once and expire after 30 minutes, and a reset logs out all devices.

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
  api/          backend requests
  auth/         logged-in user and route guards
  feedback/     toast messages and confirm dialog
  hooks/        scroll animations
  components/   Nav, Footer, forms, lists, meters, admin panels
  Layout/       RootLayout (page transitions)
  Pages/        Index, Signup, Login, Contact, Dashboard, Admin
    dashboard/  AddExpense, Entries, Budget
  utils/        icons, totals, budget alerts, CSV export
  App.jsx       routes
  main.jsx      entry point
  index.css     theme colours, shared styles and animations
```

## Pages

| Path | Page |
|---|---|
| `/` | Home |
| `/signup` | Create an account |
| `/login` | Log in |
| `/dashboard` | Add an expense (requires login) |
| `/dashboard/entries` | Recent entries |
| `/dashboard/budget` | Budget meter and limits |
| `/contact` | Message the admin |
| `/forgot-password` | Ask for a reset link |
| `/reset-password` | Choose a new password |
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
| PATCH | `/api/expenses/:id` | Edit an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
| POST | `/api/auth/forgot` | Email a reset link |
| POST | `/api/auth/reset` | Set a new password |
| GET / PUT | `/api/budget` | Read or save budget limits |
| GET | `/api/categories` | List categories |
| GET | `/api/announcements` | List announcements |
| POST / DELETE | `/api/admin/categories` (`/:id`) | Add or remove a category (admin) |
| POST / DELETE | `/api/admin/announcements` (`/:id`) | Publish or delete (admin) |

## Notes

- Categories are stored in the database and managed by the admin. The first start adds eight defaults. Removing one leaves old entries unchanged.
- Budget limits apply to every month; past months are compared with the current limits.
