# KT Documentation — Creative Portfolio Full-Stack Website

## 1. What This Project Is

This is a full-stack personal portfolio website for a person who works as both:

1. Software Engineer
2. Music Composer

The website is designed to show professional identity, software projects, music work, services, and contact options. Visitors can access the main portfolio without logging in. Login is used for the owner/admin dashboard.

---

## 2. Why Login Is Not Required for Public Pages

A portfolio website should reduce friction. Recruiters, clients, and music collaborators should not need an account to see your work. Therefore:

- Home, About, Projects, Music, and Contact are public.
- Login is only used for the owner/admin dashboard.
- Signup exists for development/future expansion, but it does not expose private admin features unless the account has owner role.

This is the better product decision because forcing visitors to sign up usually reduces conversions.

---

## 3. Technology Stack

### Frontend

- React with Vite
- Redux Toolkit for global state
- React Router for navigation
- Axios for API requests
- Framer Motion for UI animations
- CSS custom properties for colourful themes

### Backend

- Node.js
- Express.js
- Sequelize ORM
- MySQL / MySQL Workbench
- JWT authentication
- bcrypt password hashing
- Helmet, CORS, rate limiting, and centralized error handling

### Database

- MySQL database named `creative_portfolio_db`
- Tables:
  - `users`
  - `projects`
  - `tracks`
  - `contact_messages`

---

## 4. Application Flow

### Public Visitor Flow

1. Visitor opens the website.
2. React loads public pages.
3. Frontend requests portfolio data from the backend:
   - `/api/portfolio/profile`
   - `/api/portfolio/projects`
   - `/api/portfolio/tracks`
4. Visitor reviews software and music work.
5. Visitor sends a message using the contact form.
6. Contact form sends a POST request to `/api/contact`.
7. Backend validates the request.
8. Backend saves the message in MySQL.
9. User sees a success message.

### Owner/Admin Flow

1. Owner logs in using `/login`.
2. Frontend sends credentials to `/api/auth/login`.
3. Backend verifies email and password.
4. Backend returns JWT token and user profile.
5. Frontend stores token in Redux and localStorage.
6. Owner opens `/dashboard`.
7. Frontend sends token in the Authorization header.
8. Backend verifies JWT and owner role.
9. Owner can view, update, and delete contact messages.

---

## 5. Folder Structure Explanation

### Backend

```txt
backend/src/config
```
Stores environment and database connection logic.

```txt
backend/src/controllers
```
Handles business logic for auth, portfolio, contact, and admin operations.

```txt
backend/src/middleware
```
Stores reusable middleware such as JWT protection, owner-role protection, validation, and error handling.

```txt
backend/src/models
```
Defines database models using Sequelize.

```txt
backend/src/routes
```
Defines API routes and connects them to controllers.

```txt
backend/src/seed
```
Contains seed data for demo projects, tracks, and owner account.

```txt
backend/src/utils
```
Small helper utilities such as JWT signing.

---

### Frontend

```txt
frontend/src/api
```
Axios client configuration and token interceptor.

```txt
frontend/src/app
```
Redux store configuration.

```txt
frontend/src/components
```
Reusable UI and layout components.

```txt
frontend/src/features
```
Redux slices and service functions grouped by domain:

- auth
- contact
- portfolio
- theme

```txt
frontend/src/pages
```
Main route pages of the website.

```txt
frontend/src/styles
```
Global CSS, layout styles, responsive design, and animation classes.

---

## 6. Auth Design

JWT is used because it works well for REST APIs and single-page applications.

### Login Process

1. User submits email and password.
2. Backend checks user by email.
3. Backend compares password with bcrypt.
4. Backend signs a JWT.
5. Frontend stores token.
6. Future protected requests include:

```txt
Authorization: Bearer <token>
```

### Owner Protection

The dashboard is protected by two middleware layers:

1. `protect` — verifies JWT.
2. `requireOwner` — allows only owner role.

---

## 7. Contact Form Design

The contact form stores:

- Name
- Email
- Subject
- Service type
- Message
- Status
- IP address
- User agent

The IP and user agent are useful for spam investigation. For production, add CAPTCHA and email notifications.

---

## 8. Database Design

### users

Stores login accounts.

Important fields:

- `email` unique
- `password_hash`
- `role`
- `is_active`

### projects

Stores software portfolio projects.

Important fields:

- `title`
- `slug`
- `category`
- `summary`
- `tech_stack`
- `image_url`
- `live_url`
- `repo_url`
- `featured`

### tracks

Stores music portfolio tracks.

Important fields:

- `title`
- `genre`
- `mood`
- `description`
- `cover_url`
- `audio_url`
- `featured`

### contact_messages

Stores contact form submissions.

Important fields:

- `name`
- `email`
- `subject`
- `service_type`
- `message`
- `status`

---

## 9. API Request Handling

Frontend API calls are centralized in:

```txt
frontend/src/api/axiosClient.js
```

This file:

- Sets the backend base URL.
- Adds JWT token automatically.
- Handles clean API communication.

Redux async thunks handle API status:

- loading
- success
- failure

This makes the UI easier to control and debug.

---

## 10. UI Theme and Animation

The design uses:

- Gradient hero section
- Animated blob backgrounds
- Hover-lift cards
- Smooth page transitions
- Colourful skill pills
- Dark/light theme toggle
- Responsive grid layouts

The visual direction is creative because the person is both technical and musical. A plain corporate portfolio would not communicate the music-composer side strongly enough.

---

## 11. What to Improve Next

Recommended next upgrades:

1. Add project/music CRUD inside the dashboard.
2. Add email notification when someone submits the contact form.
3. Add file upload for project images and music cover images.
4. Add CAPTCHA to reduce spam.
5. Add pagination for dashboard messages.
6. Add deployment configuration for Vercel + Render/Railway.
7. Add unit/integration tests.

---

## 12. Common Setup Problems

### Backend cannot connect to MySQL

Check `.env` values:

```txt
DB_HOST=localhost
DB_PORT=3306
DB_NAME=creative_portfolio_db
DB_USER=root
DB_PASSWORD=your_mysql_password
```

### Frontend cannot call backend

Check frontend `.env`:

```txt
VITE_API_URL=http://localhost:5000/api
```

Also confirm backend is running.

### Dashboard says access denied

Use the seeded owner account:

```txt
owner@example.com
Owner@12345
```

A normal signup user does not automatically become owner unless the correct owner registration code is used.

---

## 13. Production Reality Check

This project is a strong portfolio starter, but before using it for a real client-facing site, do these minimum changes:

- Replace all placeholder images and text.
- Change JWT secret.
- Change demo owner account.
- Use production database credentials.
- Enable HTTPS.
- Add CAPTCHA or spam protection.
- Add real email delivery through SendGrid, Mailgun, AWS SES, or SMTP.
