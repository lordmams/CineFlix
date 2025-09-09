import { useFavorites } from '../context/FavoritesContext'
import MovieCard from '../components/MovieCard'
import '../styles/Favorites.css'

const Favorites = () => {
  const { favorites } = useFavorites()

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <div className="empty-icon">💔</div>
        <h2>No Favorite Movies Yet</h2>
        <p>Start searching for movies and add them to your favorites!</p>
        <a href="/" className="go-search-btn">
          🔍 Search Movies
        </a>
      </div>
    )
  }

  return (
    <div className="favorites">
      <div className="favorites-header">
        <h1>❤️ My Favorite Movies</h1>
        <p>You have {favorites.length} favorite movie{favorites.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="favorites-grid">
        {favorites.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Favorites 