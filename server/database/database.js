import {Pool} from "pg";

const pool = new Pool({
  user: "postgres",
  password: "superSecret",
  database: "db",
  host: "localhost",
  port: "5432"
});

const createUsers = `
  CREATE TABLE IF NOT EXISTS "users" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "profilePic" TEXT NOT NULL,
    "email" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL
  );
`;

const createPosts = `
  CREATE TABLE IF NOT EXISTS "posts" (
    "id" SERIAL PRIMARY KEY,
    "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
    "title" TEXT NOT NULL,
    "feeling" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "body" TEXT NOT NULL,
    "bodyPic" TEXT
  );
`;

// we need to create the tables, if they don't exist
const createIfNeeded = async () => {
  try {
    await pool.connect();
    await pool.query(createUsers);
    await pool.query(createPosts);
    return true;
  } catch (error) {
    console.error(error.stack);
    return false;
  }
}

createIfNeeded().then(r => {
  if (r === true) {
    console.log("if the tables didn't exist, then they do now")
  } else {
    console.log("failed to create tables, refer to the error above");
  }
});

export default pool;
