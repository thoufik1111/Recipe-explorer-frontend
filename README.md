# Recipe Explorer Frontend

Premium React + Material UI frontend for Recipe Explorer application.

## Features

- 🎨 Premium animated gradient background
- 🔍 Smart search with suggestions
- 📊 Recipe comparison with charts
- 📈 Cuisine analytics visualization
- ⭐ Favorite recipes management
- 🎯 Advanced filtering (rating, cuisine, time, calories)
- 🌓 Dark/Light mode with smooth transitions
- 🎉 Animated recipe drawer with rating-based celebrations
- 🍕 Floating food background animation

## Tech Stack

- React 19
- Material UI 7
- Recharts (data visualization)
- Axios (API calls)
- Vite (build tool)

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
VITE_API_URL=http://localhost:8000/api
```

3. Run development server:
```bash
npm run dev
```

## Vercel Deployment

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Set environment variable in Vercel dashboard:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`

### Option 2: Deploy via GitHub

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variable:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
4. Deploy

## Environment Variables

- `VITE_API_URL` - Backend API URL (required for production)

## Build

```bash
npm run build
```

Build output will be in `dist/` directory.

## Preview Production Build

```bash
npm run preview
```