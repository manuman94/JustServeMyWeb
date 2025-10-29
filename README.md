# JustServeMyWeb

A simple, secure file hosting service that allows you to upload ZIP files and serve them as static websites under custom slugs.

## Features

- 🔐 **Secure**: Master password protection with JWT authentication
- 📦 **Simple**: Upload ZIP files and they're instantly available
- 🎯 **Clean URLs**: Projects served at `/s/your-slug`
- 🚀 **Self-hosted**: Single Docker image deployment
- 💅 **Modern UI**: Clean interface with Pico.css

## Quick Start

### Development

1. Install dependencies:

```bash
npm install
```

2. Start development server (runs both frontend and backend):

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (frontend proxies API to port 3000).

### Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### Docker

Build and run with Docker:

```bash
docker build -t justservemyweb .
docker run -p 3000:80 -v $(pwd)/data:/app/data -v $(pwd)/html:/app/html justservemyweb
```

### CapRover Deployment

1. Initialize your CapRover app
2. Push to deploy:

```bash
caprover deploy
```

The `captain-definition` file is already configured.

## How It Works

1. **First Visit**: Set up a master password
2. **Login**: Authenticate with your master password
3. **Dashboard**: View all hosted projects
4. **Create Project**:
   - Choose a unique slug (URL-safe identifier)
   - Upload a ZIP file
   - Project is extracted to `/html/s/<slug>`
   - Instantly available at `domain.com/s/<slug>`

## Project Structure

```
├── src/
│   ├── client/              # Preact frontend
│   │   ├── components/      # UI components
│   │   ├── utils/           # API utilities
│   │   └── index.html       # HTML template
│   └── server/              # Express backend
│       ├── database/        # SQLite database logic
│       ├── middleware/      # Auth, rate limiting, etc.
│       ├── routes/          # API routes
│       └── utils/           # Server utilities
├── Dockerfile               # Docker configuration
├── captain-definition       # CapRover deployment config
└── package.json            # Dependencies and scripts
```

## Technology Stack

- **Frontend**: Preact + @preact/signals + Pico.css
- **Backend**: Express + TypeScript
- **Database**: SQLite (better-sqlite3)
- **Auth**: JWT with HTTP-only cookies
- **File Uploads**: Multer + unzipper
- **Build**: Vite + TypeScript

## Security Features

- Password hashing with bcrypt
- JWT authentication with HTTP-only cookies
- Rate limiting
- Helmet.js security headers
- Slug validation to prevent path traversal
- File size limits (100MB default)
- ZIP-only uploads

## Environment Variables

- `PORT`: Server port (default: 3000 in dev, 80 in Docker)
- `NODE_ENV`: Environment mode (development/production)
- `JWT_SECRET`: JWT signing secret (change in production!)

## Configuration

### File Upload Limits

Edit `src/server/routes/projects.ts`:

```typescript
limits: {
  fileSize: 100 * 1024 * 1024, // Change this value
}
```

### JWT Secret

Set via environment variable:

```bash
export JWT_SECRET="your-secret-key"
```

## Slug Validation Rules

Slugs must:

- Be 1-63 characters long
- Contain only lowercase letters, numbers, and hyphens
- Not start or end with a hyphen
- Not contain consecutive hyphens

## NGINX Configuration

If you're using NGINX as a reverse proxy, the app expects static files to be served from `/html/s/<slug>`. The Express server handles this automatically, but if you want NGINX to serve static files directly:

```nginx
location /s/ {
    alias /path/to/app/html/s/;
    try_files $uri $uri/ =404;
}
```

## Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## License

MIT License - see [LICENSE](LICENSE) file for details.

You are free to:

- ✅ Use commercially
- ✅ Modify
- ✅ Distribute
- ✅ Sell
- ✅ Use privately

No warranty is provided.
