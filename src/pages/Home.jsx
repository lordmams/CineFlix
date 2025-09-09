import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import MovieGrid from '../components/MovieGrid'
import movieService from '../services/movieService'
import '../styles/Home.css'

const Home = () => {
  const [movies, setMovies] = useState([])
  const [featuredMovies, setFeaturedMovies] = useState([])
  const [actionMovies, setActionMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [featuredLoading, setFeaturedLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(true)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')

  // Featured movies list - Trending and Popular
  const featuredMoviesList = [
    'The Dark Knight',
    'Inception',
    'Interstellar',
    'The Matrix',
    'Pulp Fiction',
    'The Godfather',
    'Forrest Gump',
    'The Shawshank Redemption',
    'Fight Club',
    'Goodfellas'
  ]

  // Action movies list
  const actionMoviesList = [
    'Avengers',
    'Iron Man',
    'Spider-Man',
    'Batman Begins',
    'John Wick',
    'Mad Max',
    'Die Hard',
    'Terminator',
    'Gladiator',
    'Mission Impossible'
  ]

  // Load movies on component mount
  useEffect(() => {
    const loadMovieCategory = async (movieList, setMovies, setLoading) => {
      setLoading(true)
      const allMovies = []
      
      // Load movies with better error handling
      const loadPromises = movieList.map(async (movieTitle) => {
        try {
          const result = await movieService.searchMovies(movieTitle, 1)
          if (result.success && result.movies.length > 0) {
            return result.movies[0] // Take the first result
          }
        } catch (error) {
          console.error(`Error loading movie ${movieTitle}:`, error)
        }
        return null
      })
      
      // Wait for all requests to complete
      const results = await Promise.allSettled(loadPromises)
      
      // Filter out null results and take only successful ones
      results.forEach(result => {
        if (result.status === 'fulfilled' && result.value) {
          allMovies.push(result.value)
        }
      })
      
      setMovies(allMovies)
      setLoading(false)
    }

    // Only load if API key is available
    if (import.meta.env.VITE_OMDB_API_KEY) {
      // Load featured movies
      loadMovieCategory(featuredMoviesList, setFeaturedMovies, setFeaturedLoading)
      // Load action movies
      loadMovieCategory(actionMoviesList, setActionMovies, setActionLoading)
    } else {
      setFeaturedLoading(false)
      setActionLoading(false)
    }
  }, [])

  const handleSearch = async (term, page = 1) => {
    setLoading(true)
    setError('')
    
    if (page === 1) {
      setMovies([])
      setCurrentPage(1)
      setSearchTerm(term)
    }

    try {
      const result = await movieService.searchMovies(term, page)
      
      if (result.success) {
        if (page === 1) {
          setMovies(result.movies)
        } else {
          setMovies(prev => [...prev, ...result.movies])
        }
        setTotalResults(result.totalResults)
        setCurrentPage(page)
      } else {
        setError(result.error)
        if (page === 1) {
          setMovies([])
        }
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
      if (page === 1) {
        setMovies([])
      }
    } finally {
      setLoading(false)
      setHasSearched(true)
    }
  }

  const handleLoadMore = () => {
    if (!loading && searchTerm) {
      handleSearch(searchTerm, currentPage + 1)
    }
  }

  const hasMoreResults = movies.length < totalResults
  const resultsPerPage = 10

  // Movie Row Component
  const MovieRow = ({ title, movies, loading, emptyMessage }) => (
    <div className="movie-row">
      <div className="row-header">
        <h2 className="row-title">{title}</h2>
        <p className="scroll-hint">← Scroll to see more →</p>
      </div>
      {loading ? (
        <div className="row-loading">
          <div className="loading-spinner-large">⏳</div>
          <p>Loading movies...</p>
        </div>
      ) : movies.length > 0 ? (
        <div className="movie-row-grid">
          {movies.map((movie) => (
            <div key={movie.imdbID} className="row-movie-card">
              <Link to={`/movie/${movie.imdbID}`} className="row-movie-link">
                <div className="row-poster-container">
                  <img 
                    src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.png'} 
                    alt={`${movie.Title} poster`}
                    className="row-poster"
                    onError={(e) => {
                      e.target.src = '/placeholder-movie.png'
                    }}
                  />
                  <div className="row-overlay">
                    <h3 className="row-movie-title">{movie.Title}</h3>
                    <p className="row-movie-year">{movie.Year}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="row-empty">
          <p>{emptyMessage}</p>
        </div>
      )}
    </div>
  )

  return (
    <div className="home">
      <div className="search-section">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
        
        {hasSearched && !error && totalResults > 0 && (
          <div className="search-results-info">
            <p>Found {totalResults} results for "{searchTerm}"</p>
          </div>
        )}
      </div>

      {/* Show search results when user has searched */}
      {hasSearched ? (
        <>
          <MovieGrid 
            movies={movies}
            loading={loading && currentPage === 1}
            error={error}
            hasSearched={hasSearched}
          />

          {hasMoreResults && !loading && (
            <div className="load-more-section">
              <button 
                onClick={handleLoadMore}
                className="load-more-btn"
              >
                Load More Movies
              </button>
            </div>
          )}

          {loading && currentPage > 1 && (
            <div className="loading-more">
              <div className="loading-spinner-small">⏳</div>
              <p>Loading more movies...</p>
            </div>
          )}
        </>
      ) : (
        /* Show welcome message and movie rows when no search */
        <>
          <MovieGrid 
            movies={[]}
            loading={false}
            error=""
            hasSearched={false}
          />
          
          {/* Netflix-style Movie Rows */}
          <div className="netflix-rows">
            <MovieRow 
              title="🔥 Trending Now"
              movies={featuredMovies}
              loading={featuredLoading}
              emptyMessage="🎬 Trending movies will appear here once you add your OMDB API key!"
            />
            
            <MovieRow 
              title="⚡ Action & Adventure"
              movies={actionMovies}
              loading={actionLoading}
              emptyMessage="💥 Action movies will appear here once you add your OMDB API key!"
            />
          </div>
        </>
      )}
    </div>
  )
}

export default Home 