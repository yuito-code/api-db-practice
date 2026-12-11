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

// ユーザー更新
app.put("/api/users/:id", async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const result = await pool.query(
        "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *",
        [name, email, id]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({
        message: "ユーザーが見つかりません",
        });
    }

    res.json(result.rows[0]);
});

// ユーザー削除
app.delete("/api/users/:id", async (req, res) => {
    const { id } = req.params;

    const result = await pool.query(
        "DELETE FROM users WHERE id = $1 RETURNING *",
        [id]
    );

    if (result.rows.length === 0) {
        return res.status(404).json({
        message: "ユーザーが見つかりません",
        });
    }

    res.json({
        message: "ユーザーを削除しました",
        user: result.rows[0],
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});