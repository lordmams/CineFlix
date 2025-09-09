import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import '../styles/MovieCard.css'

const MovieCard = ({ movie }) => {
  const { isFavorite, toggleFavorite } = useFavorites()
  const isMovieFavorite = isFavorite(movie.imdbID)

  const handleFavoriteClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(movie)
  }

  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.png'

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} className="movie-card-link">
        <div className="movie-poster-container">
          <img 
            src={posterUrl} 
            alt={`${movie.Title} poster`}
            className="movie-poster"
            onError={(e) => {
              e.target.src = '/placeholder-movie.png'
            }}
          />
          <button
            onClick={handleFavoriteClick}
            className={`favorite-btn ${isMovieFavorite ? 'favorite' : ''}`}
            aria-label={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isMovieFavorite ? '❤️' : '🤍'}
          </button>
        </div>
        
        <div className="movie-info">
          <h3 className="movie-title">{movie.Title}</h3>
          <p className="movie-year">{movie.Year}</p>
          <p className="movie-type">{movie.Type}</p>
        </div>
      </Link>
    </div>
  )
}

export default MovieCard 