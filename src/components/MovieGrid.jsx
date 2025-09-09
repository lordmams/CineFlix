import MovieCard from './MovieCard'
import '../styles/MovieGrid.css'

const MovieGrid = ({ movies, loading, error, hasSearched }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner-large">⏳</div>
        <p>Loading movies...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">❌</div>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
      </div>
    )
  }

  if (hasSearched && movies.length === 0) {
    return (
      <div className="no-results-container">
        <div className="no-results-icon">🎭</div>
        <h3>No movies found</h3>
        <p>Try searching for a different movie title.</p>
      </div>
    )
  }

  if (!hasSearched) {
    return (
      <div className="welcome-container">
        <div className="welcome-icon">🎬</div>
        <h2>Welcome to CINEFLIX</h2>
        <p>Unlimited movies, documentaries and more.<br />Watch anywhere. Cancel anytime.</p>
        <p style={{marginTop: 'var(--spacing-lg)', fontSize: '1rem', opacity: 0.8}}>
          Ready to watch? Enter a movie title to search our vast collection.
        </p>
      </div>
    )
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  )
}

export default MovieGrid 