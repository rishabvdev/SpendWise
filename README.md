# Smart Expense Tracker

A modern full-stack expense tracker built as a polished beginner-friendly portfolio project. It feels like a lightweight SaaS finance dashboard with authentication, transaction management, analytics, budget warnings, dark mode, and smart spending insights.

## Features

- JWT login, signup, logout, and protected dashboard routes
- Total balance, income, expense, and savings cards
- Add, edit, delete, search, and filter transactions
- Categories for Food, Shopping, Travel, Bills, Entertainment, Health, Salary, and Other
- Monthly analytics, category breakdowns, and income vs expense charts
- Budget warning system with progress indicators
- AI-like spending advice and savings suggestions
- CSV export for expenses
- Dark and light mode
- Responsive sidebar, mobile navigation, loading states, empty states, and toast notifications

## Screenshots

Add screenshots after running the project locally:

```md
![Dashboard](./screenshots/dashboard.png)
![Analytics](./screenshots/analytics.png)
```

## Tech Stack

**Frontend:** React.js, Tailwind CSS, React Router, Axios, Recharts, Framer Motion  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt.js  
**Deployment:** Vercel for frontend, Render for backend, MongoDB Atlas for database

## Installation

Clone the project and install dependencies:

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/smart-expense-tracker.git
cd smart-expense-tracker

cd backend
npm install

cd ../frontend
npm install
```

Run the backend:

```bash
cd backend
npm run dev
```

Run the frontend:

```bash
cd frontend
npm run dev
```

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-expense-tracker
JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Create a new account |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user profile |
| PUT | `/api/users/profile` | Update profile and budget |
| GET | `/api/transactions` | List transactions |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| GET | `/api/analytics/summary` | Dashboard analytics and insights |

## Deployment

Frontend can be deployed on Vercel using `frontend` as the project root. Backend can be deployed on Render using `backend` as the root directory and `npm start` as the start command. Use MongoDB Atlas for the production database.

## Future Improvements

- Google authentication with Firebase
- Profile image upload with Cloudinary
- Monthly PDF reports
- Multi-currency support
- PWA offline support
- Email notifications for budget warnings

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

## Author

Created by YOUR_NAME  
GitHub: https://github.com/YOUR_GITHUB_USERNAME  
Portfolio: YOUR_PORTFOLIO_LINK  
LinkedIn: YOUR_LINKEDIN

