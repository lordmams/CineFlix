# 🎬 Movie Search App

A modern React application that allows users to search for movies, view detailed information, and manage their favorite movies using the OMDB API.

## ✨ Features

### Core Features
- **🔍 Movie Search**: Search for movies by title with real-time results
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **🎭 Movie Details**: View comprehensive movie information including plot, cast, ratings, and more
- **🧭 Easy Navigation**: Seamless routing between search results and movie details
- **⚡ Loading States**: Smooth loading indicators and error handling

### Bonus Features
- **❤️ Favorites System**: Add/remove movies from favorites with localStorage persistence
- **🌓 Theme Toggle**: Switch between light and dark modes
- **📄 Pagination**: Load more results with "Load More" functionality
- **🎨 Modern UI**: Beautiful gradient designs and smooth animations

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager
- OMDB API key (get it free from [omdbapi.com](https://www.omdbapi.com/apikey.aspx))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie-search-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file and add your OMDB API key:
   ```env
   VITE_OMDB_API_KEY=your_actual_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
movie-search-app/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Header.jsx       # Navigation header with theme toggle
│   │   ├── SearchBar.jsx    # Movie search input
│   │   ├── MovieCard.jsx    # Individual movie display card
│   │   └── MovieGrid.jsx    # Grid layout for movie results
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Main search page
│   │   ├── MovieDetails.jsx # Detailed movie information
│   │   └── Favorites.jsx    # User's favorite movies
│   ├── context/             # React Context providers
│   │   ├── FavoritesContext.jsx # Favorites state management
│   │   └── ThemeContext.jsx     # Theme state management
│   ├── services/            # API services
│   │   └── movieService.js  # OMDB API integration
│   ├── styles/              # CSS stylesheets
│   │   ├── index.css        # Global styles and CSS variables
│   │   └── [Component].css  # Component-specific styles
│   ├── App.jsx              # Main app component with routing
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── package.json             # Dependencies and scripts
└── README.md               # Project documentation
```

## 🎨 Design Features

- **CSS Variables**: Consistent theming with custom properties
- **Responsive Grid**: Adaptive layouts for all screen sizes
- **Smooth Animations**: CSS transitions and hover effects
- **Modern Gradients**: Beautiful color schemes
- **Accessibility**: ARIA labels and keyboard navigation support

## 🔧 Technologies Used

- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **Vite** - Build tool and development server
- **CSS3** - Modern styling with custom properties
- **OMDB API** - Movie database

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Adapted layouts with touch-friendly interfaces
- **Mobile**: Optimized for small screens with collapsible navigation

## 🌟 Key Components

### SearchBar
- Real-time search input with loading states
- Enter key support for quick searching
- Disabled state during API calls

### MovieCard
- Hover animations and image scaling
- Favorite toggle with heart icons
- Responsive poster display with fallbacks

### MovieDetails
- Comprehensive movie information display
- Sticky poster on desktop
- Rating displays with visual indicators
- Back navigation with browser history

### Favorites System
- LocalStorage persistence
- Context-based state management
- Add/remove functionality across components

## 🔐 Environment Variables

The application uses the following environment variables:

- `VITE_OMDB_API_KEY`: Your OMDB API key (required)

**Important**: Never commit your actual API key to version control. Always use the `.env.example` file as a template.

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting provider

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OMDB API](https://www.omdbapi.com/) for providing the movie data
- [Vite](https://vitejs.dev/) for the excellent build tool
- [React](https://reactjs.org/) for the amazing UI library

---

**Happy movie searching! 🍿**
