# Tiny Url

A production-grade URL shortener built with **Next.js 16 (App Router)**, **TypeScript**, **Prisma**, and **Tailwind CSS**.

---

## Project Overview

This is a fast, scalable, and maintainable URL shortening service.  
Expected traffic: ~10 requests/second.

**Tech Stack:**
- **Frontend & Backend**: Next.js 16 (App Router) + TypeScript
- **Database**: Prisma + SQLite (easy to switch to PostgreSQL later)
- **Styling**: Tailwind CSS
- **Validation**: Zod
- **Forms**: React Hook Form

---

## Phase 1: Project Setup

Follow these steps exactly to set up the project.

### 1. Prerequisites

Make sure you have installed:

- **Node.js** (v20 or higher recommended)
- **pnpm** (recommended package manager)

Install pnpm globally:
```bash
npm install -g pnpm
```

### 2. Create the Project

Run the following command in your terminal:

```bash
npx create-next-app@latest mini-url-shortener \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --yes
```

### 3. Navigate into the project

```bash
cd mini-url-shortener
```

### 4. Install Required Dependencies

```bash
pnpm add prisma @prisma/client zod @hookform/resolvers react-hook-form
pnpm add -D @types/node prisma
```

### 5. Initialize Prisma

```bash
npx prisma init --datasource-provider sqlite
```

This will create:
- `prisma/schema.prisma`
- `.env` file

### 6. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the default Next.js welcome page.

---

## ✅ Phase 1 Complete Checklist

- [✅] Node.js ≥ v20 installed
- [✅] pnpm installed
- [✅] Next.js project created with TypeScript + Tailwind
- [✅] All dependencies installed
- [✅] Prisma initialized with SQLite
- [✅] Development server running at `http://localhost:3000`

---

### Phase 2 Checklist

- [✅] Prisma schema updated (`prisma/schema.prisma`)
- [✅] Prisma configured for Prisma 6 (use `.env` + `prisma/schema.prisma`; no `prisma.config.ts`)
- [✅] `.env` file with `DATABASE_URL`
- [✅] Ran `npx prisma generate`
- [✅] Ran `npx prisma db push`
- [✅] Created `lib/`, `types/`, and `components/` folders
- [✅] Homepage UI with shorten form created

---

## Made With Modern TypeScript
Made with love using a modern TypeScript stack.

## Troubleshooting
### "Unexpected token '<', ... is not valid JSON"
This almost always means `/api/shorten` crashed and Next returned an HTML error page (not JSON). Check your server/terminal output for the real exception (usually a Prisma/database issue).

### Prisma native/binary errors on Windows
If you see errors related to `better-sqlite3` bindings, switch to the classic Prisma 6 setup (this repo) and re-run:
`npx prisma generate` and restart the dev server.