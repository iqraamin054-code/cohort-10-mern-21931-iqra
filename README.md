 <div align="center">

# Folio Notes

### A personal space to capture ideas, organize thoughts, and plan your day.

Folio Notes is a personal notes management application developed as part of the **10Pearls Cohort 10 MERN Stack Assignment**. It provides users with a private, organised space to capture ideas, write and format notes, manage personal information, and organise their everyday plans through a scrapbook-inspired experience.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![bcrypt](https://img.shields.io/badge/bcrypt-338033?style=for-the-badge)
![Pino](https://img.shields.io/badge/Pino-687?style=for-the-badge)
![Tiptap](https://img.shields.io/badge/Tiptap-000000?style=for-the-badge)
![Mocha](https://img.shields.io/badge/Mocha-8D6748?style=for-the-badge&logo=mocha&logoColor=white)
![Chai](https://img.shields.io/badge/Chai-A30701?style=for-the-badge)
![Supertest](https://img.shields.io/badge/Supertest-333333?style=for-the-badge)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)
![NYC](https://img.shields.io/badge/NYC-coverage-blue?style=for-the-badge)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![SonarQube](https://img.shields.io/badge/SonarQube-4E9BCD?style=for-the-badge&logo=sonarqube&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

<h2 align="center">Application Preview</h2>

<p align="center">
  <img
    src="screenshots/demo.gif"
    alt="Animated preview of the Folio Notes application"
    width="900"
  />
</p>

</div>

## Features

- **User Authentication:** Secure registration and login with password hashing and token-based authentication.
- **Private Notes:** Users can create, view, edit, and delete their own notes.
- **Rich-Text Editor:** Format notes with headings, bold, italic, lists, links, text colors, and other formatting options.
- **Global Search:** Search notes across notebooks and identify the notebook containing each result.
- **Organized Notebooks:** Notes are organised into four predefined notebooks, each designed for a different purpose:
  - **Notes:** For everyday writing, quick thoughts, and general note-taking.
  - **Planner:** For organising daily plans, tasks, and checklists.
  - **Personal:** For personal thoughts, reflections, and private writing.
  - **Magical:** For creative ideas, inspiration, and imaginative thoughts.
- **Responsive Interface:** A scrapbook-inspired interface designed for desktop and smaller screens.
- **Logging and Error Handling:** Authentication activity logging with Pino and structured error handling.
- **Automated Testing:** Backend and frontend tests using Mocha, Chai, Supertest, and Jest.

## Client-Server Architecture

Folio Notes follows a client-server model with three layers:

```text
Client (React + Vite)
        │
        │  HTTP requests (JSON), HTTP-only cookies
        ▼
Server (Node.js + Express REST API)
        │
        │  SQL queries (mysql2)
        ▼
Database (MySQL)
```

- **Client:** Renders the interface, manages session state, and calls the REST API.
- **Server:** Handles authentication, validation, business logic, and logging.
- **Database:** Stores users, notes, and refresh tokens.

Inside the server, a request passes through these layers:

`Routes → Middleware → Controllers → Services → Models → MySQL`

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Vite |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT, bcrypt, HTTP-only cookies, refresh tokens |
| Rich-Text Editing | Tiptap |
| Logging | Pino |
| Backend Testing | Mocha, Chai, Supertest, NYC |
| Frontend Testing | Jest |
| Code Quality | ESLint, SonarQube |
| CI/CD | GitHub Actions |
| Version Control | Git, GitHub |

## Screenshots
<table> <tr> <td width="50%" valign="top"> <b>Registration</b><br> <img src="screenshots/01-registration.png" alt="Registration" width="100%"> </td> <td width="50%" valign="top"> <b>Login</b><br> <img src="screenshots/02-login.png" alt="Login" width="100%"> </td> </tr> <tr> <td width="50%" valign="top"> <b>Dashboard</b><br> <img src="screenshots/03-dashboard.png" alt="Dashboard" width="100%"> </td> <td width="50%" valign="top"> <b>Notebook</b><br> <img src="screenshots/04-notebook.png" alt="Notebook" width="100%"> </td> </tr> <tr> <td colspan="2"> <b>Note Editor</b><br> <img src="screenshots/05-note-editor.png" alt="Note Editor" width="100%"> </td> </tr> </table>

## Project Structure

```text
cohort-10-mern-21931-iqra/
├── backend/
│   ├── database/
│   │   ├── migrations/
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── tests/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .github/
│   └── workflows/
│       └── sonarqube.yml
├── sonar-project.properties
├── sonarqube-report.md
└── README.md
```

## Prerequisites

Make sure the following are installed:

- Node.js and npm
- MySQL Server
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/iqraamin054-code/cohort-10-mern-21931-iqra.git
cd cohort-10-mern-21931-iqra
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Database Setup

Create the database, then apply the schema and refresh-token migration in order.

Replace `your_mysql_username` with your actual MySQL username.

```bash
mysql -u your_mysql_username -p -e "CREATE DATABASE IF NOT EXISTS notes_app;"
mysql -u your_mysql_username -p notes_app < backend/database/schema.sql
mysql -u your_mysql_username -p notes_app < backend/database/migrations/001_create_refresh_tokens.sql
```

For an existing `notes_app` database, apply only the additive refresh-token migration:

```bash
mysql -u your_mysql_username -p notes_app < backend/database/migrations/001_create_refresh_tokens.sql
```

The migration uses `CREATE TABLE IF NOT EXISTS`, so it can be rerun without replacing existing user or note data. The backend does not apply database migrations automatically.

## Environment Configuration

Create a `.env` file in the backend directory and configure your database connection and authentication secret.

Example:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=notes_app
JWT_SECRET=your_secure_secret
```

Use a strong, unique secret for `JWT_SECRET`. Do not commit `.env` files or expose database credentials and authentication secrets.

## Running the Application

Start the backend from the `backend` directory:

```bash
npm run dev
```

Start the frontend from the `frontend` directory in a separate terminal:

```bash
npm run dev
```

The backend runs on port `5000` by default. Its health endpoint is:

```text
http://localhost:5000/api/health
```

Open the frontend URL printed by Vite in your terminal.

## Testing

The project includes automated backend and frontend tests.

**Backend tests:**

```bash
cd backend
npm test
```

**Frontend tests:**

```bash
cd frontend
npm test
```

Coverage reports can be generated using the configured coverage scripts:

```bash
cd backend
npm run coverage
```

```bash
cd frontend
npm test -- --coverage
```

## SonarQube Code Quality Analysis

Folio Notes uses **SonarQube Cloud** to analyse code quality, maintainability, reliability, security, and test coverage.

The analysis is automated through GitHub Actions and runs when changes are pushed to the `main` branch. The workflow:

- Installs backend and frontend dependencies.
- Prepares the MySQL database required by the backend tests.
- Runs backend and frontend tests with coverage enabled.
- Generates coverage reports for SonarQube.
- Runs the SonarQube analysis using the project configuration.

The `SONAR_TOKEN` is stored as a GitHub Actions repository secret rather than being exposed in the workflow or source code.

The repository's `sonar-project.properties` file contains the project analysis configuration, while `.github/workflows/sonarqube.yml` defines the automated workflow.

The accompanying `sonarqube-report.md` documents the actual analysis findings and results.

## Security

- Passwords are hashed using bcrypt.
- Authentication uses JWT-based tokens and HTTP-only cookies.
- Refresh-token handling supports session renewal and token-reuse protection.
- Notes are associated with authenticated users.
- Sensitive configuration is kept in environment variables.
- Authentication activity is logged using Pino.

## Author

**Iqra Amin**

10Pearls — Cohort 10 MERN Assignment

[GitHub Repository](https://github.com/iqraamin054-code/cohort-10-mern-21931-iqra)