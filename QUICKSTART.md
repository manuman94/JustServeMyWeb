# Quick Start - JustServeMyWeb

Get up and running in 3 minutes!

## 🚀 Fast Setup

### Step 1: Install Dependencies (1 minute)

```bash
npm install
```

### Step 2: Start Development Server (30 seconds)

```bash
npm run dev
```

Open http://localhost:5173

### Step 3: First Time Setup (30 seconds)

1. Create your master password (min 8 characters)
2. Confirm it
3. Done! You're logged in

### Step 4: Upload Your First Project (1 minute)

1. Click **"New Project"**
2. Enter a slug: `my-site` (lowercase, no spaces)
3. Choose a ZIP file with your website
4. Click **"Create Project"**
5. Visit: http://localhost:5173/s/my-site

That's it! 🎉

---

## 📦 ZIP File Requirements

Your ZIP should contain website files. Example:

```
my-website.zip
├── index.html
├── style.css
├── script.js
└── images/
    └── logo.png
```

After upload, it's available at `/s/your-slug/`

---

## 🐳 Quick Docker Deploy

```bash
# Build
docker build -t justservemyweb .

# Run
docker run -d -p 3000:80 \
  -v $(pwd)/data:/app/data \
  -v $(pwd)/html:/app/html \
  justservemyweb
```

Visit: http://localhost:3000

---

## 🚢 Quick CapRover Deploy

```bash
caprover deploy
```

That's it!

---

## ⚡ Commands Reference

| Command                | Description                   |
| ---------------------- | ----------------------------- |
| `npm run dev`          | Start dev server (hot reload) |
| `npm run build`        | Build for production          |
| `npm start`            | Start production server       |
| `npm run docker:build` | Build Docker image            |
| `npm run docker:run`   | Run Docker container          |

---

## 🔐 Security

**Before production:**

1. Set a strong JWT secret:

   ```bash
   export JWT_SECRET="long-random-string-min-32-chars"
   ```

2. Use HTTPS (reverse proxy with SSL)

3. Use a strong master password

---

## 📁 Project Structure

```
justservemyweb/
├── src/
│   ├── client/          # Preact frontend
│   └── server/          # Express backend
├── data/                # SQLite database (auto-created)
└── html/s/              # Your uploaded sites
```

---

## 🆘 Quick Troubleshooting

**Port already in use?**

```bash
PORT=8080 npm run dev
```

**Can't login?**
Delete `data/app.db` to reset (deletes all projects!)

**Project not loading?**
Make sure your ZIP has `index.html` in the root

---

## 📚 More Help

- Full docs: [README.md](README.md)
- Setup guide: [SETUP.md](SETUP.md)
- Issues: Check the TypeScript errors in your IDE

---

**Happy hosting! 🎉**
