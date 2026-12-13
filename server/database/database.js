import { Pool, types } from "pg";

const pool = new Pool({
  user: "postgres",
  password: "superSecret",
  database: "db",
  host: "localhost",
  port: "5432"
});

// tells the postgres library to keep DATE objects as strings,
// instead of converting them to JS Dates
types.setTypeParser(types.builtins.DATE, (value) => value);

const createUsers = `
  CREATE TABLE IF NOT EXISTS "users" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "profile_pic" TEXT NOT NULL,
    "email" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL
  );
`;

const createPosts = `
  CREATE TABLE IF NOT EXISTS "posts" (
    "id" SERIAL PRIMARY KEY,
    "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
    "feeling" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "body" TEXT NOT NULL,
    "body_pic" TEXT,
    "likes" INTEGER NOT NULL DEFAULT 0
 );
`;

// we need to create the tables, if they don't exist
export const initializeDB = async () => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN"); // starts a transaction
    await client.query(createUsers);
    await client.query(createPosts);
    await client.query("COMMIT"); // commits the started transaction
    return true;
  } catch (err) {
    await client.query("ROLLBACK"); // rolls back any changes made during the transaction
    console.error(err.message);
    return false;
  } finally {
    client.release();
  }
}

export default pool;
