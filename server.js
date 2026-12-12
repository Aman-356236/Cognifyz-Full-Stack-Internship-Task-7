
require("dotenv").config();

const express = require("express");
const path = require("path");
const axios = require("axios");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 24 * 60 * 60 * 1000
    }
  })
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later."
  }
});

app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res.render("index", {
    user: null,
    repos: [],
    error: null,
    username: "",
    loggedInUser: req.session.githubUser || null
  });
});

// GitHub OAuth: Start authorization
app.get("/auth/github", (req, res) => {
  if (!process.env.GITHUB_CLIENT_ID || !process.env.GITHUB_CLIENT_SECRET) {
    return res.status(500).send("GitHub OAuth credentials are missing.");
  }

  const state = crypto.randomBytes(32).toString("hex");
  req.session.oauthState = state;

  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID,
    redirect_uri: process.env.GITHUB_CALLBACK_URL,
    scope: "read:user",
    state
  });

  res.redirect(`https://github.com/login/oauth/authorize?${params}`);
});

// GitHub OAuth: Callback
app.get("/auth/github/callback", async (req, res) => {
  const { code, state, error } = req.query;

  if (error) {
    return res.status(400).send("GitHub authorization was cancelled or denied.");
  }

  if (
    !code ||
    !state ||
    !req.session.oauthState ||
    state !== req.session.oauthState
  ) {
    return res.status(400).send("Invalid OAuth state. Please try logging in again.");
  }

  delete req.session.oauthState;

  try {
    const tokenResponse = await axios.post(
      "https://github.com/login/oauth/access_token",
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: process.env.GITHUB_CALLBACK_URL,
        state
      },
      {
        headers: {
          Accept: "application/json"
        }
      }
    );

    const accessToken = tokenResponse.data.access_token;

    if (!accessToken) {
      return res.status(401).send("GitHub authorization failed.");
    }

    const profileResponse = await axios.get(
      "https://api.github.com/user",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github+json"
        }
      }
    );

    req.session.githubUser = {
      id: profileResponse.data.id,
      login: profileResponse.data.login,
      name: profileResponse.data.name,
      avatar_url: profileResponse.data.avatar_url,
      html_url: profileResponse.data.html_url
    };

    // Keep the access token server-side in the session.
    req.session.githubAccessToken = accessToken;

    res.redirect("/");
  } catch (error) {
    console.error("GitHub OAuth error:", error.response?.status || error.message);
    res.status(502).send("Unable to complete GitHub login. Please try again.");
  }
});

// Logout
app.get("/auth/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).send("Unable to log out.");
    }

    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

// GitHub profile and repository search
app.get("/search", async (req, res) => {
  const username = (req.query.username || "").trim();

  if (!username) {
    return res.render("index", {
      user: null,
      repos: [],
      error: "Please enter a GitHub username.",
      username: "",
      loggedInUser: req.session.githubUser || null
    });
  }

  try {
    const [userResponse, reposResponse] = await Promise.all([
      axios.get(
        `https://api.github.com/users/${encodeURIComponent(username)}`
      ),
      axios.get(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos`,
        { params: { sort: "updated", per_page: 10 } }
      )
    ]);

    res.render("index", {
      user: userResponse.data,
      repos: reposResponse.data,
      error: null,
      username,
      loggedInUser: req.session.githubUser || null
    });
  } catch (error) {
    let message = "Unable to fetch GitHub data. Please try again.";

    if (error.response?.status === 404) {
      message = "GitHub user not found. Please check the username.";
    } else if (error.response?.status === 403) {
      message = "GitHub API rate limit reached. Please try again later.";
    } else if (!error.response) {
      message = "Network error. Please check your internet connection.";
    }

    res.render("index", {
      user: null,
      repos: [],
      error: message,
      username,
      loggedInUser: req.session.githubUser || null
    });
  }
});

// JSON API endpoint
app.get("/api/github/user/:username", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.github.com/users/${encodeURIComponent(req.params.username)}`
    );

    res.json({
      success: true,
      data: response.data
    });
  } catch (error) {
    const status = error.response?.status === 404 ? 404 : 502;

    res.status(status).json({
      success: false,
      message:
        status === 404
          ? "GitHub user not found."
          : "Unable to fetch GitHub profile."
    });
  }
});

app.use((req, res) => {
  res.status(404).send("Page not found.");
});

app.listen(PORT, () => {
  console.log(`ConnectSpace API Explorer running at http://localhost:${PORT}`);
});
