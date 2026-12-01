import express from "express";

import pool from "./database.js";

import cors from "cors";

const port = 3000;

const app = express();

app.use(cors());

// The express.json() function is a built-in middleware function in Express.
// It parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.json());

// Handling HTTP requests code will go here
app.listen(port, () => {
  console.log("Server is listening on port " + port)
});
