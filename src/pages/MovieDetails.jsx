import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import movieService from '../services/movieService'
import '../styles/MovieDetails.css'

const MovieDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()
  
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true)
      setError('')
      
      try {
        const result = await movieService.getMovieDetails(id)
        
        if (result.success) {
          setMovie(result.movie)
        } else {
          setError(result.error)
        }
      } catch (err) {
        setError('An unexpected error occurred. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchMovieDetails()
    }
  }, [id])

  const handleFavoriteClick = () => {
    if (movie) {
      // Convert movie details format to search result format for favorites
      const favoriteMovie = {
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Type: movie.Type,
        Poster: movie.Poster
      }
      toggleFavorite(favoriteMovie)
    }
  }

  const handleGoBack = () => {
    navigate(-1)
  }

  if (loading) {
    return (
      <div className="movie-details-loading">
        <div className="loading-spinner-large">⏳</div>
        <p>Loading movie details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="movie-details-error">
        <div className="error-icon">❌</div>
        <h3>Error Loading Movie</h3>
        <p>{error}</p>
        <button onClick={handleGoBack} className="back-btn">
          ← Go Back
        </button>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="movie-details-error">
        <div className="error-icon">🎭</div>
        <h3>Movie Not Found</h3>
        <p>The movie you're looking for doesn't exist.</p>
        <button onClick={handleGoBack} className="back-btn">
          ← Go Back
        </button>
      </div>
    )
  }

  const isMovieFavorite = isFavorite(movie.imdbID)
  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.png'

  return (
    <div className="movie-details">
      <div className="movie-details-header">
        <button onClick={handleGoBack} className="back-btn">
          ← Back
        </button>
        <button
          onClick={handleFavoriteClick}
          className={`favorite-btn-large ${isMovieFavorite ? 'favorite' : ''}`}
          aria-label={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isMovieFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
        </button>
      </div>

      <div className="movie-details-content">
        <div className="movie-poster-section">
          <img 
            src={posterUrl}
            alt={`${movie.Title} poster`}
            className="movie-poster-large"
            onError={(e) => {
              e.target.src = '/placeholder-movie.png'
            }}
          />
        </div>

        <div className="movie-info-section">
          <h1 className="movie-title-large">{movie.Title}</h1>
          
          <div className="movie-meta">
            <span className="movie-year">{movie.Year}</span>
            <span className="movie-rated">{movie.Rated}</span>
            <span className="movie-runtime">{movie.Runtime}</span>
          </div>

          <div className="movie-rating">
            <div className="rating-item">
              <strong>IMDb Rating:</strong> 
              <span className="rating-value">⭐ {movie.imdbRating}/10</span>
            </div>
            {movie.Metascore !== 'N/A' && (
              <div className="rating-item">
                <strong>Metascore:</strong> 
                <span className="rating-value">{movie.Metascore}/100</span>
              </div>
            )}
          </div>

          <div className="movie-genres">
            <strong>Genres:</strong> {movie.Genre}
          </div>

          <div className="movie-plot">
            <h3>Plot</h3>
            <p>{movie.Plot}</p>
          </div>

          <div className="movie-cast">
            <div className="cast-item">
              <strong>Director:</strong> {movie.Director}
            </div>
            <div className="cast-item">
              <strong>Writer:</strong> {movie.Writer}
            </div>
            <div className="cast-item">
              <strong>Actors:</strong> {movie.Actors}
            </div>
          </div>

          <div className="movie-additional-info">
            <div className="info-item">
              <strong>Country:</strong> {movie.Country}
            </div>
            <div className="info-item">
              <strong>Language:</strong> {movie.Language}
            </div>
            <div className="info-item">
              <strong>Released:</strong> {movie.Released}
            </div>
            {movie.BoxOffice !== 'N/A' && (
              <div className="info-item">
                <strong>Box Office:</strong> {movie.BoxOffice}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails 