import { Pool } from "pg";

export const pool = new Pool({
    host: "localhost",
    port: 5432,
    database: "practice_db",
    user: "practice",
    password: "password123"
})