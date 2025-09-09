# 🚀 Setup Instructions

## Issue with npm
There seems to be a system-level npm issue. Here are alternative ways to set up the project:

## Option 1: Use yarn (Recommended)
```bash
# Install yarn if not already installed
npm install -g yarn

# Install dependencies with yarn
yarn install

# Start the development server
yarn dev
```

## Option 2: Fix npm and then install
```bash
# Try to fix npm cache
npm cache clean --force

# Or reinstall npm
sudo apt update
sudo apt install npm

# Then install dependencies
npm install

# Start the development server
npm run dev
```

## Option 3: Use npx
```bash
# Use npx to run vite directly
npx vite

# Or for development
npx vite --host
```

## 🔑 Don't forget your API Key!

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and add your OMDB API key:
   ```env
   VITE_OMDB_API_KEY=your_actual_api_key_here
   ```

3. Get your free API key from: https://www.omdbapi.com/apikey.aspx

## 🎯 What to expect

Once running, you should see:
- A beautiful movie search interface
- Search functionality (requires API key)
- Responsive design that works on all devices
- Dark/light theme toggle
- Favorites functionality
- Detailed movie pages

## 📱 Test the application

Try searching for popular movies like:
- "batman"
- "avengers" 
- "star wars"
- "inception"

The application includes all the required features:
✅ Search by title
✅ Display movie list with posters
✅ Movie details page with routing
✅ Loading states and error handling
✅ Favorites system (bonus)
✅ Theme toggle (bonus)
✅ Pagination with "Load More" (bonus)
✅ Responsive design 