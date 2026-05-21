# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — HTML/CSS/JavaScript で構築された一般常識クイズアプリ。サーバーサイド不要のフロントエンドのみの構成。

## 開発の進め方

ビルドツールやパッケージマネージャーは使用しない。ブラウザで直接 `index.html` を開くか、ローカルサーバーを使って動作確認する。

```bash
# Python を使ったローカルサーバー起動（Python 3）
python -m http.server 8080

# Node.js を使ったローカルサーバー起動
npx serve .
```

## アーキテクチャ方針

- **純粋な HTML/CSS/JavaScript** — フレームワーク・ライブラリなし
- **単一ページアプリ（SPA的構成）** — `index.html` をエントリーポイントとし、JavaScript で画面の表示/非表示を切り替える
- クイズデータは JavaScript ファイル内の配列またはオブジェクトとして管理する（例: `questions.js`）
- DOM 操作は `document.querySelector` / `document.getElementById` を使用する
