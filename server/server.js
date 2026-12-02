import express from "express";

import pool from "./database/database.js";

import cors from "cors";
import cookieParser from "cookie-parser";

const port = 3000;

const app = express();

app.use(cors({ origin: 'http://localhost:8080', credentials: true }));
// "credentials: true" to allow cookies to be represented

// The express.json() function is a built-in middleware function in Express.
// It parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.json());
app.use(cookieParser());

// Handling HTTP requests code will go here
app.listen(port, () => {
  console.log("Server is listening on port " + port)
});
