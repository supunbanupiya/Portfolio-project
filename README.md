# Creative Portfolio Full-Stack Website

A modern portfolio website for a **Software Engineer + Music Composer** with:

- React + Redux Toolkit frontend
- Node.js + Express REST API
- MySQL database support for MySQL Workbench
- JWT authentication
- Public portfolio pages
- Protected owner dashboard
- Contact form with database storage
- Animated, colourful responsive UI

---

## 1. Project Structure

```txt
creative-portfolio-fullstack/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seed/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/assets/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── database/
│   └── schema.sql
└── KT_DOCUMENTATION.md
```

---

## 2. Requirements

Install these first:

- Node.js 20+
- MySQL Server 8+
- MySQL Workbench
- VS Code or any IDE

---

## 3. Database Setup in MySQL Workbench

1. Open **MySQL Workbench**.
2. Connect to your local MySQL server.
3. Open `database/schema.sql`.
4. Run the full SQL script.
5. It creates a database named:

```sql
creative_portfolio_db
```

---

## 4. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

### Demo Owner Login

After running `npm run seed`:

```txt
Email: owner@example.com
Password: Owner@12345
```

Change this immediately before real deployment.

---

## 5. Frontend Setup

Open a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

## 6. Main Pages

Public pages:

- `/` Home
- `/about` About
- `/projects` Software projects
- `/music` Music portfolio
- `/contact` Contact form
- `/login` Login
- `/signup` Signup

Protected page:

- `/dashboard` Owner dashboard for contact messages

---

## 7. API Endpoints

### Health

```txt
GET /api/health
```

### Auth

```txt
POST /api/auth/signup
POST /api/auth/login
GET  /api/auth/me
```

### Portfolio

```txt
GET /api/portfolio/profile
GET /api/portfolio/projects
GET /api/portfolio/tracks
```

### Contact

```txt
POST /api/contact
```

### Admin / Owner Only

```txt
GET    /api/admin/messages
PATCH  /api/admin/messages/:id/status
DELETE /api/admin/messages/:id
```

---

## 8. Important Security Notes

- Never commit `.env` files.
- Change `JWT_SECRET` before deployment.
- Change the seeded owner password before deployment.
- In production, set `CLIENT_URL` to your real frontend domain.
- Use HTTPS in production.
- Add email sending only after verifying SMTP credentials.

---

## 9. Customization

Update portfolio content from:

- `backend/src/seed/seedData.js`
- Database tables: `projects`, `tracks`
- Frontend page text in `frontend/src/pages/`
- Images/SVGs in `frontend/public/assets/`

---

## 10. Build for Production

Frontend:

```bash
cd frontend
npm run build
```

Backend:

```bash
cd backend
npm start
```
