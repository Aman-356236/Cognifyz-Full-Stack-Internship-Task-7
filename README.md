
# ConnectSpace – Developer API Explorer

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express](https://img.shields.io/badge/Express.js-Framework-lightgrey)
![GitHub API](https://img.shields.io/badge/GitHub-REST%20API-black)
![OAuth](https://img.shields.io/badge/OAuth-2.0-blue)
![Status](https://img.shields.io/badge/Status-Completed-success)

ConnectSpace is a developer API explorer built with Node.js and Express. It integrates the GitHub REST API to retrieve developer profiles and public repositories. It also implements GitHub OAuth 2.0 authentication, API rate limiting and error handling.

## Features

- GitHub OAuth 2.0 login and logout.
- Secure session-based authentication.
- Search GitHub users by username.
- View developer profiles and statistics.
- Explore public repositories.
- Filter repositories by name, language or description.
- Copy GitHub profile links.
- Search input validation and loading feedback.
- API rate limiting.
- Error handling for API failures and invalid usernames.

## Tech Stack

- Node.js
- Express.js
- EJS
- Axios
- GitHub REST API
- GitHub OAuth 2.0
- Express Session
- Express Rate Limit
- HTML5
- CSS3
- JavaScript
- dotenv

## Project Structure

```text
Task-7-Advanced-API-External-Integration/
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── views/
│   └── index.ejs
│
├── Screenshots/
│   ├── 01-Homepage.png
│   ├── 02-GitHub-Login.png
│   ├── 03-Developer-Profile.png
│   ├── 04-Repository-Explorer.png
│   └── 05-Repository-Filter.png
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the project directory

```bash
cd Task-7-Advanced-API-External-Integration
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/auth/github/callback
SESSION_SECRET=your_secure_session_secret
```

Never commit your actual `.env` file or expose your OAuth Client Secret.

### 5. Configure GitHub OAuth App

Create a GitHub OAuth App with:

- Homepage URL: `http://localhost:3000`
- Authorization callback URL: `http://localhost:3000/auth/github/callback`

Add the generated Client ID and Client Secret to `.env`.

### 6. Run the application

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## API Integration

ConnectSpace uses the GitHub REST API to retrieve:

- Developer profile information.
- Public repositories.
- Follower and following statistics.
- Repository languages, stars and forks.

### API Endpoint

```http
GET /api/github/user/:username
```

Example:

```text
http://localhost:3000/api/github/user/octocat
```

## Security and Error Handling

- OAuth state validation to protect the authorization flow.
- Server-side session-based authentication.
- Environment variables for sensitive credentials.
- API rate limiting.
- Error handling for invalid users and external API failures.
- Secure HTTP-only session cookies.

Note: The application uses a development session store suitable for local testing. A persistent session store and HTTPS should be configured for production deployment.

## Screenshots

### 1. Homepage
![Homepage](Screenshots/01-Homepage.png)

### 2. GitHub OAuth Login
![GitHub Login](Screenshots/02-GitHub-Login.png)

### 3. Developer Profile
![Developer Profile](Screenshots/03-Developer-Profile.png)

### 4. Repository Explorer
![Repository Explorer](Screenshots/04-Repository-Explorer.png)

### 5. Repository Filter
![Repository Filter](Screenshots/05-Repository-Filter.png)

## Learning Outcomes

Through this project, I gained practical experience with:

- External REST API integration.
- OAuth 2.0 authentication concepts.
- Express session management.
- API rate limiting.
- Error handling and validation.
- Dynamic frontend interactions.
- Environment-based configuration.

## Author

**Aman Mondal**

GitHub: [Aman-356236](https://github.com/Aman-356236)

LinkedIn: [Aman Mondal](https://www.linkedin.com/in/aman-mondal-b2201442b/)

---

Developed as part of the Cognifyz Full Stack Development Internship – Level 4, Task 7.
