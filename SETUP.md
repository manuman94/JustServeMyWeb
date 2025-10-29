# Setup Guide for JustServeMyWeb

## Prerequisites

- Node.js 18+ (recommended: Node.js 20)
- npm or pnpm
- Docker (optional, for containerized deployment)

## Initial Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:

- Backend: Express, SQLite, JWT, bcrypt, multer, unzipper
- Frontend: Preact, signals, Vite
- TypeScript and build tools

### 2. Development Mode

Start both frontend and backend in development mode:

```bash
npm run dev
```

This runs:

- Backend server on `http://localhost:3000`
- Frontend dev server on `http://localhost:5173` (with API proxy)

Open your browser to `http://localhost:5173`

### 3. First Time Use

On first visit:

1. You'll be prompted to set a **master password** (minimum 8 characters)
2. Confirm the password
3. You'll be automatically logged in

### 4. Create Your First Project

1. Click **"New Project"**
2. Enter a **slug** (e.g., `my-website`)
   - Only lowercase letters, numbers, and hyphens
   - Cannot start/end with hyphen
   - No consecutive hyphens
   - Max 63 characters
3. Select a **ZIP file** containing your website
4. Click **"Create Project"**
5. Your site will be available at `/s/my-website`

## Production Deployment

### Option 1: Docker (Recommended)

```bash
# Build the image
docker build -t justservemyweb .

# Run the container
docker run -d \
  -p 3000:80 \
  -v $(pwd)/data:/app/data \
  -v $(pwd)/html:/app/html \
  -e JWT_SECRET="your-secure-secret-key" \
  --name justservemyweb \
  justservemyweb
```

Or use docker-compose:

```bash
# Edit docker-compose.yml to set JWT_SECRET
docker-compose up -d
```

### Option 2: CapRover

```bash
# Install CapRover CLI if not already installed
npm install -g caprover

# Login to your CapRover instance
caprover login

# Deploy
caprover deploy
```

### Option 3: Manual Deployment

```bash
# Build the application
npm run build

# Set environment variables
export NODE_ENV=production
export PORT=80
export JWT_SECRET="your-secure-secret-key"

# Start the server
npm start
```

## Environment Variables

Create a `.env` file (ignored by git):

```env
NODE_ENV=production
PORT=3000
JWT_SECRET=your-secure-random-string-min-32-chars
```

⚠️ **IMPORTANT**: Always change `JWT_SECRET` in production!

## File Structure After Installation

```
justservemyweb/
├── data/                 # SQLite database (auto-created)
│   └── app.db
├── html/                 # Uploaded projects (auto-created)
│   └── s/
│       ├── project1/
│       ├── project2/
│       └── ...
├── dist/                 # Built files (after npm run build)
│   ├── public/          # Frontend bundle
│   └── server/          # Backend bundle
├── node_modules/        # Dependencies
└── src/                 # Source code
```

## Volumes for Docker

When running in Docker, persist these directories:

- `/app/data` - Database file
- `/app/html` - Uploaded project files

Example:

```bash
docker run -d \
  -v /path/on/host/data:/app/data \
  -v /path/on/host/html:/app/html \
  justservemyweb
```

## Security Recommendations

1. **Change JWT_SECRET**: Use a long random string (32+ characters)
2. **Use HTTPS**: Deploy behind a reverse proxy with SSL (Nginx, Caddy, Traefik)
3. **Strong Master Password**: Use a password manager
4. **Regular Backups**: Backup `data/` and `html/` directories
5. **Update Dependencies**: Run `npm audit` and `npm update` regularly

## Troubleshooting

### Port Already in Use

Change the port:

```bash
PORT=8080 npm start
```

### Cannot Upload Large Files

Edit `src/server/routes/projects.ts`:

```typescript
limits: {
  fileSize: 200 * 1024 * 1024, // 200MB
}
```

Then rebuild:

```bash
npm run build
```

### Database Locked

SQLite doesn't support concurrent writes well. If you get database locked errors, ensure only one instance is running.

### Projects Not Accessible

Check that:

1. ZIP file was extracted correctly
2. Project has an `index.html` in the root
3. File permissions are correct (chmod 755 for directories, 644 for files)

## Development Tips

### Hot Reload

In development mode (`npm run dev`), both frontend and backend support hot reload:

- Frontend: Instant refresh via Vite HMR
- Backend: Auto-restart via tsx watch mode

### Type Checking

```bash
npm run type-check
```

### Building Individual Parts

```bash
npm run build:client  # Build frontend only
npm run build:server  # Build backend only
```

## Backup & Restore

### Backup

```bash
# Backup database and files
tar -czf backup.tar.gz data/ html/
```

### Restore

```bash
# Extract backup
tar -xzf backup.tar.gz
```

## Performance Tips

1. **Use Nginx** for serving static files instead of Node.js
2. **Enable compression** in your reverse proxy
3. **Set appropriate cache headers** for `/s/` routes
4. **Use SSD storage** for better I/O performance

## Support

For issues and questions, check:

- README.md for general information
- This SETUP.md for installation help
- TypeScript errors in your IDE for development hints
