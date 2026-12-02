import express from "express";

import pool, {initializeDB} from "./database/database.js";

import cors from "cors";
import cookieParser from "cookie-parser";
import {compare, genSalt, hash} from "bcrypt";
import pkg from 'jsonwebtoken';
import {seedDb} from "./database/seed.js";
const {sign} = pkg;

const port = 3000;
const app = express();

app.use(cors({ origin: 'http://localhost:8080', credentials: true })); // "credentials: true" to allow cookies to be represented
app.use(express.json()); // built-in middleware function based on body-parser,parser,
                         // which parses incoming requests that have JSON payloads
app.use(cookieParser());

const secret = "486837fd62542e7eccf973a25317e83d988ecee5788b"; // very dangerous
const maxAge = Temporal.Duration.from({ hours: 6 }).seconds; // express expects maxAge in milliseconds!!
const generateJWT = (id) => {
  return sign(
    { id }, secret, {
      expiresIn: maxAge,
      issuer: "PostIt",
      subject: id,
      algorithm: "HS256",
    }
  )
}

/// HTTP requests
// status codes: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status

app.post('/auth/signup', async(req, res) => {
  try {
    console.log("received POST /auth/signup");
    const { email, password } = req.body;
    const salt = await genSalt();
    const bcryptPassword = await hash(password, salt)
    const authUser = await pool.query(
      "INSERT INTO users(email, password, profile_pic) values ($1, $2, $3) RETURNING*", [email, bcryptPassword, "/src/assets/me.svg"]
    );
    const newId = authUser.rows[0].id;
    console.log("new user created with ID: " + newId);
    const token = await generateJWT(newId);
    return res
      .status(201) // created
      .cookie('jwt', token, { maxAge: maxAge * 1000, httpOnly: true })
      .json({ user_id: newId });
  } catch (err) {
    console.error(err.message);
    return res
      .status(400)
      .json({ error: err.message });
  }
});

app.post('/auth/login', async(req, res) => {
  try {
    console.log("received POST /auth/login");
    const { email, password } = req.body;
    const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (user.rows.length === 0) {
      return res
        .status(401)
        .json({error: "This email is not in use"});
    }
    const userId = user.rows[0].id;
    const validPassword = await compare(password, user.rows[0].password);
    if (!validPassword) {
      return res.status(401).json({error: "Incorrect password"});
    }
    const token = await generateJWT(userId);
    return res
      .status(200) // success
      .cookie('jwt', token, { maxAge: maxAge * 1000, httpOnly: true })
      .json({ user_id: userId });
  } catch (err) {
    return res
      .status(401)
      .json({ error: err.message });
  }
});

app.get('/auth/logout', (req, res) => {
  console.log('received GET /auth/logout, deleting JWT');
  return res
    .status(204) // no further content
    .clearCookie('jwt')
    .send()
});

const startServer = async () => {
  if (!(await initializeDB())) {
    throw new Error("database initialization failed");
  }
  await seedDb();
  app.listen(port, () => {
    console.log("server is listening on port " + port);
  });
};

startServer().catch((error) => {
  console.error("server startup failed:", error);
});
