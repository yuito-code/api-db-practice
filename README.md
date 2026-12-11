# API DB Practice

## 概要
Node.js・Express・TypeScript・PostgreSQLを使用して作成したユーザー管理APIです。
PostmanからAPIにリクエストを送信し、PostgreSQLに保存されたユーザーデータの取得・登録・更新・削除（CRUD）を実装しました。

## 使用技術
- Node.js
- TypeScript
- Express
- PostgreSQL
- Docker
- DBeaver
- Postman
- Git / GitHub

## 主な機能

| HTTPメソッド | エンドポイント | 機能 |
| :--- | :--- | :--- |
| `GET` | `/api/health` | APIの動作確認 |
| `GET` | `/api/users` | ユーザー一覧取得 |
| `POST` | `/api/users` | ユーザー登録 |
| `PUT` | `/api/users/:id` | ユーザー更新 |
| `DELETE` | `/api/users/:id` | ユーザー削除 |

## データベース設計
PostgreSQLを使用し、以下の `users` テーブルを作成しました。

| カラム | データ型 | 制約 |
| :--- | :--- | :--- |
| `id` | `SERIAL` | `PRIMARY KEY` |
| `name` | `VARCHAR(100)` | `NOT NULL` |
| `email` | `VARCHAR(255)` | `NOT NULL` |

## プロジェクト構成
```text
api-db-practice/
├── src/
│   ├── index.ts
│   └── db.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 学習内容

- Expressを使用したREST APIの作成
- PostgreSQLとのデータベース接続
- SQLによるCRUD操作
- Dockerを使用したデータベース環境の構築
- PostmanによるAPIの動作確認
- DBeaverによるデータベース管理
- 環境変数による接続情報の管理
- Git・GitHubによるバージョン管理

## 追加したいところ

残りの学習単元
- エラーハンドリング例外処理 500エラー、404エラー、共通エラー処理
- バリデーション Zodを使った入力チェック、不正なデータの防止
- 環境変数・セキュリティ .env、.env.example、SQLインジェクション対策、CORS
- APIの設計改善 Controller・Service・Repositoryへの役割分担、コードの整理
- APIテスト Vitest・Supertestを使った自動テスト
- CI/CD GitHub Actionsでテストを自動実行
