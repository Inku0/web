import express from "express";
import jwt from "jsonwebtoken";

import pool, {initializeDB} from "./database/database.js";

import cors from "cors";
import cookieParser from "cookie-parser";
import {compare, genSalt, hash} from "bcrypt";
import {seedDb} from "./database/seed.js";
const { sign, verify } = jwt;

const port = 3000;
const app = express();

app.use(cors({ origin: "http://localhost:8080", credentials: true })); // "credentials: true" to allow cookies to be represented
app.use(express.json()); // built-in middleware function based on body-parser,parser,
                         // which parses incoming requests that have JSON payloads
app.use(cookieParser());

const secret = "486837fd62542e7eccf973a25317e83d988ecee5788b"; // very dangerous
const maxAge = Temporal.Duration.from({ seconds: 3600 }).seconds; // express expects maxAge in milliseconds!!
const generateJWT = (id) => {
  return sign(
    { id }, secret, {
      expiresIn: maxAge,
      issuer: "PostIt",
      subject: String(id),
      algorithm: "HS256",
    }
  )
}

const requireAuth = (req, res, next) => {
  const token = req.cookies?.jwt;
  if (!token) {
    return res.status(401).json({ error: "not authenticated as required" });
  }
  try {
    const payload = verify(req.cookies.jwt, secret, {
      algorithms: ["HS256"],
      issuer: "PostIt",
    });

    req.userId = payload.sub;
    next();
  } catch {
    return res.status(401).json({ error: "not authenticated as required" });
  }
};

/// HTTP requests
// status codes: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status

app.use("/api", requireAuth);

app.get("/api/posts", async(req, res) => {
  console.log("GET /api/posts");
  try {
    const posts = await pool.query(
      "SELECT * FROM posts ORDER BY date DESC, id DESC"
    );
    return res.json(posts.rows);
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.get("/api/posts/:id", async (req, res) => {
  const postId = Number(req.params.id);
  console.log(`GET /api/posts/${req.params.id}`);
  try {
    const result = await pool.query(
      "SELECT * FROM posts WHERE id = $1",
      [postId]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "post not found" });
    }
    return res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.put("/api/posts/:id", async (req, res) => {
  const postId = Number(req.params.id);
  const {body, feeling} = req.body;
  const userId = req.userId;
  try {
    const existing = await pool.query(
      "SELECT user_id FROM posts WHERE id = $1",
      [postId]
    );
    if (existing.rowCount === 0) {
      return res.status(404).json({ error: "post not found" });
    }
    if (existing.rows[0].user_id !== userId) {
      console.log("not authorized");
      return res.status(403).json({ error: "not authorized" });
    }
    const result = await pool.query(
      "UPDATE posts SET body = $1, feeling = $2 WHERE id = $3 RETURNING *",
      [body, feeling, postId]
    );
    console.log("updated post");
    return res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.delete("/api/posts/:id", async (req, res) => {
  const postId = Number(req.params.id);
  const userId = req.userId;
  try {
    const existing = await pool.query(
      "SELECT user_id FROM posts WHERE id = $1",
      [postId]
    );
    if (existing.rowCount === 0) {
      return res.status(404).json({ error: "post not found" });
    }
    if (existing.rows[0].user_id !== userId) {
      return res.status(403).json({ error: "not authorized" });
    }
    await pool.query("DELETE FROM posts WHERE id = $1", [postId]);
    console.log("deleted post");
    return res.json({ deleted: true});
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});


app.post("/api/posts", async (req, res) => {
  const { feeling, body, bodyPic = null } = req.body;

  if (!feeling.trim() || !body.trim()) {
    return res
      .status(400)
      .json({ error: "feeling and/or post body is empty" });
  }

  try {
    // how does CURRENT_DATE handle timezones?
    const result = await pool.query(
      `INSERT INTO posts (user_id, feeling, date, body, body_pic)
       VALUES ($1, $2, CURRENT_DATE, $3, $4)
       RETURNING *`,
      [req.userId, feeling.trim(), body.trim(), bodyPic],
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.delete("/api/posts", async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM posts");
    return res.json({ deleted: result.rowCount });
  } catch (err) {
    console.error(err.msg);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.post("/api/posts/:id/like", async (req, res) => {
  console.log(`POST /api/posts/${req.params.id}/like`);
  try {
    const result = await pool.query(
      `UPDATE posts
       SET likes = likes + 1
       WHERE id = $1
       RETURNING likes`,
      [req.params.id],
    );

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ error: "post not found" });
    }

    return res.json({ likes: result.rows[0].likes });
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.patch("/api/posts/likes", async (req, res) => {
  try {
    const result = await pool.query("UPDATE posts SET likes = 0");
    return res.json({ updated: result.rowCount });
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.get("/api/users/:id", async(req, res) => {
  const { id } = req.params;
  console.log(`GET /api/users/${id}`);
  try {
    const posts = await pool.query(
      "SELECT email, profile_pic FROM users WHERE id = $1", [id]
    );
    if (posts.rowCount === 0) {
      return res
        .status(404)
        .json({ error: "user not found" });
    }
    return res.json(posts.rows[0]);
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: `server error: ${err.message}` });
  }
});

app.get("/auth/verify", async (req, res) => {
  const token = req.cookies?.jwt;
  if (!token) {
    return res
      .status(401)
      .json({ error: "not authenticated (missing JWT cookie)" });
  }

  let payload;
  try {
    payload = verify(token, secret, {
      algorithms: ["HS256"],
      issuer: "PostIt",
    });
  } catch {
    return res
      .status(401)
      .json({ error: "not authenticated (incorrect JWT cookie)" });
  }

  try {
    const auth = await pool.query(
      "SELECT id, email FROM users WHERE id = $1",
      [payload.sub], // sub aka subject
    );

    if (!auth.rowCount) {
      // for example when a user's account was deleted after the JWT was issued
      return res
        .status(401)
        .json({ error: "not authenticated (user not found)" });
    }

    return res.json({
      user_id: auth.rows[0].id,
      email: auth.rows[0].email,
    });
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: "server error" });
  }
});

app.post("/auth/signup", async(req, res) => {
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
      .cookie("jwt", token, { maxAge: maxAge * 1000, httpOnly: true })
      .json({ user_id: newId });
  } catch (err) {
    // https://www.postgresql.org/docs/current/errcodes-appendix.html
    if (err.code === "23505") {
      return res
        .status(409)
        .json({ error: err.message || "e-mail already in use" });
    }
    console.error(err.message);
    return res
      .status(500)
      .json({ error: err.message });
  }
});

app.post("/auth/login", async(req, res) => {
  try {
    console.log("received POST /auth/login");
    const { email, password } = req.body;
    const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (user.rows.length === 0) {
      return res
        .status(401)
        .json({error: "invalid e-mail or password"});
    }
    const userId = user.rows[0].id;
    const validPassword = await compare(password, user.rows[0].password);
    if (!validPassword) {
      return res
        .status(401)
        .json({error: "invalid e-mail or password"});
    }
    const token = await generateJWT(userId);
    return res
      .status(200) // success
      .cookie("jwt", token, { maxAge: maxAge * 1000, httpOnly: true })
      .json({ user_id: userId });
  } catch (err) {
    console.error(err.message);
    return res
      .status(500)
      .json({ error: err.message });
  }
});

app.get("/auth/logout", (req, res) => {
  console.log("received GET /auth/logout, deleting JWT");
  return res
    .status(204) // no further content
    .clearCookie("jwt")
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

startServer().catch((err) => {
  console.error("server startup failed:", err.message);
});
