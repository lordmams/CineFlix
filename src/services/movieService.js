import axios from 'axios'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = 'https://www.omdbapi.com/'

const movieService = {
  // Search movies by title
  searchMovies: async (searchTerm, page = 1) => {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          apikey: API_KEY,
          s: searchTerm,
          page: page,
          type: 'movie'
        }
      })
      
      if (response.data.Response === 'True') {
        return {
          movies: response.data.Search,
          totalResults: parseInt(response.data.totalResults),
          success: true
        }
      } else {
        return {
          movies: [],
          totalResults: 0,
          success: false,
          error: response.data.Error
        }
      }
    } catch (error) {
      return {
        movies: [],
        totalResults: 0,
        success: false,
        error: 'Network error occurred. Please try again.'
      }
    }
  },

  // Get movie details by ID
  getMovieDetails: async (movieId) => {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          apikey: API_KEY,
          i: movieId,
          plot: 'full'
        }
      })
      
      if (response.data.Response === 'True') {
        return {
          movie: response.data,
          success: true
        }
      } else {
        return {
          movie: null,
          success: false,
          error: response.data.Error
        }
      }
    } catch (error) {
      return {
        movie: null,
        success: false,
        error: 'Network error occurred. Please try again.'
      }
    }
  }
}

export default movieService 