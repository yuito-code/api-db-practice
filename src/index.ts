import express from "express";
import { pool } from "./db";

const app = express();
const PORT = 3000;

app.use(express.json());

// 動作確認用API
app.get("/api/health", (req, res) => {
    res.json({
        message: "API is running!",
    });
});

// ユーザー一覧取得
app.get("/api/users", async (req, res) => {
const result = await pool.query(
    "SELECT * FROM users ORDER BY id"
);

res.json(result.rows);
});

// ユーザー登録
app.post("/api/users", async (req, res) => {
const { name, email } = req.body;

if (!name || !email) {
    return res.status(400).json({
    message: "名前とメールアドレスは必須です",
    });
}

const result = await pool.query(
    "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
    [name, email]
);

res.status(201).json(result.rows[0]);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});