import {Pool} from "pg";

const pool = new Pool({
  user: "postgres",
  password: "superSecret",
  database: "db",
  host: "localhost",
  port: "5432"
});

export default pool;
